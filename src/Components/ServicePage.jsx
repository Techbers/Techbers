import { Link } from "react-router-dom";
import { FiArrowRight, FiCheck } from "react-icons/fi";

export default function ServicePage({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  outcomes,
  capabilities,
  process,
  technologies,
}) {
  return (
    <main className="service-page">
      <section className="inner-hero service-hero">
        <div className="site-shell service-hero-grid">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p>{description}</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/contact">Discuss a Project <FiArrowRight /></Link>
              <Link className="button button-secondary" to="/cases">Explore Our Work</Link>
            </div>
          </div>
          <div className="service-visual">
            <div className="service-window-bar"><span /><span /><span /><b>Techbers / Delivery</b></div>
            <div className="service-window">
              <div className="service-orbit orbit-one" />
              <div className="service-orbit orbit-two" />
              {image && <img src={image} alt={imageAlt || title} loading="eager" />}
              <div className="service-status"><i /> Production-ready delivery</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="site-shell">
          <div className="section-heading heading-row">
            <div><p className="eyebrow">Business outcomes</p><h2>Built around the result your team needs</h2></div>
            <Link className="text-link" to="/agency-partnership">Agency delivery support <FiArrowRight /></Link>
          </div>
          <div className="service-outcome-grid">
            {outcomes.map((outcome, index) => (
              <article key={outcome.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{outcome.title}</h3>
                <p>{outcome.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="site-shell service-capability-grid">
          <div>
            <p className="eyebrow">Capabilities</p>
            <h2>Everything needed to move from requirement to production</h2>
            <p className="service-capability-intro">Our delivery approach combines product thinking, structured engineering and clear technical communication.</p>
            <Link className="text-link" to="/contact">Plan this capability <FiArrowRight /></Link>
          </div>
          <div className="capability-list">
            {capabilities.map((capability) => <p key={capability}><FiCheck /> {capability}</p>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="site-shell">
          <div className="section-heading"><p className="eyebrow">Delivery process</p><h2>Clear stages, visible progress</h2></div>
          <div className="process-grid service-process">
            {process.map((step, index) => <article key={step.title}><span>{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="technology-band">
        <div className="site-shell"><p className="eyebrow">Technology fit</p><div>{technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></div>
      </section>

      <section className="final-cta"><div className="site-shell"><p className="eyebrow">Start a conversation</p><h2>Have a project or agency requirement?</h2><p>Let&apos;s discuss the scope, technical direction and most suitable collaboration model.</p><Link className="button button-primary" to="/contact">Discuss Your Project <FiArrowRight /></Link></div></section>
    </main>
  );
}
