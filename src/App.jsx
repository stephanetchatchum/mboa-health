import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useApp } from './context/AppContext';
import BottomNav from './components/BottomNav';

import Onboarding from './pages/Onboarding';
import Home from './pages/Home';
import BodyExplorer from './pages/BodyExplorer';
import IllnessLibrary from './pages/IllnessLibrary';
import IllnessDetail from './pages/IllnessDetail';
import Learn from './pages/Learn';
import Lesson from './pages/Lesson';
import SymptomChecker from './pages/SymptomChecker';
import Expert from './pages/Expert';
import ExpertChat from './pages/ExpertChat';
import MentalHealth from './pages/MentalHealth';
import Achievements from './pages/Achievements';
import Profile from './pages/Profile';
import Subscription from './pages/Subscription';

const NAV_ROUTES = ['/home', '/learn', '/symptoms', '/expert', '/profile'];

function RequireOnboarding({ children }) {
  const { state } = useApp();
  if (!state.onboarded) return <Navigate to="/" replace />;
  return children;
}

function RedirectIfOnboarded({ children }) {
  const { state } = useApp();
  if (state.onboarded) return <Navigate to="/home" replace />;
  return children;
}

export default function App() {
  const location = useLocation();
  const showNav = NAV_ROUTES.includes(location.pathname);

  return (
    <>
      <Routes>
        <Route path="/" element={<RedirectIfOnboarded><Onboarding /></RedirectIfOnboarded>} />
        <Route path="/home" element={<RequireOnboarding><Home /></RequireOnboarding>} />
        <Route path="/body-explorer" element={<RequireOnboarding><BodyExplorer /></RequireOnboarding>} />
        <Route path="/illnesses" element={<RequireOnboarding><IllnessLibrary /></RequireOnboarding>} />
        <Route path="/illnesses/:id" element={<RequireOnboarding><IllnessDetail /></RequireOnboarding>} />
        <Route path="/learn" element={<RequireOnboarding><Learn /></RequireOnboarding>} />
        <Route path="/lesson/:id" element={<RequireOnboarding><Lesson /></RequireOnboarding>} />
        <Route path="/symptoms" element={<RequireOnboarding><SymptomChecker /></RequireOnboarding>} />
        <Route path="/expert" element={<RequireOnboarding><Expert /></RequireOnboarding>} />
        <Route path="/expert/:id" element={<RequireOnboarding><ExpertChat /></RequireOnboarding>} />
        <Route path="/mental-health" element={<RequireOnboarding><MentalHealth /></RequireOnboarding>} />
        <Route path="/achievements" element={<RequireOnboarding><Achievements /></RequireOnboarding>} />
        <Route path="/profile" element={<RequireOnboarding><Profile /></RequireOnboarding>} />
        <Route path="/subscription" element={<RequireOnboarding><Subscription /></RequireOnboarding>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {showNav && <BottomNav />}
    </>
  );
}