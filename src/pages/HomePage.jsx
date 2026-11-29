import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCode,
  FiLayers,
  FiCpu,
  FiZap,
  FiCloud,
  FiShoppingBag,
  FiShield,
  FiCheckCircle,
} from "react-icons/fi";

const audiences = [
  ["Digital Agencies", "Technical capacity that protects your delivery dates and client relationships."],
  ["Marketing Agencies", "Reliable implementation for campaigns, platforms and high-converting experiences."],
  ["Creative Studios", "Production-ready engineering that gives ambitious designs a dependable foundation."],
  ["SaaS Companies", "Scalable products, integrations and maintainable systems for recurring software businesses."],
  ["Business Owners", "Custom software shaped around operational needs, not unnecessary complexity."],
  ["Startup Founders", "A practical product engineering partner from validated idea to launch and iteration."],
];

const services = [
  [FiCode, "Custom Web Development", "Fast, accessible web platforms built around clear business workflows.", "/web-development-service"],
  [FiLayers, "SaaS Application Development", "Secure, scalable multi-user products with maintainable architecture.", "/saas-product-service"],
  [FiCpu, "AI-Powered Applications", "Purposeful AI features connected to real data and user workflows.", "/ai-service"],
  [FiZap, "Business Automation", "Integrations and internal tools that reduce manual work and improve visibility."],
  [FiCloud, "API Development & Integrations", "Reliable APIs and third-party connections that keep systems working together."],
  [FiShoppingBag, "E-commerce & Custom Platforms", "Flexible storefront and platform engineering for complex commerce requirements."],
];

const process = [
  ["Discovery", "Goals, users and constraints"],
  ["Technical Planning", "Architecture and delivery approach"],
  ["Scope & Estimation", "Clear requirements and priorities"],
  ["Development", "Structured implementation"],
  ["Quality Assurance", "Testing and refinement"],
  ["Delivery & Handover", "Deployment and documentation"],
];

const projects = [
  {
    title: "ECOM NEW YORK",
    category: "Multi-role e-commerce platform",
    image: "/Creative & Modern UI Design of E-commerce Application of Headphones_.jpeg",
    description: "A multi-role commerce experience bringing storefront, merchant and administrative workflows into a single platform.",
    details: "The platform is organized around customer storefront experiences, merchant management and role-based dashboards. Implemented functionality includes product and order workflows, account areas and Stripe Connect-oriented payment architecture.",
  },
  {
    title: "NIKE Store Experience",
    category: "Webstore implementation",
    image: "/Nike web.jpeg",
    description: "A product-led storefront experience designed around browsing, product detail and clear purchase paths.",
  },
  {
    title: "Commerce Product Concepts",
    category: "E-commerce application design",
    image: "/Bike Ecommerce App UI.jpeg",
    description: "Demonstrable mobile and web commerce interfaces covering product discovery and shopping workflows.",
  },
];

export default function HomePage() {
  return (
    <main>
      <section className="premium-hero">
        <div className="site-shell premium-hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Software engineering partnership</p>
            <h1>Your Clients. <span>Their Vision.</span> Our Engineering.</h1>
            <p className="hero-lead">Techbers helps digital agencies and growing businesses build exceptional digital products through reliable web development, SaaS engineering, AI solutions and custom software.</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/agency-partnership">Discuss a Partnership <FiArrowRight /></Link>
              <Link className="button button-secondary" to="/cases">Explore Our Work</Link>
            </div>
          </div>
          <div className="delivery-stage" aria-label="Animated international client delivery process">
            <div className="stage-glow" />
            <video className="stage-video" autoPlay muted loop playsInline preload="metadata" poster="/SOFTWARE DEVELOPMENT COMPANY.jpg" aria-label="Techbers software development process">
              <source src="/Animation - 1709486077221 (1).webm" type="video/webm" />
            </video>
            <div className="stage-vignette" />
            <div className="stage-caption stage-caption-top"><span>01</span><div><small>DISCOVERY</small><strong>Scope with clarity</strong></div></div>
            <div className="stage-caption stage-caption-bottom"><span>02</span><div><small>DELIVERY</small><strong>Build, review, improve</strong></div></div>
            <div className="stage-process">
              <div className="process-pulse"><i /><i /><i /></div>
              <p>International collaboration</p>
              <div className="process-track"><span /><span /><span /></div>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Technology and experience">
        <div className="site-shell trust-grid">
          <p>Built for real production environments</p>
          <div><span>React</span><span>Node.js</span><span>Python</span><span>PostgreSQL</span><span>Stripe</span><span>Cloud</span></div>
        </div>
      </section>

      <section className="section">
        <div className="site-shell">
          <div className="section-heading"><p className="eyebrow">Who we work with</p><h2>Technical partnership for every kind of growth team</h2></div>
          <div className="audience-grid">{audiences.map(([title, text]) => <article className="audience-card" key={title}><div className="card-index"><FiCheckCircle /></div><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>

      <section className="section section-tint" id="services">
        <div className="site-shell">
          <div className="section-heading heading-row"><div><p className="eyebrow">Our services</p><h2>Engineering outcomes, not just feature lists</h2></div><Link className="text-link" to="/cases">See project experience <FiArrowRight /></Link></div>
          <div className="service-grid">{services.map(([Icon, title, text, link]) => <article className="service-card" key={title}><Icon /><h3>{title}</h3><p>{text}</p>{link && <Link to={link} aria-label={`Learn about ${title}`}>Learn more <FiArrowRight /></Link>}</article>)}</div>
        </div>
      </section>

      <section className="section" id="work">
        <div className="site-shell">
          <div className="section-heading heading-row"><div><p className="eyebrow">Selected project experience</p><h2>Demonstrable product work</h2></div><Link className="text-link" to="/cases">View all work <FiArrowRight /></Link></div>
          <div className="project-grid">{projects.map((project, i) => <article className={`project-card ${i === 0 ? "project-featured" : ""}`} key={project.title}><div className="project-image"><img src={project.image} alt={`${project.title} product interface`} loading={i === 0 ? "eager" : "lazy"} /></div><div className="project-content"><p>{project.category}</p><h3>{project.title}</h3><p>{project.description}</p>{project.details && <ul><li>Multi-role commerce workflows</li><li>Merchant and administrative dashboards</li><li>Stripe Connect payment architecture</li></ul>}<Link to="/cases">View case study <FiArrowRight /></Link></div></article>)}</div>
        </div>
      </section>

      <section className="section why-section">
        <div className="site-shell why-grid">
          <div><p className="eyebrow">Why Techbers</p><h2>A delivery partner built around clarity and ownership</h2><p>We make technical work easier to understand, plan and maintain, with decisions tied to the business problem rather than engineering for its own sake.</p></div>
          <div className="principle-grid">{["Business-first problem solving","Clear technical communication","Structured development","Maintainable software","Flexible collaboration","Practical AI implementation","Secure delivery","Long-term technical support"].map((item, i) => <div key={item}><span>{String(i + 1).padStart(2, "0")}</span><p>{item}</p></div>)}</div>
        </div>
      </section>

      <section className="partnership-banner">
        <div className="site-shell partnership-grid"><div><p className="eyebrow">Agency partnerships</p><h2>Your Development Team Behind the Scenes.</h2><p>Expand your agency&apos;s technical capabilities without expanding your in-house engineering team.</p></div><div><ul><li><FiShield /> White-label development</li><li><FiCheckCircle /> Confidential project delivery</li><li><FiCheckCircle /> Project-based or ongoing support</li><li><FiCheckCircle /> Client relationship protection</li></ul><Link className="button button-light" to="/agency-partnership">Explore Agency Partnerships <FiArrowRight /></Link></div></div>
      </section>

      <section className="section" id="process">
        <div className="site-shell">
          <div className="section-heading"><p className="eyebrow">Our process</p><h2>A clear path from idea to delivery</h2></div>
          <div className="process-grid">{process.map(([title, text], i) => <article key={title}><span>{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>

      <section className="delivery-section">
        <div className="site-shell delivery-grid"><div><p className="eyebrow">Delivery approach</p><h2>How we build confidence throughout a project</h2></div><div><p>Instead of testimonials we cannot verify, we lead with a transparent delivery approach: documented scope, visible progress, regular technical communication and a practical handover process.</p><Link className="text-link" to="/contact">Talk through your project <FiArrowRight /></Link></div></div>
      </section>

      <section className="final-cta">
        <div className="site-shell"><p className="eyebrow">Start a conversation</p><h2>Let&apos;s Build Something That Moves Your Business Forward.</h2><p>Have a development project, an idea or an agency partnership opportunity? Let&apos;s discuss how we can work together.</p><Link className="button button-primary" to="/contact">Start a Conversation <FiArrowRight /></Link></div>
      </section>
    </main>
  );
}
