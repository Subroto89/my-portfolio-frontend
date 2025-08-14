import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import ProfilePhoto from '../assets/subroto.jpg';
import { Download } from 'lucide-react'; // Make sure Download icon is imported

const HeroSection = () => {
  const { isDarkMode } = useTheme();
  // Function to scroll to a specific section
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Define animation variants for cleaner Framer Motion code
  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const buttonVariants = {
    hover: { scale: 1.05 },
    tap: { scale: 0.95 },
  };

  const imageContainerVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6, delay: 0.4 } },
  };

  // Dynamic gradient colors for the photo aura (now static)
  const gradientColors = isDarkMode
    ? {
        center: 'rgba(59, 130, 246, 0.6)',
        outer: 'rgba(23, 37, 84, 0)' 
      }
    : {
        center: 'rgba(96, 165, 250, 0.8)', 
        outer: 'rgba(243, 244, 246, 0)' 
      };

  return (
    <section
      id="home"
      
      className={`w-full min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative flex flex-col items-center justify-center md:flex-row md:justify-center md:gap-16
                 ${isDarkMode ? "bg-gray-950/80 text-gray-200" : "bg-gray-50/80 text-gray-600"}
                 transition-colors duration-300 min-h-[calc(100vh-6rem)] backdrop-blur-sm`}
    >
      {/* Profile Photo with Static Aura (animation removed) */}
      <motion.div
        variants={imageContainerVariants}
        initial="hidden"
        animate="visible"
        className="relative mb-8 md:mb-0 md:order-last flex items-center justify-center
                   w-60 h-60 md:w-80 md:h-80 z-10" // Ensured z-index is higher than background layer
      >
       
        <div 
          style={{
            background: `radial-gradient(circle at center, ${gradientColors.center} 0%, ${gradientColors.outer} 70%)`,
          }}
          className={`absolute inset-0 rounded-full`} 
        ></div>

        {/* Profile Image */}
        <img
          src={ProfilePhoto}
          alt="Subroto's Profile"
          className="relative z-10 w-48 h-48 md:w-64 md:h-64 rounded-full object-cover shadow-lg
                     border-4 border-blue-600 dark:border-blue-400"
        />
      </motion.div>

      {/* Text Content */}
      <div className="text-center md:text-left md:order-first z-10">
        <motion.h1
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="text-5xl font-extrabold text-blue-600 dark:text-blue-400 mb-4"
        >
          Hi, I'm Subroto
        </motion.h1>
        <motion.p
          variants={textVariants}
          initial="hidden"
          animate="visible"
          transition={{ ...textVariants.visible.transition, delay: 0.2 }}
          className={`text-2xl w-full md:max-w-2xl mx-auto md:mx-0 ${isDarkMode ? "text-gray-200" : "text-gray-800"} mb-8 px-0`}
        >
          A Passionate Full Stack Web Developer. Intuitive and user-friendly applications are my forte. Always eager to learn and adapt with the latest technologies.
        </motion.p>
        <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 mt-6">
          <motion.button
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300"
            onClick={() => scrollToSection('projects')}
          >
            View My Work
          </motion.button>

          {/* Get In Touch Button */}
          <motion.button
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300"
            onClick={() => scrollToSection('contact')}
          >
            Get In Touch
          </motion.button>

          {/* Download Resume Button  */}
          <motion.a
            href="/your_resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            className={`font-bold py-3 px-8 transition-colors duration-300 flex items-center justify-center gap-2
                       ${isDarkMode ? "text-blue-400 hover:text-white" : "text-blue-600 hover:text-gray-900"}
                       hover:underline`}
          >
            <Download size={20} /> Download Resume
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
