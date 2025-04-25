import React, { useRef, useEffect } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { FiChevronRight } from 'react-icons/fi';

const OurProcessEnhanced = () => {
    const steps = [
        {
            title: "Discovery & Planning",
            description: "Understanding client needs, researching the market, and strategizing the best approach.",
            icon: "🔍",
            color: "from-blue-500 to-blue-700"
        },
        {
            title: "Design & Prototyping",
            description: "Creating wireframes and prototypes to visualize the project.",
            icon: "🎨",
            color: "from-purple-500 to-purple-700"
        },
        {
            title: "Development",
            description: "Building the project with the latest technologies, ensuring quality and performance.",
            icon: "💻",
            color: "from-green-500 to-green-700"
        },
    ];



    const steps2 = [
        {
            title: "Testing & Quality Assurance",
            description: "Thorough testing to catch any bugs and ensure a seamless experience.",
            icon: "🧪",
            color: "from-yellow-500 to-yellow-700"
        },
        {
            title: "Launch & Support",
            description: "Deploying the project and offering ongoing support for continuous improvement.",
            icon: "🚀",
            color: "from-red-500 to-red-700"
        },
    ];

    const controls = useAnimation();
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, amount: 0.1 });

    useEffect(() => {
        if (isInView) {
            controls.start("visible");
        }
    }, [isInView, controls]);

    return (
        <div className="relative py-20 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100" id="process">
            {/* Floating background elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute rounded-full bg-primarycolor"
                        style={{
                            width: Math.random() * 300 + 100,
                            height: Math.random() * 300 + 100,
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            filter: 'blur(40px)'
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10 md4:px-4 px-[0.530rem] mx-auto max-w-[90rem]">
                {/* Header with 3D effect */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
                        Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">Process</span>
                    </h2>
                    <p className="max-w-3xl mx-auto mt-6 text-lg text-gray-600 md:text-xl">
                        A structured journey from concept to reality with cutting-edge technology and creative expertise
                    </p>
                </motion.div>

                {/* 3D Timeline */}
                <div ref={ref} className="grid gap-10 md:grid-cols-2">
                    {/* Left Column - Description */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={controls}
                        variants={{
                            visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
                        }}
                        className="p-8 bg-white rounded-2xl shadow-2xl backdrop-blur-sm bg-opacity-70"
                    >
                        <h3 className="mb-6 text-2xl font-bold text-gray-800">How We Work</h3>
                        <p className="text-gray-600 leading-relaxed">
                            At Techbers, we blend cutting-edge agile methodologies with profound technical expertise to craft digital solutions that don't just meet expectations, but redefine them. Our approach combines the precision of engineering with the creativity of design to deliver products that are as robust as they are intuitive.
                        </p>

                        <p className="text-gray-600 leading-relaxed">
                            What truly sets us apart is our holistic development philosophy. We don't just write code - we architect systems that grow with your business.
                        </p>

                        <p className="text-gray-600 leading-relaxed">
                            We pride ourselves on building relationships, not just products. Our commitment extends far beyond the initial launch with our industry-leading lifetime support program. This includes:
                        </p>

                        <ul className="pl-6 space-y-3 text-gray-600 list-disc">
                            <li>Continuous performance optimization and updates</li>
                            <li>Proactive security enhancements and vulnerability monitoring</li>
                            <li>Quarterly strategy reviews to align with evolving business goals</li>
                        </ul>

                        <p className="text-gray-600 leading-relaxed">
                            Our solutions are designed to evolve as your business grows, ensuring your technology investment continues delivering value for years to come. We measure our success by your competitive advantage in the marketplace.
                        </p>

                    </motion.div>

                    {/* Right Column - Animated Steps */}
                    <div className="space-y-8">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 50 }}
                                animate={controls}
                                variants={{
                                    visible: {
                                        opacity: 1,
                                        x: 0,
                                        transition: {
                                            duration: 0.6,
                                            delay: index * 0.15
                                        }
                                    }
                                }}
                                whileHover={{ scale: 1.03 }}
                                className="relative group"
                            >
                                {/* 3D Card Effect */}
                                <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${step.color} opacity-20 group-hover:opacity-30 transition-all duration-300 -z-10`} />

                                <div className="p-6 transition-all duration-300 bg-white rounded-xl shadow-lg group-hover:shadow-xl backdrop-blur-sm bg-opacity-70">
                                    <div className="flex items-start">
                                        {/* Animated Number Badge */}
                                        <motion.div
                                            whileHover={{ rotate: 15 }}
                                            className={`flex items-center justify-center w-12 h-12 mr-6 text-xl font-bold text-white rounded-full bg-gradient-to-br ${step.color} shadow-md`}
                                        >
                                            {step.icon}
                                        </motion.div>

                                        <div>
                                            <h3 className="text-xl font-bold text-gray-800">{step.title}</h3>
                                            <p className="mt-2 text-gray-600">{step.description}</p>

                                            {/* Animated Learn More */}
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileHover={{ width: '100%' }}
                                                className="mt-4 overflow-hidden"
                                            >
                                                <div className="flex items-center text-sm font-medium text-primarycolor">
                                                    <span>Learn more</span>
                                                    <FiChevronRight className="ml-1 transition-transform group-hover:translate-x-1" />
                                                </div>
                                                <motion.div
                                                    initial={{ scaleX: 0 }}
                                                    whileHover={{ scaleX: 1 }}
                                                    className="h-0.5 bg-gradient-to-r from-primarycolor to-secondarycolor origin-left"
                                                />
                                            </motion.div>
                                        </div>
                                    </div>
                                </div>

                                {/* Connector Line (except last item) */}
                                {index < steps.length - 1 && (
                                    <motion.div
                                        initial={{ scaleY: 0 }}
                                        animate={{ scaleY: 1 }}
                                        transition={{ delay: index * 0.15 + 0.3 }}
                                        className="absolute left-6 top-full h-8 w-0.5 bg-gradient-to-b from-gray-300 to-transparent ml-[22px]"
                                    />
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* 2nd */}

                <div className=' mt-8'>
                    <div className="flex justify-center md:flex-row flex-col items-center gap-7">
                        {steps2.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 50 }}
                                animate={controls}
                                variants={{
                                    visible: {
                                        opacity: 1,
                                        x: 0,
                                        transition: {
                                            duration: 0.6,
                                            delay: index * 0.15
                                        }
                                    }
                                }}
                                whileHover={{ scale: 1.03 }}
                                className="relative group"
                            >
                                {/* 3D Card Effect */}
                                <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${step.color} opacity-20 group-hover:opacity-30 transition-all duration-300 -z-10`} />

                                <div className=" p-6 transition-all duration-300 bg-white rounded-xl shadow-lg group-hover:shadow-xl backdrop-blur-sm bg-opacity-70">
                                    <div className="flex items-start ">
                                        {/* Animated Number Badge */}
                                        <motion.div
                                            whileHover={{ rotate: 15 }}
                                            className={`flex items-center justify-center w-12 h-12 mr-6 text-xl font-bold text-white rounded-full bg-gradient-to-br ${step.color} shadow-md`}
                                        >
                                            {step.icon}
                                        </motion.div>

                                        <div>
                                            <h3 className="text-xl font-bold text-gray-800">{step.title}</h3>
                                            <p className="mt-2 text-gray-600">{step.description}</p>

                                            {/* Animated Learn More */}
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileHover={{ width: '100%' }}
                                                className="mt-4 overflow-hidden"
                                            >
                                                <div className="flex items-center text-sm font-medium text-primarycolor">
                                                    <span>Learn more</span>
                                                    <FiChevronRight className="ml-1 transition-transform group-hover:translate-x-1" />
                                                </div>
                                                <motion.div
                                                    initial={{ scaleX: 0 }}
                                                    whileHover={{ scaleX: 1 }}
                                                    className="h-0.5 bg-gradient-to-r from-primarycolor to-secondarycolor origin-left"
                                                />
                                            </motion.div>
                                        </div>
                                    </div>
                                </div>

                                {/* Connector Line (except last item) */}
                                {index < steps.length - 1 && (
                                    <motion.div
                                        initial={{ scaleY: 0 }}
                                        animate={{ scaleY: 1 }}
                                        transition={{ delay: index * 0.15 + 0.3 }}
                                        className="absolute left-6 top-full h-8 w-0.5 bg-gradient-to-b from-gray-300 to-transparent ml-[22px]"
                                    />
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default OurProcessEnhanced;