import { describe, expect, it } from 'vitest';
import { certificates, createContactEmail, createGmailCompose, documents, education, learningJourney, profile, skillGroups, typingRoles } from './portfolio';
describe('Portfolio authenticity and contact', () => {
  it('opens web email addressed to Sravani with the complete validated message', () => {
    const url = new URL(createGmailCompose({ name: 'Recruiter', email: 'recruiter@example.com', subject: 'Internship & interview', message: 'Hello Sravani!\nPython + AI' }));
    expect(url.origin).toBe('https://mail.google.com');
    expect(url.searchParams.get('to')).toBe('sravanikollati21@gmail.com');
    expect(url.searchParams.get('su')).toBe('Internship & interview');
    expect(url.searchParams.get('body')).toBe('Hello Sravani!\nPython + AI\n\nFrom: Recruiter\nEmail: recruiter@example.com');
    expect(() => createGmailCompose({ name: 'Recruiter', email: 'invalid', subject: 'Job', message: 'Hello' })).toThrow();
  });
  it('includes the newly supplied skills without removing the original database skill', () => {
    expect(skillGroups.find(group => group.title === 'Databases')?.items).toEqual(['SQL', 'MySQL', 'MongoDB']);
    expect(skillGroups.find(group => group.title === 'Developer Tools')?.items).toEqual(['VS Code', 'Git', 'GitHub']);
    expect(skillGroups.find(group => group.title === 'Programming')?.items).toEqual(['Python', 'C', 'Java']);
  });
  it('uses the supplied degree years while retaining original marks pending clarification', () => {
    expect(education[0]?.period).toBe('2024–2027');
    expect(education[0]?.score).toBe('8.5');
    expect(education[1]?.score).toBe('87%');
    expect(education[2]?.score).toBe('75');
  });
  it('shows the uploaded original photograph and does not invent the missing files or project repository', () => {
    expect(documents.photo).toBe('/__l5e/assets-v1/45915ef3-4485-4244-b31d-3c4913d632b1/sravani.jpg');
    expect(documents.ticTacToe).toBe('https://github.com/sravanikollati21-bot/tic-tac-toe-ai-game');
    expect(documents.ticTacToeScreenshot).toBe('/__l5e/assets-v1/65996eac-6e21-43f3-b812-d646b4742534/tic-tac-toe-ai-game.webp');
    const linked = certificates.filter(c => c.url !== null);
    expect(linked).toHaveLength(6);
    expect(linked.every(c => c.url?.startsWith('/__l5e/assets-v1/') && c.url.endsWith('.pdf'))).toBe(true);
    expect(linked.every(c => c.preview?.startsWith('/__l5e/assets-v1/') && c.preview.endsWith('.jpg'))).toBe(true);
  });
  it('links the uploaded original resume PDF and its rendered preview', () => {
    expect(documents.resume).toBe('/__l5e/assets-v1/856ea8d4-7529-4499-bb18-6081110edf45/sravani-resume.pdf');
    expect(documents.resumePreview).toBe('/__l5e/assets-v1/53c99741-876d-4f31-aac4-869134dc78d9/sravani-resume-preview.jpg');
  });
  it('removes the Aggregate Data in SQL certificate', () => {
    expect(certificates.some(c => c.name === 'Aggregate Data in SQL using MySQL Workbench')).toBe(false);
    expect(certificates).toHaveLength(6);
  });
  it('preserves supplied certificate dates', () => {
    expect(certificates.find(c => c.name === 'Business Email')?.date).toBe('20 June 2025');
    expect(certificates.find(c => c.name === 'Effective Business Presentations')?.date).toBe('26 June 2025');
    expect(certificates.find(c => c.name === 'Python Essentials 1')?.date).toBe('08 June 2025');
    expect(certificates.find(c => c.name === 'AWS Foundations: Machine Learning Basics')?.date).toBe('13 November 2026');
    expect(certificates.find(c => c.name === 'Data Science & Analytics')?.date).toBe('21 June 2025');
    expect(certificates.find(c => c.name === 'Selling Online')?.date).toBe('21 June 2025');
  });
  it('uses only the requested typing roles and verified learning milestones', () => {
    expect(typingRoles).toEqual(['Software Developer', 'Python Programmer', 'AI Student']);
    expect(learningJourney).toHaveLength(4);
    expect(learningJourney[1]?.description).toContain('CGPA of 8.5');
    expect(learningJourney[3]?.title).toBe('Building and Participating');
  });
  it('addresses the message to Sravani with the supplied real contact', () => {
    expect(profile.email).toBe('sravanikollati21@gmail.com');
    const url = createContactEmail({name:'Recruiter', email:'recruiter@example.com', subject:'Internship & interview', message:'Hello Sravani!'});
    expect(url).toContain('mailto:sravanikollati21@gmail.com?subject=Internship%20%26%20interview');
    expect(decodeURIComponent(url)).toContain('From: Recruiter\nEmail: recruiter@example.com');
  });
  it('rejects empty and invalid contact submissions', () => {
    expect(() => createContactEmail({ name: ' ', email: 'bad', subject: 'Job', message: 'Hello' })).toThrow();
    expect(() => createContactEmail({ name: 'Recruiter', email: 'bad', subject: 'Job', message: 'Hello' })).toThrow();
  });
});
