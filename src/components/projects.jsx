import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext.jsx'; // Verify this path: check if it's .jsx or .js
import { Github, ExternalLink } from 'lucide-react';

// Import project data from the shared file
// Verify this path: check if your data file is in src/data/projectsData.js
import { projectsData } from '../data/projectsData.js';

const Projects = () => {
  const { isDarkMode } = useTheme();

  // Use projectsData directly
  const projects = projectsData;

  // Animation variants for project cards
  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: i => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: i * 0.1, // Staggered animation for each card
        duration: 0.6,
        ease: "easeOut",
      },
    }),
    hover: {
      scale: 1.02, // Subtle scale up for the entire card on hover
      transition: { duration: 0.2 }
    }
  };

  // Animation variants for the image overlay (buttons)
  const imageOverlayVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } }
  };

  return (
    <section
      id="projects"
      className={`w-full min-h-screen py-20 flex flex-col items-center justify-center
                 ${isDarkMode ? "bg-gray-950/80 text-gray-200" : "bg-gray-50/80 text-gray-600"}
                 transition-colors duration-300 backdrop-blur-sm`}
    >
      <h2 className="text-4xl sm:text-5xl font-extrabold mb-12 sm:mb-16 text-blue-600 dark:text-blue-400 text-center">
        My Creative Works <span className={`block text-xl sm:text-2xl ${isDarkMode ? "text-gray-300" : "text-gray-700"} font-normal mt-2`}>Showcasing my full-stack capabilities</span>
      </h2>

      <div className="max-w-7xl mx-auto px-4 grid
                      grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.id} // Changed key to project.id for better uniqueness
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={index}
            whileHover="hover"
            className={`group relative flex flex-col rounded-xl shadow-lg overflow-hidden
                        ${isDarkMode
                          ? "bg-gradient-to-br from-gray-800 to-gray-900"
                          : "bg-gradient-to-br from-white to-gray-50"}
                        transform transition-all duration-300 ease-in-out cursor-pointer
                        border-b-4 ${isDarkMode ? "border-blue-700" : "border-blue-500"}`}
          >
            {/* Project Title */}
            <h3 className={`p-6 pb-2 text-2xl font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
              {project.title}
            </h3>

            {/* Image Container with Hover Effect for Buttons */}
            <div className="relative w-full h-48 sm:h-56 overflow-hidden flex-shrink-0">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {/* Overlay for buttons - appears on hover over THIS div (the image container) */}
              <motion.div
                variants={imageOverlayVariants}
                initial="hidden"
                whileHover="visible"
                className="absolute inset-0 flex items-center justify-center gap-4 rounded-b-xl
                           bg-black/50 backdrop-blur-sm"
              >
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors duration-200 shadow-md"
                >
                  <ExternalLink size={24} />
                </a>
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-600 text-white rounded-full hover:bg-gray-700 transition-colors duration-200 shadow-md"
                >
                  <Github size={24} />
                </a>
              </motion.div>
            </div>

            {/* Project Description and View Details Button */}
            <div className="p-6 pt-2 flex flex-col justify-between flex-grow">
              <p className={`text-md ${isDarkMode ? "text-gray-300" : "text-gray-700"} mb-4`}>
                {project.description}
              </p>
              {/* View Details Button - Now right-aligned */}
              <div className="text-right">
                <a
                  href={`/projects/${project.id}`} // This links to the ProjectDetailsPage
                  className={`inline-block py-2 px-4 rounded-full font-semibold transition-colors duration-300
                              ${isDarkMode ? "bg-blue-700 text-white hover:bg-blue-600" : "bg-blue-500 text-white hover:bg-blue-600"}`}
                >
                  View Details
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
