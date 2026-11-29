import { Link } from "react-router-dom";
import { FiArrowRight, FiCheck, FiExternalLink } from "react-icons/fi";

const projects = [
  {
    title: "ECOM NEW YORK",
    category: "Multi-role e-commerce platform",
    image: "/Creative & Modern UI Design of E-commerce Application of Headphones_.jpeg",
    description: "A role-based commerce platform designed around distinct customer, merchant and administrative experiences.",
    challenge: "Bring storefront shopping, merchant operations and platform administration into a coherent product while keeping each role's workflow clear.",
    solution: "Organized the platform around dedicated dashboards and commerce workflows, with product, order and account areas plus Stripe Connect-oriented payment handling.",
    features: ["Customer storefront and product discovery", "Merchant product and order management", "Role-based administrative dashboards", "Account and order workflows", "Stripe Connect payment integration"],
    stack: ["React", "Node.js", "MongoDB", "Stripe Connect"],
  },
  {
    title: "GearHub",
    category: "Cycling e-commerce experience",
    image: "/Bike Ecommerce App UI.jpeg",
    description: "A mobile-first product shopping concept for cycling equipment and accessories.",
    challenge: "Help customers browse a broad catalog and find suitable equipment quickly.",
    solution: "Created a clear product discovery experience with category-led browsing and comparison-friendly product presentation.",
    features: ["Product catalog", "Category browsing", "Product detail experience", "Mobile shopping flows"],
    stack: ["React", "Responsive UI"],
  },
  {
    title: "HealthMate",
    category: "Health and wellness application",
    image: "/Health Assistant App.jpeg",
    description: "A health assistance interface for activity, nutrition and personal well-being tracking.",
    challenge: "Make health data and personalized guidance easy to understand in a single experience.",
    solution: "Combined health tracking areas with clear recommendations and an approachable mobile interface.",
    features: ["Health tracking", "Personal recommendations", "Activity and nutrition views", "Progress-oriented dashboards"],
    stack: ["React", "Dashboard UI"],
  },
  {
    title: "NightPulse",
    category: "Sleep tracking application",
    image: "/Sleep tracker_ Little prince.jpeg",
    description: "A sleep-focused product interface for tracking patterns and supporting healthier routines.",
    challenge: "Turn sleep observations into understandable insights without overwhelming the user.",
    solution: "Designed sleep tracking, cycle information and guidance as focused, accessible product flows.",
    features: ["Sleep cycle tracking", "Personal sleep insights", "Routine guidance", "Smart alarm concept"],
    stack: ["React", "Mobile UI"],
  },
];

export default function CasesPage() {
  return (
    <main>
      <section className="inner-hero cases-hero">
        <div className="site-shell cases-hero-grid">
          <div><p className="eyebrow">Selected project experience</p><h1>Work built around real product requirements.</h1><p>Explore demonstrable web, mobile and commerce applications, with a clear view of the problem, solution and technologies involved.</p></div>
          <div className="case-hero-proof"><p>ECOM NEW YORK</p><strong>Commerce platform</strong><div><span>Storefront</span><span>Merchant</span><span>Admin</span></div></div>
        </div>
      </section>

      <section className="section">
        <div className="site-shell">
          <div className="section-heading heading-row"><div><p className="eyebrow">Project portfolio</p><h2>From interface to production-ready product thinking</h2></div><Link className="text-link" to="/contact">Discuss a similar project <FiArrowRight /></Link></div>
          <div className="case-list">
            {projects.map((project, index) => (
              <article className={`case-study ${index === 0 ? "featured-case" : ""}`} key={project.title}>
                <div className="case-media"><img src={project.image} alt={`${project.title} interface`} loading={index === 0 ? "eager" : "lazy"} /><span>{String(index + 1).padStart(2, "0")}</span></div>
                <div className="case-body">
                  <p className="case-category">{project.category}</p>
                  <h2>{project.title}</h2>
                  <p className="case-description">{project.description}</p>
                  <div className="case-details"><div><h3>Business challenge</h3><p>{project.challenge}</p></div><div><h3>Our solution</h3><p>{project.solution}</p></div></div>
                  <div className="case-capabilities"><h3>Key capabilities</h3><ul>{project.features.map((feature) => <li key={feature}><FiCheck /> {feature}</li>)}</ul></div>
                  <div className="case-stack">{project.stack.map((technology) => <span key={technology}>{technology}</span>)}</div>
                  <Link className="text-link" to="/contact">Discuss this kind of project <FiArrowRight /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="case-conversion"><div className="site-shell"><p className="eyebrow">Your project</p><h2>Need a dependable team to turn an idea into software?</h2><p>We can clarify requirements, plan the technical approach and support implementation through launch and handover.</p><div><Link className="button button-primary" to="/contact">Start a Conversation <FiArrowRight /></Link><Link className="button button-secondary" to="/agency-partnership">Agency Partnership <FiExternalLink /></Link></div></div></section>
    </main>
  );
}
