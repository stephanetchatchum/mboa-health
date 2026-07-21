export const UNITS = [
  {
    id: 'unit1',
    title: 'Unit 1 · Your Body Basics',
    lessons: [
      { id: 'body_heart', title: 'Heart', icon: 'Heart' },
      { id: 'body_lungs', title: 'Lungs', icon: 'Wind' },
      { id: 'body_brain', title: 'Brain', icon: 'Brain' },
      { id: 'body_digestive', title: 'Digestive System', icon: 'Utensils' },
      { id: 'body_skeleton', title: 'Skeleton', icon: 'Bone' },
    ],
  },
  {
    id: 'unit2',
    title: 'Unit 2 · Common Illnesses',
    lessons: [
      { id: 'ill_malaria', title: 'Malaria', icon: 'Bug' },
      { id: 'ill_typhoid', title: 'Typhoid', icon: 'Droplets' },
      { id: 'ill_diabetes', title: 'Diabetes', icon: 'Syringe' },
      { id: 'ill_hypertension', title: 'Hypertension', icon: 'Gauge' },
      { id: 'ill_tb', title: 'Tuberculosis', icon: 'Wind' },
    ],
  },
  {
    id: 'unit3',
    title: 'Unit 3 · Symptoms & When to Seek Help',
    lessons: [
      { id: 'sym_recognizing', title: 'Recognizing Symptoms', icon: 'Stethoscope' },
      { id: 'sym_emergency', title: 'Emergency Signs', icon: 'TriangleAlert' },
      { id: 'sym_seeking', title: 'When to See a Doctor', icon: 'MessageCircleHeart' },
    ],
  },
  {
    id: 'unit4',
    title: 'Unit 4 · Mental Health & Emotional Wellbeing',
    lessons: [
      { id: 'mh_basics', title: 'Understanding Emotions', icon: 'Brain' },
      { id: 'mh_stress', title: 'Managing Stress', icon: 'Wind' },
      { id: 'mh_support', title: 'Asking for Support', icon: 'HeartHandshake' },
    ],
  },
  {
    id: 'unit5',
    title: 'Unit 5 · Nutrition & Healthy Living',
    lessons: [
      { id: 'nu_basics', title: 'Balanced Diet', icon: 'Salad' },
      { id: 'nu_hydration', title: 'Hydration', icon: 'Droplets' },
      { id: 'nu_exercise', title: 'Staying Active', icon: 'PersonStanding' },
    ],
  },
];

// Generic lesson content generator — in production each lesson would have bespoke content.
export function getLessonContent(lessonId) {
  const all = UNITS.flatMap((u) => u.lessons);
  const lesson = all.find((l) => l.id === lessonId) || { title: 'Health Basics', icon: 'HeartPulse' };
  return {
    title: lesson.title,
    icon: lesson.icon,
    intro: `Let's learn about ${lesson.title}. This lesson will teach you the essentials in just a few minutes.`,
    didYouKnow: `Did you know? Understanding ${lesson.title.toLowerCase()} helps you make better decisions for your own health and the health of people around you.`,
    quiz: {
      question: `What is the best first step when you notice symptoms related to ${lesson.title}?`,
      options: [
        'Ignore it and hope it goes away',
        'Learn about it and monitor how you feel',
        'Take random medication',
        'Panic',
      ],
      correctIndex: 1,
    },
    fillBlank: {
      sentence: `${lesson.title} is an important topic in ______ health education.`,
      answer: 'personal',
      options: ['personal', 'random', 'unrelated'],
    },
  };
}
