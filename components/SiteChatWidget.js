'use client';

import { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { BUSINESS } from '@/lib/constants';
import styles from './SiteChatWidget.module.css';

const HIDDEN_PREFIXES = [
  '/admin',
  '/invoice',
  '/self-drive-agreement',
  '/partner-agreement',
  '/qr',
  '/review',
];

const QUICK_PROMPTS = [
  'Self-drive rates & deposit?',
  'Adoni / Tirupati cab rate?',
  'Attach my car (70% share)',
];

export default function SiteChatWidget() {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: `Namaste! Ask me anything about MANA Tours & Travels (Self-Drive cars from ₹1,499/day, outstation cabs, routes, or attaching your car) in English or తెలుగు.\n\nFor payment details, please call ${BUSINESS.phone.pavanDisplay} directly.`,
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    if (open && endRef.current) {
      endRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  if (HIDDEN_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return null;
  }

  const sendMessage = async (textOverride) => {
    const text = (textOverride !== undefined ? textOverride : input).trim();
    if (!text || loading) return;

    const userMsg = { sender: 'user', text };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (textOverride === undefined) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: messages,
          pageUrl: pathname,
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text:
            data?.reply ||
            `Please call Pavan at ${BUSINESS.phone.pavanDisplay} or Helpdesk at ${BUSINESS.phone.helpdeskDisplay} for instant assistance.`,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: `Unable to connect right now. Please call ${BUSINESS.phone.pavanDisplay} directly for instant quotes.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.root}>
      {!open ? (
        <button
          type="button"
          className={styles.launcher}
          onClick={() => setOpen(true)}
          aria-label="Open 24/7 MANA Travel Assistant"
          id="site-ai-chat-launcher"
        >
          <span className={styles.dot} />
          <span className={styles.launcherText}>24/7 AI Helpdesk</span>
        </button>
      ) : (
        <div className={styles.panel} role="dialog" aria-label="MANA 24/7 AI Travel Concierge">
          <div className={styles.header}>
            <div>
              <div className={styles.headerTitle}>MANA 24/7 Travel Concierge</div>
              <div className={styles.headerSub}>● Online · English &amp; తెలుగు</div>
            </div>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          <div className={styles.messages}>
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`${styles.bubble} ${m.sender === 'user' ? styles.user : styles.bot}`}
              >
                {m.text}
              </div>
            ))}
            {loading && <div className={`${styles.bubble} ${styles.bot}`}>Typing...</div>}
            <div ref={endRef} />
          </div>

          {messages.length <= 2 && (
            <div className={styles.quickRow}>
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  className={styles.quickChip}
                  onClick={() => sendMessage(q)}
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          <div className={styles.actionsStrip}>
            <a href={`tel:${BUSINESS.phone.pavan}`} className={`${styles.stripBtn} ${styles.callStrip}`}>
              📞 Call {BUSINESS.phone.pavanDisplay}
            </a>
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent('Hi MANA Tours, I chatted with your website assistant and want to confirm my booking.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.stripBtn} ${styles.waStrip}`}
            >
              💬 WhatsApp
            </a>
          </div>

          <form
            className={styles.form}
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >
            <input
              type="text"
              className={styles.input}
              placeholder="Ask route, deposit, or share phone..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className={styles.sendBtn} disabled={loading || !input.trim()}>
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
