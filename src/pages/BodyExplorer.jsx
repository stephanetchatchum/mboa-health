import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Screen from '../components/Screen';
import { ORGANS } from '../data/organs';
import { fetchWikiSummary } from '../utils/wikipedia';

export default function BodyExplorer() {
  const [selected, setSelected] = useState(null);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!selected) return;
    setLoading(true);
    setSummary(null);
    fetchWikiSummary(selected.wiki).then((res) => {
      setSummary(res);
      setLoading(false);
    });
  }, [selected]);

  return (
    <Screen noPadding className="!px-0">
      <div className="px-4 pt-6 pb-3">
        <h1 className="text-xl font-bold">3D Body Explorer</h1>
        <p className="text-mboa-slate text-sm">Tap any part of the body to learn more.</p>
      </div>

      <div className="relative mx-auto w-full max-w-[280px] aspect-[3/5] px-4">
        <svg viewBox="0 0 100 160" className="w-full h-full">
          {/* Simple body silhouette */}
          <circle cx="50" cy="12" r="10" fill="#C8E6D4" />
          <rect x="40" y="22" width="20" height="45" rx="10" fill="#C8E6D4" />
          <rect x="24" y="26" width="12" height="38" rx="6" fill="#C8E6D4" />
          <rect x="64" y="26" width="12" height="38" rx="6" fill="#C8E6D4" />
          <rect x="40" y="65" width="9" height="50" rx="4" fill="#C8E6D4" />
          <rect x="51" y="65" width="9" height="50" rx="4" fill="#C8E6D4" />
        </svg>
        {ORGANS.map((organ) => (
          <button
            key={organ.id}
            onClick={() => setSelected(organ)}
            style={{ left: `${organ.x}%`, top: `${organ.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-mboa-green text-white flex items-center justify-center text-base shadow-md active:scale-90 transition-transform animate-glow"
          >
            {organ.emoji}
          </button>
        ))}
      </div>

      <div className="px-4 mt-6 grid grid-cols-2 gap-3">
        {ORGANS.map((organ) => (
          <button
            key={organ.id}
            onClick={() => setSelected(organ)}
            className="card p-3 flex items-center gap-2 text-left active:scale-95 transition-transform"
          >
            <span className="text-xl">{organ.emoji}</span>
            <span className="font-medium text-sm">{organ.name}</span>
          </button>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSelected(null)} />
          <div className="relative w-full max-w-[430px] bg-white rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto animate-pop">
            <div className="w-10 h-1.5 bg-mboa-border rounded-full mx-auto mb-4" />
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">{selected.emoji}</span>
              <h2 className="text-xl font-bold">{selected.name}</h2>
            </div>

            {loading ? (
              <div className="py-8 flex justify-center">
                <div className="w-8 h-8 border-3 border-mboa-pale border-t-mboa-green rounded-full animate-spin" />
              </div>
            ) : (
              <p className="text-mboa-slate text-sm leading-relaxed mb-4">
                {summary?.extract || selected.fallback}
              </p>
            )}

            <h3 className="font-semibold mb-2">Key Facts</h3>
            <ul className="list-disc list-inside text-sm text-mboa-slate mb-4 space-y-1">
              {selected.facts.map((f) => <li key={f}>{f}</li>)}
            </ul>

            <h3 className="font-semibold mb-2">Common Diseases</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {selected.diseases.map((d) => (
                <span key={d} className="text-xs bg-mboa-pale text-mboa-green-dark px-3 py-1 rounded-full font-medium">{d}</span>
              ))}
            </div>

            <button
              onClick={() => navigate(`/lesson/body_${selected.id}`)}
              className="w-full bg-mboa-green text-white font-semibold py-3 rounded-2xl active:scale-95 transition-transform"
            >
              Start Lesson on This Organ
            </button>
          </div>
        </div>
      )}
    </Screen>
  );
}
