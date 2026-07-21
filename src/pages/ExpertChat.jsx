import { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import { EXPERTS, initials } from '../data/experts';
import { useApp } from '../context/AppContext';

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
    setMessages((m) => [...m, { from: 'me', text: input }]);
    setInput('');
    logActivity(`Messaged ${doc?.name}`);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [
        ...m,
        { from: 'doctor', text: 'Thank you for reaching out. I have received your message and will respond shortly. In the meantime, please check our illness library for information related to your concern.' },
      ]);
    }, 2000);
  };

  if (!doc) return null;

  return (
    <div className="app-shell flex flex-col h-screen">
      <div className="flex items-center gap-3 px-4 py-4 border-b border-mboa-border bg-white">
        <button onClick={() => navigate(-1)} className="text-mboa-slate">
          <ArrowLeft size={19} strokeWidth={2} />
        </button>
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
        <button onClick={send} className="bg-mboa-green text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
          <Send size={16} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
