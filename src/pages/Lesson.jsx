import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { X, Lightbulb, PartyPopper, CircleCheckBig } from 'lucide-react';
import Screen from '../components/Screen';
import Icon from '../components/Icon';
import { getLessonContent } from '../data/lessons';
import { useApp } from '../context/AppContext';

const TOTAL_STEPS = 5;

export default function Lesson() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { completeLesson } = useApp();
  const content = getLessonContent(id);
  const [step, setStep] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [blankAnswer, setBlankAnswer] = useState(null);

  const next = () => setStep((s) => Math.min(s + 1, TOTAL_STEPS));

  if (step === TOTAL_STEPS) {
    completeLesson(id, 10);
    return (
      <Screen>
        <div className="flex flex-col items-center text-center pt-10">
          <div className="w-24 h-24 rounded-full bg-mboa-pale flex items-center justify-center mb-4 animate-pop">
            <PartyPopper size={44} strokeWidth={1.8} className="text-mboa-green" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Lesson Complete!</h1>
          <p className="text-mboa-slate mb-6">You earned 10 XP for finishing "{content.title}".</p>
          <div className="card p-4 w-full mb-6">
            <p className="text-3xl font-bold text-mboa-green">+10 XP</p>
          </div>
          <button
            onClick={() => navigate('/learn')}
            className="w-full bg-mboa-green text-white font-semibold py-3 rounded-2xl active:scale-95 transition-transform"
          >
            Back to Lessons
          </button>
        </div>
      </Screen>
    );
  }

  return (
    <Screen>
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate(-1)} className="text-mboa-slate">
          <X size={20} strokeWidth={2} />
        </button>
        <div className="flex-1 h-2 bg-mboa-border rounded-full overflow-hidden">
          <div className="h-full bg-mboa-green rounded-full transition-all" style={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }} />
        </div>
      </div>

      {step === 0 && (
        <div className="text-center pt-6">
          <div className="w-20 h-20 rounded-full bg-mboa-pale flex items-center justify-center mx-auto mb-4">
            <Icon name={content.icon} size={38} strokeWidth={1.8} className="text-mboa-green" />
          </div>
          <h1 className="text-2xl font-bold mb-3">{content.title}</h1>
          <p className="text-mboa-slate leading-relaxed">{content.intro}</p>
        </div>
      )}

      {step === 1 && (
        <div className="card p-5 mt-4 bg-mboa-pale">
          <p className="text-sm font-semibold text-mboa-green-dark mb-2 flex items-center gap-1.5">
            <Lightbulb size={16} strokeWidth={2} /> Did you know?
          </p>
          <p className="text-mboa-charcoal leading-relaxed">{content.didYouKnow}</p>
        </div>
      )}

      {step === 2 && (
        <QuizStep quiz={content.quiz} answer={quizAnswer} setAnswer={setQuizAnswer} />
      )}

      {step === 3 && (
        <FillBlankStep data={content.fillBlank} answer={blankAnswer} setAnswer={setBlankAnswer} />
      )}

      {step === 4 && (
        <div className="text-center pt-6">
          <div className="w-20 h-20 rounded-full bg-mboa-pale flex items-center justify-center mx-auto mb-4">
            <CircleCheckBig size={38} strokeWidth={1.8} className="text-mboa-green" />
          </div>
          <h1 className="text-2xl font-bold mb-3">Great work!</h1>
          <p className="text-mboa-slate leading-relaxed mb-4">You've completed all the steps for this lesson.</p>
          <div className="card p-4 inline-block px-8">
            <p className="text-2xl font-bold text-mboa-green">+10 XP</p>
          </div>
        </div>
      )}

      <button
        onClick={next}
        disabled={(step === 2 && quizAnswer === null) || (step === 3 && blankAnswer === null)}
        className="w-full bg-mboa-green text-white font-semibold py-3 rounded-2xl mt-8 active:scale-95 transition-transform disabled:opacity-40"
      >
        {step === TOTAL_STEPS - 1 ? 'Finish' : 'Continue'}
      </button>
    </Screen>
  );
}

function QuizStep({ quiz, answer, setAnswer }) {
  return (
    <div>
      <p className="font-bold text-lg mb-4">{quiz.question}</p>
      <div className="flex flex-col gap-2">
        {quiz.options.map((opt, i) => (
          <button
            key={opt}
            disabled={answer !== null}
            onClick={() => setAnswer(i)}
            className={`text-left px-4 py-3 rounded-2xl border-2 font-medium text-sm transition-all ${
              answer === null
                ? 'border-mboa-border bg-white'
                : i === quiz.correctIndex
                ? 'border-mboa-green bg-mboa-pale animate-pop'
                : i === answer
                ? 'border-red-300 bg-red-50 animate-shake'
                : 'border-mboa-border bg-white opacity-40'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

function FillBlankStep({ data, answer, setAnswer }) {
  return (
    <div>
      <p className="font-bold text-lg mb-1">Fill in the blank</p>
      <p className="text-mboa-slate mb-5">{data.sentence}</p>
      <div className="flex gap-2 flex-wrap">
        {data.options.map((opt) => (
          <button
            key={opt}
            onClick={() => setAnswer(opt)}
            className={`px-4 py-2 rounded-2xl border-2 font-medium text-sm ${
              answer === opt ? (opt === data.answer ? 'border-mboa-green bg-mboa-pale' : 'border-red-300 bg-red-50 animate-shake') : 'border-mboa-border bg-white'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
