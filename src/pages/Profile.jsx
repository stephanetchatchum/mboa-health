import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Screen from '../components/Screen';
import { useApp } from '../context/AppContext';

function timeAgo(ts) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

const TIER_LABEL = { free: 'MBOA Free', pro: 'MBOA Pro', max: 'MBOA Max' };

export default function Profile() {
  const { state, setApiKey, updateUser, toggleDarkMode, logout } = useApp();
  const navigate = useNavigate();
  const [showApiInput, setShowApiInput] = useState(false);
  const [keyDraft, setKeyDraft] = useState(state.apiKey);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [editDraft, setEditDraft] = useState({
    name: state.user?.name || '',
    age: state.user?.age || '',
    country: state.user?.country || '',
  });
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2000);
    return () => clearTimeout(t);
  }, [toast]);

  const comingSoon = (label) => setToast(`${label} — coming soon 👀`);

  const saveProfile = () => {
    const initialsStr = (editDraft.name || 'Friend')
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    updateUser({ ...editDraft, avatarInitials: initialsStr || 'ME' });
    setShowEditProfile(false);
    setToast('Profile updated ✓');
  };

  const settings = [
    { label: 'Edit Profile', action: () => setShowEditProfile((s) => !s) },
    { label: 'Notification Preferences', action: () => comingSoon('Notification Preferences') },
    { label: 'Language', action: () => comingSoon('Language') },
    { label: 'API Key (Symptom Checker AI)', action: () => setShowApiInput((s) => !s) },
    { label: 'Achievements & Leaderboard', action: () => navigate('/achievements') },
    { label: `MBOA Pro & Plans (${TIER_LABEL[state.subscriptionTier] || 'MBOA Free'})`, action: () => navigate('/subscription') },
    { label: 'Privacy Policy', action: () => comingSoon('Privacy Policy') },
    { label: 'Terms of Service', action: () => comingSoon('Terms of Service') },
  ];

  return (
    <Screen>
      <div className="flex flex-col items-center text-center mb-6">
        <div className="w-20 h-20 rounded-full bg-mboa-green text-white flex items-center justify-center text-2xl font-bold mb-3">
          {state.user?.avatarInitials || 'ME'}
        </div>
        <h1 className="text-xl font-bold">{state.user?.name}</h1>
        <p className="text-mboa-slate text-sm">{state.user?.age} yrs · {state.user?.country}</p>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-6">
        <StatCard label="Total XP" value={state.xp} />
        <StatCard label="Lessons" value={state.completedLessons.length} />
        <StatCard label="Streak" value={state.streak} />
      </div>

      <h2 className="font-bold mb-3">Recent Activity</h2>
      <div className="flex flex-col gap-2 mb-6">
        {state.activity.slice(0, 5).map((a, i) => (
          <div key={i} className="card px-4 py-3 flex justify-between items-center text-sm">
            <span>{a.text}</span>
            <span className="text-xs text-mboa-slate flex-shrink-0 ml-2">{timeAgo(a.ts)}</span>
          </div>
        ))}
        {state.activity.length === 0 && <p className="text-sm text-mboa-slate">No activity yet — go complete a lesson!</p>}
      </div>

      <h2 className="font-bold mb-3">Settings</h2>
      <div className="card divide-y divide-mboa-border overflow-hidden mb-3">
        {settings.map((s) => (
          <button key={s.label} onClick={s.action} className="w-full flex justify-between items-center px-4 py-3.5 text-sm">
            <span>{s.label}</span>
            <span className="text-mboa-slate">›</span>
          </button>
        ))}
        <div className="w-full flex justify-between items-center px-4 py-3.5 text-sm">
          <span>Dark Mode</span>
          <button
            onClick={toggleDarkMode}
            className={`w-11 h-6 rounded-full transition-colors relative ${state.darkMode ? 'bg-mboa-green' : 'bg-mboa-border'}`}
          >
            <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${state.darkMode ? 'translate-x-5' : ''}`} />
          </button>
        </div>
      </div>

      {showEditProfile && (
        <div className="card p-4 mb-4 flex flex-col gap-3">
          <input
            placeholder="Full Name"
            value={editDraft.name}
            onChange={(e) => setEditDraft({ ...editDraft, name: e.target.value })}
            className="w-full border border-mboa-border rounded-2xl px-3 py-2 text-sm outline-none focus:border-mboa-green"
          />
          <div className="flex gap-3">
            <input
              placeholder="Age"
              type="number"
              value={editDraft.age}
              onChange={(e) => setEditDraft({ ...editDraft, age: e.target.value })}
              className="flex-1 border border-mboa-border rounded-2xl px-3 py-2 text-sm outline-none focus:border-mboa-green"
            />
            <input
              placeholder="Country"
              value={editDraft.country}
              onChange={(e) => setEditDraft({ ...editDraft, country: e.target.value })}
              className="flex-1 border border-mboa-border rounded-2xl px-3 py-2 text-sm outline-none focus:border-mboa-green"
            />
          </div>
          <button onClick={saveProfile} className="bg-mboa-green text-white text-sm font-semibold px-4 py-2 rounded-2xl">
            Save Changes
          </button>
        </div>
      )}

      {showApiInput && (
        <div className="card p-4 mb-4">
          <p className="text-xs text-mboa-slate mb-2">Optional: add your Anthropic API key to enable AI-powered symptom analysis. Stored locally on your device only.</p>
          <input
            type="password"
            placeholder="sk-ant-..."
            value={keyDraft}
            onChange={(e) => setKeyDraft(e.target.value)}
            className="w-full border border-mboa-border rounded-2xl px-3 py-2 text-sm outline-none focus:border-mboa-green mb-2"
          />
          <button onClick={() => setApiKey(keyDraft)} className="bg-mboa-green text-white text-sm font-semibold px-4 py-2 rounded-2xl">Save Key</button>
        </div>
      )}

      <button
        onClick={() => { logout(); navigate('/'); }}
        className="w-full text-center text-red-500 font-semibold py-3"
      >
        Log Out
      </button>

      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-mboa-charcoal text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-lg z-50">
          {toast}
        </div>
      )}
    </Screen>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="card p-3 text-center">
      <p className="text-lg font-bold text-mboa-green">{value}</p>
      <p className="text-[11px] text-mboa-slate">{label}</p>
    </div>
  );
}