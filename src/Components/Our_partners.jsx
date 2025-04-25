import React, { useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

const OurPartnersModern = () => {
  const partners = [
    { logo: './download__2_-removebg-preview.png', name: 'TechCorp' },
    { logo: './logo_.png', name: 'DesignHub' },
    { logo: './Resumas1.webp', name: 'Resumas' },
    { logo: './FlipFlip_logoSite_SVG.webp', name: 'FlipFlip' },
    { logo: './download__1_-removebg.png', name: 'InnovateX' },
    { logo: './download__2_-removebg-preview.png', name: 'TechCorp' },
    { logo: './logo_.png', name: 'DesignHub' },
    { logo: './Resumas1.webp', name: 'Resumas' },
    { logo: './FlipFlip_logoSite_SVG.webp', name: 'FlipFlip' },
    { logo: './download__1_-removebg.png', name: 'InnovateX' }
  ];

  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.1 });

  return (
    <section className="relative py-20 overflow-hidden bg-white" ref={ref}>
      {/* Modern decorative grid */}
      <div className="absolute inset-0 overflow-hidden opacity-5">
        <div className="grid grid-cols-12 grid-rows-12 w-full h-full">
          {[...Array(144)].map((_, i) => (
            <motion.div
              key={`grid-${i}`}
              className="border border-gray-200"
              animate={{
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: Math.random() * 5
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 px-4 mx-auto max-w-7xl">
        {/* Contemporary header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
            Strategic <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">Alliances</span>
          </h2>
          <p className="max-w-2xl mx-auto mt-4 text-lg text-gray-600">
            We collaborate with industry pioneers to deliver exceptional solutions
          </p>
        </motion.div>

        {/* Advanced Carousel */}
        <div className="relative">
          {/* Double carousel for seamless looping */}
          <div className="flex overflow-hidden">
            <motion.div
              className="flex"
              animate={{
                x: ['0%', '-100%'],
              }}
              transition={{
                duration: 40,
                ease: "linear",
                repeat: Infinity,
              }}
            >
              {[...partners, ...partners].map((partner, i) => (
                <motion.div
                  key={`partner-a-${i}`}
                  className="flex-shrink-0 px-4"
                  style={{ width: '280px' }}
                >
                  <PartnerCard partner={partner} index={i} />
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Gradient fades */}
          <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-white to-transparent z-10"></div>
        </div>

        {/* Interactive CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <motion.button
            className="group px-8 py-3.5 font-medium rounded-lg bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 flex items-center mx-auto"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="text-gray-700 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-purple-600">
              Explore Partnerships
            </span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 2, delay: 1 }}
              className="ml-2 text-gray-500 group-hover:text-purple-600"
            >
              <FiArrowRight />
            </motion.span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

const PartnerCard = ({ partner, index }) => {
  return (
    <motion.div
      className="relative h-44"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -5 }}
    >
      {/* Card with perfect image display */}
      <div className="absolute inset-0 flex items-center justify-center p-6 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
        {/* Image container with perfect centering */}
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Background shape */}
          <motion.div
            className="absolute w-32 h-32 rounded-full bg-gray-50"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
          />
          
          {/* Partner logo with perfect fit */}
          <motion.img
            src={partner.logo}
            alt={partner.name}
            className="relative z-10 max-h-16 w-auto max-w-[180px] object-contain"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 + 0.5, duration: 0.5 }}
            onError={(e) => {
              e.target.src = './placeholder-logo.svg'; // Add a placeholder image
            }}
          />
        </div>
        
        {/* Hover effect */}
        <motion.div
          className="absolute inset-0 rounded-xl border-2 border-transparent"
          initial={{ opacity: 0 }}
          whileHover={{ 
            opacity: 1,
            borderColor: 'rgba(99, 102, 241, 0.2)'
          }}
          style={{
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.03) 0%, rgba(124, 58, 237, 0.03) 100%)',
            boxShadow: 'inset 0 0 30px rgba(99, 102, 241, 0.05)'
          }}
        />
      </div>
    </motion.div>
  );
};

export default OurPartnersModern;