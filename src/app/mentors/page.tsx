import { SiteHeader } from '../../components/site-header';
import { SiteFooter } from '../../components/site-footer';
import Link from 'next/link';
import Image from 'next/image';

const mentorProfiles = [
  { slug: 'python-socratic', number: '01', name: 'Python Socratic', focus: 'Learn by reasoning', description: 'Build problem-solving skills through guided questions instead of jumping straight to an answer.', initials: 'Py', tone: 'mint', bestFor: 'Understanding a concept, debugging your own reasoning, and learning to ask better questions.', approach: 'A question-led style: clarify what you know, inspect assumptions, then work towards an answer in small steps.', prompt: 'Help me reason through a Python problem without giving me the solution immediately.' },
  { slug: 'interview-prep', number: '02', name: 'Interview Preparation', focus: 'Practise with purpose', description: 'Structure your thinking and prepare for common technical interview challenges.', initials: 'IP', tone: 'lavender', bestFor: 'Technical interview preparation, explaining trade-offs, and practising structured answers.', approach: 'A focused practice style: define the problem, communicate constraints, compare approaches, and reflect on trade-offs.', prompt: 'Give me a practice interview question and help me structure my answer.' },
  { slug: 'supportive-learning', number: '03', name: 'Supportive Learning', focus: 'Take it step by step', description: 'Break unfamiliar topics into manageable explanations and practical next actions.', initials: 'SL', tone: 'peach', bestFor: 'Starting an unfamiliar topic, rebuilding confidence, and finding a manageable first step.', approach: 'A paced explanatory style: begin with plain language, connect ideas to examples, and finish with one achievable action.', prompt: 'Explain a difficult technical topic in small steps, checking my understanding as we go.' },
];

export default function MentorsPage() {
  return (
    <>
      <a className="skip-link" href="#page-content">Skip to main content</a>
      <main className="app-shell">
      <SiteHeader active="/mentors" status="Preview" />
      <section id="page-content" tabIndex={-1} className="page-intro" aria-labelledby="page-title"><p className="eyebrow"><span className="eyebrow-line" /> YOUR LEARNING COMPANIONS</p><div className="intro-title-row"><div><h1 id="page-title">Meet your <span className="heading-accent">mentors.</span></h1><p className="hero-copy">Compare three learning approaches and choose the kind of guidance that fits your challenge.</p></div><span className="availability-pill"><span className="status-dot status-dot-muted" /> Conversation service pending</span></div></section>
      <section className="mentor-portrait-strip" aria-label="Mentor team">
        <div className="mentor-portrait-item"><Image src="/Ducks/mentors/ADM_H_02.png" alt="Administration mentor portrait" width={64} height={64} /><span>Administration</span></div>
        <div className="mentor-portrait-item"><Image src="/Ducks/mentors/CYB_H_02.png" alt="Cybersecurity mentor portrait" width={64} height={64} /><span>Cybersecurity</span></div>
        <div className="mentor-portrait-item"><Image src="/Ducks/mentors/MKT_H_02.png" alt="Marketing mentor portrait" width={64} height={64} /><span>Marketing</span></div>
        <div className="mentor-portrait-item"><Image src="/Ducks/mentors/SYS_H_02.png" alt="Systems mentor portrait" width={64} height={64} /><span>Systems</span></div>
      </section>
      <section className="mentor-notice" role="note"><span className="notice-icon" aria-hidden="true">i</span><p><strong>Concept profiles only.</strong> These descriptions and example prompts are product previews, not live AI agents. Conversations remain unavailable until the Oscar API and authenticated session service are ready.</p></section>
      <section className="section-block mentor-section" aria-labelledby="mentors-heading"><div className="section-heading"><div><p className="eyebrow">COMPARE APPROACHES</p><h2 id="mentors-heading">Three ways to make progress.</h2></div><span className="section-note">3 profile concepts</span></div>
        <div className="mentor-grid">{mentorProfiles.map((mentor) => <article className="mentor-card mentor-directory-card" key={mentor.slug}>
          <div className="mentor-card-top"><span className={`mentor-avatar mentor-avatar-${mentor.tone}`}>{mentor.initials}</span><span className="module-number">{mentor.number}</span></div><p className="mentor-focus">{mentor.focus}</p><h3>{mentor.name}</h3><p className="mentor-description">{mentor.description}</p>
          <div className="mentor-detail"><h4>Best for</h4><p>{mentor.bestFor}</p><h4>How it works</h4><p>{mentor.approach}</p><h4>Example question</h4><blockquote>{mentor.prompt}</blockquote></div>
          <div className="mentor-card-footer"><span className="unavailable-label">Sessions unavailable</span><span className="disabled-action" aria-disabled="true">Coming soon</span></div>
        </article>)}</div>
      </section>
      <div className="page-bottom-nav"><Link className="text-link" href="/roadmap">Build a learning path <span aria-hidden="true">→</span></Link><Link className="text-link" href="/profile">Create your profile <span aria-hidden="true">→</span></Link></div>
      <SiteFooter />
    </main>
    </>
  );
}
