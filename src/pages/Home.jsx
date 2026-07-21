import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Flame } from 'lucide-react';
import { useApp, getLevel } from '../context/AppContext';
import Screen from '../components/Screen';
import Icon from '../components/Icon';
import { UNITS } from '../data/lessons';

const FEATURES = [
  { to: '/body-explorer', icon: 'HeartPulse', title: '3D Body Explorer', desc: 'Explore how your organs work' },
  { to: '/illnesses', icon: 'BookOpen', title: 'World Illness Library', desc: 'Learn about diseases' },
  { to: '/symptoms', icon: 'Stethoscope', title: 'AI Symptom Checker', desc: 'Get instant guidance' },
  { to: '/learn', icon: 'BookOpen', title: 'Daily Lessons', desc: 'Build your streak' },
  { to: '/mental-health', icon: 'HeartHandshake', title: 'Mental Health Zone', desc: 'You are not alone' },
  { to: '/expert', icon: 'MessageCircleHeart', title: 'Ask a Health Expert', desc: 'Chat with real doctors' },
];

const DAILY_QUIZ = {
  question: 'Which of these helps prevent malaria?',
  options: ['Sleeping under a mosquito net', 'Eating more sugar', 'Avoiding water entirely'],
  correct: 0,
};

function streakMessage(streak) {
  if (streak === 0) return 'Start a lesson today to begin your streak!';
  if (streak < 3) return "Great start — keep the momentum going!";
  if (streak < 7) return "You're on fire this week!";
  return "Incredible consistency — you're a true Health Champion!";
}

export default function Home() {
  const { state, addXP } = useApp();
  const navigate = useNavigate();
  const { current } = getLevel(state.xp);

  const allLessons = UNITS.flatMap((u) => u.lessons);
  const nextLesson = allLessons.find((l) => !state.completedLessons.includes(l.id)) || allLessons[0];
  const progressPct = Math.round((state.completedLessons.length / allLessons.length) * 100);

  const [answered, setAnswered] = useState(null);

  return (
    <Screen>
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-mboa-slate text-sm">Good day,</p>
          <h1 className="text-xl font-bold">{state.user?.name?.split(' ')[0] || 'Friend'}</h1>
        </div>
        <button className="w-10 h-10 rounded-full bg-white card flex items-center justify-center text-mboa-charcoal">
          <Bell size={19} strokeWidth={1.8} />
        </button>
      </div>

      <div className="card bg-mboa-green text-white p-5 mb-5">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
            <Flame size={24} strokeWidth={2} className="text-white" />
          </div>
          <div>
            <p className="text-2xl font-bold leading-none">{state.streak} day streak</p>
            <p className="text-sm opacity-90">{state.xp} XP · {current.name}</p>
          </div>
        </div>
        <p className="text-sm opacity-95 mt-2">{streakMessage(state.streak)}</p>
      </div>

      <h2 className="font-bold text-lg mb-3">Explore</h2>
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 mb-6 -mx-4 px-4">
        {FEATURES.map((f) => (
          <button
            key={f.to}
            onClick={() => navigate(f.to)}
            className="card min-w-[150px] p-4 text-left flex-shrink-0 active:scale-95 transition-transform"
          >
            <div className="w-10 h-10 rounded-xl bg-mboa-pale flex items-center justify-center mb-2">
              <Icon name={f.icon} size={20} strokeWidth={2} className="text-mboa-green" />
            </div>
            <p className="font-semibold text-sm leading-tight mb-1">{f.title}</p>
            <p className="text-xs text-mboa-slate leading-tight">{f.desc}</p>
          </button>
        ))}
      </div>

      <h2 className="font-bold text-lg mb-3">Continue Learning</h2>
      <button
        onClick={() => navigate(`/lesson/${nextLesson.id}`)}
        className="card w-full p-4 mb-6 text-left active:scale-95 transition-transform"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-2xl bg-mboa-pale flex items-center justify-center">
            <Icon name={nextLesson.icon} size={22} strokeWidth={2} className="text-mboa-green" />
          </div>
          <div>
            <p className="font-semibold">{nextLesson.title}</p>
            <p className="text-xs text-mboa-slate">{state.completedLessons.length}/{allLessons.length} lessons complete</p>
          </div>
        </div>
        <div className="w-full h-2 rounded-full bg-mboa-border overflow-hidden">
          <div className="h-full bg-mboa-green rounded-full transition-all" style={{ width: `${progressPct}%` }} />
        </div>
      </button>

      <h2 className="font-bold text-lg mb-3">Daily Challenge</h2>
      <div className="card w-full p-4 mb-4">
        <p className="font-semibold mb-3">{DAILY_QUIZ.question}</p>
        <div className="flex flex-col gap-2">
          {DAILY_QUIZ.options.map((opt, i) => (
            <button
              key={opt}
              disabled={answered !== null}
              onClick={() => {
                setAnswered(i);
                if (i === DAILY_QUIZ.correct) addXP(5);
              }}
              className={`text-left px-4 py-2.5 rounded-2xl border text-sm font-medium transition-colors ${
                answered === null
                  ? 'border-mboa-border bg-white'
                  : i === DAILY_QUIZ.correct
                  ? 'border-mboa-green bg-mboa-pale'
                  : i === answered
                  ? 'border-red-300 bg-red-50'
                  : 'border-mboa-border bg-white opacity-50'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        {answered !== null && (
          <p className={`text-sm mt-3 font-medium ${answered === DAILY_QUIZ.correct ? 'text-mboa-green' : 'text-red-500'}`}>
            {answered === DAILY_QUIZ.correct ? 'Correct! +5 XP' : 'Not quite — sleeping under a treated net is the best prevention.'}
          </p>
        )}
      </div>
    </Screen>
  );
}

