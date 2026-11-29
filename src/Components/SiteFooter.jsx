import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-orb footer-orb-one" />
      <div className="footer-orb footer-orb-two" />
      <div className="site-shell footer-cta">
        <div><p>Start a partnership</p><h2>Have a project worth building properly?</h2></div>
        <Link className="button button-primary" to="/contact">Start a Conversation <FiArrowRight /></Link>
      </div>
      <div className="site-shell footer-grid">
        <div className="footer-brand"><Link className="brand" to="/"><img src="/TB.png" alt="" /><span>Techbers</span></Link><p>Reliable software engineering for digital agencies, startups and growing businesses.</p><a href="mailto:techbers170@gmail.com">techbers170@gmail.com</a></div>
        <div><h3>Services</h3><Link to="/web-development-service">Web Development</Link><Link to="/saas-product-service">SaaS Applications</Link><Link to="/ai-service">AI Solutions</Link><Link to="/dev-ops-service">DevOps</Link></div>
        <div><h3>Company</h3><Link to="/agency-partnership">Agency Partnerships</Link><Link to="/cases">Portfolio</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link></div>
        <div><h3>Contact</h3><p>Mediacom Plaza<br />Jarwa Wala Road<br />Faisalabad, Pakistan</p><a href="tel:+923096778445">+923096778445</a><a href="https://wa.me/923096778445" target="_blank" rel="noreferrer">WhatsApp</a></div>
      </div>
      <div className="site-shell footer-bottom"><p>© {new Date().getFullYear()} Techbers. All rights reserved.</p><div><a href="/privacy-policy">Privacy</a><a href="/terms">Terms</a></div></div>
    </footer>
  );
}
