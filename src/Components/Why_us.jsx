import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';

const WhyUs = () => {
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
        damping: 10,
        duration: 0.8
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
      boxShadow: "0 15px 40px rgba(59, 130, 246, 0.15)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  const reasons = [
    {
      number: "01",
      title: "Uncompromising Quality Standards",
      description: "Our commitment to maintaining the highest quality standards in software development ensures exceptional results every time."
    },
    {
      number: "02",
      title: "Tailored Solutions for Your Needs",
      description: "Custom software solutions designed specifically to meet your unique business requirements."
    },
    {
      number: "03",
      title: "User-Centric Design Philosophy",
      description: "We create intuitive and engaging user experiences that drive adoption and satisfaction."
    },
    {
      number: "04",
      title: "Scalability and Flexibility",
      description: "Solutions built to grow and adapt alongside your evolving business needs."
    },
    {
      number: "05",
      title: "Timely Delivery and Support",
      description: "We deliver projects on schedule with comprehensive ongoing support and maintenance."
    },
    {
      number: "06",
      title: "Cost-Effective Solutions",
      description: "Competitive pricing without compromising on quality or performance."
    },
    {
      number: "07",
      title: "Agile Development Methodology",
      description: "Flexible approach enabling quick iterations and responsiveness to feedback."
    },
    {
      number: "08",
      title: "Collaborative Partnership Approach",
      description: "Building long-term relationships through transparent communication."
    },
    {
      number: "09",
      title: "Industry-Specific Solutions",
      description: "Deep expertise in delivering software tailored to your specific industry."
    }
  ];

  return (
    <section className="relative py-24 mt-24 overflow-hidden bg-gradient-to-br from-gray-50 to-white">
      {/* Decorative floating elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {[...Array(12)].map((_, i) => (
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
              transition: {
                duration: Math.random() * 15 + 15,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
          />
        ))}
      </div>

      <div className="relative z-10 md4:px-4 px-[0.530rem] mx-auto max-w-[90rem]">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h4 className="text-sm font-medium tracking-widest text-blue-600 uppercase">
            Why We Stand Out
          </h4>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
            Why <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Choose Us?</span>
          </h2>
          <p className="max-w-2xl mx-auto mt-6 text-lg text-gray-600">
            Discover what makes our approach to software development truly exceptional
          </p>
        </motion.div>

        {/* Reasons grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4"
        >
          {reasons.map((reason, index) => (
            <motion.div 
              key={index}
              variants={item}
              whileHover="hover"
              initial="rest"
              animate="rest"
              className="h-full"
            >
              <motion.div
                variants={cardHover}
                className="h-full p-4 bg-white rounded-xl border border-gray-100"
                style={{
                  boxShadow: "0 4px 20px rgba(0,0,0,0.05)"
                }}
              >
                <div className="flex items-start mb-6">
                  <div className="flex items-center justify-center w-12 h-12 mr-4 rounded-full bg-blue-50">
                    <span className="text-xm font-medium text-blue-600">{reason.number}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{reason.title}</h3>
                </div>

                <p className="text-gray-600">{reason.description}</p>

                <motion.div
                  whileHover={{ x: 5 }}
                  className="inline-flex items-center mt-6 text-sm font-medium text-blue-600"
                >
                  <FiCheckCircle className="mr-2" />
                  <span>Learn more</span>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyUs;