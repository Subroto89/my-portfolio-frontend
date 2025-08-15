import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext.jsx'; // Verify this path: check if your file is .jsx or .js
import ProfilePhoto from '../assets/subroto.png'; // Verify this path and filename: check casing and extension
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

  // Variants for the container of the animated text (for stagger effect)
  const containerStaggerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05, // Each child (letter) animates with a slight delay
        delayChildren: 0.8, // Start children animation after a delay (e.g., after "Hi, I'm Subroto")
      },
    },
  };

  // Variants for each individual character in the animated text
  const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
  };

  // Split the phrase into individual characters to animate them one by one
  const animatedPhraseCharacters = "Full Stack Web Developer".split("");

  // Dynamic gradient colors for the photo aura (now static)
  const gradientColors = isDarkMode
    ? {
        center: 'rgba(59, 130, 246, 0.6)', // blue-600 with more opacity
        outer: 'rgba(23, 37, 84, 0)' // bg-blue-950 with transparency
      }
    : {
        center: 'rgba(96, 165, 250, 0.8)', // blue-400 with more opacity
        outer: 'rgba(243, 244, 246, 0)' // bg-gray-50 with transparency
      };

  return (
    <section
      id="home"
      className={`w-full min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative flex flex-col items-center justify-center md:flex-row md:justify-center md:gap-16
                 ${isDarkMode ? "bg-gray-900 text-gray-200" : "bg-gray-100 text-gray-600"}
                 transition-colors duration-300 min-h-[calc(100vh-6rem)] backdrop-blur-sm`}
    >
      {/* Profile Photo with Static Aura and Brush Effect */}
      <div
        className="relative mb-8 md:mb-0 md:order-last flex items-center justify-center
                   w-60 h-60 md:w-80 md:h-80 z-10" // Photo container size
      >
        {/* Brush Effect (larger, blurred, offset background element) */}
        <div
          style={{
            background: isDarkMode
              ? 'radial-gradient(circle at center, rgba(147, 197, 253, 0.4) 0%, rgba(29, 78, 216, 0) 70%)' // light blue to transparent
              : 'radial-gradient(circle at center, rgba(37, 99, 235, 0.5) 0%, rgba(147, 197, 253, 0) 70%)', // darker blue to transparent
          }}
          className={`absolute rounded-full w-[120%] h-[120%] -top-[10%] -left-[10%] blur-xl opacity-70`} // Larger, offset, blurred
        ></div>

        {/* Profile Image - fully circular */}
        <img
          src={ProfilePhoto}
          alt="Subroto's Profile"
          className="relative z-20 w-48 h-48 md:w-64 md:h-64 rounded-full object-cover shadow-lg
                     border-4 border-blue-600 dark:border-blue-400"
        />
      </div>

      {/* Text Content */}
      <div className="text-center md:text-left md:order-first z-10">
        <h1 className="text-5xl font-extrabold text-blue-600 dark:text-blue-400 mb-2">
          Hi, I'm Subroto
        </h1>

        {/* Animated Text: Full Stack Web Developer (letters arriving one by one) */}
        <motion.div
          className="flex justify-center md:justify-start items-center flex-wrap mb-6"
          variants={containerStaggerVariants}
          initial="hidden"
          animate="visible"
        >
          {animatedPhraseCharacters.map((char, index) => (
            <motion.span
              key={index} // Key for each character
              variants={letterVariants}
              className={`text-3xl sm:text-4xl font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}
              // Add a non-breaking space for actual spaces in the text, otherwise words might stick together
              style={char === " " ? { display: 'inline-block', width: '0.5em' } : {}}
            >
              {char === " " ? '\u00A0' : char} {/* Use non-breaking space for actual spaces */}
            </motion.span>
          ))}
        </motion.div>


        <p className={`text-lg md:max-w-2xl mx-auto md:mx-0 ${isDarkMode ? "text-gray-200" : "text-gray-800"} mb-8 px-0`}>
          My passion is crafting elegant and user-centric solutions, driven by a relentless curiosity for new technologies and challenges.
        </p>

        <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 mt-6">
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300"
            onClick={() => scrollToSection('projects')}
          >
            View My Work
          </button>

          {/* Get In Touch Button */}
          <button
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300"
            onClick={() => scrollToSection('contact')}
          >
            Get In Touch
          </button>

          {/* Download Resume Button */}
          <a
            href="/your_resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={`font-bold py-3 px-8 transition-colors duration-300 flex items-center justify-center gap-2
                       ${isDarkMode ? "text-blue-400 hover:text-white" : "text-blue-600 hover:text-gray-900"}
                       hover:underline`}
          >
            <Download size={20} /> Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
