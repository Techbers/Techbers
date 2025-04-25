import React, { useRef, useMemo, useCallback } from 'react';
import Slider from 'react-slick';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import { clientdatasucc } from '../Constants/Clientsdata';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// Memoized Testimonial Card Component
const TestimonialCard = React.memo(({ client }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="h-full p-8 bg-white rounded-xl shadow-lg border border-gray-100"
    >
      <div className="flex items-start mb-6">
        <div className="flex-shrink-0 mr-4">
          <img
            src={client.img}
            className="object-cover w-16 h-16 rounded-full"
            alt={client.title}
            loading="lazy" // Add lazy loading
          />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{client.title}</h3>
          <p className="text-sm text-gray-500">{client.work}</p>
        </div>
      </div>

      <div className="mb-6 text-blue-500">
        <FaQuoteLeft className="text-2xl opacity-30" />
      </div>

      <p className="mb-6 text-gray-600">{client.desc}</p>

      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <FaStar key={i} className="text-yellow-400" />
        ))}
      </div>
    </motion.div>
  );
});

const ClientTestimonials = () => {
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = React.useState(0);

  // Animation variants - memoized
  const containerVariants = useMemo(() => ({
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }), []);

  const itemVariants = useMemo(() => ({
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
  }), []);

  // Memoized slider settings
  const sliderSettings = useMemo(() => ({
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    beforeChange: (current, next) => setCurrentSlide(next),
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  }), []);

  // Memoized decorative elements
  const decorativeElements = useMemo(() => 
    [...Array(8)].map((_, i) => (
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
    )), []);

  // Memoized dots navigation
  const dotsNavigation = useMemo(() => 
    clientdatasucc.map((_, index) => (
      <button
        key={index}
        onClick={() => sliderRef.current?.slickGoTo(index)}
        className={`w-3 h-3 rounded-full transition-all duration-300 ${
          currentSlide === index ? 'bg-blue-600 w-6' : 'bg-gray-300'
        }`}
        aria-label={`Go to slide ${index + 1}`}
      />
    )), [currentSlide]);

  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-br from-gray-50 to-white">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {decorativeElements}
      </div>

      <div className="relative z-10 md4:px-4 px-[0.530rem] mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2 variants={itemVariants} className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Happy Clients</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="max-w-2xl mx-auto mt-6 text-lg text-gray-600">
            Hear what our clients say about working with us
          </motion.p>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Slider ref={sliderRef} {...sliderSettings} className="">
            {clientdatasucc.map((client) => (
              <div key={client.id} className="md4:px-4 px-[0.11rem]">
                <TestimonialCard client={client} />
              </div>
            ))}
          </Slider>
        </motion.div>

        {/* Custom dots */}
        <motion.div 
          variants={itemVariants}
          className="flex justify-center mt-12 space-x-2"
        >
          {dotsNavigation}
        </motion.div>
      </div>
    </section>
  );
};

export default React.memo(ClientTestimonials);