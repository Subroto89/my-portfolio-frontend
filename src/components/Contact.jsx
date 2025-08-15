import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext.jsx'; 
import { MapPin, Mail, Phone, Github, Linkedin, Twitter, AtSign, Heart, CheckCircle } from 'lucide-react';

const Contact = () => {
  const { isDarkMode } = useTheme();
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8, y: -50 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", damping: 15, stiffness: 200 } },
    exit: { opacity: 0, scale: 0.8, y: 50, transition: { duration: 0.2 } }
  };

  const socialLinks = [
    { name: 'GitHub', icon: Github, url: 'https://github.com/subroto89' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com/in/subrotosarker' },
    { name: 'Twitter', icon: Twitter, url: 'https://twitter.com/yourusername' },
    { name: 'Email', icon: AtSign, url: 'mailto:subrotosarker1988@gmail.com' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccessModal(true);
    e.target.reset();
  };

  return (
    <section
      id="contact"
      className={`w-full min-h-screen py-20 flex flex-col items-center justify-center
                 ${isDarkMode ? "bg-gray-900 text-gray-200" : "bg-gray-100 text-gray-600"}
                 transition-colors duration-300 backdrop-blur-sm`}
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
        className="max-w-7xl mx-auto px-4 w-full"
      >
        <motion.p variants={itemVariants} className="text-md uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2 text-center">
          Get In Touch
        </motion.p>
        <motion.h2 variants={itemVariants} className={`text-4xl sm:text-5xl font-extrabold mb-4 ${isDarkMode ? "text-white" : "text-blue-500"} text-center`}>
          Let's Connect
        </motion.h2>
        <motion.p variants={itemVariants} className={`text-lg ${isDarkMode ? "text-white" : "text-gray-800"} mb-16 text-center max-w-2xl mx-auto`}>
          Ready to start your next project? Let's discuss how we can bring your ideas to life.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8">
          {/* Send me a message form */}
          <motion.div variants={itemVariants} className={`p-8 rounded-xl shadow-lg
                                                     ${isDarkMode ? "bg-gradient-to-br from-gray-800 to-gray-900" : "bg-gradient-to-br from-white to-gray-50"}
                                                     border-b-4 ${isDarkMode ? "border-blue-700" : "border-blue-500"}`}>
            <h3 className={`text-2xl font-bold mb-6 ${isDarkMode ? "text-white" : "text-gray-800"}`}>Send me a message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="sr-only">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your Name"
                    className={`w-full p-3 rounded-md border
                               ${isDarkMode ? "bg-gray-700 border-gray-600 text-gray-200" : "bg-gray-100 border-gray-300 text-gray-800"}
                               focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200`}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="sr-only">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Email Address"
                    className={`w-full p-3 rounded-md border
                               ${isDarkMode ? "bg-gray-700 border-gray-600 text-gray-200" : "bg-gray-100 border-gray-300 text-gray-800"}
                               focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200`}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="phone" className="sr-only">Contact Number</label>
                <input
                  type="tel" 
                  id="phone"
                  name="phone"
                  placeholder="Your Contact Number"
                  className={`w-full p-3 rounded-md border
                             ${isDarkMode ? "bg-gray-700 border-gray-600 text-gray-200" : "bg-gray-100 border-gray-300 text-gray-800"}
                             focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200`}
                />
              </div>
              <div>
                <label htmlFor="message" className="sr-only">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  placeholder="Your Message"
                  className={`w-full p-3 rounded-md border
                             ${isDarkMode ? "bg-gray-700 border-gray-600 text-gray-100" : "bg-gray-100 border-gray-300 text-gray-900"}
                             focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200`}
                ></textarea>
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 px-6 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center justify-center gap-2
                           transition-colors duration-300 shadow-md"
              >
                <Mail size={20} /> SEND MESSAGE
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Information & Follow Me */}
          <motion.div variants={itemVariants} className="flex flex-col space-y-8">
            {/* Contact Information */}
            <div className={`p-8 rounded-xl shadow-lg flex-grow
                                ${isDarkMode ? "bg-gradient-to-br from-gray-800 to-gray-900" : "bg-gradient-to-br from-white to-gray-50"}
                                border-b-4 ${isDarkMode ? "border-blue-700" : "border-blue-500"}`}>
              <h3 className={`text-2xl font-bold mb-6 ${isDarkMode ? "text-white" : "text-gray-800"}`}>Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin size={24} className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className={`font-semibold ${isDarkMode ? "text-white" : "text-gray-700"}`}>Location</p>
                    <p className={`${isDarkMode ? "text-white" : "text-gray-700"}`}>ECB Chattor, Dhaka</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail size={24} className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className={`font-semibold ${isDarkMode ? "text-white" : "text-gray-700"}`}>Email</p>
                    <p className={`${isDarkMode ? "text-white" : "text-gray-700"}`}>subrotosarker1988@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone size={24} className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className={`font-semibold ${isDarkMode ? "text-white" : "text-gray-700"}`}>Phone</p>
                    <p className={`${isDarkMode ? "text-white" : "text-gray-700"}`}>+8801710-766227</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Follow Me */}
            <div className={`p-8 rounded-xl shadow-lg
                                ${isDarkMode ? "bg-gradient-to-br from-gray-800 to-gray-900" : "bg-gradient-to-br from-white to-gray-50"}
                                border-b-4 ${isDarkMode ? "border-blue-700" : "border-blue-500"}`}>
              <h3 className={`text-2xl font-bold mb-6 ${isDarkMode ? "text-white" : "text-gray-900"}`}>Follow Me</h3>
              <div className="flex justify-center sm:justify-start gap-6">
                {socialLinks.map((link) => (
                  <motion.a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-12 h-12 rounded-full flex items-center justify-center
                               ${isDarkMode ? "bg-gray-700 text-gray-200 hover:bg-gray-600" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}
                               transition-colors duration-200 shadow-md`}
                    title={link.name}
                  >
                    {React.createElement(link.icon, { size: 24 })}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>


      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={modalVariants}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm"
            onClick={() => setShowSuccessModal(false)} // Close modal when clicking outside
          >
            <div
              className={`p-8 rounded-lg shadow-xl text-center max-w-sm w-full
                         ${isDarkMode ? "bg-gray-800 text-gray-100" : "bg-white text-gray-800"}`}
              onClick={(e) => e.stopPropagation()} 
            >
              <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-3">Message Sent!</h3>
              <p className="text-md mb-6">Thank you for your message. I'll get back to you soon.</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowSuccessModal(false)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-full transition-colors duration-300"
              >
                Close
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;
