import { AtSign, Github, Linkedin, Twitter, Heart } from 'lucide-react';
import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';    
const Footer = () => {
    const {isDarkMode} = useTheme();
    const socialLinks = [
    { name: 'GitHub', icon: Github, url: 'https://github.com/subroto89' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com/in/subrotosarker' },
    { name: 'Twitter', icon: Twitter, url: 'https://twitter.com/yourusername' },
    { name: 'Email', icon: AtSign, url: 'mailto:subrotosarker1988@gmail.com' },
  ];

    const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };
    return (
        <div className='w-full'>
             {/* Footer Section - from gettouch.png */}
                  <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={itemVariants}
                    className={`w-full py-10 text-center
                               ${isDarkMode ? "bg-gray-900 text-gray-400" : "bg-gray-200 text-gray-700"}`}
                  >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <motion.h3
                        className={`text-2xl font-bold mb-3 ${isDarkMode ? "text-white" : "text-gray-800"}`}
                        whileHover={{ scale: 1.05 }}
                      >
                        Subroto - Full Stack Developer
                      </motion.h3>
                      <motion.p
                        className={`text-lg ${isDarkMode ? "text-white" : "text-gray-800"} mb-6`}
                        variants={itemVariants}
                      >
                        Crafting digital experiences with passion, precision, and a touch of magic.
                      </motion.p>
                      <div className="flex justify-center gap-6 mb-8">
                        {socialLinks.map((link) => (
                          <motion.a
                            key={`footer-${link.name}`}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className={`w-14 h-14 rounded-full flex items-center justify-center border-2
                                       ${isDarkMode ? "border-gray-600 bg-gray-700 text-gray-200 hover:bg-blue-600 hover:border-blue-600" : "border-gray-300 bg-white text-gray-700 hover:bg-blue-100 hover:border-blue-500"}
                                       transition-colors duration-200 shadow-md`}
                            title={link.name}
                          >
                            {React.createElement(link.icon, { size: 28 })}
                          </motion.a>
                        ))}
                      </div>
                      <div className="flex items-center justify-center gap-2 text-gray-700 dark:text-gray-300">
                        <span className="h-0.5 w-16 bg-gray-400 dark:bg-gray-600"></span>
                        <Heart size={20} className="text-red-500" />
                        <span className="h-0.5 w-16 bg-gray-400 dark:bg-gray-600"></span>
                      </div>
                    </div>
                  </motion.div>      
        </div>
    );
};

export default Footer;