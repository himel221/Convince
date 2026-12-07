import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { IMG, PRODUCTS, SERVICES, TECH, ENGAGEMENTS, CONTACT, projectsFor } from './computerData.js';

/* ---------------------------------------------------------------
   Offline answers, used only when /api/chat is unreachable
   (local `npm start`, or hosting without serverless functions).
   --------------------------------------------------------------- */
const norm = (t) => t.toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s.#+]/gu, ' '); // \p{M}: keep Bangla vowel signs
const hasAny = (q, words) => words.some((w) => q.includes(w));
/* Professional self-introduction for greetings and "who are you" questions */
const GREETING = /^(hi+|hello+|hey+|hlw|helo|hola|yo|good (morning|afternoon|evening|day)|salam|slm|assalam\w*|as salam\w*|asalam\w*|হ্যালো|হাই|আসসালামু\S*|সালাম)(?=\s|$)/u; // lookahead, because \b ignores Bangla letters
const WHO = ['who are you', 'what are you', 'your name', 'introduce yourself', 'tumi ke', 'apni ke', 'tomar nam', 'apnar nam', 'আপনি কে', 'তুমি কে', 'আপনার নাম', 'তোমার নাম'];

function introduction(raw, q) {
  const text = q.trim();
  const short = text.split(/\s+/).length <= 6;
  const isGreeting = short && GREETING.test(text);
  if (!isGreeting && !hasAny(text, WHO)) return null;

  const bangla = /[ঀ-৿]/.test(raw);
  const salam = /(salam|সালাম|আসসালামু)/u.test(text);
  if (bangla) {
    return `${salam ? 'ওয়ালাইকুম আসসালাম!' : 'হ্যালো!'} আমি **CCL AI Assistant**, Convince Computer Ltd.-এর ভার্চুয়াল সহকারী। আমরা Convince Group-এর প্রযুক্তি প্রতিষ্ঠান, ২০০০ সাল থেকে বাংলাদেশে এন্টারপ্রাইজ সফটওয়্যার তৈরি করছি।\n\nআমি আপনাকে সাহায্য করতে পারি:\n- ERP, HR, Payroll ও Access Control সফটওয়্যার সম্পর্কে\n- কাস্টম সফটওয়্যার, ওয়েব, মোবাইল ও ক্লাউড সার্ভিস সম্পর্কে\n- আমরা কোন কোন টেকনোলজি ব্যবহার করি\n- ফ্রি কনসালটেশনের ব্যবস্থা করতে\n\nবলুন, আপনাকে কীভাবে সাহায্য করতে পারি?`;
  }
  return `${salam ? 'Wa Alaikum Assalam!' : 'Hello, and welcome!'} I'm the **CCL AI Assistant**, the virtual assistant of Convince Computer Ltd., the technology company of Convince Group, building enterprise software in Bangladesh since 2000.\n\nI can help you with:\n- Our ERP, HRM Pro, Inventory, Accounts and Hospital products\n- ERP, software, web, QA testing and consultancy services\n- The technologies we work with\n- Arranging a free consultation with our team\n\nHow can I help you today?`;
}

const GENERIC = ['software', 'management', 'convince', 'suite', 'development', 'settlement'];
const keywords = (title, min) => title.toLowerCase().split(/[\s&]+/).filter((w) => w.length > min && !GENERIC.includes(w));

function offlineAnswer(question) {
  const q = norm(question);
  const contactLine = `You can reach us at ${CONTACT.email}${CONTACT.phone ? ` or ${CONTACT.phone}` : ''}, or use the contact form at /ccl#contact.`;

  const intro = introduction(question, q);
  if (intro) return intro;
  if (hasAny(q, ['price', 'cost', 'dam', 'daam', 'koto taka', 'pricing', 'quote', 'দাম', 'খরচ', 'কত'])) {
    return `Pricing depends on your scope: number of users, modules and any customisation. We'd be happy to give you a free consultation and a quote. ${contactLine}`;
  }
  if (hasAny(q, ['contact', 'email', 'mail', 'phone', 'call', 'address', 'location', 'office', 'jogajog', 'thikana', 'যোগাযোগ', 'ঠিকানা', 'ফোন', 'ইমেইল'])) {
    return `- Email: ${CONTACT.email}\n${CONTACT.phone ? `- Phone: ${CONTACT.phone}\n` : ''}- Address: ${CONTACT.address}\n- Office hours: ${CONTACT.hours}\n- Contact form: /ccl#contact`;
  }

  const product = PRODUCTS.find((p) => hasAny(q, [p.key, p.title.toLowerCase(), ...keywords(p.title, 4)]))
    || (hasAny(q, ['salary', 'beton', 'বেতন']) && PRODUCTS.find((p) => p.key === 'payroll'))
    || (hasAny(q, ['attendance', 'hajira', 'হাজিরা', 'biometric', 'fingerprint']) && PRODUCTS.find((p) => p.key === 'acm'))
    || (hasAny(q, ['hr ', 'hrm', 'human resource', 'employee']) && PRODUCTS.find((p) => p.key === 'hrm'));
  if (product) {
    return `**${product.title}**: ${product.long}\n\nKey features:\n${product.features.map((f) => `- ${f}`).join('\n')}\n\nDetails: /ccl/product/${product.key}`;
  }

  const service = SERVICES.find((s) => hasAny(q, [s.key, s.title.toLowerCase(), ...keywords(s.title, 3)]))
    || (hasAny(q, ['custom', 'tailor']) && SERVICES.find((s) => s.key === 'custom'))
    || (hasAny(q, ['website', 'web site', 'ওয়েবসাইট']) && SERVICES.find((s) => s.key === 'web'))
    || (hasAny(q, ['qa', 'testing', 'test', 'quality']) && SERVICES.find((s) => s.key === 'qa'))
    || (hasAny(q, ['consult', 'project management', 'implementation']) && SERVICES.find((s) => s.key === 'consult'));
  if (service) {
    return `**${service.title}**: ${service.promise} ${service.desc}\n\nIncludes:\n${service.includes.map((f) => `- ${f}`).join('\n')}\n\nDetails: /ccl/service/${service.key}`;
  }

  const tech = TECH.find((t) => q.includes(t.name.toLowerCase()) || q.includes(t.key));
  if (tech) {
    const projects = projectsFor(tech.key);
    return projects.length
      ? `We have built ${projects.length} project${projects.length > 1 ? 's' : ''} with ${tech.name}:\n${projects.map((p) => `- ${p.title}`).join('\n')}\n\nSee them all: /ccl/tech/${tech.key}`
      : `We work with ${tech.name}. Tell us about your project: ${CONTACT.email}`;
  }

  if (hasAny(q, ['product', 'software', 'erp', 'module', 'পণ্য', 'সফটওয়্যার'])) {
    return `Our products:\n${PRODUCTS.map((p) => `- **${p.title}**: ${p.desc}`).join('\n')}\n\nAsk me about any of them for details.`;
  }
  if (hasAny(q, ['service', 'seba', 'what do you do', 'সেবা', 'সার্ভিস'])) {
    return `Our services:\n${SERVICES.map((s) => `- **${s.title}**: ${s.promise}`).join('\n')}\n\nAsk me about any of them for details.`;
  }
  if (hasAny(q, ['technology', 'tech', 'stack', 'language', 'framework'])) {
    return `We work with ${TECH.map((t) => t.name).join(', ')}. Ask about one (for example "Oracle") to see the projects built with it.`;
  }
  if (hasAny(q, ['engagement', 'model', 'contract', 'hire', 'team', 'dedicated'])) {
    return `We work in three ways:\n${ENGAGEMENTS.map((m) => `- **${m.title}** (${m.fit.toLowerCase()}): ${m.desc}`).join('\n')}`;
  }
  if (hasAny(q, ['about', 'company', 'ccl', 'convince', 'who are you', 'since', 'kompani', 'কোম্পানি'])) {
    return 'Convince Computer Ltd. (CCL) is the technology company of Convince Group, established in April 2000 in Dhaka: ERP, HRM, inventory, accounts and hospital software, plus bespoke software, web solutions, QA testing and consultancy.';
  }
  return `I can answer questions about our products, services, technologies and how to work with us. For anything else, our team will be glad to help: ${contactLine}`;
}

/* Minimal, safe formatter: paragraphs, "- " bullets, **bold**, and /ccl… links */
function renderInline(text, keyBase) {
  const parts = text.split(/(\*\*[^*]+\*\*|\/ccl[\w/#-]*|[\w.+-]+@[\w-]+\.[\w.]+)/g);
  return parts.map((part, i) => {
    const key = `${keyBase}-${i}`;
    if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={key}>{part.slice(2, -2)}</strong>;
    if (/^\/ccl/.test(part)) return <Link key={key} to={part}>{part}</Link>;
    if (/^[\w.+-]+@[\w-]+\.[\w.]+$/.test(part)) return <a key={key} href={`mailto:${part}`}>{part}</a>;
    return part;
  });
}

function MessageText({ text }) {
  const blocks = [];
  let list = null;
  text.split('\n').forEach((raw, i) => {
    const line = raw.trimEnd();
    const bullet = line.match(/^\s*(?:[-•*]|\d+[.)])\s+(.*)$/);
    if (bullet) {
      if (!list) { list = []; blocks.push({ type: 'ul', items: list, key: i }); }
      list.push(bullet[1]);
    } else {
      list = null;
      if (line.trim()) blocks.push({ type: 'p', text: line, key: i });
    }
  });
  return blocks.map((b) => (b.type === 'ul'
    ? <ul key={b.key}>{b.items.map((it, j) => <li key={j}>{renderInline(it, `${b.key}-${j}`)}</li>)}</ul>
    : <span className="ccl-ai-p" key={b.key}>{renderInline(b.text, b.key)}</span>));
}

const SUGGESTIONS = [
  'What products do you offer?',
  'ERP software er dam koto?',
  'Do you provide QA testing?',
  'আপনাদের সাথে কিভাবে যোগাযোগ করব?',
];

const WELCOME = {
  role: 'assistant',
  content: 'Welcome to Convince Computer Ltd. I’m the **CCL AI Assistant**. Ask me about our software, services or technology, in English or Bangla.',
};

/* ---------------------------------------------------------------
   Floating assistant
   --------------------------------------------------------------- */
const CclAssistant = ({ open, onClose }) => {
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const aiOnline = useRef(true);   // becomes false after /api/chat proves unreachable
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const abortRef = useRef(null);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open]);

  useEffect(() => {
    if (open && inputRef.current) inputRef.current.focus();
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    if (open) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => () => abortRef.current && abortRef.current.abort(), []);

  const updateLast = (content) => setMessages((m) => [...m.slice(0, -1), { role: 'assistant', content }]);

  const ask = async (text) => {
    const question = text.trim();
    if (!question || busy) return;
    setInput('');
    setBusy(true);

    const history = [...messages, { role: 'user', content: question }];
    setMessages([...history, { role: 'assistant', content: '' }]);
    const payload = history.filter((m) => m !== WELCOME).map(({ role, content }) => ({ role, content }));

    let answered = false;
    if (aiOnline.current) {
      const controller = new AbortController();
      abortRef.current = controller;
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: payload }),
          signal: controller.signal,
        });
        const type = res.headers.get('content-type') || '';
        if (res.ok && res.body && type.startsWith('text/plain')) {
          const reader = res.body.getReader();
          const decoder = new TextDecoder();
          let acc = '';
          for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            acc += decoder.decode(value, { stream: true });
            updateLast(acc);
          }
          acc += decoder.decode();
          if (acc.trim()) { updateLast(acc); answered = true; }
        } else if (res.status === 404 || res.status === 405 || res.status === 503 || type.startsWith('text/html')) {
          aiOnline.current = false; // no serverless function here: stay offline for this visit
        }
      } catch (e) {
        if (e.name === 'AbortError') { setBusy(false); return; }
      }
    }

    if (!answered) updateLast(offlineAnswer(question));
    setBusy(false);
  };

  const onSubmit = (e) => { e.preventDefault(); ask(input); };
  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(input); }
  };

  const reset = () => {
    if (abortRef.current) abortRef.current.abort();
    setMessages([WELCOME]);
    setBusy(false);
  };

  const showSuggestions = messages.length === 1 && !busy;

  return (
    <>
      {open && (
        <section className="ccl-ai" role="dialog" aria-label="CCL AI assistant">
          <header className="ccl-ai-head">
            <span className="ccl-ai-avatar"><img src={IMG('ccl-logo.png')} alt="" /></span>
            <div className="ccl-ai-title">
              <b>CCL AI Assistant</b>
              <span><i className="ccl-ai-dot" /> Online · replies instantly</span>
            </div>
            <button type="button" className="ccl-ai-icon-btn" onClick={reset} title="New chat" aria-label="Start a new chat">
              <i className="fas fa-rotate-right" />
            </button>
            <button type="button" className="ccl-ai-icon-btn" onClick={() => onClose()} aria-label="Close assistant">
              <i className="fas fa-xmark" />
            </button>
          </header>

          <div className="ccl-ai-list" ref={listRef} aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`ccl-ai-msg ${m.role === 'user' ? 'is-user' : 'is-bot'}`}>
                {m.role === 'assistant' && m.content === '' ? (
                  <span className="ccl-ai-typing" aria-label="Assistant is typing"><i /><i /><i /></span>
                ) : (
                  <div className="ccl-ai-bubble"><MessageText text={m.content} /></div>
                )}
              </div>
            ))}
            {showSuggestions && (
              <div className="ccl-ai-suggest">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" onClick={() => ask(s)}>{s}</button>
                ))}
              </div>
            )}
          </div>

          <form className="ccl-ai-form" onSubmit={onSubmit}>
            <textarea
              ref={inputRef}
              rows={1}
              value={input}
              maxLength={2000}
              placeholder="Type your question…"
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              aria-label="Your question"
            />
            <button type="submit" className="ccl-ai-send" disabled={busy || !input.trim()} aria-label="Send">
              <i className="fas fa-paper-plane" />
            </button>
          </form>
          <div className="ccl-ai-note">AI answers may be imperfect. For quotes, email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</div>
        </section>
      )}
    </>
  );
};

export default CclAssistant;
