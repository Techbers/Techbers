import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { FiSend, FiX, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import emailjs from '@emailjs/browser';

const FormInput = React.memo(({ label, type = 'text', name, value, onChange, placeholder, required }) => {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-blue-100">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          rows="5"
          value={value}
          onChange={onChange}
          className="w-full px-4 py-3 mt-1 text-white placeholder-blue-200 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200"
          placeholder={placeholder}
          required={required}
        />
      ) : (
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className="w-full px-4 py-3 mt-1 text-white placeholder-blue-200 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200"
          placeholder={placeholder}
          required={required}
        />
      )}
    </div>
  );
});

const ContactUs = () => {
  // State management
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState({
    submitting: false,
    success: false,
    error: null
  });

  const formRef = useRef(null);
  const controls = useAnimation();

  // Memoized floating bubbles background
  const floatingBubbles = useMemo(() => (
    [...Array(15)].map((_, i) => (
      <div 
        key={i}
        className="absolute rounded-full bg-white/10"
        style={{
          width: `${Math.random() * 100 + 50}px`,
          height: `${Math.random() * 100 + 50}px`,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animation: `float ${Math.random() * 15 + 10}s infinite ease-in-out`,
          animationDelay: `${Math.random() * 5}s`
        }}
      />
    ))
  ), []);

  // Initialize EmailJS (runs once)
  useEffect(() => {
    try {
      emailjs.init("9_GtpFVdH7N156TS1");
    } catch (error) {
      console.error("EmailJS initialization failed:", error);
      setStatus(prev => ({ ...prev, error: "Failed to initialize email service" }));
    }
  }, []);

  // Stable event handler
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  // Memoized validation function
  const validateForm = useCallback((formData, privacyChecked) => {
    if (!formData.name || !formData.email || !formData.message) {
      return "Please fill all required fields";
    }
    if (!privacyChecked) {
      return "Please accept the privacy policy";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      return "Please enter a valid email address";
    }
    return null;
  }, []);

  // Form submission handler
  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    const privacyChecked = e.target.privacy_policy?.checked;
    
    const validationError = validateForm(formData, privacyChecked);
    if (validationError) {
      setStatus({ submitting: false, success: false, error: validationError });
      return;
    }

    setStatus({ submitting: true, success: false, error: null });

    try {
      const response = await emailjs.send(
        "service_qgme187", 
        "template_rvou4rc", 
        {
          from_name: formData.name,
          from_email: formData.email,
          to_name: "TechBers",
          to_email: "techbers170@gmail.com",
          message: formData.message,
          reply_to: formData.email
        },
        "9_GtpFVdH7N156TS1"
      );

      if (response.status !== 200) {
        throw new Error("Email service returned an error");
      }

      setStatus({ submitting: false, success: true, error: null });
      setFormData({ name: "", email: "", message: "" });
      formRef.current?.reset();

      await controls.start({
        y: [0, -20, 0],
        transition: { duration: 0.5 }
      });

      setTimeout(() => {
        setStatus(prev => prev.success ? { ...prev, success: false } : prev);
      }, 5000);

    } catch (error) {
      console.error("Email sending error:", error);
      setStatus({
        submitting: false,
        success: false,
        error: error.message || "Failed to send message. Please try again later."
      });
    }
  }, [formData, controls, validateForm]);

  // 3D tilt effect handlers
  const handleMouseMove = useCallback((e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    e.currentTarget.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${y * -10}deg)`;
  }, []);

  const handleMouseLeave = useCallback((e) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
  }, []);

  // Memoized success/error notifications
  const notifications = useMemo(() => {
    if (status.success) {
      return (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed bottom-8 right-8"
        >
          <div className="flex items-center p-4 bg-green-500 rounded-lg shadow-lg">
            <FiCheckCircle className="text-white text-2xl" />
            <div className="ml-3 text-sm font-medium text-white">
              Message sent successfully!
            </div>
            <button 
              onClick={() => setStatus(prev => ({ ...prev, success: false }))}
              className="ml-4 text-white hover:text-green-200"
            >
              <FiX />
            </button>
          </div>
        </motion.div>
      );
    }

    if (status.error) {
      return (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed bottom-8 right-8"
        >
          <div className="flex items-center p-4 bg-red-500 rounded-lg shadow-lg">
            <FiAlertCircle className="text-white text-2xl" />
            <div className="ml-3 text-sm font-medium text-white">
              {status.error}
            </div>
            <button 
              onClick={() => setStatus(prev => ({ ...prev, error: null }))}
              className="ml-4 text-white hover:text-red-200"
            >
              <FiX />
            </button>
          </div>
        </motion.div>
      );
    }

    return null;
  }, [status.success, status.error]);

  return (
    <section id="Contactus" className="relative py-20 overflow-hidden bg-gradient-to-br from-blue-900 to-indigo-900">
      {/* Floating bubbles background */}
      <div className="absolute inset-0 overflow-hidden">
        {floatingBubbles}
      </div>

      <div className="relative z-10 md4:px-4 px-[0.530rem] mx-auto max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-white md:text-5xl lg:text-6xl">
            Let's Build Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Amazing</span>
          </h2>
          <p className="max-w-2xl mx-auto mt-4 text-lg text-blue-100 md:text-xl">
            Have a project in mind? Get in touch and let's make it happen.
          </p>
        </motion.div>

        <div className="flex flex-col items-center justify-center mt-16 md:flex-row md:items-stretch">
          <motion.div 
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="w-full max-w-2xl p-8 transition-all duration-300 ease-out bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl md:p-10"
            style={{
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <form onSubmit={handleSubmit} ref={formRef} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormInput
                  label="Your Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
                <FormInput
                  label="Email Address"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                />
              </div>

              <FormInput
                label="Your Message"
                type="textarea"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your project..."
                required
              />

              <div className="flex items-start cursor-pointer">
                <div className="flex items-center h-5 cursor-pointer">
                  <input
                    id="privacy_policy"
                    name="privacy_policy"
                    type="checkbox"
                    className="w-4 h-4 text-blue-600 bg-white/10 border-white/20 rounded focus:ring-blue-500"
                    required
                  />
                </div>
                <div className="ml-3 text-sm cursor-pointer">
                  <label htmlFor="privacy_policy" className="font-medium text-blue-100">
                    I agree to the privacy policy
                  </label>
                </div>
              </div>

              <motion.div 
                animate={controls}
                className="pt-2"
              >
                <button
                  type="submit"
                  disabled={status.submitting}
                  className={`flex items-center justify-center w-full px-6 py-4 text-lg font-medium text-white transition-all duration-300 rounded-lg ${
                    status.submitting 
                      ? 'bg-blue-600 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 shadow-lg hover:shadow-xl'
                  }`}
                >
                  {status.submitting ? (
                    <>
                      <svg className="w-5 h-5 mr-3 -ml-1 text-white animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <FiSend className="mr-2" />
                      Send Message
                    </>
                  )}
                </button>
              </motion.div>
            </form>
          </motion.div>

          {/* Render notifications */}
          {notifications}
        </div>
      </div>

      {/* Global styles for the floating animation */}
      <style jsx global>{`
        @keyframes float {
          0% {
            transform: translateY(0) translateX(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) translateX(10px) rotate(5deg);
          }
          100% {
            transform: translateY(0) translateX(0) rotate(0deg);
          }
        }
      `}</style>
    </section>
  );
};

export default React.memo(ContactUs);