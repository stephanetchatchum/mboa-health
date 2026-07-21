export const UNITS = [
  {
    id: 'unit1',
    title: 'Unit 1 · Your Body Basics',
    lessons: [
      { id: 'body_heart', title: 'Heart', emoji: '❤️' },
      { id: 'body_lungs', title: 'Lungs', emoji: '🫁' },
      { id: 'body_brain', title: 'Brain', emoji: '🧠' },
      { id: 'body_digestive', title: 'Digestive System', emoji: '🍽️' },
      { id: 'body_skeleton', title: 'Skeleton', emoji: '🦴' },
    ],
  },
  {
    id: 'unit2',
    title: 'Unit 2 · Common Illnesses',
    lessons: [
      { id: 'ill_malaria', title: 'Malaria', emoji: '🦟' },
      { id: 'ill_typhoid', title: 'Typhoid', emoji: '🚰' },
      { id: 'ill_diabetes', title: 'Diabetes', emoji: '🩸' },
      { id: 'ill_hypertension', title: 'Hypertension', emoji: '💓' },
      { id: 'ill_tb', title: 'Tuberculosis', emoji: '🫁' },
    ],
  },
  {
    id: 'unit3',
    title: 'Unit 3 · Symptoms & When to Seek Help',
    lessons: [
      { id: 'sym_recognizing', title: 'Recognizing Symptoms', emoji: '🩺' },
      { id: 'sym_emergency', title: 'Emergency Signs', emoji: '🚨' },
      { id: 'sym_seeking', title: 'When to See a Doctor', emoji: '👨‍⚕️' },
    ],
  },
  {
    id: 'unit4',
    title: 'Unit 4 · Mental Health & Emotional Wellbeing',
    lessons: [
      { id: 'mh_basics', title: 'Understanding Emotions', emoji: '💭' },
      { id: 'mh_stress', title: 'Managing Stress', emoji: '🧘' },
      { id: 'mh_support', title: 'Asking for Support', emoji: '🤝' },
    ],
  },
  {
    id: 'unit5',
    title: 'Unit 5 · Nutrition & Healthy Living',
    lessons: [
      { id: 'nu_basics', title: 'Balanced Diet', emoji: '🥗' },
      { id: 'nu_hydration', title: 'Hydration', emoji: '💧' },
      { id: 'nu_exercise', title: 'Staying Active', emoji: '🏃' },
    ],
  },
];

// Generic lesson content generator — in production each lesson would have bespoke content.
export function getLessonContent(lessonId) {
  const all = UNITS.flatMap((u) => u.lessons);
  const lesson = all.find((l) => l.id === lessonId) || { title: 'Health Basics', emoji: '💚' };
  return {
    title: lesson.title,
    emoji: lesson.emoji,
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
