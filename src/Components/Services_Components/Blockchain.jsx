import React, {
    useState,
    useEffect,
    useRef,
    useCallback,
    useMemo,
  } from "react";
  import { BiMenuAltRight } from "react-icons/bi";
  import { Link } from "react-router-dom";
  import { defaultTitle, titleMapping } from "../titleMapping";
  import Typewriter from "typewriter-effect";
  import { motion } from "framer-motion";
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
  } from "../../Constants";
  const Mobile_App = () => {
    return (
      <div>
        <HeaderServices />
      </div>
    );
  };
  
  const HeaderServices = () => {
    // ASO Animation
  
    // Logic For SideBar
  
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
  
    // for Technology Dropdown 2
  
    const [open2, setOpen2] = useState(false);
  
    const handleOutsideClick2 = () => {
      setOpen2(!open2);
    };
  
    useEffect(() => {
      const service2 = document.getElementById("servicebutton2");
      const icon2 = document.getElementById("serviceicon2");
      let rotated = false;
  
      service2.addEventListener("click", function () {
        if (!rotated) {
          icon2.style.transform = "rotate(180deg)";
          rotated = true;
        } else {
          icon2.style.transform = "rotate(0deg)";
          rotated = false;
        }
  
        // Apply transition to smoothly animate the rotation
        icon2.style.transition = "all 300ms ease-in-out";
      });
    }, []);
    // for Technology Dropdown 2
  
    const [openDropdown, setOpenDropdown] = useState(null);
  
    return (
      <section className="relative text-white  md5:my-2.5 md5:mx-2.5 mx-2 my-2">
        <img
          src="./pexels-felix-mittermeier-956999.jpg"
          className="absolute inset-0 object-cover w-full h-full rounded-2xl"
          alt=""
        />
  
        <div>
          <div className="">
            <nav
              className={`flex justify-between items-center fixed right-0 md5:mx-[16px] mx-2 left-0 m-1 ${
                isScrolled ? "boxheader py-3 px-4" : "md5:px-8 px-5 py-6"
              }`}
              style={{ zIndex: 1000 }}
            >
              <div className="">
                <Link to="/" className="flex items-center gap-2">
                  <img
                    src="./TB.png"
                    className="h-12 transition-all ease-in-out prologo md1:h-[52px] md5:h-15"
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
                      className="text-mains hover:text-[#e2e3ecd8] text-[16px] transition-all duration-300 ease-in-out"
                    >
                      <Link to={link.id}>{link.title}</Link>
                    </li>
                  ))}
                  {/* <Dropdown
                      color="white"
                      openDropdown={openDropdown}
                      setOpenDropdown={setOpenDropdown}
                    />
    
                    <Technologies
                      openDropdown={openDropdown}
                      setOpenDropdown={setOpenDropdown}
                    /> */}
  
                  <Dropdown
                    openDropdown={openDropdown}
                    setOpenDropdown={setOpenDropdown}
                  />
                  <Technologies
                    openDropdown={openDropdown}
                    setOpenDropdown={setOpenDropdown}
                  />
  
                  <Link to="/contact-us">
                    <button
                      type="button"
                      className="button3 bg-primarycolor text-white px-3 py-3 rounded flex items-center gap-4 text-[16px] transition-transform duration-300 ease-in-out hover:animate-move-up-down"
                    >
                      Keep in touch
                    </button>
                  </Link>
                </ul>
              </div>
  
              {/* sidebar */}
  
              <div
                className={`h-menu2`}
                style={{ left: isSidebarVisible ? "0" : "-104%", zIndex: 1000 }}
                ref={outsideClickRef}
              >
                <div
                  className="flex items-end justify-end pt-5 cursor-pointer"
                  onClick={handleSidebarToggle}
                >
                  <i className="text-3xl text-black transition-all duration-200 ease-in-out fa-solid fa-circle-xmark hover:text-red-600"></i>
                </div>
  
                {navLinks.map((link) => (
                  <Link to={link.id} key={link.id}>
                    <li
                      key={link.id}
                      className="text-[0.9rem] list-none hover:bg-gray-200 py-2 px-4 cursor-pointer"
                    >
                      <h2 className="text-black font-[500] hover:text-[#163653] transition-all duration-300 ease-in">
                        {link.title}
                      </h2>
                    </li>
                  </Link>
                ))}
  
                {/* <Dropdown color="black" marl="2" col="black" /> */}
  
                <div
                  className="flex items-center gap-2 ml-4 text-black cursor-pointer"
                  onClick={handleOutsideClick1}
                  id="servicebutton"
                >
                  <h2>Services</h2>
                  <i className="fa-solid fa-angle-up" id="serviceicon"></i>
                </div>
  
                {open1 && (
                  <div
                    className={`md1:absolute left-0 right-0  -mt-4 top-24 max-w-full min-h-[430px] px-8 gap-y-8 gap-x-8 py-10  rounded-xl bg-primarycolor md10:overflow-y-hidden overflow-y-auto `}
                    role="menu"
                    aria-orientation="vertical"
                    aria-labelledby="menu-button"
                    tabIndex="-1"
                  >
                    <div className="items-center justify-between overflow-y-auto md1:flex">
                      {/* Your dropdown content */}
                      <div className="">
                        <ul className="">
                          <div className="flex items-center gap-2 ">
                            <i className="text-xl text-white fa-solid fa-globe"></i>
                            <h2 className="text-base font-bold text-white">
                              Custom Website Development
                            </h2>
                          </div>
                          <div className="flex gap-3 mt-3 flex-col font-[500]">
                            {webdata.map((webd) => (
                              <li
                                key={webd.id}
                                className="text-white flex items-center gap-4 text-[15px]"
                              >
                                <i className="fa-solid fa-circle-dot text-[10px] "></i>
                                <Link to={webd.link} className="">
                                  <h2 className=" hover:text-[#4a78a7] transition-all duration-300 ease-in-out">
                                    {webd.webtitle}
                                  </h2>
                                </Link>
                              </li>
                            ))}
                          </div>
                        </ul>
                      </div>
  
                      {/* Digital Marketing */}
  
                      <div className="mt-8 md1:mt-0">
                        <ul className="">
                          <div className="flex items-center gap-2 ">
                            <i className="text-xl text-white fa-brands fa-digital-ocean"></i>
                            <h2 className="text-base font-bold text-white ">
                              Digital Marketing
                            </h2>
                          </div>
                          <div className="flex   gap-3 mt-3 flex-col font-[500]">
                            {Digital.map((Digit) => (
                              <li
                                key={Digit.id}
                                className="text-white flex items-center gap-4 text-[15px]"
                              >
                                <i className="fa-solid fa-circle-dot text-[10px]"></i>
                                {/* <i className="fa-regular fa-circle-dot text-[12px]"></i> */}
                                <Link
                                  to={Digit.link}
                                  className="hover:text-[#395a7b] transition-all duration-300 ease-in-out "
                                >
                                  {Digit.webtitle}
                                </Link>
                              </li>
                            ))}
                          </div>
                        </ul>
                      </div>
  
                      {/* Graphics Designing */}
  
                      <div className="mt-8 md1:mt-0">
                        <ul className="">
                          <div className="flex items-center gap-2 ">
                            <i className="text-xl text-white fa-solid fa-chart-simple"></i>
                            <h2 className="text-base font-bold text-white">
                              Graphic Designing
                            </h2>
                          </div>
                          <div className="flex   gap-3 mt-3 flex-col font-[500]">
                            {Graphics.map((graphic) => (
                              <li
                                key={graphic.id}
                                className="text-white flex items-center  gap-4  text-[15px]"
                              >
                                <i className="fa-solid fa-circle-dot text-[10px]"></i>
                                {/* <i className="fa-regular fa-circle-dot text-[12px]"></i> */}
                                <Link
                                  to={graphic.link}
                                  className="hover:text-[#4a78a7] transition-all duration-300 ease-in-out"
                                >
                                  {graphic.webtitle}
                                </Link>
                              </li>
                            ))}
                          </div>
                        </ul>
                      </div>
  
                      {/* video Animation */}
  
                      <div className="mt-8 md1:mt-0">
                        <ul className="">
                          <div className="flex items-center gap-2 ">
                            <i className="text-xl text-white fa-solid fa-chart-simple"></i>
                            <h2 className="text-base font-bold text-white ">
                              Video Animation
                            </h2>
                          </div>
                          <div className="flex gap-3 mt-3 flex-col font-[500]">
                            {Graphics.map((graphic) => (
                              <li
                                key={graphic.id}
                                className="text-white flex items-center  gap-4  text-[15px]"
                              >
                                <i className="fa-solid fa-circle-dot text-[10px]"></i>
                                {/* <i className="fa-regular fa-circle-dot text-[12px]"></i> */}
                                <Link
                                  to={graphic.link}
                                  className="hover:text-[#4a78a7] transition-all duration-300 ease-in-out"
                                >
                                  {graphic.webtitle}
                                </Link>
                              </li>
                            ))}
                          </div>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
  
                {/* <Technologies color="black" marl="2" col="black" /> */}
                <div
                  className="flex items-center gap-2 ml-4 text-black cursor-pointer"
                  id="servicebutton2"
                  onClick={handleOutsideClick2}
                >
                  <h2>Technologies</h2>
                  <i className={`fa-solid fa-angle-up`} id="serviceicon2"></i>
                </div>
  
                {open2 && (
                  <div
                    className="md1:absolute left-0 right-0  top-24 md1:mx-2 min-h-[380px] max-w-full px-8   gap-y-8 gap-x-8 py-10  rounded-xl 
                                  bg-primarycolor
                                  md10:overflow-y-hidden overflow-y-auto 
                              "
                    role="menu"
                    aria-orientation="vertical"
                    aria-labelledby="menu-button"
                    tabIndex="-1"
                  >
                    <div className="grid-cols-2 md1:grid md2:grid-cols-3 gap-y-8 gap-x-14">
                      {/* Website data */}
                      <div className="">
                        <ul className="">
                          <div className="flex   gap-3 mt-3 flex-col font-[500]">
                            {tech1.map((webd) => (
                              <li
                                key={webd.id}
                                className="text-white flex items-center gap-4 hover:text-[#395a7b] transition-all duration-300 ease-in-out text-[15px]"
                              >
                                <i className="fa-solid fa-circle-dot text-[10px] "></i>
                                <Link to={webd.link} className="">
                                  {webd.title}
                                </Link>
                              </li>
                            ))}
                          </div>
                        </ul>
                      </div>
  
                      {/* Website data */}
                      <div className="mt-8 md1:mt-0">
                        <ul className="">
                          <div className="flex   gap-3 mt-3 flex-col font-[500]">
                            {tech2.map((webd) => (
                              <li
                                key={webd.id}
                                className="text-white flex items-center gap-4 hover:text-[#395a7b] transition-all duration-300 ease-in-out text-[15px]"
                              >
                                <i className="fa-solid fa-circle-dot text-[10px] "></i>
                                <Link to={webd.link} className="">
                                  {webd.title}
                                </Link>
                              </li>
                            ))}
                          </div>
                        </ul>
                      </div>
  
                      {/* Website data */}
                      <div className="mt-8 md1:mt-0">
                        <ul className="">
                          <div className="flex   gap-3 mt-3 flex-col font-[500]">
                            {tech4.map((webd) => (
                              <li
                                key={webd.id}
                                className="text-white flex items-center gap-4 hover:text-[#395a7b] transition-all duration-300 ease-in-out text-[15px]"
                              >
                                <i className="fa-solid fa-circle-dot text-[10px] "></i>
                                <Link to={webd.link} className="">
                                  {webd.title}
                                </Link>
                              </li>
                            ))}
                          </div>
                        </ul>
                      </div>
  
                      {/* Website data */}
                      <div className="mt-8 md1:mt-0">
                        <ul className="">
                          <div className="flex   gap-3 mt-3 flex-col font-[500]">
                            {tech5.map((webd) => (
                              <li
                                key={webd.id}
                                className="text-white flex items-center gap-4 hover:text-[#395a7b] transition-all duration-300 ease-in-out text-[15px]"
                              >
                                <i className="fa-solid fa-circle-dot text-[10px] "></i>
                                <Link to={webd.link} className="">
                                  {webd.title}
                                </Link>
                              </li>
                            ))}
                          </div>
                        </ul>
                      </div>
  
                      {/* Website data */}
                      <div className="mt-8 md1:mt-0">
                        <ul className="">
                          <div className="flex   gap-3 mt-3 flex-col font-[500]">
                            {tech3.map((webd) => (
                              <li
                                key={webd.id}
                                className="text-white flex items-center gap-4 hover:text-[#395a7b] transition-all duration-300 ease-in-out text-[15px]"
                              >
                                <i className="fa-solid fa-circle-dot text-[10px] "></i>
                                <Link to={webd.link} className="">
                                  {webd.title}
                                </Link>
                              </li>
                            ))}
                          </div>
                        </ul>
                      </div>
                    </div>
  
                    <div className="items-center justify-between hidden gap-24 mt-10 md1:flex">
                      <span>
                        <h2 className="text-xl ">
                          Keep in Touch with Our Expert Team Today
                        </h2>
                      </span>
                      <div className="flex gap-4">
                        <span>
                          <h2 className="flex items-center gap-2 mb-3 ">
                            <i className="fa-solid fa-circle-dot text-[10px] "></i>
                            Have a Question ?
                          </h2>
                          <a
                            href="mailto:Abdulrehmanimranali7@gmail.com"
                            className="text-base text-blue-600"
                          >
                            Abdulrehmanimranali7@gmail.com
                          </a>
                        </span>
                        <span>
                          <h2 className="flex items-center gap-2 mb-3 ">
                            <i className="fa-solid fa-circle-dot text-[10px] "></i>
                            Have a Great Idea ?
                          </h2>
                          <a
                            href="mailto:Ahsanfarooq@gmail.com"
                            className="text-base text-blue-600"
                          >
                            Ahsanfarooq@gmail.com
                          </a>
                        </span>
                      </div>
                    </div>
                  </div>
                )}
  
                <Link to="/contact-us">
                  <button
                    type="button"
                    className="px-3 py-2 mt-2 ml-4 transition-all duration-200 ease-in-out rounded bg-primarycolor hover:bg-secondarycolor"
                  >
                    Keep in Touch
                  </button>
                </Link>
              </div>
  
              <div className="block cursor-pointer md1:hidden">
                <div onClick={handleSidebarToggle} ref={menuIconRef}>
                  <button className="block cursor-pointer md1:hidden">
                    <BiMenuAltRight
                      size={40}
                      className="text-white transition-all duration-200 ease-in-out hover:text-color2"
                    />
                  </button>
                </div>
              </div>
            </nav>
          </div>
          <Hero title={title} />
        </div>
      </section>
    );
  };
  
  const Hero = React.memo(({ title }) => {
  
    // Function to handle scroll to "Contact Us" section
    const scrollToContactUs = useCallback(() => {
      const contactUsElement = document.getElementById("Contactus");
      if (contactUsElement) {
        contactUsElement.scrollIntoView({ behavior: "smooth" });
        window.history.pushState("", "", "/contact-us/lets-talk"); // Update URL
      }
    }, []);
  
    return (
      <section className="relative md9:h-[97vh] h-[90vh] md9:pt-[200px] md4:pt-[150px] pt-[190px] md5:pt-[190px] md5:pb-20 pb-10   md3:mx-6 mx-[0.3rem]">
        <div className="flex flex-col items-center justify-center">
          <div>
            <h1 className="text-center md10:text-[60px] md10:leading-[90px] md3:text-5xl md3:leading-[70px] font-bold md4:text-4xl md4:leading-4[60px] md9:px-20 md5:text-[24px]  md5:leading-[55px] md6:text-[22px] text-[20px] md6:leading-[50px] leading-[45px]">
              {title}
            </h1>
          </div>
  
          <div className="my-10 md5:my-14">
            <p className="text-center md2:px-20 md2:text-2xl px-2 md4:text-xl text-[16px]  md4:leading-[35px] leading-[25px]">
              Are you searching for top-notch mobile and web development services
              that ensure unparalleled usability? Look no further. We are
              TechBers, a leading offshore software development company committed
              to delivering excellence.
            </p>
          </div>
  
          <div className="absolute bottom-12">
            <button
              type="button"
              className="flex items-center gap-4 px-4 py-4 text-white transition-all duration-300 ease-in-out rounded hover:animate-move-left-down button4 bg-primarycolor"
              onClick={scrollToContactUs}
            >
              Let's Talk Now!
            </button>
          </div>
        </div>
      </section>
    );
  });
  
  const Dropdown = ({ openDropdown, setOpenDropdown }) => {
    const dropdownRef = useRef(null);
    const isOpen = openDropdown === "services";
  
    const handleToggle = () => {
      setOpenDropdown(isOpen ? null : "services");
    };
  
    // Close dropdown on outside click
    useEffect(() => {
      const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
          // Check if the dropdown is open, then close it
          if (isOpen) {
            setOpenDropdown(null);
          }
        }
      };
  
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, [isOpen, setOpenDropdown]);
  
    useEffect(() => {
      const icon = document.getElementById("serviceicon");
      icon.style.transform = isOpen ? "rotate(180deg)" : "rotate(0deg)";
      icon.style.transition = "all 300ms ease-in-out";
    }, [isOpen]);
  
    return (
      <section ref={dropdownRef}>
        <div
          className="text-mains text-white ml-4 flex items-center gap-2 cursor-pointer text-[16px]"
          onClick={handleToggle}
          id="servicebutton"
        >
          <h2>Services</h2>
          <i className="fa-solid fa-angle-up" id="serviceicon"></i>
        </div>
  
        <div className={`dropdown-content ${isOpen ? "open" : ""}`}>
          {isOpen && (
            <div
              className="left-0 right-0 max-w-full px-8 py-10 overflow-y-auto md1:absolute top-28 md1:mx-10 gap-y-8 gap-x-8 rounded-xl bg-primarycolor md10:overflow-y-hidden"
              role="menu"
              aria-orientation="vertical"
              aria-labelledby="menu-button"
              tabIndex="-1"
            >
              <div className="flex flex-wrap items-center justify-between overflow-y-auto gap-y-10 gap-x-20">
                {/* Your dropdown content */}
  
                <div>
                  <ul>
                    <div className="flex items-center gap-2">
                      <i className="text-xl text-white fa-solid fa-globe"></i>
                      <h2 className="text-lg text-white text-mains">
                        Custom Website Development
                      </h2>
                    </div>
                    <div className="flex gap-3 mt-3 flex-col font-[500]">
                      {webdata.map((webd) => (
                        <li
                          key={webd.id}
                          className="text-white flex items-center gap-4 hover:text-[#395a7b] transition-all duration-300 ease-in-out text-[15px]"
                        >
                          <i className="fa-solid fa-circle-dot text-[10px]"></i>
                          <Link to={webd.link}>{webd.webtitle}</Link>
                        </li>
                      ))}
                    </div>
                  </ul>
                </div>
  
                {/* Digital Marketing */}
                <div className="mt-8 md1:mt-0">
                  <ul>
                    <div className="flex items-center gap-2">
                      <i className="text-xl text-white fa-brands fa-digital-ocean"></i>
                      <h2 className="text-lg text-white text-mains">
                        Digital Marketing
                      </h2>
                    </div>
                    <div className="flex gap-3 mt-3 flex-col font-[500]">
                      {Digital.map((Digit) => (
                        <li
                          key={Digit.id}
                          className="text-white flex items-center gap-4 hover:text-[#395a7b] transition-all duration-300 ease-in-out text-[15px]"
                        >
                          <i className="fa-solid fa-circle-dot text-[10px]"></i>
                          <Link to={Digit.link}>{Digit.webtitle}</Link>
                        </li>
                      ))}
                    </div>
                  </ul>
                </div>
  
                {/* Graphics Designing */}
                <div className="mt-8 md1:mt-0">
                  <ul>
                    <div className="flex items-center gap-2">
                      <i className="text-xl text-white fa-solid fa-chart-simple"></i>
                      <h2 className="text-lg text-white text-mains">
                        Graphic Designing
                      </h2>
                    </div>
                    <div className="flex gap-3 mt-3 flex-col font-[500]">
                      {Graphics.map((graphic) => (
                        <li
                          key={graphic.id}
                          className="text-white flex items-center gap-4 hover:text-[#395a7b] transition-all duration-300 ease-in-out text-[15px]"
                        >
                          <i className="fa-solid fa-circle-dot text-[10px]"></i>
                          <Link to={graphic.link}>{graphic.webtitle}</Link>
                        </li>
                      ))}
                    </div>
                  </ul>
                </div>
  
                {/* Video Animation */}
                <div>
                  <ul>
                    <div className="flex items-center gap-2">
                      <i className="text-xl text-white fa-solid fa-chart-simple"></i>
                      <h2 className="text-lg text-white text-mains">
                        Video Animation Development
                      </h2>
                    </div>
                    <div className="flex gap-3 mt-3 flex-col font-[500]">
                      {webdata.map((webd) => (
                        <li
                          key={webd.id}
                          className="text-white flex items-center gap-4 hover:text-[#395a7b] transition-all duration-300 ease-in-out text-[15px]"
                        >
                          <i className="fa-solid fa-circle-dot text-[10px]"></i>
                          <Link to={webd.link}>{webd.webtitle}</Link>
                        </li>
                      ))}
                    </div>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    );
  };
  
  const Technologies = ({ openDropdown, setOpenDropdown }) => {
    const dropdownRef = useRef(null);
    const isOpen = openDropdown === "technologies";
  
    const handleToggle = () => {
      setOpenDropdown(isOpen ? null : "technologies");
    };
  
    // Close dropdown on outside click
    useEffect(() => {
      const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
          // Check if the dropdown is open, then close it
          if (isOpen) {
            setOpenDropdown(null);
          }
        }
      };
  
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, [isOpen, setOpenDropdown]);
  
    useEffect(() => {
      const icon = document.getElementById("serviceicon2");
      icon.style.transform = isOpen ? "rotate(180deg)" : "rotate(0deg)";
      icon.style.transition = "all 300ms ease-in-out";
    }, [isOpen]);
  
    return (
      <section ref={dropdownRef}>
        <div
          className="text-mains text-white ml-4 flex items-center gap-2 cursor-pointer text-[16px]"
          id="servicebutton2"
          onClick={handleToggle}
        >
          <h2>Technologies</h2>
          <i className="fa-solid fa-angle-up" id="serviceicon2"></i>
        </div>
  
        {isOpen && (
          <div
            className={`md1:absolute  right-0  top-28 md1:mx-10 max-w-fit px-8  gap-y-8 gap-x-8 py-10  rounded-xl 
           bg-[#19345e] 
           lg:overflow-y-hidden overflow-y-scroll
           min-h-full
           `}
            role="menu"
            aria-orientation="vertical"
            aria-labelledby="menu-button"
            tabIndex="-1"
          >
            <div className="grid-cols-2 md1:grid md2:grid-cols-3 gap-y-8 gap-x-14">
              {/* Website data */}
              <div className="">
                <ul className="">
                  <div className="flex   gap-3 mt-3 flex-col font-[500]">
                    {tech1.map((webd) => (
                      <li
                        key={webd.id}
                        className="text-white flex items-center gap-4 hover:text-[#395a7b] transition-all duration-300 ease-in-out text-[15px]"
                      >
                        <i className="fa-solid fa-circle-dot text-[10px] "></i>
                        <h2 className="inline cursor-pointer">{webd.title}</h2>
                      </li>
                    ))}
                  </div>
                </ul>
              </div>
  
              {/* Website data */}
              <div className="mt-8 md1:mt-0">
                <ul className="">
                  <div className="flex   gap-3 mt-3 flex-col font-[500]">
                    {tech2.map((webd) => (
                      <li
                        key={webd.id}
                        className="text-white flex items-center gap-4 hover:text-[#395a7b] transition-all duration-300 ease-in-out text-[15px]"
                      >
                        <i className="fa-solid fa-circle-dot text-[10px] "></i>
                        <Link to={webd.link} className="">
                          {webd.title}
                        </Link>
                      </li>
                    ))}
                  </div>
                </ul>
              </div>
  
              {/* Website data */}
              <div className="mt-8 md1:mt-0">
                <ul className="">
                  <div className="flex   gap-3 mt-3 flex-col font-[500]">
                    {tech4.map((webd) => (
                      <li
                        key={webd.id}
                        className="text-white flex items-center gap-4 hover:text-[#395a7b] transition-all duration-300 ease-in-out text-[15px]"
                      >
                        <i className="fa-solid fa-circle-dot text-[10px] "></i>
                        <Link to={webd.link} className="">
                          {webd.title}
                        </Link>
                      </li>
                    ))}
                  </div>
                </ul>
              </div>
  
              {/* Website data */}
              <div className="mt-8 md1:mt-0">
                <ul className="">
                  <div className="flex   gap-3 mt-3 flex-col font-[500]">
                    {tech5.map((webd) => (
                      <li
                        key={webd.id}
                        className="text-white flex items-center gap-4 hover:text-[#395a7b] transition-all duration-300 ease-in-out text-[15px]"
                      >
                        <i className="fa-solid fa-circle-dot text-[10px] "></i>
                        <Link to={webd.link} className="">
                          {webd.title}
                        </Link>
                      </li>
                    ))}
                  </div>
                </ul>
              </div>
  
              {/* Website data */}
              <div className="mt-8 md1:mt-0">
                <ul className="">
                  <div className="flex   gap-3 mt-3 flex-col font-[500]">
                    {tech3.map((webd) => (
                      <li
                        key={webd.id}
                        className="text-white flex items-center gap-4 hover:text-[#395a7b] transition-all duration-300 ease-in-out text-[15px]"
                      >
                        <i className="fa-solid fa-circle-dot text-[10px] "></i>
                        <Link to={webd.link} className="">
                          {webd.title}
                        </Link>
                      </li>
                    ))}
                  </div>
                </ul>
              </div>
            </div>
  
            <div className="items-center justify-between hidden gap-24 mt-10 md1:flex">
              <span>
                <h2 className="lg:text-xl">
                  Keep in Touch with Our Expert Team Today
                </h2>
              </span>
              <div className="flex gap-4">
                <span>
                  <h2 className="flex items-center gap-2 mb-3 ">
                    <i className="fa-solid fa-circle-dot text-[10px] "></i>
                    Have a Question ?
                  </h2>
                  <a
                    href="mailto:Techbersbusiness@gmai.com"
                    className="text-base text-blue-200"
                  >
                    Techbersbusiness@gmai.com
                  </a>
                </span>
                <span>
                  <h2 className="flex items-center gap-2 mb-3 ">
                    <i className="fa-solid fa-circle-dot text-[10px] "></i>
                    Have a Great Idea ?
                  </h2>
                  <a
                    href="mailto:Techbersholds@gmai.com"
                    className="text-base text-blue-200"
                  >
                    Techbersholds@gmai.com
                  </a>
                </span>
              </div>
            </div>
          </div>
        )}
      </section>
    );
  };
  
  export default Mobile_App;
  