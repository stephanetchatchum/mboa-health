export const CATEGORIES = ['All', 'Infectious', 'Chronic', 'Mental Health', 'Tropical', 'Nutritional'];

export const ILLNESSES = [
  { id: 'malaria', name: 'Malaria', icon: 'Bug', category: 'Tropical', difficulty: 'Beginner', wiki: 'Malaria', blurb: 'A mosquito-borne disease common across Africa, causing fever and chills.' },
  { id: 'typhoid', name: 'Typhoid', icon: 'Droplets', category: 'Infectious', difficulty: 'Beginner', wiki: 'Typhoid_fever', blurb: 'A bacterial infection spread through contaminated food and water.' },
  { id: 'cholera', name: 'Cholera', icon: 'Droplets', category: 'Infectious', difficulty: 'Intermediate', wiki: 'Cholera', blurb: 'A severe diarrheal disease from contaminated water sources.' },
  { id: 'tuberculosis', name: 'Tuberculosis', icon: 'Wind', category: 'Infectious', difficulty: 'Intermediate', wiki: 'Tuberculosis', blurb: 'A bacterial infection that mainly affects the lungs.' },
  { id: 'hiv', name: 'HIV/AIDS', icon: 'ShieldAlert', category: 'Chronic', difficulty: 'Advanced', wiki: 'HIV/AIDS', blurb: 'A virus that weakens the immune system over time.' },
  { id: 'diabetes', name: 'Diabetes', icon: 'Syringe', category: 'Chronic', difficulty: 'Intermediate', wiki: 'Diabetes_mellitus', blurb: 'A condition where the body struggles to regulate blood sugar.' },
  { id: 'hypertension', name: 'Hypertension', icon: 'Gauge', category: 'Chronic', difficulty: 'Beginner', wiki: 'Hypertension', blurb: 'High blood pressure that can strain the heart over time.' },
  { id: 'depression', name: 'Depression', icon: 'CloudRain', category: 'Mental Health', difficulty: 'Intermediate', wiki: 'Major_depressive_disorder', blurb: 'A mood disorder causing persistent sadness and loss of interest.' },
  { id: 'anxiety', name: 'Anxiety', icon: 'Waves', category: 'Mental Health', difficulty: 'Beginner', wiki: 'Anxiety', blurb: 'Excessive worry or fear that can interfere with daily life.' },
  { id: 'sickle_cell', name: 'Sickle Cell Disease', icon: 'Bandage', category: 'Chronic', difficulty: 'Advanced', wiki: 'Sickle_cell_disease', blurb: 'An inherited blood disorder common in African populations.' },
  { id: 'pneumonia', name: 'Pneumonia', icon: 'Thermometer', category: 'Infectious', difficulty: 'Beginner', wiki: 'Pneumonia', blurb: 'An infection that inflames the air sacs in one or both lungs.' },
  { id: 'meningitis', name: 'Meningitis', icon: 'Brain', category: 'Infectious', difficulty: 'Advanced', wiki: 'Meningitis', blurb: 'Inflammation of the membranes surrounding the brain and spinal cord.' },
  { id: 'hepatitis_b', name: 'Hepatitis B', icon: 'Filter', category: 'Infectious', difficulty: 'Intermediate', wiki: 'Hepatitis_B', blurb: 'A viral infection that attacks the liver.' },
  { id: 'dengue', name: 'Dengue Fever', icon: 'Bug', category: 'Tropical', difficulty: 'Intermediate', wiki: 'Dengue_fever', blurb: 'A mosquito-borne viral infection causing high fever and joint pain.' },
  { id: 'ebola', name: 'Ebola', icon: 'Dna', category: 'Tropical', difficulty: 'Advanced', wiki: 'Ebola', blurb: 'A rare but severe viral hemorrhagic fever.' },
  { id: 'covid19', name: 'COVID-19', icon: 'Wind', category: 'Infectious', difficulty: 'Beginner', wiki: 'COVID-19', blurb: 'A respiratory illness caused by the SARS-CoV-2 virus.' },
  { id: 'anemia', name: 'Anemia', icon: 'Droplet', category: 'Nutritional', difficulty: 'Beginner', wiki: 'Anemia', blurb: 'A condition where the blood lacks enough healthy red blood cells.' },
  { id: 'malnutrition', name: 'Malnutrition', icon: 'Utensils', category: 'Nutritional', difficulty: 'Beginner', wiki: 'Malnutrition', blurb: 'A deficiency or excess of nutrients that impairs health.' },
  { id: 'asthma', name: 'Asthma', icon: 'Wind', category: 'Chronic', difficulty: 'Beginner', wiki: 'Asthma', blurb: 'A condition causing airways to narrow and swell, making breathing hard.' },
  { id: 'epilepsy', name: 'Epilepsy', icon: 'Zap', category: 'Chronic', difficulty: 'Advanced', wiki: 'Epilepsy', blurb: 'A neurological disorder marked by recurrent seizures.' },
];

export const DIFFICULTY_COLORS = {
  Beginner: 'bg-green-100 text-green-700',
  Intermediate: 'bg-amber-100 text-amber-700',
  Advanced: 'bg-red-100 text-red-700',
};
