import { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { EXPERTS, initials } from '../data/experts';
import { useApp } from '../context/AppContext';

const REPLY_POOL = [
  "Thanks for sharing that. Can you tell me when this started, and how severe it feels on a scale of 1 to 10?",
  "I understand — that doesn't sound comfortable. Have you noticed anything that makes it better or worse?",
  "Good to know. Based on what you've told me so far, I'd keep an eye on it for the next day or two and stay hydrated.",
  "Got it, thank you. In the meantime, try to rest — I'll follow up shortly with more specific guidance.",
  "That's helpful context. If anything changes or gets worse, message me right away and we'll take the next step together.",
];

export default function ExpertChat() {
  const { id } = useParams();
  const navigate = useNavigate();
  const doc = EXPERTS.find((e) => e.id === id);
  const { logActivity } = useApp();
  const [messages, setMessages] = useState([
    { from: 'doctor', text: `Hi, I'm ${doc?.name}. How can I help you today?` },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const send = () => {
    if (!input.trim()) return;
    const replyIndex = messages.filter((m) => m.from === 'me').length % REPLY_POOL.length;
    setMessages((m) => [...m, { from: 'me', text: input }]);
    setInput('');
    logActivity(`Messaged ${doc?.name}`);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: 'doctor', text: REPLY_POOL[replyIndex] }]);
    }, 1600 + Math.random() * 700);
  };

  if (!doc) return null;

  return (
    <div className="app-shell flex flex-col h-screen">
      <div className="flex items-center gap-3 px-4 py-4 border-b border-mboa-border bg-white">
        <button onClick={() => navigate(-1)} className="text-mboa-slate text-lg">←</button>
        <div className="w-10 h-10 rounded-full bg-mboa-pale flex items-center justify-center font-bold text-mboa-green-dark text-sm">
          {initials(doc.name)}
        </div>
        <div>
          <p className="font-semibold text-sm">{doc.name}</p>
          <p className="text-xs text-mboa-slate">{doc.specialization}</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
        {messages.map((m, i) => (
          <div key={i} className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${m.from === 'me' ? 'self-end bg-mboa-green text-white' : 'self-start bg-white card'}`}>
            {m.text}
          </div>
        ))}
        {typing && (
          <div className="self-start bg-white card px-4 py-2.5 rounded-2xl text-sm text-mboa-slate">Typing...</div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="flex items-center gap-2 px-4 py-3 border-t border-mboa-border bg-white pb-[calc(env(safe-area-inset-bottom)+12px)]">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="Type your message..."
          className="flex-1 card px-4 py-2.5 border border-mboa-border outline-none focus:border-mboa-green text-sm"
        />
        <button onClick={send} className="bg-mboa-green text-white w-10 h-10 rounded-full flex items-center justify-center">➤</button>
      </div>
    </div>
  );
}