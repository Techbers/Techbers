import { Link } from "react-router-dom";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { founderdata } from "../Constants";

export default function AboutPage() {
  return (
    <main>
      <section className="inner-hero about-hero">
        <div className="site-shell about-hero-grid"><div><p className="eyebrow">About Techbers</p><h1>A software partner focused on useful, maintainable products.</h1><p>We help agencies and businesses turn technical requirements into dependable digital systems.</p></div><div className="about-principle"><span>01</span><h2>Business problem first</h2><p>Technology decisions start with the outcome: the workflow, the customer need and the team&apos;s ability to maintain the product.</p></div></div>
      </section>

      <section className="section"><div className="site-shell about-story"><div><p className="eyebrow">How we work</p><h2>Engineering that is clear enough to trust</h2></div><div><p>Techbers works with digital agencies and growing businesses that need capable technical execution. Our approach combines planning, practical engineering and clear communication.</p><p>We are building a collaboration model that makes responsibility clear, progress visible and handover structured.</p></div></div></section>

      <section className="section section-tint"><div className="site-shell"><div className="section-heading"><p className="eyebrow">Working principles</p><h2>What partners can expect from us</h2></div><div className="about-principles">{["Business-first problem solving","Clear technical communication","Structured scope and planning","Maintainable implementation","Flexible project collaboration","Secure, documented delivery","Practical AI and automation","Ongoing technical support"].map((item, i) => <article key={item}><span>{String(i + 1).padStart(2, "0")}</span><h3>{item}</h3><FiCheck /></article>)}</div></div></section>

      <section className="section leadership-section"><div className="site-shell"><div className="section-heading heading-row"><div><p className="eyebrow">Leadership</p><h2>People accountable for delivery</h2></div><Link className="text-link" to="/contact">Work with the team <FiArrowRight /></Link></div><div className="leader-grid">{founderdata.map((founder, index) => <article key={founder.id}><div className="leader-image"><div className="leader-image-overlay" /><img src={founder.img} alt={`${founder.name}, ${founder.title}`} loading="lazy" /><span className="leader-number">{String(index + 1).padStart(2, "0")}</span></div><div className="leader-body"><div><h3>{founder.name}</h3><p>{founder.title}</p></div><div className="leader-links"><a href={founder.mail} aria-label={`Email ${founder.name}`}>Email</a><a href={founder.linkdin} target="_blank" rel="noreferrer" aria-label={`${founder.name} on LinkedIn`}>LinkedIn</a></div></div></article>)}</div></div></section>

      <section className="about-partnership"><div className="site-shell"><div><p className="eyebrow">Work with Techbers</p><h2>Need a technical partner who understands the business context?</h2></div><div><p>Whether you need direct product development or a white-label engineering team behind your agency, we begin with a clear discovery conversation.</p><Link className="button button-primary" to="/contact">Start a Conversation <FiArrowRight /></Link></div></div></section>
    </main>
  );
}
