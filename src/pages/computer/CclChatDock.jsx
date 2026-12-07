import React, { useState } from 'react';
import { IMG } from './computerData.js';
import CclAssistant from './CclAssistant.jsx';

/* Floating CCL AI Assistant button (bottom right) and its chat panel. */
const CclChatDock = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="ccl-dock-root">
      <CclAssistant open={open} onClose={() => setOpen(false)} />

      <div className="ccl-dock">
        <button
          type="button"
          className={`ccl-dock-btn ccl-dock-ai ${open ? 'is-open' : ''}`}
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close CCL AI Assistant' : 'Ask CCL AI Assistant'}
          aria-expanded={open}
        >
          {open ? (
            <i className="fas fa-xmark" />
          ) : (
            <>
              <img src={IMG('ccl-logo.png')} alt="" className="ccl-dock-logo" />
              <span className="ccl-dock-badge" aria-hidden="true"><i className="fas fa-wand-magic-sparkles" /></span>
              <span className="ccl-dock-label">Ask CCL AI</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default CclChatDock;
