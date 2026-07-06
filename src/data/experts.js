export const EXPERTS = [
  { id: 'e1', name: 'Dr. Amina Kwame', specialization: 'General Practitioner', rating: 4.9, available: true, replyTime: 'Usually replies in 1 hour' },
  { id: 'e2', name: 'Dr. Kwabena Mensah', specialization: 'Pediatrician', rating: 4.8, available: true, replyTime: 'Usually replies in 2 hours' },
  { id: 'e3', name: 'Dr. Fatou Diallo', specialization: 'Nutritionist', rating: 4.7, available: false, replyTime: 'Usually replies in 4 hours' },
  { id: 'e4', name: 'Dr. Jean-Paul Mugisha', specialization: 'General Practitioner', rating: 4.6, available: true, replyTime: 'Usually replies in 3 hours' },
  { id: 'e5', name: 'Dr. Ngozi Okafor', specialization: 'Mental Health Counselor', rating: 5.0, available: true, replyTime: 'Usually replies in 30 minutes' },
  { id: 'e6', name: 'Dr. Samuel Otieno', specialization: 'Pediatrician', rating: 4.5, available: false, replyTime: 'Usually replies in 6 hours' },
];

export function initials(name) {
  return name
    .replace('Dr. ', '')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}
