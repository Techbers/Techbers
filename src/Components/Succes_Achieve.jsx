import { useEffect, useRef, useState } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { FaStar, FaTrophy, FaMedal, FaAward } from 'react-icons/fa';

const SuccessAchieve = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
        duration: 0.8
      }
    }
  };

  const star = {
    hidden: { scale: 0.5, opacity: 0 },
    visible: (i) => ({
      scale: [1, 1.2, 1],
      opacity: 1,
      transition: {
        delay: i * 0.2,
        duration: 0.8,
        repeat: Infinity,
        repeatDelay: 2
      }
    })
  };

  const stats = [
    { value: "50+", label: "Projects Completed", icon: <FaTrophy className="text-yellow-500" /> },
    { value: "43", label: "Client Reviews", icon: <FaMedal className="text-blue-500" /> },
    { value: "4.76", label: "Average Rating", icon: <FaAward className="text-purple-500" /> },
    { value: "100%", label: "Client Satisfaction", icon: <FaStar className="text-green-500" /> }
  ];

  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-br from-gray-50 to-white">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-blue-100"
            style={{
              width: `${Math.random() * 300 + 100}px`,
              height: `${Math.random() * 300 + 100}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              filter: 'blur(60px)'
            }}
          />
        ))}
      </div>

      <div className="relative z-10 md4:px-4 px-[0.530rem] mx-auto max-w-[90rem]">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={container}
          className="flex flex-col items-center justify-between gap-12 lg:flex-row"
        >
          {/* Left content */}
          <motion.div variants={item} className="max-w-2xl">
            <h2 className="text-3xl font-bold leading-tight text-gray-900 md:text-5xl">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Proud Moments</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-gray-600">
              At Techbers, we've earned our reputation as a top-tier software development company through consistent excellence. 
              Our achievements reflect our commitment to delivering exceptional solutions that drive real business results.
            </p>
          </motion.div>

          {/* Right content - rating card */}
          <motion.div 
            variants={item}
            className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg"
          >
            <div className="text-center">
              <h3 className="text-lg font-medium text-gray-700">Rated Excellent by Clients</h3>
              
              {/* Stars rating */}
              <div className="flex justify-center mt-4">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    custom={i}
                    variants={star}
                    className="mx-1 text-3xl text-yellow-400"
                  >
                    <FaStar />
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-4 text-4xl font-bold text-gray-900">4.76</div>
              <p className="mt-2 text-gray-600">43 reviews on Expatland</p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  variants={item}
                  className="p-4 text-center bg-gray-50 rounded-lg"
                >
                  <div className="flex justify-center text-2xl">
                    {stat.icon}
                  </div>
                  <div className="mt-2 text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default SuccessAchieve;