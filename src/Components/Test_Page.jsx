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


const Dropdown = () => {

    return (
        <section >


            <div className={`dropdown-content`}>


                <div
                    className="relative left-0 right-0 max-w-full px-8 py-10 overflow-y-auto md1:absolute top-28 md1:mx-10 gap-y-8 gap-x-8 rounded-xl"
                    role="menu"
                    aria-orientation="vertical"
                    aria-labelledby="menu-button"
                    tabIndex="-1"
                >
                    {/* 3D Animated Background */}
                    <div className="absolute inset-0 overflow-hidden rounded-xl">
                        <div className="absolute inset-0 bg-white  transform-style-preserve-3d transition-all duration-700 hover:rotate-x-12 hover:rotate-y-12">
    
                        </div>
                    </div>



                    <div className="flex flex-wrap items-center justify-between overflow-y-auto gap-y-10 gap-x-20">
                        {/* Custom Website Development */}
                        <div className="z-[1000]">
                            <ul>
                                <div className="flex items-center gap-2">
                                    <i className="text-xl text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 fa-solid fa-globe"></i>
                                    <h2 className="text-lg leading-9 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 font-bold">Custom Website Development</h2>
                                </div>
                                <div className="flex gap-3 mt-3 flex-col font-[500] ">
                                    {webdata.map((webd) => (
                                        <li
                                            key={webd.id}
                                            className="flex items-center gap-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500 animate-gradient-flow transition-all duration-300 ease-in-out text-[15px]"
                                            onClick={() => setOpenDropdown(null)}
                                        >
                                            <i className="fa-solid fa-circle-dot text-[10px]"></i>
                                            <Link to={webd.link}>{webd.webtitle}</Link>
                                        </li>
                                    ))}
                                </div>
                            </ul>
                        </div>

                        {/* Digital Marketing */}
                        <div className="mt-8 md1:mt-0 z-[1000]">
                            <ul>
                                <div className="flex items-center gap-2">
                                    <i className="text-xl text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 fa-brands fa-digital-ocean"></i>
                                    <h2 className="text-lg leading-9 text-transparent bg-clip-text font-bold bg-gradient-to-r from-blue-500 to-purple-600 ">Digital Marketing</h2>
                                </div>
                                <div className="flex gap-3 mt-3 flex-col font-[500]">
                                    {Digital.map((Digit) => (
                                        <li
                                            key={Digit.id}
                                            className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500 animate-gradient-flow flex items-center gap-4  transition-all duration-300 ease-in-out text-[15px]"
                                            onClick={() => setOpenDropdown(null)} // Close dropdown on click
                                        >
                                            <i className="fa-solid fa-circle-dot text-[10px]"></i>
                                            <Link to={Digit.link}>{Digit.webtitle}</Link>
                                        </li>
                                    ))}
                                </div>
                            </ul>
                        </div>

                        {/* Graphics Designing */}
                        <div className="mt-8 md1:mt-0 z-[1000]">
                            <ul>
                                <div className="flex items-center gap-2">
                                    <i className="text-xl text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 fa-solid fa-chart-simple"></i>
                                    <h2 className="text-lg leading-9 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 font-bold">Graphic Designing</h2>
                                </div>
                                <div className="flex gap-3 mt-3 flex-col font-[500]">
                                    {Graphics.map((graphic) => (
                                        <li
                                            key={graphic.id}
                                            className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500 animate-gradient-flow flex items-center gap-4  transition-all duration-300 ease-in-out text-[15px]"
                                            onClick={() => setOpenDropdown(null)} // Close dropdown on click
                                        >
                                            <i className="fa-solid fa-circle-dot text-[10px]"></i>
                                            <Link to={graphic.link}>{graphic.webtitle}</Link>
                                        </li>
                                    ))}
                                </div>
                            </ul>
                        </div>

                        {/* Video Animation */}
                        <div className="z-[1000]">
                            <ul>
                                <div className="flex items-center gap-2">
                                    <i className="text-xl text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 fa-solid fa-chart-simple"></i>
                                    <h2 className="text-lg leading-9 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 font-blod to-purple-600">Video Animation Development</h2>
                                </div>
                                <div className="flex gap-3 mt-3 flex-col font-[500]">
                                    {Video_edit.map((webd) => (
                                        <li
                                            key={webd.id}
                                            className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500 animate-gradient-flow flex items-center gap-4  transition-all ease-in-out text-[15px]"
                                            onClick={() => setOpenDropdown(null)} // Close dropdown on click
                                        >
                                            <i className="fa-solid fa-circle-dot text-[10px]"></i>
                                            <Link to={webd.link}>{webd.webtitle}</Link>
                                        </li>
                                    ))}
                                </div>
                            </ul>
                        </div>
                    </div>

                    <div className="mdnd:justify-between mdnd:items-center mdnd:flex mt-14 z-[1000]">
                        <div className="mdnd:w-[600px] z-[1000]">
                            <h3 className="text-4xl mdnd:text-start text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 font-bold leading-[60px]">
                                Our{" "}
                                <span className="">Acclaimed Industry</span>{" "}
                                Milestones
                            </h3>
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-2 mt-10 mdnd:justify-start md10:gap-6 mdnd:mt-0 z-[1000]">
                            <img src="top_company_3.png" className="h-32" alt="" />
                            <img src="top_company_3.png" className="h-32" alt="" />
                            <img src="top_company_3.png" className="h-32" alt="" />
                            {/* <img src="top_company_3.png" className="h-32" alt="" /> */}
                        </div>
                    </div>
                    
                </div>
            </div>
            <style jsx global>{`
      @keyframes float-1 {
        0%, 100% { transform: translate3d(0, 0, 20px) rotate(0deg); }
        50% { transform: translate3d(10px, 15px, 30px) rotate(5deg); }
      }
      @keyframes float-2 {
        0%, 100% { transform: translate3d(0, 0, 30px) rotate(0deg); }
        50% { transform: translate3d(-15px, 10px, 40px) rotate(-5deg); }
      }
      @keyframes float-3 {
        0%, 100% { transform: translate3d(0, 0, -10px) rotate(45deg); }
        50% { transform: translate3d(5px, -10px, 0) rotate(55deg); }
      }
      .animate-float-1 { animation: float-1 8s ease-in-out infinite; }
      .animate-float-2 { animation: float-2 10s ease-in-out infinite; }
      .animate-float-3 { animation: float-3 12s ease-in-out infinite; }
      .transform-style-preserve-3d { transform-style: preserve-3d; }
      .translate-z-20 { transform: translateZ(20px); }
      .translate-z-30 { transform: translateZ(30px); }
      .translate-z-10 { transform: translateZ(10px); }
      .hover\:rotate-x-12:hover { transform: rotateX(12deg); }
      .hover\:rotate-y-12:hover { transform: rotateY(12deg); }
      
    `}</style>
        </section >
    );
};


export default Dropdown