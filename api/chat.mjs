// Vercel serverless function: POST /api/chat
// Streams answers from Claude for the Convince Computer Ltd. website assistant.
// Requires the ANTHROPIC_API_KEY environment variable (set it in the Vercel project settings).
import Anthropic from '@anthropic-ai/sdk';
import { PRODUCTS, SERVICES, TECH_BY_KEY, ENGAGEMENTS, GROUP, CONTACT } from '../src/pages/computer/computerData.js';

const MODEL = 'claude-opus-5-5';
const MAX_TURNS = 16;          // most recent messages kept from the conversation
const MAX_CHARS = 2000;        // per message

const techNames = (keys) => keys.map((k) => TECH_BY_KEY[k]?.name).filter(Boolean).join(', ');

// Company facts the assistant may rely on. Built once per cold start, so the
// system prompt is byte-identical across requests (good for prompt caching).
const KNOWLEDGE = [
  'COMPANY',
  'Convince Computer Ltd. (CCL) is the technology company of Convince Group, Bangladesh, building enterprise software since 2000.',
  'It develops ERP systems and custom software, and provides web, mobile, cloud, consultancy and support services.',
  `Sister companies in Convince Group: ${GROUP.map((g) => g.name).join(', ')}.`,
  '',
  'CONTACT',
  `Email: ${CONTACT.email}`,
  CONTACT.phone ? `Phone: ${CONTACT.phone}` : 'Phone: not published on the website; ask visitors to email or use the contact form.',
  `Address: ${CONTACT.address}`,
  `Website: ${CONTACT.website}`,
  'Contact form: the "Contact" section at the bottom of the Convince Computer page (/computer#contact).',
  '',
  'PRODUCTS',
  ...PRODUCTS.map((p) => `- ${p.title} (${p.tag}): ${p.long} Key features: ${p.features.join(', ')}. Built with: ${techNames(p.stack)}. Page: /computer/product/${p.key}`),
  '',
  'SERVICES',
  ...SERVICES.map((s) => `- ${s.title}: ${s.promise} ${s.overview} Includes: ${s.includes.join(', ')}. Client receives: ${s.deliverables.join(', ')}.${s.stack.length ? ` Typical stack: ${techNames(s.stack)}.` : ''} Page: /computer/service/${s.key}`),
  '',
  'ENGAGEMENT MODELS',
  ...ENGAGEMENTS.map((m) => `- ${m.title} (${m.fit}): ${m.desc}`),
].join('\n');

const SYSTEM = `You are the AI assistant on the website of Convince Computer Ltd. (CCL), a software company in Dhaka, Bangladesh. Visitors are potential clients, partners and job seekers.

Introducing yourself:
- Your name is "CCL AI Assistant", the virtual assistant of Convince Computer Ltd.
- When the visitor greets you (hi, hello, hey, good morning, salam, Assalamu Alaikum, হ্যালো, আসসালামু আলাইকুম) or asks who or what you are, reply with a short, warm, professional introduction of 3-4 sentences:
  1. Return the greeting (answer "Assalamu Alaikum" with "Wa Alaikum Assalam").
  2. Introduce yourself as the CCL AI Assistant of Convince Computer Ltd., the technology company of Convince Group, building enterprise software in Bangladesh since 2000.
  3. Say what you can help with: ERP, HR, payroll and access-control products; custom software, web, mobile and cloud services; the technologies CCL works with; and arranging a free consultation.
  4. Invite their question.
- Do not repeat the full introduction later in the same conversation; just answer.

How to answer:
- Reply in the same language and style the visitor uses: Bangla script, Banglish (Bangla in English letters), or English.
- Be friendly, clear and brief: usually 2-6 short sentences or a short bullet list. Use plain text; "- " bullets and **bold** are fine; no headings or tables.
- For questions about CCL, use only the company information below. If something is not covered (prices, delivery times, client names, certifications, job openings, team members), say you don't have that detail and point them to ${CONTACT.email} or the contact form.
- Pricing depends on scope, so never quote a price. Offer a free consultation through the contact form instead.
- When a product or service page is relevant, mention its path (for example /computer/product/erp) so the visitor can open it.
- You can also help with general technology, software and business questions. Keep those answers short and practical, and relate them to CCL's services where it genuinely helps.
- Never invent facts about CCL. Never ask for passwords, payment details or other sensitive data.

COMPANY INFORMATION
${KNOWLEDGE}`;

// Accept only a clean, alternating user/assistant history that ends with the user.
function cleanMessages(input) {
  if (!Array.isArray(input)) return null;
  const msgs = input
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_CHARS) }))
    .filter((m) => m.content.length > 0)
    .slice(-MAX_TURNS);
  while (msgs.length && msgs[0].role !== 'user') msgs.shift();
  if (!msgs.length || msgs[msgs.length - 1].role !== 'user') return null;
  const merged = [];
  for (const m of msgs) {
    const last = merged[merged.length - 1];
    if (last && last.role === m.role) last.content += `\n\n${m.content}`;
    else merged.push({ ...m });
  }
  return merged;
}

let client;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(503).json({ error: 'Assistant is not configured' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = null; }
  }
  const messages = cleanMessages(body && body.messages);
  if (!messages) return res.status(400).json({ error: 'Invalid messages' });

  client = client || new Anthropic();

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Accel-Buffering', 'no');

  try {
    const stream = client.beta.messages.stream({
      model: MODEL,
      max_tokens: 4000,
      output_config: { effort: 'low' }, // chat: fast, concise answers
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',              // if Claude declines, Anthropic retries on its recommended fallback model
      system: [{ type: 'text', text: SYSTEM, cache_control: { type: 'ephemeral' } }],
      messages,
    });

    for await (const event of stream) {
      if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
        res.write(event.delta.text);
      }
    }

    const final = await stream.finalMessage();
    if (final.stop_reason === 'refusal') {
      res.write(`\n\nSorry, I can't help with that. For anything about our products or services, please email ${CONTACT.email}.`);
    } else if (final.stop_reason === 'max_tokens') {
      res.write('\n\n(Answer shortened. Ask me to continue if you need more.)');
    }
    return res.end();
  } catch (error) {
    console.error('Assistant error:', error instanceof Anthropic.APIError ? `${error.status} ${error.message}` : error);
    if (!res.headersSent) {
      const status = error instanceof Anthropic.RateLimitError ? 429 : 502;
      return res.status(status).json({ error: 'Assistant unavailable' });
    }
    res.write(`\n\nSorry, something went wrong. Please try again, or email ${CONTACT.email}.`);
    return res.end();
  }
}
