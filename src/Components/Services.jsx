import { coreservice } from "../Constants";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

const Services = () => {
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
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  const cardHover = {
    rest: { 
      y: 0,
      boxShadow: "0 4px 20px rgba(0,0,0,0.05)"
    },
    hover: { 
      y: -8,
      boxShadow: "0 12px 30px rgba(0,0,0,0.1)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  const iconHover = {
    rest: { scale: 1 },
    hover: { 
      scale: 1.15,
      transition: {
        type: "spring",
        stiffness: 500
      }
    }
  };

  return (
    <section className="relative py-20 bg-white overflow-hidden md5:mt-[-650px] mt-[-760px]">
      {/* Decorative floating elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-blue-50"
            style={{
              width: `${Math.random() * 200 + 100}px`,
              height: `${Math.random() * 200 + 100}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              filter: "blur(40px)"
            }}
            animate={{
              y: [0, -20, 0],
              x: [0, 15, 0],
              transition: {
                duration: Math.random() * 10 + 10,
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
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 md:text-5xl">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">Services</span>
          </h2>
          <p className="max-w-2xl mx-auto mt-4 text-lg text-gray-600">
            Comprehensive solutions tailored to your business needs
          </p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {coreservice.map((service) => (
            <motion.div 
              key={service.link}
              variants={item}
              whileHover="hover"
              initial="rest"
              animate="rest"
            >
              <Link to={service.link}>
                <motion.div
                  variants={cardHover}
                  className="h-full p-8 bg-white rounded-xl border border-gray-100"
                  style={{
                    boxShadow: "0 4px 20px rgba(0,0,0,0.05)"
                  }}
                >
                  <div className="flex items-start mb-6">
                    <motion.div
                      variants={iconHover}
                      className="flex items-center justify-center p-3 rounded-lg bg-blue-50"
                    >
                      <img
                        src={service.icon}
                        className="w-6 h-6 text-blue-500"
                        alt={service.title}
                      />
                    </motion.div>
                    <h3 className="ml-4 text-xl font-semibold text-gray-800">
                      {service.title}
                    </h3>
                  </div>

                  <p className="mb-6 text-gray-600">
                    {service.descrip}
                  </p>

                  <motion.div
                    whileHover={{ x: 5 }}
                    className="inline-flex items-center text-sm font-medium text-blue-500"
                  >
                    <span>Learn more</span>
                    <FiArrowRight className="ml-2" />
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
          className="mt-16 text-center"
        >

        </motion.div>
      </div>
    </section>
  );
};

export default Services;