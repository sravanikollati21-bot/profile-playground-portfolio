import photoAsset from '@/assets/sravani.jpg.asset.json';
import aiEducationAsset from '@/assets/about/artificial-intelligence.png.asset.json';
import collegeCampusAsset from '@/assets/about/aditya-degree-college.png.asset.json';
import bhimavaramSceneAsset from '@/assets/about/bhimavaram-landmark.png.asset.json';
import softwareDeveloperAsset from '@/assets/about/software-developer-photo.png.asset.json';
import resumeAsset from '@/assets/sravani-resume.pdf.asset.json';
import resumePreviewAsset from '@/assets/sravani-resume-preview.jpg.asset.json';
import portfolioResumeAsset from '@/assets/kollati-sravani-portfolio-resume.pdf.asset.json';
import portfolioResumePreviewAsset from '@/assets/kollati-sravani-portfolio-resume-preview.jpg.asset.json';
import ticTacToeScreenshotAsset from '@/assets/projects/tic-tac-toe-ai-game.webp.asset.json';
import portfolioScreenshotAsset from '@/assets/projects/portfolio-home.webp.asset.json';
import businessEmailPdf from '@/assets/certificates/business-email.pdf.asset.json';
import businessEmailPreview from '@/assets/certificates/business-email-preview.jpg.asset.json';
import effectivePresentationsPdf from '@/assets/certificates/effective-presentations.pdf.asset.json';
import effectivePresentationsPreview from '@/assets/certificates/effective-presentations-preview.jpg.asset.json';
import awsMlBasicsPdf from '@/assets/certificates/aws-ml-basics.pdf.asset.json';
import awsMlBasicsPreview from '@/assets/certificates/aws-ml-basics-preview.jpg.asset.json';
import pythonEssentialsPdf from '@/assets/certificates/python-essentials-1.pdf.asset.json';
import pythonEssentialsPreview from '@/assets/certificates/python-essentials-1-preview.jpg.asset.json';
import dataSciencePdf from '@/assets/certificates/data-science-analytics.pdf.asset.json';
import dataSciencePreview from '@/assets/certificates/data-science-analytics-preview.jpg.asset.json';
import sellingOnlinePdf from '@/assets/certificates/selling-online.pdf.asset.json';
import sellingOnlinePreview from '@/assets/certificates/selling-online-preview.jpg.asset.json';
export const profile = {
  name: 'Kollati Sravani',
  email: 'sravanikollati21@gmail.com',
  phone: '+91 9848624402',
  linkedin: 'https://www.linkedin.com/in/sravani-kollati-7684a141a/',
  github: 'https://github.com/sravanikollati21-bot',
};
// Add original document URLs and the project repository when supplied.
export const documents: {
  photo: string | null;
  resume: string | null;
  resumePreview: string | null;
  portfolioResume: string;
  portfolioResumePreview: string;
  ticTacToe: string | null;
  ticTacToeScreenshot: string | null;
  portfolioScreenshot: string | null;
} = {
  photo: photoAsset.url,
  resume: resumeAsset.url,
  resumePreview: resumePreviewAsset.url,
  portfolioResume: portfolioResumeAsset.url,
  portfolioResumePreview: portfolioResumePreviewAsset.url,
  ticTacToe: 'https://github.com/sravanikollati21-bot/tic-tac-toe-ai-game',
  ticTacToeScreenshot: ticTacToeScreenshotAsset.url,
   portfolioScreenshot: portfolioScreenshotAsset.url,
};
export const typingRoles = ['Software Developer', 'Python Programmer', 'AI Student'] as const;
export const skillGroups = [
  { title: 'Programming', icon: 'code', items: ['Python', 'C', 'Java'] },
  { title: 'Databases', icon: 'database', items: ['SQL', 'MySQL', 'MongoDB'] },
  { title: 'Developer Tools', icon: 'tools', items: ['VS Code', 'Git', 'GitHub'] },
  { title: 'Knowledge', icon: 'brain', items: ['Artificial Intelligence', 'Machine Learning Fundamentals', 'Data Science Fundamentals'] },
] as const;
export const education = [
  { title: 'B.Sc. Artificial Intelligence', college: 'Aditya Degree College, Bhimavaram', board: 'Adikavi Nannaya University', score: '8.5', metric: 'CGPA', status: 'Currently pursuing', period: '2024–2027' },
  { title: 'Intermediate (MPC)', college: 'Baskara Junior College, Narsapur', board: 'Board of Intermediate Education', score: '87%', metric: 'Percentage', status: 'Higher secondary education', period: null },
  { title: 'SSC', college: 'Mission High School, Narsapur', board: 'Board of Secondary Education', score: '75', metric: 'CGPA', status: 'Secondary education', period: null },
] as const;
export const teamStrengths = [
  { title: 'Logical Thinking', description: 'A thoughtful, structured approach to understanding a problem.' },
  { title: 'Problem-Solving', description: 'Breaking challenges into smaller, practical steps.' },
  { title: 'Programming Knowledge', description: 'A foundation in Python, C and Java, applied through projects.' },
  { title: 'Continuous Learning', description: 'Building knowledge through coursework, certifications and practice.' },
  { title: 'Team Collaboration', description: 'Clear communication, responsibility and a willingness to contribute.' },
  { title: 'Curiosity for Technology', description: 'An interest in AI and the possibilities of emerging technologies.' },
] as const;
export const learningJourney = [
  { step: '01', title: 'A Foundation in Science', description: 'Completed SSC at Mission High School and Intermediate (MPC) at Baskara Junior College, building a strong academic foundation.' },
  { step: '02', title: 'Specialising in Artificial Intelligence', description: 'Currently pursuing B.Sc Artificial Intelligence at Aditya Degree College, Bhimavaram, with a CGPA of 8.5.' },
  { step: '03', title: 'Learning Through Certified Courses', description: 'Developed knowledge through Python Essentials 1 and certified learning in data science, machine learning and professional communication.' },
  { step: '04', title: 'Building and Participating', description: 'Built the Tic Tac Toe AI Game and participated in the college hackathon and debugging competition.' },
] as const;
export const aboutCards = [
  { label: 'Education', value: 'B.Sc Artificial Intelligence', image: aiEducationAsset.url, alt: 'Artificial Intelligence learning with a robot and laptop', uploadLabel: null },
  { label: 'College', value: 'Aditya Degree College', image: collegeCampusAsset.url, alt: 'Aditya Degree College campus', uploadLabel: 'Change Aditya Degree College photo' },
  { label: 'Location', value: 'Bhimavaram', image: bhimavaramSceneAsset.url, alt: 'I Love Bhimavaram landmark', uploadLabel: 'Change Bhimavaram photo' },
  { label: 'Career Goal', value: 'Software Developer', image: softwareDeveloperAsset.url, alt: 'Software developer working at a computer', uploadLabel: null },
];

export const certificates: { name: string; issuer: string; date: string; url: string | null; preview: string | null }[] = [
  { name: 'Business Email', issuer: 'HP LIFE', date: '20 June 2025', url: businessEmailPdf.url, preview: businessEmailPreview.url },
  { name: 'Effective Business Presentations', issuer: 'HP LIFE', date: '26 June 2025', url: effectivePresentationsPdf.url, preview: effectivePresentationsPreview.url },
  { name: 'AWS Foundations: Machine Learning Basics', issuer: 'AWS / Simplilearn SkillUp', date: '13 November 2026', url: awsMlBasicsPdf.url, preview: awsMlBasicsPreview.url },
  { name: 'Python Essentials 1', issuer: 'Cisco Networking Academy / Aditya University', date: '08 June 2025', url: pythonEssentialsPdf.url, preview: pythonEssentialsPreview.url },
  { name: 'Data Science & Analytics', issuer: 'HP LIFE', date: '21 June 2025', url: dataSciencePdf.url, preview: dataSciencePreview.url },
  { name: 'Selling Online', issuer: 'HP LIFE', date: '21 June 2025', url: sellingOnlinePdf.url, preview: sellingOnlinePreview.url },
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
export function createGmailCompose(input?: { name: string; email: string; subject: string; message: string }) {
  const params = new URLSearchParams({ view: 'cm', fs: '1', to: profile.email });
  if (input) {
    const validatedEmail = new URL(createContactEmail(input));
    params.set('su', validatedEmail.searchParams.get('subject') ?? '');
    params.set('body', validatedEmail.searchParams.get('body') ?? '');
  }
  return `https://mail.google.com/mail/?${params.toString()}`;
}
