import { useState } from 'react';
import { Footprints, Flame, Search, HeartPulse, HeartHandshake, BookOpen, Trophy } from 'lucide-react';
import Screen from '../components/Screen';
import { useApp, BADGES, getLevel } from '../context/AppContext';

const BADGE_ICONS = { Footprints, Flame, Search, HeartPulse, HeartHandshake, BookOpen, Trophy };

const LEADERBOARD_FAKE = [
  { name: 'Amara O.', flag: '🇳🇬', xp: 1240 },
  { name: 'Kwame A.', flag: '🇬🇭', xp: 980 },
  { name: 'Fatima B.', flag: '🇰🇪', xp: 870 },
  { name: 'Jean L.', flag: '🇨🇮', xp: 760 },
  { name: 'Chidinma E.', flag: '🇳🇬', xp: 690 },
  { name: 'Samuel M.', flag: '🇷🇼', xp: 610 },
  { name: 'Grace N.', flag: '🇺🇬', xp: 540 },
  { name: 'Tendai K.', flag: '🇿🇼', xp: 470 },
  { name: 'Aisha D.', flag: '🇸🇳', xp: 390 },
];

export default function Achievements() {
  const { state } = useApp();
  const [tapped, setTapped] = useState(null);
  const { current, next } = getLevel(state.xp);
  const progress = next ? Math.min(100, Math.round(((state.xp - current.min) / (next.min - current.min)) * 100)) : 100;

  const board = [...LEADERBOARD_FAKE, { name: state.user?.name || 'You', flag: '🌍', xp: state.xp, isMe: true }]
    .sort((a, b) => b.xp - a.xp)
    .slice(0, 10);

  return (
    <Screen>
      <h1 className="text-xl font-bold mb-4">Achievements</h1>

      <div className="card p-5 mb-6">
        <p className="text-xs text-mboa-slate uppercase tracking-wide font-semibold mb-1">Current Level</p>
        <p className="text-xl font-bold text-mboa-green mb-3">{current.name}</p>
        <div className="flex justify-between text-xs text-mboa-slate mb-1.5">
          <span>{state.xp} XP</span>
          <span>{next ? `${next.min} XP for ${next.name}` : 'Max level!'}</span>
        </div>
        <div className="w-full h-2 rounded-full bg-mboa-border overflow-hidden">
          <div className="h-full bg-mboa-green rounded-full transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <h2 className="font-bold mb-3">Badges</h2>
      <div className="grid grid-cols-3 gap-3 mb-8">
        {BADGES.map((badge) => {
          const earned = state.badges.includes(badge.id);
          const BadgeIcon = BADGE_ICONS[badge.icon];
          return (
            <button
              key={badge.id}
              onClick={() => setTapped(badge)}
              className={`card p-3 flex flex-col items-center text-center ${earned ? 'border-2 border-amber-400' : 'opacity-50'}`}
            >
              <div className={`w-11 h-11 rounded-full flex items-center justify-center mb-1.5 ${earned ? 'bg-amber-100' : 'bg-mboa-border'}`}>
                <BadgeIcon size={22} strokeWidth={2} className={earned ? 'text-amber-500' : 'text-mboa-slate'} />
              </div>
              <span className="text-[11px] font-semibold leading-tight">{badge.name}</span>
            </button>
          );
        })}
      </div>

      {tapped && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
          <div className="absolute inset-0 bg-black/40" onClick={() => setTapped(null)} />
          <div className="relative bg-white rounded-3xl p-6 text-center w-full animate-pop">
            <div className="w-16 h-16 rounded-full bg-mboa-pale flex items-center justify-center mx-auto">
              {(() => { const I = BADGE_ICONS[tapped.icon]; return <I size={32} strokeWidth={2} className="text-mboa-green" />; })()}
            </div>
            <h3 className="font-bold text-lg mt-2">{tapped.name}</h3>
            <p className="text-sm text-mboa-slate mt-1">{tapped.condition}</p>
            <button onClick={() => setTapped(null)} className="mt-4 bg-mboa-green text-white font-semibold px-6 py-2 rounded-2xl">Close</button>
          </div>
        </div>
      )}

      <h2 className="font-bold mb-3">Leaderboard</h2>
      <div className="flex flex-col gap-2">
        {board.map((u, i) => (
          <div key={u.name + i} className={`flex items-center gap-3 p-3 rounded-2xl ${u.isMe ? 'bg-mboa-pale' : 'card'}`}>
            <span className="w-6 text-center font-bold text-mboa-slate text-sm">{i + 1}</span>
            <div className="w-9 h-9 rounded-full bg-mboa-green text-white flex items-center justify-center text-xs font-bold">
              {u.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
            </div>
            <span className="flex-1 text-sm font-medium truncate">{u.name} {u.flag}</span>
            <span className="text-sm font-semibold text-mboa-green">{u.xp} XP</span>
          </div>
        ))}
      </div>
    </Screen>
  );
}
