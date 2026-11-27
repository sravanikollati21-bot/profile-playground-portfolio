import { describe, expect, it } from 'vitest';
import { certificates, createContactEmail, documents, profile } from './portfolio';
describe('Portfolio authenticity and contact', () => {
  it('does not invent missing original files or the project repository', () => {
    expect(documents).toEqual({ photo: null, resume: null, ticTacToe: null });
    expect(certificates.every(c => c.url === null)).toBe(true);
  });
  it('preserves supplied certificate dates', () => {
    expect(certificates.find(c => c.name === 'Business Email')?.date).toBe('20 June 2025');
    expect(certificates.find(c => c.name === 'Effective Business Presentations')?.date).toBe('26 June 2025');
    expect(certificates.find(c => c.name === 'Python Essentials 1')?.date).toBe('08 June 2025');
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
