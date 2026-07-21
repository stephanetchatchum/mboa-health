import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeartPulse, Stethoscope, Flame, HeartHandshake, Camera } from 'lucide-react';
import { useApp } from '../context/AppContext';

const SLIDES = [
  { Icon: HeartPulse, title: 'Know Your Body', subtitle: 'Learn how every organ and system in your body works.' },
  { Icon: Stethoscope, title: 'Check Your Symptoms', subtitle: 'Describe how you feel and get instant AI-powered health guidance.' },
  { Icon: Flame, title: 'Stay Healthy Daily', subtitle: 'Build health habits with streaks, badges, and daily lessons just like Duolingo.' },
];

export default function Onboarding() {
  const [step, setStep] = useState(0); // 0,1,2 = slides, 3 = auth choice, 4 = signup, 5 = login
  const [mode, setMode] = useState('signup');
  const [form, setForm] = useState({ name: '', age: '', country: '', email: '', password: '' });
  const { completeOnboarding } = useApp();
  const navigate = useNavigate();

  const handleAuth = (e) => {
    e.preventDefault();
    const name = form.name || 'Friend';
    const initialsStr = name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    completeOnboarding({
      name,
      age: form.age || '—',
      country: form.country || '—',
      email: form.email,
      avatarInitials: initialsStr || 'ME',
    });
    navigate('/home');
  };

  if (step < 3) {
    const slide = SLIDES[step];
    return (
      <div className="app-shell flex flex-col justify-between px-6 py-10">
        <div className="flex justify-center gap-1.5 mt-2">
          {SLIDES.map((_, i) => (
            <div key={i} className={`h-1.5 rounded-full transition-all ${i === step ? 'w-8 bg-mboa-green' : 'w-4 bg-mboa-pale'}`} />
          ))}
        </div>
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="w-40 h-40 rounded-full bg-mboa-pale flex items-center justify-center mb-8 animate-pop">
            <slide.Icon size={64} strokeWidth={1.6} className="text-mboa-green" />
          </div>
          <h1 className="text-2xl font-bold text-mboa-charcoal mb-3">{slide.title}</h1>
          <p className="text-mboa-slate leading-relaxed max-w-xs">{slide.subtitle}</p>
        </div>
        <div className="flex items-center justify-between">
          <button
            onClick={() => setStep(3)}
            className="text-mboa-slate font-medium px-2 py-2"
          >
            Skip
          </button>
          <button
            onClick={() => setStep(step + 1)}
            className="bg-mboa-green text-white font-semibold px-8 py-3 rounded-2xl shadow-sm active:scale-95 transition-transform"
          >
            {step === 2 ? "Let's Go" : 'Next'}
          </button>
        </div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="app-shell flex flex-col items-center justify-center px-6 text-center gap-6">
        <div className="w-20 h-20 rounded-full bg-mboa-pale flex items-center justify-center mb-2">
          <HeartHandshake size={36} strokeWidth={1.8} className="text-mboa-green" />
        </div>
        <h1 className="text-2xl font-bold">Welcome to MBOA Health</h1>
        <p className="text-mboa-slate">Create an account to start your health journey.</p>
        <div className="w-full flex flex-col gap-3 mt-4">
          <button
            onClick={() => { setMode('signup'); setStep(4); }}
            className="bg-mboa-green text-white font-semibold py-3 rounded-2xl shadow-sm active:scale-95 transition-transform"
          >
            Create Account
          </button>
          <button
            onClick={() => { setMode('login'); setStep(4); }}
            className="bg-white border border-mboa-border text-mboa-charcoal font-semibold py-3 rounded-2xl active:scale-95 transition-transform"
          >
            Log In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell px-6 py-10">
      <h1 className="text-2xl font-bold mb-1">{mode === 'signup' ? 'Create Account' : 'Log In'}</h1>
      <p className="text-mboa-slate mb-6">{mode === 'signup' ? 'Start your health journey today.' : 'Welcome back!'}</p>

      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 rounded-full bg-mboa-pale flex items-center justify-center border-2 border-dashed border-mboa-green/40">
          <Camera size={28} strokeWidth={1.8} className="text-mboa-green" />
        </div>
      </div>

      <form onSubmit={handleAuth} className="flex flex-col gap-3">
        {mode === 'signup' && (
          <>
            <input
              required
              placeholder="Full Name"
              className="card px-4 py-3 border border-mboa-border outline-none focus:border-mboa-green"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <div className="flex gap-3">
              <input
                placeholder="Age"
                type="number"
                className="card px-4 py-3 border border-mboa-border outline-none focus:border-mboa-green flex-1"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
              />
              <input
                placeholder="Country"
                className="card px-4 py-3 border border-mboa-border outline-none focus:border-mboa-green flex-1"
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
              />
            </div>
          </>
        )}
        <input
          required
          type="email"
          placeholder="Email"
          className="card px-4 py-3 border border-mboa-border outline-none focus:border-mboa-green"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          required
          type="password"
          placeholder="Password"
          className="card px-4 py-3 border border-mboa-border outline-none focus:border-mboa-green"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button
          type="submit"
          className="bg-mboa-green text-white font-semibold py-3 rounded-2xl shadow-sm mt-3 active:scale-95 transition-transform"
        >
          {mode === 'signup' ? 'Create Account' : 'Log In'}
        </button>
      </form>

      <button
        onClick={() => setMode(mode === 'signup' ? 'login' : 'signup')}
        className="w-full text-center text-mboa-green font-medium mt-4"
      >
        {mode === 'signup' ? 'Already have an account? Log In' : "Don't have an account? Sign Up"}
      </button>
    </div>
  );
}
