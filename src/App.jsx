import { useEffect, useState, useMemo, lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Digital, Graphics, coreservice, webdata } from "./Constants";
import ScrollToTop from "./ScrollToTop";
import Top_Button from "./Components/Top_Button";
import Blog from "./Components/Blog/Blog";
import Test_Page from "./Components/Test_Page";

// Lazy load components
const Header = lazy(() => import("./Components/Header"));
const Footer = lazy(() => import("./Components/Footer"));
const Services = lazy(() => import("./Components/Services"));
const Our_work = lazy(() => import("./Components/Our_work"));

const Why_us = lazy(() => import("./Components/Why_us"));
const Succes_Achieve = lazy(() => import("./Components/Succes_Achieve"));
const Clients = lazy(() => import("./Components/Clients"));
const Contect_us = lazy(() => import("./Components/Contect_us"));
const Our_partners = lazy(() => import("./Components/Our_partners"));
const Our_works = lazy(() => import("./Components/Our_workfold/Our_works"));
const TechBers = lazy(() => import("./Components/About_Techbers/TechBers"));
const Get_in_touch = lazy(() => import("./Components/Get_in_touch"));
const OurValues = lazy(() => import("./Components/OurValues"));
const How_We_Elevate = lazy(() => import("./Components/How We Elevate"));
const Our_process = lazy(() => import("./Components/Our_process"));
const Mobile_App = lazy(() => import("./Components/Services_Components/Mobile_App"));
const Web_develop = lazy(() => import("./Components/Services_Components/Web_develop"));
const AI_Based = lazy(() => import("./Components/Services_Components/AI_Based"));
const Saas_Apps = lazy(() => import("./Components/Services_Components/Saas_Apps"));
const Block_chain = lazy(() => import("./Components/Services_Components/Block_chain"));
const Dev_ops = lazy(() => import("./Components/Services_Components/Dev_ops"));
const Technologies_ferm = lazy(() => import("./Components/Services_Components/Technologies_ferm"));

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-600 z-[9999]">
      <div className="text-center">
        <div className="flex justify-center mb-6">
          <div className="relative w-24 h-24">
            {/* TechBers logo animation */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 border-4 border-t-mains2_pro border-r-mains2_pro border-b-transparent border-l-transparent rounded-full animate-spin"></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-10 h-10 border-4 border-t-white border-r-white border-b-transparent border-l-transparent rounded-full animate-spin animation-delay-200"></div>
            </div>
          </div>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">TechBers</h2>
        <p className="text-gray-300 mb-6">Pioneering the future of software development</p>
        <div className="w-full bg-gradient-to-br from-blue-800 to-purple-700 rounded-full h-2.5 max-w-xs mx-auto">
          <div className="bg-mains2_pro h-2.5 rounded-full animate-pulse" style={{ width: '45%' }}></div>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Memoized routes configuration
  const routesConfig = useMemo(() => [
    {
      path: "/",
      components: [
        <Top_Button key="top-btn" />,
        <Services key="services" />,
        <How_We_Elevate key="how-we-elevate" />,
        <Our_work key="our-work" />,
        <OurValues key="our-values" />,
        <Why_us key="why-us" />,
        <Succes_Achieve key="success" />,
        <Clients key="clients" round="3xl" mar="4" />,
        <Our_process key="our-process" />,
        <Our_partners key="partners" />,
        <Contect_us key="contact" />
      ]
    },

    {
      path: "blogs",
      components: [
        <Blog />
      ]
    },

    {
      path: "test",
      components: [
        <Test_Page />
      ]
    },

    {
      path: "/cases",
      components: [
        <Our_works key="our-works" />,
        <Top_Button key="top-btn" />,
        <Contect_us key="contact" />
      ]
    },
    // {
    //   path: "/about-techber",
    //   components: [
    //     <TechBers key="techbers" />,
    //     <Succes_Achieve key="success" />,
    //     <Clients key="clients" />,
    //     <Contect_us key="contact" />
    //   ]
    // },
    {
      path: "/contact-us",
      components: [
        <Get_in_touch key="get-in-touch" />,
        // <OurValues key="our-values" />,
        // <Our_work key="our-work" />,
        // <Services key="services" />,
        // <Clients key="clients" />,
        // <Contect_us key="contact" />
      ]
    },
  ], []);

  // Generate routes dynamically
  const renderRoutes = useMemo(() => (
    <Routes location={location} key={location.pathname}>
      {routesConfig.map((route) => (
        <Route
          key={route.path}
          path={route.path}
          element={
            <>
              <Header />
              {route.components}
              <Footer />
            </>
          }
        />
      ))}

      {/* Service routes */}
      <Route
        path="/mobile-app-development-service"
        element={
          <>
            <Header />
            <Mobile_App />
            <Contect_us />
            <Footer />
          </>
        }
      />
      <Route
        path="/web-development-service"
        element={
          <>
            <Header />
            <Web_develop />
            <Contect_us />
            <Footer />
          </>
        }
      />
      <Route
        path="/ai-service"
        element={
          <>
            <Header />
            <AI_Based />
            <Contect_us />
            <Footer />
          </>
        }
      />
      <Route
        path="/saas-product-service"
        element={
          <>
            <Header />
            <Saas_Apps />
            <Contect_us />
            <Footer />
          </>
        }
      />
      <Route
        path="/blockchain-service"
        element={
          <>
            <Header />
            <Block_chain />
            <Contect_us />
            <Footer />
          </>
        }
      />
      <Route
        path="/dev-ops-service"
        element={
          <>
            <Header />
            <Dev_ops />
            <Contect_us />
            <Footer />
          </>
        }
      />
    </Routes>
  ), [location, routesConfig]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <section className="relative">
      <div className="overflow-auto z-[1000]">
        <ScrollToTop />
        <Suspense fallback={<LoadingScreen />}>
          {renderRoutes}
        </Suspense>
      </div>
    </section>
  );
};

export default App;