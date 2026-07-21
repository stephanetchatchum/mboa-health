import { NavLink } from 'react-router-dom';

const TABS = [
  { to: '/home', label: 'Home', icon: '🏠' },
  { to: '/learn', label: 'Learn', icon: '📘' },
  { to: '/symptoms', label: 'Symptoms', icon: '🩺' },
  { to: '/expert', label: 'Expert', icon: '👨‍⚕️' },
  { to: '/profile', label: 'Profile', icon: '👤' },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-mboa-border">
      <div className="max-w-[430px] mx-auto flex justify-between px-2 pt-2 pb-[calc(env(safe-area-inset-bottom)+8px)]">
        {TABS.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            className={({ isActive }) =>
              `flex flex-col items-center flex-1 py-1 rounded-2xl text-xs font-medium transition-colors ${
                isActive ? 'text-mboa-green' : 'text-mboa-slate'
              }`
            }
          >
            <span className="text-xl leading-none mb-0.5">{tab.icon}</span>
            {tab.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
