import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, X, Sparkles } from 'lucide-react';
import { api } from '../../lib/adminApi';

const WELCOME_MESSAGE = {
  role: 'assistant',
  content: "Assalam-o-Alaikum! 👋 Main \"Ask Fazal\" hoon, Fazal Paint Hardware ka assistant. Aap mujhse pooch sakte hain:\n• Product ka stock aur price (jaise \"Master enamel red\")\n• Kitna paint lagega (jaise \"12x14 room\")\n• Delivery, payment, return aur order tracking\n• Shop ka waqt, branches aur phone numbers\n• Paint ka mashwara: primer, putty, seelan, lohe/lakri par paint"
};

const SUGGESTIONS = [
  'Master enamel ka price?',
  'Kitna paint lagega?',
  'Delivery hoti hai?',
  'Payment kaise karein?',
  'Order track kaise karun?',
  'Shop kab tak khula hai?'
];

// Turns links and phone numbers in a reply into tappable links.
const LINK_PATTERN = /(https?:\/\/[^\s)]+|\+92 ?\d{3} ?\d{7})/g;
function renderMessageText(text) {
  return String(text || '').split(LINK_PATTERN).map((part, index) => {
    if (/^https?:\/\//.test(part)) {
      return (
        <a key={index} href={part} target="_blank" rel="noreferrer" className="break-all underline">
          {part}
        </a>
      );
    }
    if (/^\+92/.test(part)) {
      return (
        <a key={index} href={`tel:${part.replace(/\s/g, '')}`} className="underline">
          {part}
        </a>
      );
    }
    return part;
  });
}

function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1 py-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-[#CBD5E1]"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }}
        />
      ))}
    </span>
  );
}

// Bot replies come from the server and may contain emoji; the site uses none, so they are removed when shown.
const EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{26A1}]\uFE0F?/gu;
const stripEmoji = (text) => String(text || '').replace(EMOJI_RE, '').replace(/[ \t]{2,}/g, ' ').replace(/ +([.,!?:])/g, '$1').replace(/[ \t]+\n/g, '\n').trim();

function ChatWidget() {
  const location = useLocation();
  // Pages with a fixed bottom bar on mobile (checkout): lift the chat button above it.
  const isCheckoutPage = location.pathname === '/checkout';
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [hasNudge, setHasNudge] = useState(true);
  // Phones: follow the visible area (it shrinks when the keyboard opens) so the chat can never slide off screen,
  // and stop the page behind it from scrolling.
  const [viewport, setViewport] = useState(null);
  useEffect(() => {
    if (!open) return undefined;
    const isPhone = () => window.matchMedia('(max-width: 639px)').matches;
    const update = () => {
      const vv = window.visualViewport;
      if (!isPhone() || !vv) {
        setViewport(null);
        return;
      }
      setViewport({ top: vv.offsetTop, height: vv.height });
    };
    update();
    const vv = window.visualViewport;
    vv?.addEventListener('resize', update);
    vv?.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    const previousOverflow = document.body.style.overflow;
    if (isPhone()) document.body.style.overflow = 'hidden';
    return () => {
      vv?.removeEventListener('resize', update);
      vv?.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, sending, open]);

  useEffect(() => {
    if (open) {
      setHasNudge(false);
      setTimeout(() => inputRef.current?.focus(), 350);
    }
  }, [open]);

  const sendMessage = async (text) => {
    const trimmed = (text ?? input).trim();
    if (!trimmed || sending) return;

    const nextMessages = [...messages, { role: 'user', content: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setSending(true);

    try {
      const history = nextMessages
        .filter((m) => m !== WELCOME_MESSAGE)
        .slice(-8)
        .map((m) => ({ role: m.role, content: m.content }));
      const response = await api('/api/assistant', { method: 'POST', body: { message: trimmed, history } });
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: response?.reply || "Maazrat, mujhe abhi jawab nahi mil saka. Dobara koshish karein ya +92 342 9085556 par call karein.",
          suggestions: Array.isArray(response?.suggestions) ? response.suggestions.slice(0, 4) : []
        }
      ]);
    } catch (err) {
      console.error('Assistant request failed:', err);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Maazrat, is waqt assistant available nahi hai. Aap +92 342 9085556 par seedha rabta kar sakte hain. 🙏' }
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {/* Floating action button. z-[45] keeps it UNDER the cart drawer / login popup, and on mobile it is hidden
          while the chat sheet is open (the sheet has its own close button) so it can never cover the Send button. */}
      <motion.button
        type="button"
        onClick={() => setOpen((value) => !value)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.25, ease: 'easeOut' }}
        whileTap={{ scale: 0.92 }}
        className={`fixed right-4 z-[45] items-center justify-center rounded-full bg-accent text-white shadow-lift transition-colors hover:bg-accent-hover sm:h-16 sm:w-16 h-14 w-14 ${
          open ? 'hidden sm:flex' : 'flex'
        } ${
          isCheckoutPage
            ? 'bottom-[calc(5.75rem+env(safe-area-inset-bottom))] lg:bottom-[calc(1.25rem+env(safe-area-inset-bottom))]'
            : 'bottom-[calc(1.25rem+env(safe-area-inset-bottom))]'
        }`}
        aria-label={open ? 'Close Ask Fazal assistant' : 'Open Ask Fazal assistant'}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <X size={24} />
            </motion.span>
          ) : (
            <motion.span key="bot" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <Bot size={26} />
            </motion.span>
          )}
        </AnimatePresence>
        {hasNudge && !open && (
          <motion.span
            className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#F59E0B] text-[10px] font-semibold text-[#0F172A]"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          >
            <Sparkles size={10} />
          </motion.span>
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop only on mobile, where the panel is a full-screen sheet */}
            <motion.div
              className="fixed inset-0 z-[65] bg-primary/40  sm:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              style={viewport ? { top: viewport.top, height: viewport.height, bottom: 'auto' } : undefined}
              className="fixed inset-x-0 bottom-0 z-[66] flex h-[100dvh] flex-col overflow-hidden rounded-none border-0 border-border bg-bg-light shadow-lift sm:inset-x-auto sm:bottom-[calc(6.5rem+env(safe-area-inset-bottom))] sm:right-4 sm:rounded-xl sm:border sm:h-[min(560px,calc(100dvh_-_8rem))] sm:max-h-[calc(100vh_-_8rem)] sm:w-[380px] sm:rounded-xl"
            >
              {/* Header */}
              <div className="flex items-center gap-3 bg-primary px-5 py-4 text-white">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                  <Bot size={22} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">Ask Fazal</p>
                  <p className="flex items-center gap-1.5 text-xs text-[#E2E8F0]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                    Shop assistant: stock, price aur mashwara
                  </p>
                </div>
                <button type="button" onClick={() => setOpen(false)} className="rounded-full p-2 transition-colors hover:bg-white/10" aria-label="Close chat">
                  <X size={18} />
                </button>
              </div>

              {/* Messages */}
              <div ref={scrollRef} aria-live="polite" className="thin-scroll flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4">
                {messages.map((message, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] whitespace-pre-line rounded-xl px-4 py-2.5 text-sm leading-6 shadow-soft ${
                        message.role === 'user'
                          ? 'rounded-br-sm bg-accent text-white'
                          : 'rounded-bl-sm border border-border bg-white text-text-primary'
                      }`}
                    >
                      {message.role === 'assistant' ? renderMessageText(stripEmoji(message.content)) : message.content}
                    </div>
                  </motion.div>
                ))}
                {sending && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                    <div className="rounded-xl rounded-bl-sm border border-border bg-white px-4 py-1.5 shadow-soft">
                      <TypingDots />
                    </div>
                  </motion.div>
                )}
                {!sending && (messages.length === 1 ? SUGGESTIONS : messages[messages.length - 1]?.suggestions || []).length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {(messages.length === 1 ? SUGGESTIONS : messages[messages.length - 1]?.suggestions || []).map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => sendMessage(suggestion)}
                        className="rounded-full border border-border bg-white px-3 py-2 text-xs font-medium text-text-secondary transition-colors hover:border-accent hover:text-accent"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Input */}
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  sendMessage();
                }}
                className="flex items-center gap-2 border-t border-border bg-white px-3 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]"
              >
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Apna sawaal likhein..."
                  maxLength={500}
                  autoComplete="off"
                  enterKeyHint="send"
                  disabled={sending}
                  className="min-w-0 flex-1 rounded-lg border border-border bg-bg-light px-4 py-3 text-base sm:text-sm text-text-primary transition-colors focus:border-accent"
                />
                <motion.button
                  type="submit"
                  disabled={sending || !input.trim()}
                  whileTap={{ scale: 0.9 }}
                  className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-accent text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:bg-[#E2E8F0]"
                  aria-label="Send message"
                >
                  <Send size={18} />
                </motion.button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default ChatWidget;
