import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";
import {
  navLinks,
  webdata,
  Digital,
  Graphics,
  tech1,
  tech2,
  tech4,
  tech5,
  tech3,
  navLinks2,
  Video_edit,
} from "../Constants";
import { BiMenuAltRight } from "react-icons/bi";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  defaultTitle,
  titleMapping,
  titleMapping2,
  defaultTitle2,
} from "./titleMapping";
import { motion } from "framer-motion";
import Sidebar from "./Sidebar";

const Header = () => {

  const [isSidebarVisible, setSidebarVisibility] = useState(false);

  const [isScrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const outsideClickRef = useRef(null);

  const menuIconRef = useRef(null);

  const handleSidebarToggle = () => {
    setSidebarVisibility((prevState) => !prevState);
  };

  const handleOutsideClick = (event) => {
    if (
      isSidebarVisible &&
      outsideClickRef.current &&
      !outsideClickRef.current.contains(event.target) &&
      menuIconRef.current &&
      !menuIconRef.current.contains(event.target)
    ) {
      setSidebarVisibility(false);
    }
  };

  useEffect(() => {
    document.addEventListener("click", handleOutsideClick);
    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, [isSidebarVisible]);

  // End Logic For SideBar

  // Title Showing and Maping

  const [title, setTitle] = useState(defaultTitle);

  const updateTitle = () => {
    const newPath = location.pathname;
    const newTitle = titleMapping[newPath] || defaultTitle;
    setTitle(newTitle);
    document.title = newTitle;
  };

  useEffect(() => {
    updateTitle();
  }, [location.pathname]);

  // Title Showing and Maping

  // Title Showing paragraph and Maping

  const [title2, setTitle2] = useState(defaultTitle2);

  const updateTitle2 = () => {
    const newPath = location.pathname;
    const newTitle = titleMapping2[newPath] || defaultTitle2;
    setTitle2(newTitle);
  };

  useEffect(() => {
    updateTitle2();
  }, [location.pathname]);

  // Title Showing paragraph and Maping

  // for Services Dropdown 1
  const [open1, setOpen1] = useState(false);

  const handleOutsideClick1 = () => {
    setOpen1(!open1);
  };

  useEffect(() => {
    const service = document.getElementById("servicebutton");
    const icon = document.getElementById("serviceicon");
    let rotated = false;

    service.addEventListener("click", function () {
      if (!rotated) {
        icon.style.transform = "rotate(180deg)";
        rotated = true;
      } else {
        icon.style.transform = "rotate(0deg)";
        rotated = false;
      }

      icon.style.transition = "all 300ms ease-in-out";
    });
  }, []);


  const [openDropdown, setOpenDropdown] = useState(null);

  return (
    <section className="relative text-white  md5:my-2.5 mx-[0.530rem] my-2">
      <div className="wrapper rounded-2xl my-2 md9:h-[97.5vh] h-[91.5vh]">
        <div id="stars"></div>
        <div id="stars2"></div>
        <div id="stars3"></div>
        <div id="title"></div>
      </div>

      <div className="relative md16:top-[-740px] top-[-750px]">
        <div className="">
          <nav
            className={`flex justify-between items-center fixed right-0 md5:mx-[16px] mx-2 left-0 m-1 ${isScrolled ? "boxheader py-3 px-4" : "md5:px-8 px-5 py-6"
              }`}
            style={{ zIndex: 1000 }}
          >
            <div className="">
              <Link to="/" className="flex items-center gap-2">
                <img
                  src="./TB.png"
                  className="h-12 transition-all ease-in-out prologo md1:h-[52px] md5:h-15"

                  // style={{"objectFit" :"contain" , "width":"15%" , "aspectRatio/":"3/5" , "mixBlendMode":"color-burn"}}
                  alt=""
                />
                <h3 className="font-bold text-[18px] cursor-pointer">
                  Techbers
                </h3>
              </Link>
            </div>

            <div>
              <ul className="items-center hidden gap-8 md1:flex">
                {navLinks.map((link) => (
                  <li
                    key={link.id}
                    className={` ${isScrolled ? "font-semibold" : "font-normal"} text-mains hover:text-[#e2e3ecd8] text-[16px] transition-all duration-300 ease-in-out`}
                  >
                    <Link to={link.id}>{link.title}</Link>
                  </li>
                ))}

                <Dropdown
                  openDropdown={openDropdown}
                  setOpenDropdown={setOpenDropdown}
                />


                <motion.div
                  className="ml-auto" // This pushes it to the end
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link to="/contact-us">
                    <button
                      type="button"
                     className="flex items-center gap-4 px-4 py-3 text-white transition-all duration-300 ease-in-out rounded-lg shadow-lg hover:shadow-xl button4 bg-gradient-to-r from-blue-500 to-purple-600 hover:bg-primarycolor to-secondarycolor"
                    >
                      Keep in touch
                      <motion.span
                        animate={{ x: [0, 4, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                      >
                        <i className="fa-solid fa-arrow-right text-sm"></i>
                      </motion.span>
                    </button>
                  </Link>
                </motion.div>
              </ul>
            </div>

            {/* sidebar */}

            <Sidebar />

          </nav>
        </div>
        <Hero title={title} title2={title2} />
      </div>
    </section>
  );
};

const Hero = React.memo(({ title, title2 }) => {


  return (
    <motion.section
      className="h-[100vh] md9:pt-[100px] md5:pt-[250px] md5:top-0 top-[70px] md5:pb-20 pb-10 md3:mx-6 mx-[0.3rem] z-[100]"
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.8 }}
    >
      <div className="flex flex-col items-center justify-center h-full">
        {/* Title */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-center md10:text-[60px] md10:leading-[90px] md3:text-5xl md3:leading-[70px] font-bold md4:text-4xl md4:leading-[60px] md9:px-20 md5:text-[24px] md5:leading-[55px] md6:text-[22px] text-[20px] md6:leading-[50px] leading-[45px] px-4">
            {title}
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.div
          className="my-10 md5:my-14"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <p className="text-center md2:px-20 md2:text-2xl px-3 md4:text-xl text-[16px] md4:leading-[35px] leading-[25px]">
            {title2}
          </p>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          className="mt-10"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <button
            onClick={() => {
              // Update URL first
              window.history.pushState({}, '', "/let's-talk");
              // Then scroll to section
              document.getElementById('Contactus').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
              });
            }}
             className="flex items-center gap-4 px-4 py-3 text-white transition-all duration-300 ease-in-out rounded-lg shadow-lg hover:shadow-xl button4 bg-gradient-to-r from-blue-500 to-purple-600 hover:bg-primarycolor to-secondarycolor"
          >
            Let's Talk Now!
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <i className="fa-solid fa-arrow-right"></i>
            </motion.span>
          </button>

        </motion.div>
      </div>
    </motion.section>
  );
});


const Dropdown = ({ openDropdown, setOpenDropdown }) => {
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);
  const isOpen = openDropdown === "services";

  const handleToggle = () => {
    setOpenDropdown(isOpen ? null : "services");
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, setOpenDropdown]);

  // Icon animation and rotation
  useEffect(() => {
    const icon = document.getElementById("serviceicon");
    if (icon) {
      // Rotate animation
      icon.style.transform = isOpen ? "rotate(180deg)" : "rotate(0deg)";
      icon.style.transition = "transform 500ms cubic-bezier(0.68, -0.6, 0.32, 1.6)";
      
      // Add/remove 3D float animation
      if (isOpen) {
        icon.classList.add("animate-3d-float");
      } else {
        icon.classList.remove("animate-3d-float");
      }
    }
  }, [isOpen]);

  // Prevent scrolling when dropdown is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  return (
    <div className="relative">

      {/* 3D Animation styles */}
      <style jsx global>{`
        @keyframes float-3d {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotateX(0) rotateY(0);
            text-shadow: 0 0 0 rgba(255,255,255,0);
          }
          25% {
            transform: translate3d(2px, -3px, 5px) rotateX(5deg) rotateY(5deg);
            text-shadow: 2px -3px 5px rgba(255,255,255,0.3);
          }
          50% {
            transform: translate3d(-2px, 3px, 8px) rotateX(-5deg) rotateY(-5deg);
            text-shadow: -2px 3px 8px rgba(255,255,255,0.4);
          }
          75% {
            transform: translate3d(1px, -2px, 5px) rotateX(3deg) rotateY(3deg);
            text-shadow: 1px -2px 5px rgba(255,255,255,0.3);
          }
        }
        .animate-3d-float {
          animation: float-3d 2.5s ease-in-out infinite;
          transform-style: preserve-3d;
        }

        @keyframes dropdown-entrance {
          0% {
            opacity: 0;
            transform: perspective(1000px) rotateX(-15deg) translateY(-20px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: perspective(1000px) rotateX(0) translateY(0) scale(1);
          }
        }

        .animate-3d-dropdown {
          animation: dropdown-entrance 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
          transform-origin: top center;
        }

        .dropdown-3d-container {
          transform-style: preserve-3d;
          perspective: 1000px;
        }

        .dropdown-3d-content {
          transform: translateZ(20px);
          backface-visibility: hidden;
        }

        .hover-3d:hover {
          transform: translateZ(10px);
          transition: transform 300ms ease-out;
        }
      `}</style>

      {/* 3D Blur backdrop with parallax effect */}
      {isOpen && (
        <div className="fixed inset-0 backdrop-blur-xl z-[998] transform-gpu" />
      )}

      {/* 3D Animated button */}
      <div
        ref={buttonRef}
        className="text-mains text-white flex items-center gap-2 cursor-pointer text-[16px] relative z-[1000] hover-3d"
        onClick={handleToggle}
        id="servicebutton"
      >
        <h2 className="font-medium">Services</h2>
        <i
          className="fa-solid fa-angle-up text-lg transform-gpu"
          id="serviceicon"
          style={{ 
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            transformStyle: "preserve-3d"
          }}
        />
      </div>

      {/* 3D Dropdown content */}
      {isOpen && (
        <div
          ref={dropdownRef}
          className="fixed left-0 right-0 top-[13%] mx-[3rem] mt-3  max-w-full bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-2xl rounded-2xl shadow-2xl z-[1000] p-8 animate-3d-dropdown dropdown-3d-container"
          style={{ 
            // top: "calc(100% + 15px)",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.2)"
          }}
        >
          {/* 3D Animated Background Layer */}
          <div className="absolute inset-0 overflow-hidden rounded-2xl bg-gradient-to-br from-blue-100/20 to-purple-100/20 transform-gpu">
            <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSg0NSkiPjxyZWN0IHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNwYXR0ZXJuKSIvPjwvc3ZnPg==')]"></div>
          </div>

          {/* Main 3D Content */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 dropdown-3d-content">
            <ServiceSection3D 
              icon="fa-solid fa-globe"
              title="Web Development"
              services={webdata}
              colorFrom="from-blue-500"
              colorTo="to-purple-600"
              onClose={() => setOpenDropdown(null)}
            />

            <ServiceSection3D 
              icon="fa-brands fa-digital-ocean"
              title="Digital Marketing"
              services={Digital}
              colorFrom="from-purple-500"
              colorTo="to-pink-600"
              onClose={() => setOpenDropdown(null)}
            />

            <ServiceSection3D 
              icon="fa-solid fa-chart-simple"
              title="Graphic Design"
              services={Graphics}
              colorFrom="from-emerald-500"
              colorTo="to-cyan-600"
              onClose={() => setOpenDropdown(null)}
            />

            <ServiceSection3D 
              icon="fa-solid fa-chart-simple"
              title="Video Animation"
              services={Video_edit}
              colorFrom="from-amber-500"
              colorTo="to-red-600"
              onClose={() => setOpenDropdown(null)}
            />
          </div>

          {/* 3D Client Showcase */}
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center mt-16 dropdown-3d-content">
            <div className="md:w-[600px]">
              <h3 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent leading-tight">
                Trusted by <span className="text-black/50">Industry Leaders</span> Worldwide
              </h3>
            </div>
            <div className="flex flex-wrap justify-center gap-6 mt-8 md:mt-0">
              {[1, 2, 3].map((i) => (
                <div 
                  key={`client-${i}`}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover-3d"
                  style={{
                    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
                    border: "1px solid rgba(255,255,255,0.1)"
                  }}
                >
                  <img src="top_company_3.png" className="h-20 w-auto" alt={`Client ${i}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Premium 3D Service Section Component
const ServiceSection3D = ({ icon, title, services, colorFrom, colorTo, onClose }) => {
  return (
    <div 
      className="group hover-3d bg-white/5 backdrop-blur-sm rounded-xl p-6 transition-all duration-300 hover:bg-white/10"
      style={{
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
        border: "1px solid rgba(255,255,255,0.1)",
        transformStyle: "preserve-3d"
      }}
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="p-3 rounded-lg bg-gradient-to-br from-white/10 to-white/20 shadow-inner">
          <i className={`${icon} text-xl bg-gradient-to-r ${colorFrom} ${colorTo} bg-clip-text text-transparent`}></i>
        </div>
        <h2 className={`text-lg font-bold bg-gradient-to-r ${colorFrom} ${colorTo} bg-clip-text text-transparent`}>
          {title}
        </h2>
      </div>
      <ul className="space-y-3">
        {services.map((service) => (
          <li
            key={service.id}
            className="flex items-center gap-3 text-black/50 hover:text-balck transition-all duration-200 pl-2 py-1 rounded-lg hover:bg-white/5"
            onClick={onClose}
          >
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-500"></div>
            <Link 
              to={service.link} 
              className="text-sm font-medium"
            >
              {service.webtitle}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};


// Animation styles
const DropdownStyles = () => (
  <style jsx global>{`
    @keyframes fade-in {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    .animate-fade-in {
      animation: fade-in 0.3s ease-out forwards;
    }
    .transform-style-preserve-3d {
      transform-style: preserve-3d;
    }
  `}</style>
);




export default Header;
