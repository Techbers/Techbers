import React from "react";
import { motion } from "framer-motion";

const How_We_Elevate = () => {
  const elevatePoints = [
    {
      id: 1,
      title: "Innovative Technology Integration",
      description: "We empower your business with cutting-edge technologies, optimizing processes and delivering solutions that boost efficiency and future-proof your operations.",
      icon: "💡",
    },
    {
      id: 2,
      title: "Data-Driven Business Transformation",
      description: "We harness data analytics and automation to deliver actionable insights, empowering smarter decision-making and sustainable growth.",
      icon: "📈",
    },
    {
      id: 3,
      title: "Future-Proof Digital Ecosystems",
      description: "We create future-proof digital ecosystems that are scalable, secure, and high-performance, adapting effortlessly to your evolving business needs.",
      icon: "🔒",
    },
  ];

  return (
    <section className="md:py-10 bg-white">
      <div className=" mx-auto md4:px-4 px-[0.530rem]">
        {/* Title Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How We <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Elevate</span> Your Business
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover the strategies that drive success.
          </p>
        </motion.div>

        {/* Cards Section (Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {elevatePoints.map((point, index) => (
            <motion.div
              key={point.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-center mb-4">
                <motion.span
                  className="text-3xl mr-3"
                  whileHover={{ scale: 1.1 }}
                >
                  {point.icon}
                </motion.span>
                <h3 className="text-xl font-semibold text-gray-800">
                  {point.title}
                </h3>
              </div>
              <p className="text-gray-600 mb-4">{point.description}</p>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white"
              >
                Learn more →
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default How_We_Elevate;