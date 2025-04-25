import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { Link } from "react-router-dom";

const CaseStudies = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.1 });

  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 50 },
    show: {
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

  const cardHover = {
    rest: {
      scale: 1,
      boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)"
    },
    hover: {
      scale: 1.02,
      boxShadow: "0 35px 60px -15px rgba(59, 130, 246, 0.3)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  const imageHover = {
    rest: { scale: 1 },
    hover: { scale: 1.05 }
  };

  const overlayHover = {
    rest: { opacity: 0.4 },
    hover: { opacity: 0.2 }
  };

  const contentHover = {
    rest: { y: 0 },
    hover: { y: -10 }
  };

  const projects = [
    {
      title: "NIKE",
      image: "Nike web.jpeg",
      service: "Website Development",
      link: "/cases"
    },
    {
      title: "QuickBook",
      image: "Diagnosis and monitoring health system Dashboard.jpeg",
      service: "Dashboard Development",
      link: "/cases"
    },
    {
      title: "WanderNest",
      image: "Travel App - Dark UI.jpeg",
      service: "Mobile App Development",
      link: "/cases"
    },
    {
      title: "Connabis Lab",
      image: "E-commerce for cannabis products.jpeg",
      service: "E-commerce Solution",
      link: "/cases"
    },
    {
      title: "SereniSleep",
      image: "Sleep tracker_ Little prince.jpeg",
      service: "Mobile App Development",
      link: "/cases"
    },
    {
      title: "SpinShop",
      image: "UI Design.jpeg",
      service: "Website Development",
      link: "/cases"
    }
  ];

  return (
    <section
      ref={ref}
      className="relative py-24 overflow-hidden bg-gradient-to-br from-gray-50 to-white"
    >
      {/* Floating background elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-blue-100"
            style={{
              width: `${Math.random() * 300 + 100}px`,
              height: `${Math.random() * 300 + 100}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              filter: "blur(60px)"
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, 20, 0],
              transition: {
                duration: Math.random() * 15 + 15,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
          />
        ))}
      </div>

      <div className="relative z-10 md4:px-4 px-[0.530rem] mx-auto max-w-7xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl lg:text-6xl">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Case Studies</span>
          </h2>
          <p className="max-w-2xl mx-auto mt-6 text-lg text-gray-600">
            Explore how we've transformed challenges into impactful digital solutions
          </p>
        </motion.div>

        {/* Projects grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover="hover"
              initial="rest"
              animate="rest"
            >
              <Link to={project.link}>
                <motion.div
                  variants={cardHover}
                  className="relative h-full overflow-hidden rounded-2xl aspect-[4/3]"
                >
                  {/* Image with hover zoom */}
                  <motion.div
                    variants={imageHover}
                    className="absolute inset-0 overflow-hidden"
                  >
                    <img
                      src={project.image}
                      className="object-cover w-full h-full"
                      alt={project.title}
                    />
                  </motion.div>

                  {/* Gradient overlay */}
                  <motion.div
                    variants={overlayHover}
                    className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"
                  />

                  {/* Content */}
                  <motion.div
                    variants={contentHover}
                    className="absolute bottom-0 left-0 right-0 p-6"
                  >
                    <motion.div
                      whileHover={{ x: 5 }}
                      className="inline-flex items-center px-4 py-2 mb-2 text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full"
                    >
                      <span>{project.service}</span>
                      <FiArrowRight className="ml-2" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                  </motion.div>

                  {/* Hover state - full content */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 flex items-center justify-center bg-black/40"
                  >
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="px-6 py-3 text-lg font-medium text-white bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
                    >
                      View Case Study
                    </motion.div>
                  </motion.div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <Link to="/cases">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 text-lg font-medium text-white rounded-full bg-gradient-to-r from-blue-500 to-purple-600 shadow-xl hover:shadow-2xl"
            >
              Explore All Case Studies
            </motion.button>
          </Link>

        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudies;