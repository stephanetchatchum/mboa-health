import { NavLink } from 'react-router-dom';
import { Home, BookOpen, Stethoscope, MessageCircleHeart, CircleUserRound } from 'lucide-react';

const TABS = [
  { to: '/home', label: 'Home', Icon: Home },
  { to: '/learn', label: 'Learn', Icon: BookOpen },
  { to: '/symptoms', label: 'Symptoms', Icon: Stethoscope },
  { to: '/expert', label: 'Expert', Icon: MessageCircleHeart },
  { to: '/profile', label: 'Profile', Icon: CircleUserRound },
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
            {({ isActive }) => (
              <>
                <tab.Icon size={22} strokeWidth={isActive ? 2.4 : 1.8} className="mb-0.5" />
                {tab.label}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
