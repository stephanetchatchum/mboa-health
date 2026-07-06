import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Screen from '../components/Screen';
import { EXPERTS, initials } from '../data/experts';

export default function Expert() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const filtered = useMemo(
    () => EXPERTS.filter((e) => e.specialization.toLowerCase().includes(query.toLowerCase()) || e.name.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  return (
    <Screen>
      <h1 className="text-xl font-bold mb-1">Talk to a Real Doctor</h1>
      <p className="text-mboa-slate text-sm mb-4">Your first question is always free.</p>

      <input
        placeholder="Search by specialization..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full card px-4 py-3 border border-mboa-border outline-none focus:border-mboa-green mb-4"
      />

      <div className="flex flex-col gap-3">
        {filtered.map((doc) => (
          <div key={doc.id} className="card p-4 flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-mboa-pale flex items-center justify-center font-bold text-mboa-green-dark flex-shrink-0">
              {initials(doc.name)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate">{doc.name}</p>
              <p className="text-xs text-mboa-slate">{doc.specialization}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-amber-500">★ {doc.rating.toFixed(1)}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${doc.available ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {doc.available ? 'Available' : 'Busy'}
                </span>
              </div>
              <p className="text-[11px] text-mboa-slate mt-1">{doc.replyTime}</p>
            </div>
            <button
              onClick={() => navigate(`/expert/${doc.id}`)}
              className="bg-mboa-green text-white text-xs font-semibold px-4 py-2 rounded-2xl flex-shrink-0 active:scale-95 transition-transform"
            >
              Chat Now
            </button>
          </div>
        ))}
      </div>
    </Screen>
  );
}
