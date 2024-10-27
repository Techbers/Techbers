import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { motion } from "framer-motion";

const Preloader = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  // Function to generate random number within a range
  const getRandomNumber = (min, max) => {
    return Math.random() * (max - min) + min;
  };

  // Function to generate a specified number of stars
  const generateStars = (numStars) => {
    const stars = [];
    for (let i = 0; i < numStars; i++) {
      const style = {
        left: `${getRandomNumber(0, 100)}%`, // Random left position
        animationDuration: `${getRandomNumber(5, 15)}s`, // Random animation duration
      };
      stars.push(<div className="star" style={style} key={i}></div>);
    }
    return stars;
  };

 

  return (
    <section className={`preloader-container`}
    >
      <div className="stars-background">
        {generateStars(50)} {/* Generate 50 stars */}
      </div>

      <div id="particles-foreground" className="vertical-centered-box"></div>
      <div className="vertical-centered-box cursor-pointer">
        <div className="content cursor-pointer">
          <div className="loader-circle"></div>
          <div className="loader-line-mask">
            <div className="loader-line"></div>
          </div>
          <img
            className='h-32 mt-4 cursor-pointer'
            src="Black_And_White_Minimalist_Beauty_Clinic_Brand_Initial_Logo-removebg-preview.png"
            alt=""
            // Navigate to the home page on click
            style={{ cursor: 'pointer' }} // Ensure the cursor is a pointer
          />
          <motion.div className='md3:-ml-10 -ml-3 cursor-pointer'
            initial={{ x: '100vw', opacity: 0 }} // Start position off-screen and fully transparent
            animate={{ x: 0, opacity: 1 }}        // End position on-screen and fully opaque
            transition={{ duration: 1 }}
          >
            <h1 className='absolute md3:text-xl  w-[100vw] text-sm font-semibold text-white mt-2 inline-block animate-pulse '
            >Welcome to Techbers </h1>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Preloader;
