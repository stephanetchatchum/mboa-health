import {
  Heart, Wind, Brain, Utensils, Bone, Bug, Droplets, Droplet, Syringe, Gauge,
  Stethoscope, TriangleAlert, MessageCircleHeart, HeartHandshake, Salad,
  PersonStanding, HeartPulse, Flame, Footprints, Search, BookOpen, Trophy,
  Bell, PartyPopper, Sparkles, X, ArrowLeft, ArrowRight, Send, Check,
  CircleCheckBig, Camera, ShieldAlert, Phone, Lightbulb, Eye, Filter, Hand,
  CloudRain, Waves, Bandage, Thermometer, Dna, Zap, Laugh, Smile, Meh, Frown,
  NotebookPen,
} from 'lucide-react';

export const ICONS = {
  Heart, Wind, Brain, Utensils, Bone, Bug, Droplets, Droplet, Syringe, Gauge,
  Stethoscope, TriangleAlert, MessageCircleHeart, HeartHandshake, Salad,
  PersonStanding, HeartPulse, Flame, Footprints, Search, BookOpen, Trophy,
  Bell, PartyPopper, Sparkles, X, ArrowLeft, ArrowRight, Send, Check,
  CircleCheckBig, Camera, ShieldAlert, Phone, Lightbulb, Eye, Filter, Hand,
  CloudRain, Waves, Bandage, Thermometer, Dna, Zap, Laugh, Smile, Meh, Frown,
  NotebookPen,
};

// Render a lucide icon by string name — falls back to HeartPulse so a
// missing mapping never crashes the app, just looks slightly generic.
export default function Icon({ name, size = 20, strokeWidth = 2, className = '' }) {
  const Cmp = ICONS[name] || HeartPulse;
  return <Cmp size={size} strokeWidth={strokeWidth} className={className} />;
}
