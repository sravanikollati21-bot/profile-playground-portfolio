import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { ArrowUp, ArrowUpRight, ArrowRight, ArrowDown, Download, Github, Linkedin, Mail, Menu, X, MapPin, GraduationCap, Code2, BrainCircuit, Database, FileText, FileSpreadsheet, Presentation, Check, Award, Trophy, Bug, Sparkles, BookOpen, Pencil, Music, Phone, Send, Heart, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { aboutCards, certificates, createContactEmail, documents, learningJourney, profile, typingRoles } from '@/lib/portfolio';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Kollati Sravani | AI Student & Aspiring Software Developer' },
    { name: 'description', content: 'Explore Kollati Sravani’s education, Python projects, technical skills and certifications. B.Sc Artificial Intelligence student at Aditya Degree College, Bhimavaram.' },
    { property: 'og:title', content: 'Kollati Sravani | Personal Portfolio' },
    { property: 'og:description', content: 'An aspiring software developer exploring artificial intelligence, programming and creative problem-solving.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Portfolio,
});
const navigation = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Education', id: 'education' },
  { label: 'Certificates', id: 'certifications' },
  { label: 'Contact', id: 'contact' },
] as const;
type PreviewDoc = { title: string; subtitle: string; preview: string | null; pdfUrl: string; filename: string };
async function downloadPdfFile(url: string, filename: string) {
  const response = await fetch(url);
  if (!response.ok) throw new Error('PDF download unavailable. Please try again.');
  const blobUrl = URL.createObjectURL(await response.blob());
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
}
function Socials() {
  return <div className="socials">
    <a className="social-link" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><Linkedin /></a>
    <a className="social-link" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Github /></a>
    <a className="social-link" href={`mailto:${profile.email}`} aria-label="Email Sravani" title="Email"><Mail /></a>
  </div>;
}
function SectionHeading({ label, title, description, center = false }: { label: string; title: string; description?: string; center?: boolean }) {
  return <div className={`section-heading${center ? ' center' : ''}`}><span className="eyebrow">{label}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}
function IconTile({ icon: Icon, sky = false }: { icon: LucideIcon; sky?: boolean }) {
  return <div className={`icon-tile${sky ? ' sky' : ''}`}><Icon size={19} strokeWidth={1.6} /></div>;
}
function TypingRoles() {
  const [displayed, setDisplayed] = useState('');
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayed(typingRoles[0]);
      return;
    }
    let roleIndex = 0;
    let characterCount = 0;
    let deleting = false;
    let timer = 0;
    const animate = () => {
      const role = typingRoles[roleIndex] ?? typingRoles[0];
      characterCount += deleting ? -1 : 1;
      setDisplayed(role.slice(0, characterCount));
      if (!deleting && characterCount === role.length) {
        deleting = true;
        timer = window.setTimeout(animate, 1500);
      } else if (deleting && characterCount === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % typingRoles.length;
        timer = window.setTimeout(animate, 350);
      } else {
        timer = window.setTimeout(animate, deleting ? 42 : 76);
      }
    };
    timer = window.setTimeout(animate, 450);
    return () => window.clearTimeout(timer);
  }, []);
  return <span className="typing-role" aria-label={typingRoles.join(', ')}><span aria-hidden="true">{displayed}<span className="typing-caret" /></span></span>;
}
function ResumeButton({ onView }: { onView: () => void }) {
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState('');
  async function downloadResume() {
    const url = documents.resume;
    if (!url || downloading) return;
    setDownloading(true);
    setError('');
    try {
      await downloadPdfFile(url, 'Kollati-Sravani-Resume.pdf');
    } catch { setError('Could not download the resume. Please try again.'); }
    finally { setDownloading(false); }
  }
  return documents.resume ? <div className="resume-actions"><Button type="button" variant="outline" onClick={onView}><FileText />View Resume</Button><Button type="button" variant="outline" disabled={downloading} onClick={downloadResume}><Download />{downloading ? 'Downloading…' : 'Download Resume'}</Button><span className="resume-format">One page · PDF</span>{error && <p role="status" className="file-pending">{error}</p>}</div> : <Button variant="outline" disabled title="Original resume not yet uploaded"><Download />Download Resume</Button>;
}
function PortraitPicker() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [error, setError] = useState('');
  useEffect(() => () => { if (selectedPhoto) URL.revokeObjectURL(selectedPhoto); }, [selectedPhoto]);
  function selectPhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type)) {
      setError('Please choose a JPG, PNG, WebP or GIF photo.');
      return;
    }
    setError('');
    setSelectedPhoto(URL.createObjectURL(file));
  }
  const photo = selectedPhoto ?? documents.photo;
  return <><input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="hidden" aria-label="Choose a new portrait" onChange={selectPhoto} /><Button variant="ghost" className={`portrait-frame portrait-picker${photo ? ' has-photo' : ''}`} aria-label="Change profile photo" title="Change profile photo" onClick={() => inputRef.current?.click()}>{photo ? <img className="h-full w-full rounded-[inherit] object-cover" src={photo} alt="Kollati Sravani" width="1254" height="1254" decoding="async" fetchPriority="high" onError={() => { setSelectedPhoto(null); setError('This photo could not be opened. Please choose another photo.'); }} /> : <><span className="portrait-monogram">KS</span><span className="photo-note">Original photograph awaiting upload</span></>}<span className="portrait-edit"><Pencil size={16} /></span></Button>{error && <p role="alert" className="file-pending">{error}</p>}</>;
}
function AboutInfoCard({ card }: { card: (typeof aboutCards)[number] }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [error, setError] = useState('');
  useEffect(() => () => { if (selectedPhoto) URL.revokeObjectURL(selectedPhoto); }, [selectedPhoto]);
  function selectPhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type)) {
      setError('Please choose a JPG, PNG, WebP or GIF photo.');
      return;
    }
    setError('');
    setSelectedPhoto(URL.createObjectURL(file));
  }
  const photo = selectedPhoto ?? card.image;
  const image = <img src={photo} alt={selectedPhoto ? `Selected ${card.value} photo` : card.alt} loading="lazy" decoding="async" onError={() => { setSelectedPhoto(null); setError('This photo could not be opened. Please choose another photo.'); }} />;
  return <article className="info-card about-info-card">
    <div className="info-visual">{card.uploadLabel ? <>
      <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="hidden" aria-label={card.uploadLabel} onChange={selectPhoto} />
      <button type="button" className="info-visual-button" aria-label={card.uploadLabel} title={card.uploadLabel} onClick={() => inputRef.current?.click()}>{image}<span className="info-photo-edit"><Pencil size={12} />{selectedPhoto ? 'Change photo' : 'Add your photo'}</span></button>
    </> : image}</div>
    <div className="info-card-content"><small>{card.label}</small><h3>{card.value}</h3></div>
    {error && <p role="alert" className="file-pending info-card-error">{error}</p>}
  </article>;
}
function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [showTop, setShowTop] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [emailStatus, setEmailStatus] = useState('');
  const [previewDoc, setPreviewDoc] = useState<PreviewDoc | null>(null);
  const [docDownloading, setDocDownloading] = useState(false);
  const [docError, setDocError] = useState('');
  function openResumePreview() {
    if (!documents.resume) return;
    setDocError('');
    setPreviewDoc({ title: 'Kollati Sravani — Resume', subtitle: 'B.Sc Artificial Intelligence Student | Aspiring Software Developer', preview: documents.resumePreview, pdfUrl: documents.resume, filename: 'Kollati-Sravani-Resume.pdf' });
  }
  async function downloadPreviewDoc() {
    if (!previewDoc || docDownloading) return;
    setDocDownloading(true);
    setDocError('');
    try { await downloadPdfFile(previewDoc.pdfUrl, previewDoc.filename); }
    catch { setDocError('Could not download the PDF. Please try again.'); }
    finally { setDocDownloading(false); }
  }
  useEffect(() => {
    const sectionIds = [...navigation.map(item => item.id), 'achievements'];
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-18% 0px -65% 0px' });
    sectionIds.forEach(id => { const element = document.getElementById(id); if (element) observer.observe(element); });
    const onScroll = () => {
      setShowTop(window.scrollY > 550);
      setHeaderScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    elements.forEach(element => element.classList.add('scroll-reveal'));
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.06, rootMargin: '0px 0px -7% 0px' });
    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      const url = createContactEmail({name: String(form.get('name') ?? ''), email: String(form.get('email') ?? ''), subject: String(form.get('subject') ?? ''), message: String(form.get('message') ?? '')});
      window.location.href = url;
      setEmailStatus('Your email app has been requested. Send the message there to complete your submission.');
    } catch (error) { setEmailStatus(error instanceof Error ? error.message : 'Please check your message.'); }
  }
  return <div className="portfolio-shell">
    <div className="portfolio-main">
    <header className={`site-header${headerScrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}><div className="container header-inner">
      <a className="logo" href="#home" aria-label="Sravani home"><span className="logo-mark">KS</span><span>SRAVANI<span className="logo-dot">.</span></span></a>
      <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.id} href={`#${item.id}`} className={`nav-link${active === item.id ? ' active' : ''}`} aria-current={active === item.id ? 'location' : undefined}>{item.label}</a>)}</nav>
      <Button className="mobile-toggle" variant="ghost" size="icon" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
    </div>{menuOpen && <nav className="container mobile-nav" aria-label="Mobile navigation">{navigation.map(item => <a key={item.id} href={`#${item.id}`} className={`nav-link${active === item.id ? ' active' : ''}`} aria-current={active === item.id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{item.label}</a>)}</nav>}</header>
    <main>
      <section id="home" className="hero"><div className="container">
        <div className="hero-meta"><div className="meta-label"><GraduationCap size={14} /><span>B.Sc Artificial Intelligence</span><span className="desktop-meta meta-divider">/</span><span className="desktop-meta">Bhimavaram, India</span></div><Socials /></div>
        <div className="hero-main reveal"><div>
          <span className="eyebrow"><span className="status-dot" /> A curious mind. A creative approach.</span>
          <h1>Hello, I'm<br />Kollati <span>Sravani.</span></h1>
          <p className="hero-role"><span>B.Sc Artificial Intelligence Student</span><TypingRoles /></p>
          <p className="hero-copy">Hello! I'm Sravani, a passionate Artificial Intelligence student with an interest in software development, programming and emerging technologies. I enjoy solving problems, learning new technologies and building creative projects. I am continuously improving my technical and communication skills to become a successful software developer.</p>
          <div className="hero-actions"><Button asChild><a href="#projects">View My Projects<ArrowUpRight /></a></Button><ResumeButton onView={openResumePreview} /></div>
          <a className="contact-text" href="#contact">Contact Me <ArrowRight size={13} /></a>
        </div><div className="portrait-area">
          <PortraitPicker />
          <div className="portrait-tag"><Code2 size={18} /><span>Learning. Building. Growing.</span></div>
          <div className="portrait-caption"><GraduationCap size={25} /><div><strong>AI student & aspiring developer</strong><small>Aditya Degree College, Bhimavaram</small></div></div>
        </div></div>
        <div className="hero-bottom"><span className="availability"><span className="status-dot" />Open to internships & learning opportunities</span><a className="scroll-link" href="#about">A little more about me<ArrowDown size={13} /></a></div>
      </div></section>
      <section id="about" className="section" data-reveal><div className="container about-grid"><div className="about-copy">
        <SectionHeading label="The person behind the code" title="A Little About Me" />
        <p>I'm Kollati Sravani, currently pursuing B.Sc Artificial Intelligence at Aditya Degree College, Bhimavaram, affiliated with Adikavi Nannaya University.</p>
        <p>I have knowledge of Python, Java, C programming and MongoDB. I am interested in software development, Artificial Intelligence, databases and problem-solving.</p>
        <p>I enjoy participating in technical activities, developing projects and learning new technologies. My career goal is to become a skilled software developer and contribute to innovative technology solutions.</p>
        <ResumeButton onView={openResumePreview} />{!documents.resume && <div className="file-pending">Original resume awaiting upload</div>}
      </div><div className="info-grid">{aboutCards.map(card => <AboutInfoCard key={card.label} card={card} />)}</div></div></section>
      <section id="education" className="section section-tinted" data-reveal><div className="container">
        <SectionHeading label="My academic journey" title="My Education" description="A foundation in learning. A future in technology." center />
        <div className="education-grid">{[
          {title:'B.Sc Artificial Intelligence', college:'Aditya Degree College, Bhimavaram', board:'Adikavi Nannaya University', score:'8.5', metric:'CGPA', status:'Currently pursuing'},
          {title:'Intermediate (MPC)', college:'Baskara Junior College, Narsapur', board:'Board of Intermediate Education', score:'87%', metric:'Percentage', status:'Higher secondary education'},
          {title:'SSC', college:'Mission High School, Narsapur', board:'Board of Secondary Education', score:'75', metric:'CGPA', status:'Secondary education'},
        ].map(item => <article className="education-card" key={item.title}><span className="eyebrow"><GraduationCap size={14} />{item.status}</span><h3>{item.title}</h3><p>{item.college}</p><p>{item.board}</p><div className="education-score"><span>{item.metric}</span><strong>{item.score}</strong></div></article>)}</div>
      </div></section>
      <section id="skills" className="section" data-reveal><div className="container">
        <SectionHeading label="What I bring to the table" title="My Technical Skills" description="Developing practical skills, one challenge at a time." center />
        <div className="skill-groups"><div className="skill-group"><h3>Programming Languages</h3>{[['Py','Python'],['J','Java'],['C','C']].map(([symbol,name]) => <div className="skill-row" key={name}><span className="skill-symbol">{symbol}</span>{name}</div>)}</div>
          <div className="skill-group"><h3>Database & Technology</h3><div className="skill-row"><span className="skill-symbol"><Database size={17} /></span>MongoDB</div><div className="info-card mt-4"><IconTile icon={BrainCircuit} sky /><h3>Exploring Artificial Intelligence</h3><p className="mt-2 text-xs text-muted-foreground">Curious about emerging technologies and intelligent solutions.</p></div></div>
          <div className="skill-group"><h3>Tools</h3>{([[FileText,'Microsoft Word'],[FileSpreadsheet,'Microsoft Excel'],[Presentation,'Microsoft PowerPoint']] as const).map(([Icon,name]) => <div className="skill-row" key={name}><span className="skill-symbol"><Icon size={17} /></span>{name}</div>)}</div>
        </div><div className="soft-skills">{['Problem Solving','Communication','Teamwork','Time Management','Adaptability'].map(s => <span key={s}><Check size={13} />{s}</span>)}</div>
      </div></section>
      <section id="projects" className="section section-tinted" data-reveal><div className="container">
        <SectionHeading label="From ideas to implementation" title="My Projects" description="Small projects. Real learning. A growing passion for building." center />
        <div className="project-grid"><article className="project-card">{documents.ticTacToeScreenshot ? <div className="project-screenshot project-screenshot-contain"><img src={documents.ticTacToeScreenshot} alt="Actual Tic Tac Toe AI Game interface with player profiles, score tracking and game board" width="950" height="740" loading="lazy" decoding="async" /><span className="project-screenshot-label">Actual project screenshot</span></div> : <div className="project-art" role="img" aria-label="Tic Tac Toe AI Game thumbnail"><div className="game-board">{['×','○','×','','×','○','○','','×'].map((s,i) => <span key={i}>{s}</span>)}</div><span className="project-art-label">PYTHON / TKINTER / MINIMAX AI</span></div>}<div className="project-body"><span className="project-number">01 / PYTHON AI PROJECT</span><h3>Tic Tac Toe AI Game</h3><p>Developed a Python-based Tic Tac Toe game with a Smart AI opponent using the Minimax algorithm. The game includes player and AI profiles, score tracking, automatic next rounds after wins or draws, and a user-friendly graphical interface using Tkinter.</p><div className="badges">{['Python', 'Tkinter', 'Minimax Algorithm'].map(t => <span key={t} className="badge">{t}</span>)}</div><div className="project-links">{documents.ticTacToe ? <Button asChild size="sm"><a href={documents.ticTacToe} target="_blank" rel="noreferrer"><Github />View on GitHub<ArrowUpRight /></a></Button> : <Button disabled size="sm"><Github />View on GitHub</Button>}</div></div></article>
          <article className="project-card">{documents.portfolioScreenshot ? <div className="project-screenshot"><img src={documents.portfolioScreenshot} alt="Actual screenshot of Kollati Sravani's personal portfolio home page" width="1440" height="1000" loading="lazy" decoding="async" /><span className="project-screenshot-label">Actual website screenshot</span></div> : <div className="project-art sky" role="img" aria-label="Preview of Sravani's personal portfolio"><div className="portfolio-mini"><div className="mini-nav"><b>KS / SRAVANI.</b><span>About · Projects · Contact</span></div><div className="mini-main"><div><h4>Hello, I'm<br /><span>Sravani.</span></h4><p>AI STUDENT & ASPIRING DEVELOPER</p><div className="mini-button" /></div><div className="mini-photo">KS</div></div></div><span className="project-art-label">DESIGN / DEVELOPMENT / IDENTITY</span></div>}<div className="project-body"><span className="project-number">02 / WEB PROJECT</span><h3>Personal Portfolio Website</h3><p>A personal portfolio website to showcase my education, technical skills, projects, achievements and certifications.</p><div className="badges">{['React','TypeScript','CSS','Tailwind CSS'].map(t => <span key={t} className="badge">{t}</span>)}</div><div className="project-links"><Button asChild size="sm"><a href="#home">View Portfolio<ArrowUpRight /></a></Button><Button asChild size="sm" variant="outline"><a href={profile.github} target="_blank" rel="noreferrer"><Github />GitHub Profile</a></Button></div><div className="file-pending">You're viewing it right now.</div></div></article>
        </div>
      </div></section>
      <section id="certifications" className="section" data-reveal><div className="container">
        <SectionHeading label="Always a learner" title="My Certifications" description="Continuing to grow through courses and professional learning." center />
        <div className="cert-grid">{certificates.map(c => { const openCert = () => { if (!c.url) return; setDocError(''); setPreviewDoc({ title: c.name, subtitle: `${c.issuer}${c.date ? ` · ${c.date}` : ''}`, preview: c.preview, pdfUrl: c.url, filename: `${c.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.pdf` }); }; return <article className="certificate-card" key={c.name}><div className={`certificate-preview${c.preview ? ' has-preview' : ''}`}>{c.url ? <button type="button" className="certificate-preview-link" onClick={openCert} aria-label={`View ${c.name} certificate`}>{c.preview ? <img src={c.preview} alt={`${c.name} certificate`} loading="lazy" decoding="async" /> : <><FileText size={36} /><span>Original certificate</span></>}</button> : <><Award size={31} /><span>Original file awaiting upload</span></>}</div><div className="certificate-body"><h3>{c.name}</h3><p>{c.issuer}</p><time>{c.date || 'Completion date not provided'}</time>{c.url ? <Button type="button" variant="outline" size="sm" className="cert-action" onClick={openCert}>View Certificate<ArrowUpRight /></Button> : <Button variant="outline" size="sm" className="cert-action" disabled><FileText />View Certificate</Button>}</div></article>; })}</div>
      </div></section>
      <section id="achievements" className="section section-tinted" data-reveal><div className="container">
        <SectionHeading label="Beyond the classroom" title="Achievements" description="Every experience is an opportunity to learn and grow." center />
        <div className="achievement-grid">{([
          [Trophy,'Hackathon Participation','Participated in a Hackathon conducted by Aditya Degree College and received a Participation Certificate.'],
          [Bug,'Debugging Competition','Participated in a Debugging Competition organized by the college.'],
          [Sparkles,'Continuous Development','Actively involved in technical and skill-development activities.'],
        ] as const).map(([Icon,title,text],i) => <article className="achievement-card" key={title}><IconTile icon={Icon} sky={i===1} /><h3>{title}</h3><p>{text}</p></article>)}</div>
        <div className="learning-journey"><div className="journey-heading"><span className="eyebrow"><BookOpen size={14} />My learning journey</span><h3>Progress built through learning and practice</h3><p>Education, certified learning and hands-on participation—without inflated claims.</p></div><ol className="journey-list">{learningJourney.map(item => <li key={item.step}><span className="journey-step">{item.step}</span><div><h4>{item.title}</h4><p>{item.description}</p></div></li>)}</ol></div>
        <div className="personal-grid"><div><h3>My Strengths</h3><div className="strengths">{['Self-Motivated','Quick Learner','Strong Communication','Teamwork','Responsible','Adaptable'].map(s => <span key={s}><Check size={14} />{s}</span>)}</div></div><div><h3>My Interests</h3><div className="interests">{([[BookOpen,'Reading Books'],[Pencil,'Drawing'],[Music,'Listening to Music']] as const).map(([Icon,name]) => <span key={name}><Icon size={17} />{name}</span>)}</div></div></div>
      </div></section>
      <section id="contact" className="section section-tinted" data-reveal><div className="container contact-grid"><div className="contact-panel">
        <SectionHeading label="A conversation can be a beginning" title="Let's Connect" />
        <p className="contact-intro">I'm always interested in learning new technologies, connecting with professionals and exploring opportunities in software development.</p><span className="contact-availability"><span className="status-dot" />Open to internships & learning opportunities</span>
        <div className="contact-detail"><IconTile icon={Mail} /><div><small>Email</small><a href={`mailto:${profile.email}`}>{profile.email}</a></div></div>
        <div className="contact-detail"><IconTile icon={Phone} sky /><div><small>Phone</small><a href="tel:+919848624402">{profile.phone}</a></div></div>
        <div className="contact-detail"><IconTile icon={MapPin} /><div><small>Location</small><span className="text-xs font-semibold">Bhimavaram, India</span></div></div>
        <div className="contact-socials"><Button asChild size="sm" variant="outline"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin />LinkedIn</a></Button><Button asChild size="sm" variant="outline"><a href={profile.github} target="_blank" rel="noreferrer"><Github />GitHub</a></Button><Button asChild size="sm" variant="outline"><a href={`mailto:${profile.email}`}><Mail />Email</a></Button></div>
      </div><form className="contact-form" onSubmit={submitContact}><div className="form-row"><div className="form-field"><label htmlFor="name">Full Name</label><Input name="name" id="name" required maxLength={100} autoComplete="name" placeholder="Your name" /></div><div className="form-field"><label htmlFor="email">Email Address</label><Input name="email" id="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" /></div></div><div className="form-field"><label htmlFor="subject">Subject</label><Input name="subject" id="subject" required maxLength={200} placeholder="What would you like to discuss?" /></div><div className="form-field"><label htmlFor="message">Message</label><Textarea name="message" id="message" required maxLength={5000} placeholder="Hi Sravani, ..." /></div><Button type="submit" className="w-full h-11">Send Message<Send /></Button><p className="email-note">Opens your email app with your message. Send it there to get in touch.</p>{emailStatus && <p className="email-note" role="status">{emailStatus}</p>}</form></div></section>
    </main>
    <footer className="footer"><div className="container"><div className="footer-top"><div><a className="logo" href="#home"><span className="logo-mark">KS</span>Kollati Sravani</a><p>B.Sc Artificial Intelligence Student | Aspiring Software Developer</p></div><Socials /></div><div className="footer-bottom"><span>© 2026 Kollati Sravani. All Rights Reserved.</span><span className="inline-flex items-center gap-1">Made with curiosity & <Heart size={10} className="text-primary" /></span></div></div></footer>
    </div>
    <Dialog open={previewDoc !== null} onOpenChange={open => { if (!open) { setPreviewDoc(null); setDocError(''); } }}><DialogContent className="doc-viewer">
      {previewDoc && <>
        <DialogHeader className="doc-viewer-header"><DialogTitle>{previewDoc.title}</DialogTitle><DialogDescription>{previewDoc.subtitle}</DialogDescription></DialogHeader>
        <div className="doc-viewer-bar"><Button type="button" size="sm" disabled={docDownloading} onClick={downloadPreviewDoc}><Download />{docDownloading ? 'Downloading…' : 'Download PDF'}</Button>{docError && <span role="status" className="file-pending">{docError}</span>}</div>
        <div className="doc-viewer-frame">{previewDoc.preview ? <img src={previewDoc.preview} alt={previewDoc.title} /> : <p className="file-pending">Preview unavailable. Use Download PDF above to open the document.</p>}</div>
      </>}
    </DialogContent></Dialog>
    {showTop && <Button asChild size="icon" variant="outline" className="back-top"><a href="#home" aria-label="Back to top" title="Back to top"><ArrowUp /></a></Button>}
  </div>;
}
