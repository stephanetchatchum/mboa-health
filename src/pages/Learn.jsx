import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import Screen from '../components/Screen';
import Icon from '../components/Icon';
import { UNITS } from '../data/lessons';
import { useApp } from '../context/AppContext';

export default function Learn() {
  const { state } = useApp();
  const navigate = useNavigate();
  const allLessons = UNITS.flatMap((u) => u.lessons);

  const statusFor = (lessonId, index) => {
    if (state.completedLessons.includes(lessonId)) return 'completed';
    const firstIncomplete = allLessons.find((l) => !state.completedLessons.includes(l.id));
    if (firstIncomplete?.id === lessonId) return 'current';
    return 'locked';
  };

  return (
    <Screen>
      <h1 className="text-xl font-bold mb-1">Daily Lessons</h1>
      <p className="text-mboa-slate text-sm mb-6">{state.completedLessons.length} of {allLessons.length} lessons completed</p>

      {UNITS.map((unit) => (
        <div key={unit.id} className="mb-8">
          <h2 className="font-bold text-sm text-mboa-green mb-4 uppercase tracking-wide">{unit.title}</h2>
          <div className="flex flex-col items-center gap-4">
            {unit.lessons.map((lesson, idx) => {
              const status = statusFor(lesson.id, idx);
              return (
                <div key={lesson.id} className="flex flex-col items-center">
                  <button
                    disabled={status === 'locked'}
                    onClick={() => navigate(`/lesson/${lesson.id}`)}
                    className={`w-16 h-16 rounded-full flex items-center justify-center shadow-sm transition-transform active:scale-95 ${
                      status === 'completed'
                        ? 'bg-mboa-green text-white'
                        : status === 'current'
                        ? 'bg-mboa-green text-white animate-glow'
                        : 'bg-mboa-border text-mboa-slate'
                    }`}
                  >
                    {status === 'completed' ? <Check size={26} strokeWidth={2.5} /> : <Icon name={lesson.icon} size={24} strokeWidth={2} />}
                  </button>
                  <p className={`text-xs mt-1.5 font-medium ${status === 'locked' ? 'text-mboa-slate' : 'text-mboa-charcoal'}`}>{lesson.title}</p>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </Screen>
  );
}
