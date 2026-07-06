import { useState, useEffect } from 'react';
import Screen from '../components/Screen';
import { useApp } from '../context/AppContext';
import { MENTAL_HEALTH_TIPS } from '../data/mentalHealthTips';

const MOODS = [
  { emoji: '😄', label: 'Great' },
  { emoji: '🙂', label: 'Good' },
  { emoji: '😐', label: 'Okay' },
  { emoji: '😔', label: 'Low' },
  { emoji: '😰', label: 'Anxious' },
];

const MOOD_MESSAGES = {
  Great: "That's wonderful to hear! Keep doing what's working for you. 🎉",
  Good: "Glad you're doing well today. Keep it up! 🙂",
  Okay: "An okay day is still a day you got through. Be gentle with yourself.",
  Low: "It's okay to have low days. Consider trying a breathing exercise below.",
  Anxious: "Anxiety can feel overwhelming. Try the 4-7-8 breathing exercise below to find calm.",
};

const AFFIRMATIONS = [
  'I am capable of handling whatever comes my way today.',
  'My feelings are valid, and I am allowed to feel them.',
  'I am growing every day, even when it does not feel like it.',
  'I deserve rest, kindness, and support.',
  'One hard moment does not define my whole story.',
];

export default function MentalHealth() {
  const { state, logMood, addJournalEntry, awardBadge } = useApp();
  const [mood, setMood] = useState(null);
  const [journalText, setJournalText] = useState('');
  const [affirmationIdx, setAffirmationIdx] = useState(0);
  const [breathPhase, setBreathPhase] = useState('Inhale');
  const [breathing, setBreathing] = useState(false);

  const tipIndex = new Date().getDate() % MENTAL_HEALTH_TIPS.length;

  useEffect(() => {
    if (!breathing) return;
    const sequence = [{ phase: 'Inhale', ms: 4000 }, { phase: 'Hold', ms: 7000 }, { phase: 'Exhale', ms: 8000 }];
    let i = 0;
    let timeoutId;
    setBreathPhase(sequence[0].phase);
    const scheduleNext = () => {
      timeoutId = setTimeout(() => {
        i = (i + 1) % sequence.length;
        setBreathPhase(sequence[i].phase);
        scheduleNext();
      }, sequence[i].ms);
    };
    scheduleNext();
    return () => clearTimeout(timeoutId);
  }, [breathing]);

  const selectMood = (label) => {
    setMood(label);
    logMood(label);
  };

  return (
    <Screen>
      <div className="rounded-3xl p-6 mb-5 text-white" style={{ background: 'linear-gradient(135deg, #2E7D52, #4a9d75)' }}>
        <h1 className="text-xl font-bold mb-1">You are not alone 💚</h1>
        <p className="text-sm opacity-90">Your mental health matters as much as your physical health.</p>
      </div>

      <h2 className="font-bold mb-3">How are you feeling today?</h2>
      <div className="flex justify-between mb-3">
        {MOODS.map((m) => (
          <button
            key={m.label}
            onClick={() => selectMood(m.label)}
            className={`flex flex-col items-center gap-1 p-2 rounded-2xl transition-colors ${mood === m.label ? 'bg-mboa-pale' : ''}`}
          >
            <span className="text-3xl">{m.emoji}</span>
            <span className="text-[11px] text-mboa-slate font-medium">{m.label}</span>
          </button>
        ))}
      </div>
      {mood && <p className="text-sm text-mboa-green-dark bg-mboa-pale rounded-2xl px-4 py-3 mb-6">{MOOD_MESSAGES[mood]}</p>}

      <div className="card p-4 mb-6">
        <p className="text-xs font-semibold text-mboa-green uppercase tracking-wide mb-2">Today's Mental Health Tip</p>
        <p className="text-sm text-mboa-charcoal leading-relaxed">{MENTAL_HEALTH_TIPS[tipIndex]}</p>
      </div>

      <h2 className="font-bold mb-3">Activities</h2>

      <div className="card p-4 mb-3">
        <p className="font-semibold text-sm mb-3">🌬️ Breathing Exercise (4-7-8)</p>
        <div className="flex flex-col items-center py-4">
          <div
            className="rounded-full bg-mboa-pale flex items-center justify-center text-mboa-green-dark font-semibold text-sm transition-all"
            style={{
              width: breathing ? (breathPhase === 'Exhale' ? 80 : 140) : 80,
              height: breathing ? (breathPhase === 'Exhale' ? 80 : 140) : 80,
              transitionDuration: breathPhase === 'Inhale' ? '4000ms' : breathPhase === 'Exhale' ? '8000ms' : '300ms',
            }}
          >
            {breathing ? breathPhase : 'Ready'}
          </div>
          <button
            onClick={() => setBreathing((b) => !b)}
            className="mt-4 bg-mboa-green text-white text-sm font-semibold px-6 py-2 rounded-2xl"
          >
            {breathing ? 'Stop' : 'Start Breathing'}
          </button>
        </div>
      </div>

      <div className="card p-4 mb-3">
        <p className="font-semibold text-sm mb-3">📓 Guided Journal</p>
        <p className="text-xs text-mboa-slate mb-2">What are you grateful for today?</p>
        <textarea
          rows={3}
          value={journalText}
          onChange={(e) => setJournalText(e.target.value)}
          placeholder="Write freely..."
          className="w-full border border-mboa-border rounded-2xl px-3 py-2 text-sm outline-none focus:border-mboa-green resize-none"
        />
        <button
          onClick={() => { if (journalText.trim()) { addJournalEntry(journalText); setJournalText(''); } }}
          className="mt-2 bg-mboa-green text-white text-sm font-semibold px-5 py-2 rounded-2xl"
        >
          Save Entry
        </button>
        {state.journalEntries.length > 0 && (
          <p className="text-xs text-mboa-slate mt-2">{state.journalEntries.length} entries saved</p>
        )}
      </div>

      <div className="card p-4 mb-6">
        <p className="font-semibold text-sm mb-3">✨ Positive Affirmations</p>
        <div className="bg-mboa-pale rounded-2xl p-4 text-center min-h-[80px] flex items-center justify-center">
          <p className="text-sm text-mboa-green-dark font-medium">{AFFIRMATIONS[affirmationIdx]}</p>
        </div>
        <button
          onClick={() => { setAffirmationIdx((i) => (i + 1) % AFFIRMATIONS.length); awardBadge('mental_champion'); }}
          className="mt-3 w-full text-mboa-green font-semibold text-sm py-2"
        >
          Next affirmation →
        </button>
      </div>

      <div className="bg-red-500 text-white rounded-2xl p-4 flex items-center justify-between">
        <p className="text-sm font-medium pr-3">Feeling overwhelmed? You are not alone — reach out now 💚</p>
        <a href="tel:112" className="bg-white text-red-500 font-bold text-sm px-4 py-2 rounded-2xl flex-shrink-0">Call</a>
      </div>
    </Screen>
  );
}