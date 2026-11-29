import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiMenu, FiX, FiArrowRight } from "react-icons/fi";

const links = [
  ["/", "Home"],
  ["/#services", "Services"],
  ["/cases", "Our Work"],
  ["/agency-partnership", "Agency Partnerships"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="site-shell nav-shell">
        <div className="nav-surface-glow" />
        <Link className="brand" to="/" aria-label="Techbers home"><img src="/TB.png" alt="" /><span>Techbers</span></Link>
        <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {links.map(([to, label]) => to.includes("#") ? <a key={to} href={to} onClick={() => setOpen(false)}>{label}</a> : <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => isActive ? "active" : ""}>{label}</NavLink>)}
          <Link className="nav-cta" to="/contact">Let&apos;s Talk <FiArrowRight /></Link>
        </nav>
        <button className="menu-button" type="button" aria-expanded={open} aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen((value) => !value)}>{open ? <FiX /> : <FiMenu />}</button>
      </div>
    </header>
  );
}
