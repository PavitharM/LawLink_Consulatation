import { useContext, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Scale, Send, RotateCcw, ArrowRight, Info, X } from 'lucide-react';
import { AuthContext } from '../contexts/AuthContext';
import {
  DISCLAIMER, GREETING, FALLBACK, topics, findQuestion, matchQuestion, relatedQuestions,
} from '../data/legalFaq';

const TYPING_MS = 550;

let nextId = 0;
const msg = (from, body) => ({ id: ++nextId, from, ...body });

const welcome = () => [msg('bot', { text: [GREETING], chips: 'topics' })];

/**
 * Chat-style assistant that answers predefined questions about Sri Lankan law.
 * Everything runs in the browser: answers come from data/legalFaq.js, and typed
 * questions are matched to the closest predefined one by keyword.
 *
 * Pass `onClose` to show a close button (when shown in a dialog) and `className`
 * to override the default height.
 */
const LegalChatbot = ({ onClose, className = 'h-[560px]' }) => {
  const { role } = useContext(AuthContext);
  const [messages, setMessages] = useState(welcome);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const scrollRef = useRef(null);
  const timer = useRef(null);

  // Keep the newest message in view by scrolling only the chat window (never the page).
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const reply = (userText, botBody) => {
    clearTimeout(timer.current);
    setMessages((m) => [...m, msg('user', { text: [userText] })]);
    setTyping(true);
    timer.current = setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, msg('bot', botBody)]);
    }, TYPING_MS);
  };

  const answer = (question, asked = question.q) =>
    reply(asked, {
      text: question.a,
      chips: relatedQuestions(question).map((q) => q.id),
      lawyerCta: question.topicId !== 'lawlink',
    });

  const openTopic = (topic) =>
    reply(topic.label, {
      text: [`Here are common questions about ${topic.label.toLowerCase()}. Tap one to see the answer.`],
      chips: topic.questions.map((q) => q.id),
    });

  const onSubmit = (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || typing) return;
    setInput('');
    const found = matchQuestion(text);
    if (found) answer(found, text);
    else reply(text, { text: [FALLBACK], chips: 'topics', lawyerCta: true });
  };

  const restart = () => {
    clearTimeout(timer.current);
    setTyping(false);
    setMessages(welcome());
  };

  const lawyerLink = role === 'user' ? '/user/complaints/new' : role ? `/${role}` : '/register';
  const last = messages[messages.length - 1];

  const chipClass =
    'text-left px-md py-sm rounded-xl border text-body-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed';

  return (
    <div className={`bg-white rounded-2xl border border-outline-variant shadow-2xl shadow-black/5 flex flex-col overflow-hidden ${className}`}>
      {/* Header */}
      <div className="flex items-center gap-md px-lg py-md bg-primary text-on-primary">
        <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center shrink-0">
          <Scale size={20} className="text-gold-400" />
        </div>
        <div className="flex-1 min-w-0">
          <p id="legal-assistant-title" className="text-body-md font-semibold leading-tight">LawLink Assistant</p>
          <p className="text-label-sm text-white/60 flex items-center gap-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Instant answers on Sri Lankan law
          </p>
        </div>
        <button
          type="button"
          onClick={restart}
          className="p-sm rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Start over"
          title="Start over"
        >
          <RotateCcw size={18} />
        </button>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="p-sm rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close assistant"
            title="Close"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Conversation */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-lg py-lg space-y-md bg-surface-container-low" aria-live="polite">
        {messages.map((m) => {
          const isLast = m === last;
          if (m.from === 'user') {
            return (
              <div key={m.id} className="flex justify-end animate-fade-in">
                <p className="max-w-[80%] px-md py-sm rounded-2xl rounded-br-sm bg-primary text-on-primary text-body-sm">{m.text[0]}</p>
              </div>
            );
          }
          return (
            <div key={m.id} className="flex gap-sm items-start animate-slide-up">
              <div className="w-7 h-7 rounded-full bg-gold-50 border border-gold-200 flex items-center justify-center shrink-0 mt-0.5">
                <Scale size={14} className="text-gold-700" />
              </div>
              <div className="max-w-[85%] space-y-sm">
                <div className="px-md py-sm rounded-2xl rounded-tl-sm bg-white border border-outline-variant text-body-sm text-on-surface space-y-sm">
                  {m.text.map((p, i) => <p key={i} className="leading-relaxed">{p}</p>)}
                  {m.lawyerCta && (
                    <Link to={lawyerLink} className="inline-flex items-center gap-xs text-body-sm font-semibold text-gold-700 hover:text-gold-800 no-underline">
                      Talk to a verified lawyer <ArrowRight size={14} />
                    </Link>
                  )}
                </div>

                {/* Suggestions are only interactive on the latest bot message */}
                {isLast && m.chips && (
                  <div className="flex flex-wrap gap-sm">
                    {m.chips === 'topics'
                      ? topics.map((t) => (
                          <button key={t.id} type="button" disabled={typing} onClick={() => openTopic(t)}
                            className={`${chipClass} border-gold-200 bg-gold-50 text-gold-800 hover:bg-gold-100`}>
                            {t.label}
                          </button>
                        ))
                      : (
                        <>
                          {m.chips.map((id) => {
                            const q = findQuestion(id);
                            return (
                              <button key={id} type="button" disabled={typing} onClick={() => answer(q)}
                                className={`${chipClass} border-outline-variant bg-white text-on-surface hover:border-gold-400 hover:bg-gold-50`}>
                                {q.q}
                              </button>
                            );
                          })}
                          <button type="button" disabled={typing}
                            onClick={() => reply('Show other topics', { text: ['Sure. What would you like to know about?'], chips: 'topics' })}
                            className={`${chipClass} border-transparent text-on-surface-variant hover:text-on-surface underline underline-offset-2`}>
                            Other topics
                          </button>
                        </>
                      )}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {typing && (
          <div className="flex gap-sm items-center animate-fade-in" aria-label="Assistant is typing">
            <div className="w-7 h-7 rounded-full bg-gold-50 border border-gold-200 flex items-center justify-center shrink-0">
              <Scale size={14} className="text-gold-700" />
            </div>
            <div className="flex gap-1 px-md py-md rounded-2xl rounded-tl-sm bg-white border border-outline-variant">
              {[0, 150, 300].map((d) => (
                <span key={d} className="w-1.5 h-1.5 rounded-full bg-on-surface-variant/60 animate-bounce" style={{ animationDelay: `${d}ms` }} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={onSubmit} className="border-t border-outline-variant bg-white px-md pt-md pb-sm">
        <div className="flex items-center gap-sm">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask e.g. “How do I claim child maintenance?”"
            aria-label="Type your legal question"
            maxLength={200}
            className="flex-1 min-w-0 px-md py-sm rounded-xl border border-outline-variant bg-surface-container-low text-body-sm text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-gold-500 focus:shadow-focus"
          />
          <button
            type="submit"
            disabled={!input.trim() || typing}
            className="p-sm rounded-xl bg-primary text-on-primary hover:bg-primary-container disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label="Send"
          >
            <Send size={18} />
          </button>
        </div>
        <p className="flex items-start gap-xs text-label-sm text-on-surface-variant mt-sm">
          <Info size={12} className="shrink-0 mt-0.5" /> {DISCLAIMER}
        </p>
      </form>
    </div>
  );
};

export default LegalChatbot;
