import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useMotionTemplate, useMotionValue } from 'framer-motion';
import { RiCloseLine, RiMenu4Line } from 'react-icons/ri';
import {
  FiHome,
  FiLayers,
  FiUser,
  FiMail,
  FiSettings,
  FiAward,
  FiDatabase
} from 'react-icons/fi';

const QuantumSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHover, setActiveHover] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const location = useLocation();
  const sidebarRef = useRef(null);
  const buttonRef = useRef(null);

  // Viewport detection with debounce
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 931;
      setIsMobile(mobile);

      // Automatically close sidebar when switching to desktop
      if (!mobile && isOpen) {
        setIsOpen(false);
      }
    };

    // Debounce resize events
    const debouncedResize = debounce(handleResize, 200);

    window.addEventListener('resize', debouncedResize);
    return () => window.removeEventListener('resize', debouncedResize);
  }, [isOpen]);

  // Holographic light effects
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const background = useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, rgba(100, 200, 255, 0.15), transparent 80%)`;

  const navItems = [
    { path: '/', name: 'Home', icon: <FiHome /> },
    { path: '/cases', name: 'Cases', icon: <FiHome /> },
    { path: '/our_blogs', name: 'Blogs', icon: <FiLayers /> },
    { path: '/about-techber', name: 'About Techbers', icon: <FiUser /> },
    { path: '/contact-us', name: 'Contact', icon: <FiMail /> },
  ];

  // Handle mouse position for holographic effect
  const handleMouseMove = ({ clientX, clientY }) => {
    if (sidebarRef.current) {
      const { left, top } = sidebarRef.current.getBoundingClientRect();
      mouseX.set(clientX - left);
      mouseY.set(clientY - top);
    }
  };

  // Morphing background colors
  const colors = [
    'rgba(30, 30, 40, 0.95)',
    'rgba(40, 30, 50, 0.95)',
    'rgba(30, 40, 50, 0.95)'
  ];
  const [currentColor, setCurrentColor] = useState(colors[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentColor(colors[Math.floor(Math.random() * colors.length)]);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  // Close sidebar when clicking outside (mobile only)
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isMobile && isOpen &&
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobile, isOpen]);

  // Simple debounce function
  function debounce(func, wait) {
    let timeout;
    return function (...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  }

  return (
    <>
      {/* Morphing Menu Button - Only shows on mobile */}
      {isMobile && (
        <motion.button
          ref={buttonRef}
          onClick={() => setIsOpen(true)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed z-50 p-3 rounded-full glass-morph top-9 right-6 md1:hidden flex"
          style={{
            background: 'rgba(30, 30, 40, 0.7)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
          }}
        >
          <RiMenu4Line className="text-white text-2xl" />
        </motion.button>
      )}

      {/* Quantum Sidebar - Only shows on mobile */}
      <AnimatePresence>
        {isMobile && isOpen && (
          <>
            {/* Overlay with light refraction */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm "
              onClick={() => setIsOpen(false)}
            />

            {/* Main Sidebar Container */}
            <motion.div
              ref={sidebarRef}
              initial={{ x: '-100%', opacity: 0 }}
              animate={{
                x: 0,
                opacity: 1,
                transition: { type: 'spring', damping: 25, stiffness: 300 }
              }}
              exit={{
                x: '-100%',
                opacity: 0,
                transition: { duration: 0.3 }
              }}
              onMouseMove={handleMouseMove}
              className="fixed inset-y-0 left-0 z-50 w-80 h-screen overflow-hidden"
              style={{
                background: currentColor,
                borderRight: '1px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              {/* Rest of your beautiful sidebar content remains exactly the same */}
              {/* Holographic light effect */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{ background }}
              />

              {/* Liquid metal border */}
              <div className="absolute inset-y-0 right-0 w-1 bg-gradient-to-b from-transparent via-blue-400/50 to-transparent" />

              {/* Sidebar Header with morphing effect */}
              <motion.div
                className="relative z-10 flex items-center justify-between p-6 border-b border-white/10"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center space-x-1">
                  <motion.div
                    animate={{
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity
                    }}
                  >
                    <img
                      src="./TB.png"
                      className="h-12 transition-all ease-in-out prologo md1:h-[52px] md5:h-15"
                      alt=""
                    />
                  </motion.div>
                  <motion.span
                    className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-400"
                    animate={{
                      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: 'linear'
                    }}
                  >
                    TechBers
                  </motion.span>
                </div>
                <motion.button
                  onClick={() => setIsOpen(false)}
                  whileHover={{ rotate: 90, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-full hover:bg-white/10 transition-all"
                >
                  <RiCloseLine className="text-white text-xl" />
                </motion.button>
              </motion.div>

              {/* Navigation Links with Liquid Effect */}
              <nav className="relative z-10 p-6">
                <ul className="space-y-2">
                  {navItems.map((item) => (
                    <motion.li
                      key={item.path}
                      onHoverStart={() => setActiveHover(item.path)}
                      onHoverEnd={() => setActiveHover(null)}
                    >
                      <Link
                        to={item.path}
                        onClick={() => setIsOpen(false)}
                        className={`relative flex items-center px-4 py-3 rounded-xl overflow-hidden transition-all ${location.pathname === item.path
                          ? 'bg-white/10 text-white'
                          : 'text-gray-300 hover:text-white'
                          }`}
                      >
                        {/* Liquid highlight effect */}
                        <motion.span
                          className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-transparent"
                          initial={{ opacity: 0, x: '-100%' }}
                          animate={{
                            opacity: activeHover === item.path ? 1 : 0,
                            x: activeHover === item.path ? 0 : '-100%'
                          }}
                          transition={{ type: 'spring', stiffness: 300 }}
                        />

                        {/* Icon with floating animation */}
                        <motion.span
                          className={`mr-3 ${location.pathname === item.path
                            ? 'text-blue-400'
                            : 'text-gray-400'
                            }`}
                          animate={{
                            y: activeHover === item.path ? [-2, 2, -2] : 0
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeInOut'
                          }}
                        >
                          {item.icon}
                        </motion.span>

                        <span className="font-medium">{item.name}</span>

                        {/* Active indicator */}
                        {location.pathname === item.path && (
                          <motion.span
                            className="ml-auto w-2 h-2 rounded-full bg-blue-400"
                            animate={{
                              scale: [1, 1.2, 1],
                              opacity: [0.8, 1, 0.8]
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity
                            }}
                          />
                        )}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              {/* Dynamic Footer with Particle Effect */}
              <div className="absolute bottom-0 left-0 right-0 z-10 p-6">
                <div className="relative h-20 rounded-xl overflow-hidden glass-morph">
                  {/* Floating particles */}
                  {[...Array(15)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 rounded-full bg-white/30"
                      initial={{
                        x: Math.random() * 200,
                        y: Math.random() * 60,
                        opacity: 0
                      }}
                      animate={{
                        x: Math.random() * 200,
                        y: Math.random() * 60,
                        opacity: [0, 0.5, 0],
                        transition: {
                          duration: 3 + Math.random() * 5,
                          repeat: Infinity,
                          repeatDelay: Math.random() * 5
                        }
                      }}
                    />
                  ))}

                  <div className="absolute inset-0 flex items-center justify-center">
                    <Link href="contact-us">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-2 text-sm font-medium text-white rounded-lg bg-gradient-to-r from-blue-500/80 to-purple-500/80 backdrop-blur-sm"
                      >
                        Keep in Touch
                      </motion.button>
                    </Link>

                  </div>
                </div>
              </div>

              {/* Nanotech grid overlay */}
              <div className="absolute inset-0 pointer-events-none opacity-10">
                <svg
                  width="100%"
                  height="100%"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <pattern
                      id="grid"
                      width="40"
                      height="40"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 40 0 L 0 0 0 40"
                        fill="none"
                        stroke="white"
                        strokeWidth="0.5"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Global styles for glass morphism */}
      <style jsx global>{`
        .glass-morph {
          backdrop-filter: blur(16px) saturate(180%);
          -webkit-backdrop-filter: blur(16px) saturate(180%);
          box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.2);
        }
      `}</style>
    </>
  );
};

export default QuantumSidebar;