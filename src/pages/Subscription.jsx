import { useNavigate } from 'react-router-dom';
import Screen from '../components/Screen';
import { useApp } from '../context/AppContext';

const TIERS = [
  {
    key: 'free',
    name: 'MBOA Free',
    price: '$0',
    period: '',
    style: 'bg-white text-mboa-charcoal border border-mboa-border',
    features: ['3D Body Explorer (basic)', '5 lessons per day', 'Limited Symptom Checker', 'Basic illness library'],
  },
  {
    key: 'pro',
    name: 'MBOA Pro',
    price: '$3.99',
    period: '/month · $39.99/yr',
    style: 'bg-mboa-green text-white',
    badge: 'Most Popular',
    features: ['Everything in Free', 'Unlimited lessons', 'Full Symptom Checker with AI', 'Full illness library', 'Mental Health Zone', 'Ad-free experience'],
    elevated: true,
  },
  {
    key: 'max',
    name: 'MBOA Max',
    price: '$10.99',
    period: '/month · $100.99/yr',
    style: 'bg-mboa-charcoal text-white',
    features: ['Everything in Pro', 'Unlimited Expert consultations', 'Downloadable lesson content', 'Priority support', 'Exclusive badges'],
  },
];

export default function Subscription() {
  const navigate = useNavigate();
  const { state, setSubscriptionTier } = useApp();
  const currentTier = state.subscriptionTier || 'free';

  return (
    <Screen>
      <button onClick={() => navigate(-1)} className="text-mboa-slate mb-4">← Back</button>
      <h1 className="text-xl font-bold mb-1">Choose your plan</h1>
      <p className="text-mboa-slate text-sm mb-6">Unlock more of MBOA Health.</p>

      <div className="flex flex-col gap-4">
        {TIERS.map((tier) => {
          const isCurrent = tier.key === currentTier;
          return (
            <div
              key={tier.name}
              className={`rounded-2xl p-5 relative ${tier.style} ${tier.elevated ? 'shadow-lg scale-[1.02]' : 'shadow-sm'} ${isCurrent ? 'ring-2 ring-offset-2 ring-mboa-green' : ''}`}
            >
              {tier.badge && !isCurrent && (
                <span className="absolute -top-3 right-5 bg-amber-400 text-mboa-charcoal text-[11px] font-bold px-3 py-1 rounded-full">{tier.badge}</span>
              )}
              {isCurrent && (
                <span className="absolute -top-3 right-5 bg-white text-mboa-green text-[11px] font-bold px-3 py-1 rounded-full shadow-sm">Your Plan</span>
              )}
              <p className="font-bold text-lg mb-1">{tier.name}</p>
              <p className="text-2xl font-bold mb-1">{tier.price}<span className="text-sm font-normal opacity-80"> {tier.period}</span></p>
              <ul className="mt-3 mb-4 space-y-1.5 text-sm">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-0.5">✓</span><span>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                disabled={isCurrent}
                onClick={() => setSubscriptionTier(tier.key)}
                className={`w-full font-semibold py-2.5 rounded-2xl text-sm transition-opacity ${
                  isCurrent
                    ? 'bg-black/10 cursor-default'
                    : tier.elevated
                    ? 'bg-white text-mboa-green active:scale-95'
                    : tier.name === 'MBOA Free'
                    ? 'bg-mboa-bg text-mboa-charcoal active:scale-95'
                    : 'bg-white/10 border border-white/30 active:scale-95'
                }`}
              >
                {isCurrent ? 'Current Plan' : tier.key === 'free' ? 'Downgrade to Free' : `Upgrade to ${tier.name.replace('MBOA ', '')}`}
              </button>
            </div>
          );
        })}
      </div>

      <p className="text-center text-xs text-mboa-slate mt-6">
        No payment backend yet — this simulates a plan switch locally, same pattern as the rest of the MVP.
      </p>
    </Screen>
  );
}