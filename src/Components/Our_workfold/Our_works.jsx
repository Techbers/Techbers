import { Link } from "react-router-dom";
import React, { useRef, useEffect, useState } from 'react';
import { motion, useAnimation, useInView, useTransform, useScroll, } from 'framer-motion';
import { FiChevronRight } from 'react-icons/fi';
import { useMediaQuery } from 'react-responsive';

const FloatingOrbs = () => {
  const orbs = [
    { color: 'rgba(99, 102, 241, 0.08)', size: 120, x: 10, y: 20, duration: 25 },
    { color: 'rgba(236, 72, 153, 0.06)', size: 180, x: 80, y: 30, duration: 30 },
    { color: 'rgba(16, 185, 129, 0.05)', size: 150, x: 30, y: 70, duration: 40 },
    { color: 'rgba(245, 158, 11, 0.04)', size: 100, x: 70, y: 80, duration: 35 }
  ];

  return (
    <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-xl"
          style={{
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            background: orb.color,
          }}
          animate={{
            y: [0, -50, 0, 50, 0],
            x: [0, 30, 0, -30, 0],
          }}
          transition={{
            duration: orb.duration,
            delay: i * 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

const AnimatedGrid = () => {
  return (
    <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <pattern
          id="grid-pattern"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 40 0 L 0 0 0 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
          />
        </pattern>
        <rect width="100%" height="100%" fill="url(#grid-pattern)" />
      </svg>
    </div>
  );
};

const CaseStudyCard = ({
  title,
  subtitle,
  description,
  extendedDescription,
  image,
  color,
  index,
  link
}) => {
  const ref = useRef(null);
  const isMobile = useMediaQuery({ query: '(max-width: 768px)' });
  const isInView = useInView(ref, { once: false, amount: 0.1 });
  const controls = useAnimation();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [index % 2 === 0 ? -40 : 40, index % 2 === 0 ? 40 : -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1, 0.6]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1.05]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [3, -3]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [index % 2 === 0 ? -3 : 3, index % 2 === 0 ? 3 : -3]);
  const z = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [isInView, controls]);

  const colorMap = {
    blue: { from: '#3b82f6', to: '#6366f1', bg: 'rgba(59, 130, 246, 0.08)' },
    purple: { from: '#8b5cf6', to: '#d946ef', bg: 'rgba(139, 92, 246, 0.08)' },
    gray: { from: '#6b7280', to: '#9ca3af', bg: 'rgba(107, 114, 128, 0.08)' },
    yellow: { from: '#f59e0b', to: '#fcd34d', bg: 'rgba(245, 158, 11, 0.08)' },
    pink: { from: '#ec4899', to: '#f472b6', bg: 'rgba(236, 72, 153, 0.08)' },
    green: { from: '#10b981', to: '#34d399', bg: 'rgba(16, 185, 129, 0.08)' },
    indigo: { from: '#6366f1', to: '#818cf8', bg: 'rgba(99, 102, 241, 0.08)' },
    teal: { from: '#14b8a6', to: '#2dd4bf', bg: 'rgba(20, 184, 166, 0.08)' },
    orange: { from: '#f97316', to: '#fb923c', bg: 'rgba(249, 115, 22, 0.08)' },
    red: { from: '#ef4444', to: '#f87171', bg: 'rgba(239, 68, 68, 0.08)' }
  };

  const currentColor = colorMap[color] || colorMap.blue;

  const variants = {
    hidden: { opacity: 0, y: 60, rotateX: 5, rotateY: 5 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      rotateY: 0,
      transition: {
        duration: 0.8,
        ease: [0.2, 0.8, 0.2, 1],
        delay: index * 0.1
      }
    }
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={variants}
      className={`relative overflow-hidden rounded-3xl border border-transparent group transition-all duration-500 hover:shadow-2xl`}
      style={{
        background: 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(12px)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        perspective: '1000px',
        transformStyle: 'preserve-3d',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}
      whileHover={{
        scale: 1.02,
        boxShadow: `0 20px 50px -10px ${currentColor.from}40`,
        transition: { duration: 0.3 }
      }}
    >
      <motion.div
        className="absolute inset-0 rounded-3xl"
        style={{
          background: `linear-gradient(145deg, ${currentColor.from} 0%, ${currentColor.to} 100%)`,
          opacity: 0.1,
          transform: 'translateZ(-10px)'
        }}
      />

      <motion.div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 70% 30%, ${currentColor.from} 0%, transparent 70%)`,
          mixBlendMode: 'overlay',
          transform: 'translateZ(-5px)'
        }}
      />

      <div className="relative z-10 p-6 md:p-8 grid md:grid-cols-2 gap-8 items-center h-full">
        {index % 2 === 0 || isMobile ? (
          <>
            <motion.div
              className="relative rounded-2xl overflow-hidden h-full min-h-[250px]"
              style={{
                y,
                opacity,
                scale,
                rotateX,
                rotateY,
                z,
                boxShadow: `0 20px 40px -10px ${currentColor.from}40`,
                transformStyle: 'preserve-3d'
              }}
            >
              <div
                className="absolute inset-0 z-10"
                style={{
                  background: `linear-gradient(to bottom, transparent 60%, ${currentColor.bg})`
                }}
              />
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover rounded-2xl transform group-hover:scale-105 transition-transform duration-700"
              />
              <div
                className={`absolute bottom-4 left-4 px-3 py-1 rounded-full backdrop-blur-md bg-white/30 border border-white/20`}
                style={{
                  textShadow: '0 2px 4px rgba(0,0,0,0.2)',
                  color: currentColor.from
                }}
              >
                <span className="text-sm font-bold">{subtitle}</span>
              </div>
            </motion.div>

            <div className="space-y-4">
              <h3
                className={`text-3xl md:text-4xl font-bold`}
                style={{
                  background: `linear-gradient(45deg, ${currentColor.from}, ${currentColor.to})`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textShadow: `0 2px 10px ${currentColor.from}20`
                }}
              >
                {title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{description}</p>
              <p className="text-gray-500 hidden md:block">{extendedDescription}</p>
              <Link
                to={link}
                className={`inline-flex items-center group transition-colors duration-300`}
                style={{ color: currentColor.from }}
              >
                <span className="mr-2 font-medium">View case study</span>
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <FiChevronRight className="group-hover:translate-x-1 transition-transform duration-300" />
                </motion.span>
              </Link>
            </div>
          </>
        ) : (
          <>
            <div className="space-y-4 order-2 md:order-1">
              <h3
                className={`text-3xl md:text-4xl font-bold`}
                style={{
                  background: `linear-gradient(45deg, ${currentColor.from}, ${currentColor.to})`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textShadow: `0 2px 10px ${currentColor.from}20`
                }}
              >
                {title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{description}</p>
              <p className="text-gray-500 hidden md:block">{extendedDescription}</p>
              <Link
                to={link}
                className={`inline-flex items-center group transition-colors duration-300`}
                style={{ color: currentColor.from }}
              >
                <span className="mr-2 font-medium">View case study</span>
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <FiChevronRight className="group-hover:translate-x-1 transition-transform duration-300" />
                </motion.span>
              </Link>
            </div>

            <motion.div
              className="relative rounded-2xl overflow-hidden order-1 md:order-2 h-full min-h-[250px]"
              style={{
                y,
                opacity,
                scale,
                rotateX,
                rotateY,
                z,
                boxShadow: `0 20px 40px -10px ${currentColor.from}40`,
                transformStyle: 'preserve-3d'
              }}
            >
              <div
                className="absolute inset-0 z-10"
                style={{
                  background: `linear-gradient(to bottom, transparent 60%, ${currentColor.bg})`
                }}
              />
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover rounded-2xl transform group-hover:scale-105 transition-transform duration-700"
              />
              <div
                className={`absolute bottom-4 left-4 px-3 py-1 rounded-full backdrop-blur-md bg-white/30 border border-white/20`}
                style={{
                  textShadow: '0 2px 4px rgba(0,0,0,0.2)',
                  color: currentColor.from
                }}
              >
                <span className="text-sm font-bold">{subtitle}</span>
              </div>
            </motion.div>
          </>
        )}
      </div>
    </motion.div>
  );
};

const OurWorks = () => {
  const [showAll, setShowAll] = useState(false);
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.1 });

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1, 0.5]);


  const primaryCaseStudies = [
    {
      title: "HealthMate",
      subtitle: "HEALTH ASSISTANT",
      description: "HealthMate provides users with personalized health assistance, combining intuitive tracking tools with expert advice for monitoring physical activity, nutrition, and overall well-being.",
      extendedDescription: "With real-time data analysis and customized recommendations, HealthMate empowers users to make informed decisions, stay motivated, and achieve their health goals with ease. Whether you're looking to improve your fitness, manage stress, or build healthier habits.",
      image: "./Health Assistant App.jpeg",
      color: "blue",
      link: "/case-studies/healthmate"
    },
    {
      title: "NightPulse",
      subtitle: "SLEEP TRACKER",
      description: "NightPulse enhances sleep quality through advanced tracking and personalized insights. The app provides detailed analysis of sleep patterns, helping users identify key factors that affect their rest.",
      extendedDescription: "Equipped with smart features like sleep cycle analysis, personalized sleep tips, and guided relaxation techniques, NightPulse optimizes every aspect of your nightly routine. The app also includes a smart alarm that wakes you up during the lightest phase of sleep.",
      image: "./Sleep tracker_ Little prince.jpeg",
      color: "purple",
      link: "/case-studies/nightpulse"
    },
    {
      title: "GearHub",
      subtitle: "E-COMMERCE",
      description: "GearHub revolutionizes the way cycling enthusiasts shop for bikes and accessories. The platform offers a wide range of high-quality bikes, gear, and apparel, catering to cyclists of all levels.",
      extendedDescription: "With an intuitive interface and advanced filtering options, GearHub ensures you can quickly browse and compare products to find the perfect fit for your cycling needs. From mountain bikes to road bikes, helmets to performance gear.",
      image: "./Bike Ecommerce App UI.jpeg",
      color: "gray",
      link: "/case-studies/gearhub"
    },
    {
      title: "Disney Characters",
      subtitle: "ENTERTAINMENT",
      description: "Explore, discover, and interact with your favorite Disney characters. Whether you're a fan of classic Disney icons or newer favorites, this app brings the magic of Disney right to your fingertips.",
      extendedDescription: "In addition to character profiles, the app offers fun interactive features. You can engage in quizzes, view animated character clips, and even create personalized experiences with your favorite Disney characters.",
      image: "./Nike web.jpeg",
      color: "yellow",
      link: "/case-studies/disney"
    }
  ];

  const secondaryCaseStudies = [
    {
      title: "TrendCraft",
      subtitle: "FASHION DESIGN",
      description: "TrendCraft helps users stay ahead of the latest trends and unleash their creative potential. The app offers tools to design, customize, and experiment with new clothing styles.",
      extendedDescription: "With TrendCraft, users can create digital mood boards, sketch outfits, and visualize how designs would look on virtual models. The app also provides access to expert fashion tips and design challenges.",
      image: "./morilee-1536x922.webp",
      color: "pink",
      link: "/case-studies/trendcraft"
    },
    {
      title: "DocTalk",
      subtitle: "TELEMEDICINE",
      description: "DocTalk connects patients with trusted healthcare professionals from the comfort of their home. Get expert medical advice through real-time video, chat, and voice options.",
      extendedDescription: "In addition to consultations, DocTalk offers features to support your health journey. You can manage your medical history, book appointments, and receive prescriptions directly from the app.",
      image: "./Diagnosis and monitoring health system Dashboard.jpeg",
      color: "green",
      link: "/case-studies/doctalk"
    },
    {
      title: "TDEE Calculator",
      subtitle: "FITNESS",
      description: "Track your Total Daily Energy Expenditure (TDEE) to better manage your fitness and nutrition goals. The app uses advanced algorithms to provide accurate TDEE estimates.",
      extendedDescription: "The app offers tailored advice on how to adjust your diet and exercise routine. Users can easily input their data, and the app will give detailed suggestions on the optimal calorie intake.",
      image: "./Tdee-Calculator.png",
      color: "indigo",
      link: "/case-studies/tdee"
    },
    {
      title: "Homyz",
      subtitle: "REAL ESTATE",
      description: "HOMYZ simplifies the process of buying, selling, and renting properties. The platform offers a comprehensive search experience with an extensive database of listings.",
      extendedDescription: "We provide detailed property descriptions, high-quality images, and virtual tours. The platform also offers expert advice and a seamless buying and selling process.",
      image: "./Homyz-pic.png",
      color: "teal",
      link: "/case-studies/homyz"
    },
    {
      title: "Paraphrasing Tool",
      subtitle: "PRODUCTIVITY",
      description: "Rephrase text efficiently while retaining its original meaning. Whether you're a student or professional, our app offers fast and accurate paraphrasing solutions.",
      extendedDescription: "The app uses cutting-edge algorithms to ensure that the paraphrased text is grammatically correct and flows naturally. Includes grammar checks and vocabulary enhancement.",
      image: "./Praphrazing_Tool_pic.png",
      color: "orange",
      link: "/case-studies/paraphrasing"
    },
    {
      title: "FoodieMap",
      subtitle: "RESTAURANT DISCOVERY",
      description: "AI-powered platform that recommends personalized dining options based on culinary preferences and dietary restrictions.",
      extendedDescription: "FoodieMap uses machine learning to analyze your taste profile and suggests perfect restaurants. Features include real-time wait times, menu scanning for allergens, and social food sharing.",
      image: "./placeholder-food.jpeg",
      color: "red",
      link: "/case-studies/foodiemap"
    },
    {
      title: "TravelCompanion",
      subtitle: "TRAVEL PLANNER",
      description: "All-in-one travel app that automatically creates optimized itineraries based on your interests and budget.",
      extendedDescription: "From flight tracking to local experiences, TravelCompanion handles every aspect of trip planning. The app learns from your travel style to make increasingly better recommendations.",
      image: "./placeholder-travel.jpeg",
      color: "teal",
      link: "/case-studies/travelcompanion"
    },
    {
      title: "SkillBridge",
      subtitle: "EDUCATION PLATFORM",
      description: "Interactive learning platform that matches users with mentors for 1:1 skill development sessions.",
      extendedDescription: "SkillBridge uses competency mapping to identify knowledge gaps and connects learners with industry experts. Features include progress tracking, project reviews, and certification paths.",
      image: "./placeholder-education.jpeg",
      color: "indigo",
      link: "/case-studies/skillbridge"
    },
    {
      title: "GreenTrack",
      subtitle: "SUSTAINABILITY APP",
      description: "Helps users reduce their carbon footprint with personalized sustainability plans and progress tracking.",
      extendedDescription: "GreenTrack calculates your environmental impact across categories like energy, travel, and shopping. It provides actionable steps to improve your score and compares with local averages.",
      image: "./placeholder-eco.jpeg",
      color: "green",
      link: "/case-studies/greentrack"
    },
    {
      title: "AudioCraft",
      subtitle: "AUDIO PRODUCTION",
      description: "Web-based DAW (Digital Audio Workstation) that brings professional music production to the browser.",
      extendedDescription: "AudioCraft includes multi-track recording, AI-assisted mixing, and a marketplace for sound packs. Collaborators can work on projects simultaneously from different locations.",
      image: "./placeholder-music.jpeg",
      color: "purple",
      link: "/case-studies/audiocraft"
    },
    {
      title: "PetConnect",
      subtitle: "PET CARE NETWORK",
      description: "Comprehensive platform connecting pet owners with sitters, trainers, and veterinary services.",
      extendedDescription: "PetConnect features medical record tracking, behavior training programs, and a community forum. The emergency mode helps locate nearby pet services when traveling.",
      image: "./placeholder-pet.jpeg",
      color: "orange",
      link: "/case-studies/petconnect"
    },
    {
      title: "BudgetPulse",
      subtitle: "FINANCIAL WELLNESS",
      description: "AI-driven financial advisor that provides real-time spending analysis and predictive budgeting.",
      extendedDescription: "BudgetPulse connects all your accounts to give a complete financial picture. It detects spending patterns, forecasts cash flow, and suggests optimizations tailored to your goals.",
      image: "./placeholder-finance.jpeg",
      color: "blue",
      link: "/case-studies/budgetpulse"
    }
  ];

  return (
    <section
      ref={ref}
      className="bg-gradient-to-b from-gray-50 to-white relative md4:py-[5rem] py-[3rem] md5:mt-[-650px] mt-[-790px] mb-20"
    // style={{
    //   background: 'radial-gradient(ellipse at top, #f8fafc 0%, #f1f5f9 100%)'
    // }}
    >
      <FloatingOrbs />
      <AnimatedGrid />

      <div className="absolute inset-0 overflow-hidden z-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-blue-100 opacity-10 blur-xl"
            style={{
              width: `${Math.random() * 200 + 50}px`,
              height: `${Math.random() * 200 + 50}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              y,
              opacity,
            }}
            animate={{
              x: [0, (Math.random() - 0.5) * 100],
              y: [0, (Math.random() - 0.5) * 100],
              transition: {
                duration: Math.random() * 20 + 10,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut"
              }
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
      </div>

      <div className="relative z-10 mx-auto md4:px-4 px-[0.530rem] flex flex-col">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">Case Studies</span>
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our portfolio of innovative digital solutions that drive results
          </p>
        </motion.div>

        <div className="grid gap-12 md:gap-16 md4:max-w-[80rem] mx-auto">
          {primaryCaseStudies.map((study, index) => (
            <CaseStudyCard
              key={`primary-${index}`}
              index={index}
              {...study}
            />
          ))}

          {showAll && secondaryCaseStudies.map((study, index) => (
            <CaseStudyCard
              key={`secondary-${index}`}
              index={primaryCaseStudies.length + index}
              {...study}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <motion.button
            onClick={() => setShowAll(!showAll)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center px-8 py-4 border border-transparent text-base font-medium rounded-full text-white bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden"
          >
            <span className="relative z-10">
              {showAll ? 'Show Less Case Studies' : 'View All Case Studies'}
            </span>
            <motion.span
              animate={{
                x: showAll ? [0, 4, 0] : [0, 4, 0],
                rotate: showAll ? 180 : 0
              }}
              transition={{
                x: { repeat: Infinity, duration: 1.5 },
                rotate: { duration: 0.3 }
              }}
              className="ml-2"
            >
              <FiChevronRight className="h-5 w-5" />
            </motion.span>
            <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-700 opacity-0 hover:opacity-100 transition-opacity duration-300"></span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default OurWorks;