import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Screen from '../components/Screen';
import Icon from '../components/Icon';
import { ILLNESSES, CATEGORIES, DIFFICULTY_COLORS } from '../data/illnesses';

export default function IllnessLibrary() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    return ILLNESSES.filter((i) => {
      const matchesCategory = category === 'All' || i.category === category;
      const matchesQuery = i.name.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <Screen>
      <h1 className="text-xl font-bold mb-4">World Illness Library</h1>

      <input
        placeholder="Search any illness or disease..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full card px-4 py-3 border border-mboa-border outline-none focus:border-mboa-green mb-4"
      />

      <div className="flex gap-2 overflow-x-auto no-scrollbar mb-5 -mx-4 px-4 pb-1">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-4 py-2 rounded-full text-sm font-medium flex-shrink-0 transition-colors ${
              category === c ? 'bg-mboa-green text-white' : 'bg-white text-mboa-slate border border-mboa-border'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {filtered.map((illness) => (
          <button
            key={illness.id}
            onClick={() => navigate(`/illnesses/${illness.id}`)}
            className="card p-4 text-left active:scale-95 transition-transform"
          >
            <div className="w-9 h-9 rounded-xl bg-mboa-pale flex items-center justify-center mb-2">
              <Icon name={illness.icon} size={18} strokeWidth={2} className="text-mboa-green" />
            </div>
            <p className="font-semibold text-sm mb-1">{illness.name}</p>
            <p className="text-xs text-mboa-slate mb-2 leading-tight">{illness.blurb}</p>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] bg-mboa-bg text-mboa-slate px-2 py-0.5 rounded-full font-medium">{illness.category}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${DIFFICULTY_COLORS[illness.difficulty]}`}>{illness.difficulty}</span>
            </div>
          </button>
        ))}
        {filtered.length === 0 && (
          <p className="col-span-2 text-center text-mboa-slate py-10 text-sm">No illnesses found. Try another search.</p>
        )}
      </div>
    </Screen>
  );
}
