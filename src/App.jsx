import { useEffect, lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./Components/SiteHeader";
import Footer from "./Components/SiteFooter";
import ScrollToTop from "./ScrollToTop";
import MotionSystem from "./Components/MotionSystem";

const HomePage = lazy(() => import("./pages/HomePage"));
const AgencyPage = lazy(() => import("./pages/AgencyPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const CasesPage = lazy(() => import("./pages/CasesPage"));
const BlogPage = lazy(() => import("./Components/Blog/Blog"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const MobilePage = lazy(() => import("./Components/Services_Components/Mobile_App"));
const WebPage = lazy(() => import("./Components/Services_Components/Web_develop"));
const AiPage = lazy(() => import("./Components/Services_Components/AI_Based"));
const SaasPage = lazy(() => import("./Components/Services_Components/Saas_Apps"));
const BlockchainPage = lazy(() => import("./Components/Services_Components/Block_chain"));
const DevOpsPage = lazy(() => import("./Components/Services_Components/Dev_ops"));

const metadata = {
  "/": ["Techbers | Engineering Partner for Digital Agencies and Growing Businesses", "Techbers builds scalable websites, SaaS products, AI solutions and custom software for agencies and business teams."],
  "/agency-partnership": ["Agency Development Partnerships | Techbers", "Partner with Techbers for confidential white-label development, project delivery and ongoing engineering support."],
  "/contact": ["Contact Techbers | Discuss Your Project", "Start a conversation with Techbers about custom software, SaaS, AI, web development or agency partnerships."],
  "/cases": ["Case Studies | Techbers", "Explore demonstrable software and digital product projects delivered or developed by Techbers."],
  "/case": ["Case Studies | Techbers", "Explore demonstrable software and digital product projects delivered or developed by Techbers."],
};

function PageShell({ children }) {
  const location = useLocation();
  useEffect(() => {
    const [title, description] = metadata[location.pathname] || ["Techbers", "Reliable software development and technology partnerships."];
    document.title = title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = description;
  }, [location.pathname]);
  return <><Header /><MotionSystem pathname={location.pathname} /><div className="page-motion" key={location.pathname}>{children}</div><Footer /></>;
}

function RouteLoader() {
  return (
    <div className="route-loader" role="status" aria-label="Loading Techbers"><span /><span /><span /></div>
  );
}

export default function App() {
  useEffect(() => {
    const prefetch = () => {
      import("./pages/ContactPage");
      import("./pages/AgencyPage");
      import("./pages/CasesPage");
      import("./pages/AboutPage");
    };
    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(prefetch, { timeout: 1500 });
      return () => window.cancelIdleCallback(idleId);
    }
    const timer = window.setTimeout(prefetch, 500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<RouteLoader />}>
        <Routes>
          <Route path="/" element={<PageShell><HomePage /></PageShell>} />
          <Route path="/agency-partnership" element={<PageShell><AgencyPage /></PageShell>} />
          <Route path="/contact" element={<PageShell><ContactPage /></PageShell>} />
          <Route path="/contact-us" element={<PageShell><ContactPage /></PageShell>} />
          <Route path="/cases" element={<PageShell><CasesPage /></PageShell>} />
          <Route path="/case" element={<PageShell><CasesPage /></PageShell>} />
          <Route path="/blogs" element={<PageShell><BlogPage /></PageShell>} />
          <Route path="/about" element={<PageShell><AboutPage /></PageShell>} />
          <Route path="/about-techber" element={<PageShell><AboutPage /></PageShell>} />
          <Route path="/mobile-app-development-service" element={<PageShell><MobilePage /></PageShell>} />
          <Route path="/web-development-service" element={<PageShell><WebPage /></PageShell>} />
          <Route path="/ai-service" element={<PageShell><AiPage /></PageShell>} />
          <Route path="/saas-product-service" element={<PageShell><SaasPage /></PageShell>} />
          <Route path="/blockchain-service" element={<PageShell><BlockchainPage /></PageShell>} />
          <Route path="/dev-ops-service" element={<PageShell><DevOpsPage /></PageShell>} />
          <Route path="*" element={<PageShell><HomePage /></PageShell>} />
        </Routes>
      </Suspense>
    </>
  );
}