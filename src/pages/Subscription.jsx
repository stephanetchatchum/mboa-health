import { useNavigate } from 'react-router-dom';
import Screen from '../components/Screen';

const TIERS = [
  {
    name: 'MBOA Free',
    price: '$0',
    period: '',
    style: 'bg-white text-mboa-charcoal border border-mboa-border',
    features: ['3D Body Explorer (basic)', '5 lessons per day', 'Limited Symptom Checker', 'Basic illness library'],
    cta: 'Current Plan',
  },
  {
    name: 'MBOA Pro',
    price: '$3.99',
    period: '/month · $39.99/yr',
    style: 'bg-mboa-green text-white',
    badge: 'Most Popular',
    features: ['Everything in Free', 'Unlimited lessons', 'Full Symptom Checker with AI', 'Full illness library', 'Mental Health Zone', 'Ad-free experience'],
    cta: 'Upgrade to Pro',
    elevated: true,
  },
  {
    name: 'MBOA Max',
    price: '$10.99',
    period: '/month · $100.99/yr',
    style: 'bg-mboa-charcoal text-white',
    features: ['Everything in Pro', 'Unlimited Expert consultations', 'Downloadable lesson content', 'Priority support', 'Exclusive badges'],
    cta: 'Upgrade to Max',
  },
];

export default function Subscription() {
  const navigate = useNavigate();
  return (
    <Screen>
      <button onClick={() => navigate(-1)} className="text-mboa-slate mb-4">← Back</button>
      <h1 className="text-xl font-bold mb-1">Choose your plan</h1>
      <p className="text-mboa-slate text-sm mb-6">Unlock more of MBOA Health.</p>

      <div className="flex flex-col gap-4">
        {TIERS.map((tier) => (
          <div
            key={tier.name}
            className={`rounded-2xl p-5 relative ${tier.style} ${tier.elevated ? 'shadow-lg scale-[1.02]' : 'shadow-sm'}`}
          >
            {tier.badge && (
              <span className="absolute -top-3 right-5 bg-amber-400 text-mboa-charcoal text-[11px] font-bold px-3 py-1 rounded-full">{tier.badge}</span>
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
              className={`w-full font-semibold py-2.5 rounded-2xl text-sm ${
                tier.elevated ? 'bg-white text-mboa-green' : tier.name === 'MBOA Free' ? 'bg-mboa-bg text-mboa-charcoal' : 'bg-white/10 border border-white/30'
              }`}
            >
              {tier.cta}
            </button>
          </div>
        ))}
      </div>
    </Screen>
  );
}
