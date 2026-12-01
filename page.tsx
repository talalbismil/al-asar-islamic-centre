'use client';

import { useState } from 'react';
import { ArrowUpRight, BookOpen, Brain, GraduationCap, HeartHandshake, Menu, X, Compass, LibraryBig, Microscope, Users, ChevronDown, Mail, MapPin, Phone, Send, Sparkles, BookMarked, Landmark, Lightbulb, ShieldCheck } from 'lucide-react';

const programmes = [
  { icon: BookOpen, title: 'Qur’anic & Islamic Studies', text: 'A thoughtful foundation in Qur’an, recitation, Seerah, Hadith, Islamic beliefs and practice, taught with care and respect for the tradition.' },
  { icon: GraduationCap, title: 'School Education', text: 'A structured foundation in language, mathematics, science and the essential skills students need for further study.' },
  { icon: Brain, title: 'Reasoning & Intellectual Growth', text: 'Encouraging students to ask meaningful questions, understand arguments, think critically and express ideas with confidence.' },
  { icon: Microscope, title: 'Science & Discovery', text: 'Building curiosity about the natural world through observation, evidence, practical activities and scientific thinking.' },
  { icon: LibraryBig, title: 'Languages & Literature', text: 'Developing communication and a love of reading through Arabic, Urdu and English language and literature.' },
  { icon: HeartHandshake, title: 'Character & Community', text: 'Nurturing honesty, compassion, responsibility, discipline, respect and service to the wider community.' },
];

const values = [
  { n: '01', title: 'Tradition', text: 'Rooted in the Qur’an, Sunnah and the rich intellectual heritage of Islamic scholarship.' },
  { n: '02', title: 'Reason', text: 'Learning to think carefully, ask sincere questions and evaluate ideas with intellectual humility.' },
  { n: '03', title: 'Knowledge', text: 'Taking both religious learning and contemporary academic disciplines seriously.' },
  { n: '04', title: 'Character', text: 'Turning knowledge into good conduct, responsibility and service to others.' },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ student: '', guardian: '', phone: '', programme: 'Islamic and School Education', message: '' });
  const nav = [['Our approach', '#approach'], ['Programmes', '#programmes'], ['Learning culture', '#culture'], ['Admissions', '#admissions']];
  function submitEnquiry(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = encodeURIComponent(`Admission enquiry — ${form.student}`);
    const body = encodeURIComponent(`Student name: ${form.student}\nParent/guardian: ${form.guardian}\nContact number: ${form.phone}\nProgramme of interest: ${form.programme}\nAdditional message: ${form.message}\n\nPlease replace the recipient email with the institution's official email address before sending.`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }
  return <main>
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Al Asar Islamic Centre home"><span className="brand-mark"><span>ٱ</span></span><span className="brand-copy"><strong>AL ASAR</strong><small>ISLAMIC CENTRE · DOMELI</small></span></a>
      <nav className={`desktop-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
        {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
      <a className="header-cta" href="#admissions">Enquire about admission <ArrowUpRight size={15}/></a>
      <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <section className="hero" id="home">
      <div className="hero-texture" aria-hidden="true"/>
      <div className="hero-content">
        <div className="overline light"><span/> AN INTEGRATED APPROACH TO EDUCATION</div>
        <h1>Rooted in faith.<br/><em>Open to the world.</em></h1>
        <p className="hero-lede">An education that nurtures the soul, sharpens the mind and prepares young people to meet the world with knowledge, wisdom and character.</p>
        <div className="hero-actions"><a className="button button-cream" href="#approach">Discover our approach <ArrowUpRight size={16}/></a><a className="text-link light-link" href="#programmes">Explore learning <span>↓</span></a></div>
        <div className="hero-note"><span className="arabic">اقْرَأْ</span><span className="note-rule"/><span>Read · Reflect · Understand</span></div>
      </div>
      <div className="hero-art" aria-hidden="true"><div className="art-orbit orbit-a"/><div className="art-orbit orbit-b"/><div className="art-arch"><div className="arch-inner"/><div className="arch-window"/></div><div className="art-star">✳</div><div className="art-caption">KNOWLEDGE<br/>WITH PURPOSE</div></div>
      <div className="hero-bottom"><span>AL ASAR ISLAMIC CENTRE</span><span>DOMELI</span><span>TRADITION · REASON · KNOWLEDGE · CHARACTER</span></div>
    </section>

    <section className="intro section-wrap" id="approach">
      <div className="intro-label"><span className="overline">WHO WE ASPIRE TO BE</span><span className="vertical-rule"/><span className="arabic-small">بِسْمِ اللَّهِ</span></div>
      <div className="intro-copy"><h2>Education is more than the transfer of information. It is the cultivation of <em>human potential.</em></h2><p>At Al Asar Islamic Centre, our educational vision brings together the depth of Islamic learning and the opportunities of contemporary education. We believe students should grow in faith while developing the curiosity, understanding and practical abilities to contribute meaningfully to society.</p><p className="small-note">Our website presents the educational direction we aspire to develop. Programme details and institutional information can be confirmed directly with the Centre.</p></div>
    </section>

    <section className="principles-section" id="culture">
      <div className="section-wrap">
        <div className="section-heading"><div><span className="overline">THE FOUNDATION</span><h2>Four principles.<br/><em>One whole education.</em></h2></div><p>A balanced education does not force students to choose between spiritual depth and intellectual ambition. It gives each its proper place.</p></div>
        <div className="principle-grid">{values.map(v => <article className="principle" key={v.n}><span className="principle-number">{v.n}</span><div className="principle-line"/><h3>{v.title}</h3><p>{v.text}</p></article>)}</div>
      </div>
    </section>

    <section className="programmes-section section-wrap" id="programmes">
      <div className="section-heading programmes-heading"><div><span className="overline">A CONNECTED LEARNING EXPERIENCE</span><h2>Learning with <em>breadth and depth.</em></h2></div><p>Our integrated vision connects foundational Islamic learning with academic knowledge, language, inquiry and the formation of character.</p></div>
      <div className="programme-grid">{programmes.map((p, i) => { const Icon = p.icon; return <article className="programme-card" key={p.title}><div className="programme-top"><span className="programme-icon"><Icon size={21}/></span><span className="programme-index">0{i+1}</span></div><h3>{p.title}</h3><p>{p.text}</p><span className="card-bottom-line"/></article> })}</div>
      <p className="disclaimer">These are the areas of our proposed integrated educational approach, not a published list of currently operating classes or qualifications. Please contact the Centre to confirm current programmes.</p>
    </section>

    <section className="quote-section"><div className="quote-mark">“</div><blockquote>Knowledge should deepen our understanding, refine our character and increase our responsibility towards others.</blockquote><div className="quote-attribution"><span/> THE EDUCATIONAL SPIRIT WE SEEK TO CULTIVATE</div><div className="quote-pattern" aria-hidden="true">✳</div></section>

    <section className="culture-section section-wrap">
      <div className="culture-copy"><span className="overline">A CULTURE OF CURIOSITY</span><h2>Make room for<br/><em>the big questions.</em></h2><p>Students need more than answers to memorise. They need opportunities to explore how we know, how we reason, how the natural world works and how knowledge can be used responsibly.</p><p>Reading, discussion, practical investigation, thoughtful questioning and clear communication can help make learning active and lasting.</p><a className="text-link dark-link" href="#admissions">Start a conversation <ArrowUpRight size={15}/></a></div>
      <div className="culture-list"><div className="culture-item"><span><BookMarked size={19}/></span><div><h3>Read widely</h3><p>Build a habit of reading across Islamic scholarship, science, history and literature.</p></div></div><div className="culture-item"><span><Lightbulb size={19}/></span><div><h3>Ask thoughtfully</h3><p>Learn to frame questions, examine evidence and engage respectfully with disagreement.</p></div></div><div className="culture-item"><span><Compass size={19}/></span><div><h3>Explore practically</h3><p>Connect ideas with problem-solving, observation, projects and real-world experience.</p></div></div><div className="culture-item"><span><Users size={19}/></span><div><h3>Grow together</h3><p>Develop confidence, cooperation, empathy and a sense of shared responsibility.</p></div></div></div>
    </section>

    <section className="admissions-section" id="admissions"><div className="section-wrap admissions-grid"><div className="admissions-copy"><span className="overline light">TAKE THE NEXT STEP</span><h2>Begin a conversation<br/><em>about learning.</em></h2><p>For admission information, programme details or a conversation about the Centre's educational approach, please send an enquiry. The Centre can share current availability and requirements directly.</p><div className="contact-placeholder"><MapPin size={17}/><span>Domeli, Pakistan</span><span className="contact-divider"/><span>Official contact details to be confirmed</span></div></div>
      <form className="enquiry-form" onSubmit={submitEnquiry}><div className="form-heading"><span>ADMISSION & GENERAL ENQUIRY</span><Sparkles size={17}/></div><label>Student's name<input required value={form.student} onChange={e=>setForm({...form,student:e.target.value})} placeholder="Enter student's full name"/></label><label>Parent / guardian name<input required value={form.guardian} onChange={e=>setForm({...form,guardian:e.target.value})} placeholder="Enter parent or guardian name"/></label><label>Contact number<input required type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="03XX XXXXXXX"/></label><label>Area of interest<select value={form.programme} onChange={e=>setForm({...form,programme:e.target.value})}><option>Islamic and School Education</option><option>Qur’anic and Islamic Studies</option><option>School Education</option><option>General information</option></select></label><label>Message <textarea rows={3} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="How can the Centre help you?"/></label><button className="button button-green" type="submit">Prepare enquiry email <Send size={15}/></button><p className="form-footnote">This form opens an email draft on your device. It does not submit data to a server. The Centre's official email address must be added before launch.</p>{submitted && <p className="form-success" role="status">Your email draft should now be open. If it did not open, please contact the Centre directly.</p>}</form>
    </div></section>

    <footer className="site-footer"><div className="footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark"><span>ٱ</span></span><span className="brand-copy"><strong>AL ASAR</strong><small>ISLAMIC CENTRE · DOMELI</small></span></a><p>Tradition · Reason · Knowledge · Character</p><a className="back-top" href="#home">Back to top ↑</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Al Asar Islamic Centre, Domeli</span><span>Website concept and first edition</span></div></footer>
  </main>;
}
