import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Screen from '../components/Screen';
import Icon from '../components/Icon';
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
          {/* Softer humanoid silhouette */}
          <ellipse cx="50" cy="13" rx="11" ry="12" fill="#C8E6D4" />
          <path d="M35 30 Q50 22 65 30 L68 68 Q50 76 32 68 Z" fill="#C8E6D4" />
          <path d="M32 32 Q22 34 20 60 Q20 66 26 65 L30 40 Z" fill="#C8E6D4" />
          <path d="M68 32 Q78 34 80 60 Q80 66 74 65 L70 40 Z" fill="#C8E6D4" />
          <path d="M38 70 Q35 100 33 128 Q33 134 40 134 L44 96 L48 134 Q48 134 52 134 L56 96 L60 134 Q67 134 67 128 Q65 100 62 70 Z" fill="#C8E6D4" />
        </svg>
        {ORGANS.map((organ) => (
          <button
            key={organ.id}
            onClick={() => setSelected(organ)}
            style={{ left: `${organ.x}%`, top: `${organ.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-mboa-green text-white flex items-center justify-center shadow-md active:scale-90 transition-transform animate-glow"
          >
            <Icon name={organ.icon} size={17} strokeWidth={2} />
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
            <div className="w-8 h-8 rounded-lg bg-mboa-pale flex items-center justify-center flex-shrink-0">
              <Icon name={organ.icon} size={16} strokeWidth={2} className="text-mboa-green" />
            </div>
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
              <div className="w-12 h-12 rounded-2xl bg-mboa-pale flex items-center justify-center flex-shrink-0">
                <Icon name={selected.icon} size={24} strokeWidth={2} className="text-mboa-green" />
              </div>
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
