import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Screen from '../components/Screen';
import { useApp } from '../context/AppContext';
import { aiSymptomCheck } from '../utils/symptomChecker';

const SYMPTOM_PILLS = ['Headache', 'Fever', 'Chest Pain', 'Nausea', 'Fatigue', 'Cough', 'Stomach Pain', 'Dizziness', 'Sore Throat', 'Rash', 'Shortness of Breath', 'Joint Pain'];

const RISK_COLORS = { Low: 'bg-green-100 text-green-700', Medium: 'bg-amber-100 text-amber-700', High: 'bg-red-100 text-red-700' };

export default function SymptomChecker() {
  const [text, setText] = useState('');
  const [selectedPills, setSelectedPills] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const { state, incrementSymptomCheck } = useApp();
  const navigate = useNavigate();

  const togglePill = (pill) => {
    if (selectedPills.includes(pill)) {
      setSelectedPills(selectedPills.filter((p) => p !== pill));
      setText(text.replace(pill, '').replace(/,\s*,/g, ',').trim());
    } else {
      setSelectedPills([...selectedPills, pill]);
      setText((t) => (t ? `${t}, ${pill}` : pill));
    }
  };

  const analyse = async () => {
    if (!text.trim()) return;
    setLoading(true);
    const res = await aiSymptomCheck(text, state.apiKey);
    setResult(res);
    setLoading(false);
    incrementSymptomCheck();
  };

  return (
    <Screen>
      <h1 className="text-xl font-bold mb-1">What are you feeling?</h1>
      <p className="text-mboa-slate text-sm mb-4">Describe your symptoms and we will guide you.</p>

      <textarea
        rows={4}
        placeholder="I have a headache and feel very tired..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full card px-4 py-3 border border-mboa-border outline-none focus:border-mboa-green mb-4 resize-none"
      />

      <div className="flex flex-wrap gap-2 mb-5">
        {SYMPTOM_PILLS.map((pill) => (
          <button
            key={pill}
            onClick={() => togglePill(pill)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              selectedPills.includes(pill) ? 'bg-mboa-green text-white border-mboa-green' : 'bg-white text-mboa-slate border-mboa-border'
            }`}
          >
            {pill}
          </button>
        ))}
      </div>

      <button
        onClick={analyse}
        disabled={!text.trim() || loading}
        className="w-full bg-mboa-green text-white font-semibold py-3 rounded-2xl active:scale-95 transition-transform disabled:opacity-40 mb-6"
      >
        {loading ? 'Analysing...' : 'Analyse Symptoms'}
      </button>

      {result && (
        <div className="card p-5 animate-pop">
          <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-3 ${RISK_COLORS[result.risk] || RISK_COLORS.Low}`}>
            Risk level: {result.risk}
          </span>
          <p className="text-sm text-mboa-charcoal leading-relaxed mb-4">{result.explanation}</p>
          <h3 className="font-semibold text-sm mb-2">Self-Care Steps</h3>
          <ul className="mb-4 space-y-1.5">
            {result.tips?.map((tip) => (
              <li key={tip} className="flex items-start gap-2 text-sm text-mboa-slate">
                <span className="text-mboa-green mt-0.5">✓</span>{tip}
              </li>
            ))}
          </ul>
          <p className="text-xs text-mboa-slate italic mb-4">{result.disclaimer || "I'm not a doctor — this is for education only."}</p>
          <div className="flex gap-3">
            <button onClick={() => navigate('/illnesses')} className="flex-1 bg-mboa-pale text-mboa-green-dark font-semibold py-2.5 rounded-2xl text-sm">
              Learn More
            </button>
            <button onClick={() => navigate('/expert')} className="flex-1 bg-mboa-green text-white font-semibold py-2.5 rounded-2xl text-sm">
              Talk to a Doctor
            </button>
          </div>
        </div>
      )}

      {!state.apiKey && (
        <p className="text-xs text-mboa-slate text-center mt-4">
          Using rule-based guidance. Add an API key in Profile → Settings for AI-powered analysis.
        </p>
      )}
    </Screen>
  );
}
