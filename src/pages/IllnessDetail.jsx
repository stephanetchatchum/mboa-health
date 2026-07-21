import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Screen from '../components/Screen';
import Icon from '../components/Icon';
import { ILLNESSES, DIFFICULTY_COLORS } from '../data/illnesses';
import { fetchWikiSummary } from '../utils/wikipedia';
import { useApp } from '../context/AppContext';

const STRUCTURED_INFO = {
  malaria: { causes: 'Bite from an infected Anopheles mosquito carrying the Plasmodium parasite.', symptoms: ['High fever and chills', 'Headache', 'Sweating', 'Muscle pain', 'Fatigue'], prevention: 'Sleep under treated mosquito nets, use repellent, clear stagnant water.', treatment: 'Antimalarial medication prescribed after a confirmed test.', risk: 'Medium' },
  typhoid: { causes: 'Infection with Salmonella typhi bacteria from contaminated food or water.', symptoms: ['Prolonged fever', 'Weakness', 'Stomach pain', 'Headache', 'Loss of appetite'], prevention: 'Drink clean water, wash hands, get vaccinated where available.', treatment: 'Antibiotics prescribed by a doctor.', risk: 'Medium' },
};

function genericInfo(illness) {
  return STRUCTURED_INFO[illness.id] || {
    causes: `Varies — commonly linked to ${illness.category.toLowerCase()} factors. See the summary above for details.`,
    symptoms: ['Fatigue', 'Discomfort in the affected area', 'Changes in appetite or energy', 'Symptoms specific to the condition'],
    prevention: 'Maintain good hygiene, a balanced diet, regular checkups, and follow local health guidance.',
    treatment: 'Consult a licensed doctor for a proper diagnosis and treatment plan.',
    risk: illness.difficulty === 'Advanced' ? 'High' : illness.difficulty === 'Intermediate' ? 'Medium' : 'Low',
  };
}

const RISK_COLORS = { Low: 'bg-green-100 text-green-700', Medium: 'bg-amber-100 text-amber-700', High: 'bg-red-100 text-red-700' };

export default function IllnessDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const illness = ILLNESSES.find((i) => i.id === id);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quizOpen, setQuizOpen] = useState(false);
  const { markIllnessRead } = useApp();

  useEffect(() => {
    if (!illness) return;
    markIllnessRead(illness.id);
    setLoading(true);
    fetchWikiSummary(illness.wiki).then((res) => {
      setSummary(res);
      setLoading(false);
    });
  }, [illness]);

  if (!illness) return <Screen><p>Illness not found.</p></Screen>;
  const info = genericInfo(illness);

  return (
    <Screen>
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-mboa-slate mb-4 text-sm font-medium">
        <ArrowLeft size={16} strokeWidth={2} /> Back
      </button>

      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 rounded-2xl bg-mboa-pale flex items-center justify-center flex-shrink-0">
          <Icon name={illness.icon} size={24} strokeWidth={2} className="text-mboa-green" />
        </div>
        <div>
          <h1 className="text-xl font-bold">{illness.name}</h1>
          <div className="flex gap-1.5 mt-1">
            <span className="text-[10px] bg-mboa-bg text-mboa-slate px-2 py-0.5 rounded-full font-medium">{illness.category}</span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${DIFFICULTY_COLORS[illness.difficulty]}`}>{illness.difficulty}</span>
          </div>
        </div>
      </div>

      <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4 ${RISK_COLORS[info.risk]}`}>
        Risk level: {info.risk}
      </span>

      {loading ? (
        <div className="py-6 flex justify-center">
          <div className="w-7 h-7 border-3 border-mboa-pale border-t-mboa-green rounded-full animate-spin" />
        </div>
      ) : (
        <p className="text-mboa-slate text-sm leading-relaxed mb-5">{summary?.extract || illness.blurb}</p>
      )}

      <Section title="Causes" text={info.causes} />
      <Section title="Symptoms" list={info.symptoms} />
      <Section title="Prevention" text={info.prevention} />
      <Section title="Treatment" text={info.treatment} />

      <button
        onClick={() => setQuizOpen(true)}
        className="w-full bg-mboa-green text-white font-semibold py-3 rounded-2xl mt-4 active:scale-95 transition-transform"
      >
        Start Quiz on This Illness
      </button>

      {quizOpen && <QuizModal illness={illness} onClose={() => setQuizOpen(false)} />}
    </Screen>
  );
}

function Section({ title, text, list }) {
  return (
    <div className="mb-5">
      <h3 className="font-semibold mb-2">{title}</h3>
      {list ? (
        <ul className="list-disc list-inside text-sm text-mboa-slate space-y-1">
          {list.map((l) => <li key={l}>{l}</li>)}
        </ul>
      ) : (
        <p className="text-sm text-mboa-slate leading-relaxed">{text}</p>
      )}
    </div>
  );
}

function QuizModal({ illness, onClose }) {
  const { addXP } = useApp();
  const [answered, setAnswered] = useState(null);
  const correct = 0;
  const options = [
    `Learning about ${illness.name} helps with early recognition and prevention`,
    `${illness.name} only affects animals`,
    `${illness.name} cannot be prevented in any way`,
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full bg-white rounded-3xl p-6 animate-pop">
        <p className="font-semibold mb-4">Which statement about {illness.name} is true?</p>
        <div className="flex flex-col gap-2 mb-4">
          {options.map((opt, i) => (
            <button
              key={opt}
              disabled={answered !== null}
              onClick={() => {
                setAnswered(i);
                if (i === correct) addXP(5);
              }}
              className={`text-left px-4 py-2.5 rounded-2xl border text-sm font-medium ${
                answered === null ? 'border-mboa-border' : i === correct ? 'border-mboa-green bg-mboa-pale animate-pop' : i === answered ? 'border-red-300 bg-red-50 animate-shake' : 'border-mboa-border opacity-50'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        {answered !== null && (
          <button onClick={onClose} className="w-full bg-mboa-green text-white font-semibold py-3 rounded-2xl">
            {answered === correct ? 'Nice! +5 XP' : 'Close'}
          </button>
        )}
      </div>
    </div>
  );
}
