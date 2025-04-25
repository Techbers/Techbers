import { useState, useRef } from "react";
import emailjs from "emailjs-com";
import { motion, AnimatePresence } from "framer-motion";
import { FiSend, FiCheckCircle, FiAlertCircle, FiX, FiChevronDown } from "react-icons/fi";

const GetInTouchLight = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    organization: "",
    service: "",
  });

  const [formState, setFormState] = useState({
    submitting: false,
    submitted: false,
    error: null,
  });

  const formRef = useRef();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormState({ submitting: true, submitted: false, error: null });

    try {
      await emailjs.sendForm(
        "service_qgme187",
        "template_rvou4rc",
        formRef.current,
        "9_GtpFVdH7N156TS1"
      );

      setFormState({ submitting: false, submitted: true, error: null });
      setFormData({
        name: "",
        email: "",
        message: "",
        organization: "",
        service: "",
      });
    } catch (error) {
      console.error("Error sending email:", error);
      setFormState({
        submitting: false,
        submitted: false,
        error: "Failed to send message. Please try again later."
      });
    }
  };

  const services = [
    "Front-end Development",
    "Back-end Development",
    "Full-stack Development",
    "Graphic Design",
    "Logo Creation",
    "UI/UX Design",
    "Mobile App Development",
    "Digital Marketing"
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-rose-50 to-amber-50 overflow-hidden md5:mt-[-650px] mt-[-760px]">
      {/* Floating decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-amber-200/30"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              width: Math.random() * 15 + 5,
              height: Math.random() * 15 + 5,
            }}
            animate={{
              y: [0, Math.random() * 100 - 50],
              x: [0, Math.random() * 100 - 50],
            }}
            transition={{
              duration: Math.random() * 15 + 10,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 px-6 py-24 mx-auto max-w-[90rem]">
        {/* Floating Notification */}
        <AnimatePresence>
          {formState.submitted && (
            <motion.div
              initial={{ opacity: 0, y: -50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -50, scale: 0.8 }}
              className="fixed inset-x-0 top-8 z-50 flex justify-center"
            >
              <div className="flex items-center px-6 py-4 space-x-4 bg-white rounded-xl shadow-2xl backdrop-blur-lg bg-opacity-90 max-w-md">
                <FiCheckCircle className="w-6 h-6 text-green-500" />
                <p className="font-medium text-gray-800">
                  Thank you! Your message has been sent successfully.
                </p>
                <button
                  onClick={() => setFormState(prev => ({ ...prev, submitted: false }))}
                  className="p-1 text-gray-500 hover:text-gray-700"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {formState.error && (
            <motion.div
              initial={{ opacity: 0, y: -50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -50, scale: 0.8 }}
              className="fixed inset-x-0 top-8 z-50 flex justify-center"
            >
              <div className="flex items-center px-6 py-4 space-x-4 bg-white rounded-xl shadow-2xl backdrop-blur-lg bg-opacity-90 max-w-md">
                <FiAlertCircle className="w-6 h-6 text-red-500" />
                <p className="font-medium text-gray-800">{formState.error}</p>
                <button
                  onClick={() => setFormState(prev => ({ ...prev, error: null }))}
                  className="p-1 text-gray-500 hover:text-gray-700"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Light-themed form section */}
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Form Card */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-3xl bg-white/80 shadow-xl transform -rotate-1"></div>
            <div className="relative p-8 rounded-3xl bg-white/90 backdrop-blur-sm border border-amber-100 shadow-lg">
              <h2 className="text-4xl font-bold text-amber-900 mb-2">
                Let's Connect
              </h2>
              <p className="text-amber-700 mb-8">
                Share your vision and we'll make it reality
              </p>

              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="space-y-4">
                  {[
                    { name: 'name', placeholder: 'Your Name', type: 'text' },
                    { name: 'email', placeholder: 'Email Address', type: 'email' },
                    { name: 'organization', placeholder: 'Your Organization', type: 'text' },
                  ].map((field, index) => (
                    <motion.div
                      key={field.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="relative group"
                    >
                      <input
                        type={field.type}
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 text-amber-900 placeholder-amber-400 bg-white/50 border-b border-amber-300 focus:border-amber-500 focus:outline-none transition-all duration-300"
                        placeholder={field.placeholder}
                      />
                      <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-focus-within:w-full"></div>
                    </motion.div>
                  ))}

                  {/* Service Select */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="relative group"
                  >
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 text-amber-900 bg-white/50 border-b border-amber-300 appearance-none focus:outline-none focus:border-amber-500 transition-all duration-300 cursor-pointer"
                    >
                      <option value="" disabled className="text-amber-400">
                        Select a Service
                      </option>
                      {services.map((service) => (
                        <option
                          key={service}
                          value={service}
                          className="text-amber-900"
                        >
                          {service}
                        </option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <FiChevronDown className="w-5 h-5 text-amber-500" />
                    </div>
                  </motion.div>

                  {/* Message Field */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="relative group"
                  >
                    <textarea
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 text-amber-900 placeholder-amber-400 bg-white/50 border-b border-amber-300 focus:border-amber-500 focus:outline-none transition-all duration-300"
                      placeholder="Tell us about your project..."
                    ></textarea>
                    <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-focus-within:w-full"></div>
                  </motion.div>
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={formState.submitting}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 10px 25px -5px rgba(245, 158, 11, 0.3)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-6 py-4 font-medium text-white bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl shadow-md transition-all duration-300"
                >
                  {formState.submitting ? "Sending..." : "Send Message"}
                  <FiSend className="inline ml-2" />
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Info Card */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-3xl bg-white/80 shadow-xl transform rotate-1"></div>
            <div className="relative p-8 h-full rounded-3xl bg-white/90 backdrop-blur-sm border border-amber-100 shadow-lg flex flex-col justify-center">
              <h2 className="text-4xl font-bold text-amber-900 mb-6">
                Our Creative Process
              </h2>

              {/* Visual Elements */}
              <div className="relative mb-8 h-48 rounded-xl bg-gradient-to-br from-amber-100 to-rose-100 flex items-center justify-center">
                <div className="absolute inset-0 flex items-center justify-center">
                  {[1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      className="absolute rounded-full bg-amber-300/30"
                      style={{
                        width: `${i * 80}px`,
                        height: `${i * 80}px`,
                      }}
                      animate={{
                        y: [0, Math.sin(i) * 20],
                        x: [0, Math.cos(i) * 20],
                      }}
                      transition={{
                        duration: i * 2 + 3,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </div>
                <div className="relative z-10 text-5xl">✨</div>
              </div>

              <ul className="space-y-4">
                {[
                  "Collaborative brainstorming sessions",
                  "User-centric design approach",
                  "Agile development methodology",
                  "Rigorous quality assurance",
                  "Continuous improvement cycles"
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-start space-x-3 text-amber-800"
                  >
                    <motion.div
                      className="flex items-center justify-center flex-shrink-0 mt-1 bg-amber-100 rounded-full w-6 h-6"
                      whileHover={{ scale: 1.2 }}
                    >
                      <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                    </motion.div>
                    <p>{item}</p>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* "Let's Create Something Extraordinary" Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="relative mt-24 rounded-3xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-amber-100/50 to-rose-100/50 z-10"></div>

          <div className="relative z-20 p-12 text-center">
            <motion.h2
              className="text-4xl font-bold text-amber-900 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Let's Create Something Extraordinary
            </motion.h2>

            <motion.p
              className="max-w-2xl mx-auto text-amber-800 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              We transform ideas into digital experiences that captivate and convert
            </motion.p>

            {/* Interactive Feature Showcase */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto my-8">
              {[
                { icon: "🌐", title: "Web Design", desc: "Beautiful, functional websites" },
                { icon: "📱", title: "Mobile Apps", desc: "iOS & Android experiences" },
                { icon: "🛒", title: "E-commerce", desc: "Convert visitors to buyers" },
                { icon: "📈", title: "SEO", desc: "Get found online" },
                { icon: "🎨", title: "Branding", desc: "Memorable identities" },
                { icon: "🤖", title: "AI Solutions", desc: "Smart technology" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{
                    y: -5,
                    scale: 1.05,
                    boxShadow: "0 10px 25px -5px rgba(245, 158, 11, 0.1)"
                  }}
                  className="p-4 bg-white/80 backdrop-blur-sm rounded-xl border border-amber-100 shadow-sm cursor-pointer"
                >
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <h3 className="font-bold text-amber-800">{item.title}</h3>
                  <p className="text-sm text-amber-600">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-8"
            >
              <motion.button
                whileHover={{
                  scale: 1.05,
                  background: "linear-gradient(45deg, #f59e0b, #f97316, #ec4899)",
                  boxShadow: "0 10px 25px -5px rgba(245, 158, 11, 0.3)"
                }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 text-white font-medium rounded-full bg-gradient-to-r from-amber-500 to-amber-600 shadow-md"
              >
                Start Your Project Today
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default GetInTouchLight;