import photoAsset from '@/assets/sravani.jpg.asset.json';
export const profile = {
  name: 'Kollati Sravani',
  email: 'sravanikollati21@gmail.com',
  phone: '+91 9848624402',
  linkedin: 'https://www.linkedin.com/in/sravani-kollati-7684a141a/',
  github: 'https://github.com/sravanikollati21-bot',
};
// Add original document URLs and the project repository when supplied.
export const documents: { photo: string | null; resume: string | null; ticTacToe: string | null } = {
  photo: photoAsset.url, resume: null, ticTacToe: null,
};
export const certificates: { name: string; issuer: string; date: string; url: string | null }[] = [
  { name: 'Business Email', issuer: 'HP LIFE', date: '20 June 2025', url: null },
  { name: 'Effective Business Presentations', issuer: 'HP LIFE', date: '26 June 2025', url: null },
  { name: 'AWS Foundations: Machine Learning Basics', issuer: 'Issuer not provided', date: '', url: null },
  { name: 'Python Essentials 1', issuer: 'Cisco Networking Academy / Aditya University', date: '08 June 2025', url: null },
  { name: 'Aggregate Data in SQL using MySQL Workbench', issuer: 'Coursera', date: '', url: null },
  { name: 'Data Science and Analytics', issuer: 'HP', date: '', url: null },
];
export function createContactEmail(input: { name: string; email: string; subject: string; message: string }) {
  const name = input.name.trim();
  const email = input.email.trim();
  const subject = input.subject.trim();
  const message = input.message.trim();
  if (!name || !subject || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Please complete all fields and enter a valid email address.');
  }
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`)}`;
}
