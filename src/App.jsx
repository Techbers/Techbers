import { useEffect, useState } from "react";
// import Web_App from "./Components/Services_Components/Web_App";
// import AI_Product from "./Components/Services_Components/AI_Product";
// import Blockchain from "./Components/Services_Components/Blockchain";
// import Saas_Product from "./Components/Services_Components/Saas_Product";
// import Dev_Ops from "./Components/Services_Components/Dev_Ops";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./Components/Header";
import Services from "./Components/Services";
import Our_work from "./Components/Our_work";
import OurValues from "./Components/OurValues";
import Why_us from "./Components/Why_us";
import Our_Tech from "./Components/Our_Tech";
import Succes_Achieve from "./Components/Succes_Achieve";
import Clients from "./Components/Clients";
import Contect_us from "./Components/Contect_us";
import Our_partners from "./Components/Our_partners";
import Footer from "./Components/Footer";
import Our_works from "./Components/Our_workfold/Our_works";
import TechBers from "./Components/About_Techbers/TechBers";
import ScrollToTop from "./ScrollToTop";
import DowntoUp from "./Components/DowntoUp";
import Get_in_touch from "./Components/Get_in_touch";
import Preloader from "./Components/Preloader";
import Skelton from "./Components/SkeltonLoader/Skelton";
import { Digital, Graphics, coreservice, webdata } from "./Constants";
import Website_Development from "./Components/Website_Development";
import Mobile_App from "./Components/Services_Components/Mobile_App";
import Web_develop from "./Components/Services_Components/Web_develop";
import AI_Based from "./Components/Services_Components/AI_Based";
import Saas_Apps from "./Components/Services_Components/Saas_Apps";
import Block_chain from "./Components/Services_Components/Block_chain";
import Dev_ops from "./Components/Services_Components/Dev_ops";
import Technologies_ferm from "./Components/Services_Components/Technologies_ferm";
import How_We_Elevate from "./Components/How We Elevate";
import Our_process from "./Components/Our_process";
const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [showTechbersSkeleton, setShowTechbersSkeleton] = useState(true);
  const [previousPath, setPreviousPath] = useState(null);

  // Main Loading

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  // Locations Accessing

  const location = useLocation();
  useEffect(() => {
    if (location.pathname !== previousPath) {
      setShowTechbersSkeleton(true);
    }

    if (location.pathname === "/") {
      setShowTechbersSkeleton(true);
      setTimeout(() => {
        setShowTechbersSkeleton(false);
      }, 1000);
    }
    if (location.pathname === "/about-techber") {
      console.log("About Techber route is active");
      setShowTechbersSkeleton(true);
      setTimeout(() => {
        setShowTechbersSkeleton(false);
      }, 1000);
    }
    if (location.pathname === "/works") {
      console.log("About Techber route is active");
      setShowTechbersSkeleton(true);
      setTimeout(() => {
        setShowTechbersSkeleton(false);
      }, 1000);
    }
    const currentPath = window.location.pathname;
    const matchingService = coreservice.find(
      (service) => service.link === currentPath
    );
    if (matchingService) {
      setShowTechbersSkeleton(true);
      setTimeout(() => {
        setShowTechbersSkeleton(false);
      }, 2000);
    }

    if (location.pathname === "/contact-us") {
      setShowTechbersSkeleton(true);

      setTimeout(() => {
        setShowTechbersSkeleton(false);
      }, 1000);
    }

    webdata.map((service) => {
      if (location.pathname === service.link) {
        setShowTechbersSkeleton(true);
        setTimeout(() => {
          setShowTechbersSkeleton(false);
        }, 1000);
      }
    });

    Digital.map((service) => {
      if (location.pathname === service.link) {
        setShowTechbersSkeleton(true);
        setTimeout(() => {
          setShowTechbersSkeleton(false);
        }, 1000);
      }
    });

    Graphics.map((service) => {
      if (location.pathname === service.link) {
        setShowTechbersSkeleton(true);
        setTimeout(() => {
          setShowTechbersSkeleton(false);
        }, 1000);
      }
    });

    setPreviousPath(location.pathname);
  }, [location, previousPath]);

  return (
    <section className="">
      <div
        className={`${isLoading ? "overflow-y-hidden" : "overflow-auto"
          } z-[1000]`}
      >
        <ScrollToTop />

        {isLoading ? (
          // <Preloader />
          // <Skelton />
          <>
            <Header />
            <Services />
            <Our_work />
            <OurValues />
            <Why_us />

            <Succes_Achieve />
            <Clients round="3xl" mar="4" />
            <Our_partners />

            <Contect_us />
            <DowntoUp />
            <Footer />
          </>
        ) : (
          <div>
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    {/* <Preloader /> */}
                    {/* <Skelton /> */}
                    <Header />
                    <Services />
                    <How_We_Elevate />
                    <Our_work />
                    <OurValues />
                    <Why_us />

                    <Succes_Achieve />
                    <Clients round="3xl" mar="4" />
                    <Our_process />
                    <Our_partners />
                    <Contect_us />
                    <DowntoUp />
                    <Footer />
                  </>
                }
              />

              <Route
                path="/cases"
                element={
                  <>

                    <>
                      <Header title="Custom Website and Software Developmet Company" />
                      <Our_works />
                      {/* <Services /> */}
                      {/* <Clients round="3xl" mar="4" /> */}
                      <Contect_us />
                      <DowntoUp />
                      <Footer />
                    </>
                  </>
                }
              />

              <Route
                path="/about-techber"
                element={
                  <>


                    <Header />
                    <TechBers />
                    <OurValues />
                    <DowntoUp />
                    <Services />

                    <Clients />
                    <Contect_us />
                    <Footer />
                  </>
                }
              />

              <Route
                path="/blogs"
                element={
                  <>


                    <Header />
                    <Footer />
                  </>
                }
              />

              <Route
                path="/services"
                element={
                  <>
                    <Header />
                    <Our_work />
                    <Footer />

                  </>
                }
              />

              <Route
                path="/contact-us"
                element={
                  <>
                    <Header />
                    <Get_in_touch />
                    <OurValues />
                    <Our_work />
                    <Services />

                    <Clients />
                    <Contect_us />
                    <DowntoUp />
                    <Footer />
                  </>
                }
              />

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
                    <Technologies_ferm />
                    <Saas_Apps />
                    <Footer />
                  </>
                }
              />
              <Route
                path="/blockchain-service"
                element={
                  <>
                    <Header />
                    <Technologies_ferm />
                    <Block_chain />
                    <Footer />
                  </>
                }
              />
              <Route
                path="/dev-ops-service"
                element={
                  <>
                    <Header />
                    <Technologies_ferm />
                    <Dev_ops />
                    <Footer />
                  </>
                }
              />


              {/* {webdata.map((service) => (
                <Route
                  key={service.id}
                  path={`${service.link}`}
                  element={
                    <>
                      {showTechbersSkeleton ? (
                        <Skelton />
                      ) : (
                        <>
                          <Header />
                          <DevelopmentSer />
                          <Website_Development />
                          <QuickService />
                          <Our_work />
                          <Services />
                         
                          <Clients />
                          <Contect_us />
                          <Footer />
                        </>
                      )}
                    </>
                  }
                />
              ))}

              {Digital.map((service) => (
                <Route
                  key={service.id}
                  path={`${service.link}`}
                  element={
                    <>
                      {showTechbersSkeleton ? (
                        <Skelton />
                      ) : (
                        <>
                          <Header />
                          <DowntoUp />
                          <Services />
                         
                          <Clients />
                          <Contect_us />
                          <Footer />
                        </>
                      )}
                    </>
                  }
                />
              ))}

              {Graphics.map((service) => (
                <Route
                  key={service.id}
                  path={`${service.link}`}
                  element={
                    <>
                      {showTechbersSkeleton ? (
                        <Skelton />
                      ) : (
                        <>
                          <Header />
                          <DowntoUp />
                          <Services />
                         
                          <Clients />
                          <Contect_us />
                          <Footer />
                        </>
                      )}
                    </>
                  }
                />
              ))} */}

            </Routes>
          </div>
        )}
      </div>
    </section >
  );
};

const QuickService = () => {
  return (
    <div className="flex-row-reverse items-start gap-10 px-4 pt-16 bg-primarycolor pb-14 md10:flex">
      <div className="text-[18px] leading-[1.9] text-white md10:max-w-[600px]">
        <h2 className="">
          Feel free to inquire about our processes, technologies, workflows, and
          best practices concerning our SaaS services. We offer this
          consultation free of charge, and you can expect a response to your
          inquiry within 24 hours
        </h2>
      </div>
      <div className="mt-10 md10:my-0">
        <h2 className="text-2xl font-semibold text-white">
          Are you prepared for a quick and productive discussion? Lets connect
          and make progress together!
        </h2>
        <div className="mt-10 md10:my-4">
          <a href="#Contactus">
            <button
              type="button"
              className="px-4 py-3 text-white transition-all duration-300 ease-in-out rounded-lg button bg-secondarycolor hover:bg-secondarycolor"
            >
              Contact Us
            </button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default App;
