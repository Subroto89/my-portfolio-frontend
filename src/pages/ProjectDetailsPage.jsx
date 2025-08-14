import React from 'react';
import { useParams, Link } from 'react-router';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext.jsx'; 
import { Github, ExternalLink, ArrowLeft } from 'lucide-react'; 

// Import the shared project data
import { projectsData } from '../data/projectsData.js'; 

const ProjectDetailsPage = () => {
  const { projectId } = useParams();
  const { isDarkMode } = useTheme();

  // Find the project based on the projectId from the URL
  const project = projectsData.find(p => p.id === projectId);

  // If project is not found, display a message or redirect
  if (!project) {
    return (
      <section
        className={`w-full min-h-screen py-20 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center
                   ${isDarkMode ? "bg-gray-950/80 text-gray-200" : "bg-gray-50/80 text-gray-600"}
                   transition-colors duration-300 backdrop-blur-sm`}
      >
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-extrabold text-red-600 dark:text-red-400 mb-4"
        >
          Project Not Found 🤷‍♂️
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg text-gray-700 dark:text-gray-300 mb-8 text-center"
        >
          The project you are looking for does not exist or has been moved.
        </motion.p>
        <Link
          to="/"
          className={`px-6 py-3 rounded-full font-semibold transition-colors duration-300 flex items-center gap-2
                     ${isDarkMode ? "bg-blue-700 text-white hover:bg-blue-600" : "bg-blue-500 text-white hover:bg-blue-600"}`}
        >
          <ArrowLeft size={20} /> Go Back to Home
        </Link>
      </section>
    );
  }

  // Animation variants for sections within the details page
  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section
      className={`w-full min-h-screen py-20 px-4 sm:px-6 lg:px-8
                 ${isDarkMode ? "bg-gray-950/80 text-gray-200" : "bg-gray-50/80 text-gray-600"}
                 transition-colors duration-300 backdrop-blur-sm`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <motion.div initial="hidden" animate="visible" variants={sectionVariants} className="mb-8">
          <Link
            to="/#projects"
            className={`inline-flex items-center gap-2 font-semibold transition-colors duration-300
                       ${isDarkMode ? "text-blue-400 hover:text-white" : "text-blue-600 hover:text-gray-900"}
                       hover:underline`}
          >
            <ArrowLeft size={20} /> Back to Projects
          </Link>
        </motion.div>

        {/* Project Title and Image */}
        <motion.div initial="hidden" animate="visible" variants={sectionVariants} className="mb-12 text-center">
          <h1 className={`text-4xl sm:text-5xl font-extrabold mb-4 ${isDarkMode ? "text-white" : "text-blue-600"}`}>
            {project.title}
          </h1>
          {project.image && (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-auto rounded-lg shadow-lg mb-6 max-h-[500px] object-cover mx-auto"
            />
          )}
        </motion.div>

        {/* Description */}
        <motion.div initial="hidden" animate="visible" variants={sectionVariants} className={`mb-8 p-6 rounded-lg shadow-md ${isDarkMode ? "bg-gray-800" : "bg-white"}`}>
          <h2 className={`text-2xl font-bold mb-3 ${isDarkMode ? "text-blue-400" : "text-blue-600"}`}>Brief Description</h2>
          <p className="text-lg leading-relaxed">{project.description}</p>
        </motion.div>

        {/* Technology Stack */}
        <motion.div initial="hidden" animate="visible" variants={sectionVariants} className={`mb-8 p-6 rounded-lg shadow-md ${isDarkMode ? "bg-gray-800" : "bg-white"}`}>
          <h2 className={`text-2xl font-bold mb-3 ${isDarkMode ? "text-blue-400" : "text-blue-600"}`}>Main Technology Stack</h2>
          <div className="flex flex-wrap gap-3">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className={`px-4 py-2 text-md rounded-full font-semibold
                           ${isDarkMode ? "bg-blue-800 text-blue-200" : "bg-blue-100 text-blue-800"}`}
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Live Project & GitHub Links */}
        <motion.div initial="hidden" animate="visible" variants={sectionVariants} className={`mb-8 p-6 rounded-lg shadow-md ${isDarkMode ? "bg-gray-800" : "bg-white"}`}>
          <h2 className={`text-2xl font-bold mb-3 ${isDarkMode ? "text-blue-400" : "text-blue-600"}`}>Project Links</h2>
          <div className="flex flex-col sm:flex-row gap-4">
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors duration-200 flex-1"
              >
                <ExternalLink size={20} /> Live Project
              </a>
            )}
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-gray-600 hover:bg-gray-700 text-white font-semibold transition-colors duration-200 flex-1"
              >
                <Github size={20} /> GitHub Repository
              </a>
            )}
          </div>
        </motion.div>

        {/* Challenges Faced */}
        {project.challenges && project.challenges.length > 0 && (
          <motion.div initial="hidden" animate="visible" variants={sectionVariants} className={`mb-8 p-6 rounded-lg shadow-md ${isDarkMode ? "bg-gray-800" : "bg-white"}`}>
            <h2 className={`text-2xl font-bold mb-3 ${isDarkMode ? "text-blue-400" : "text-blue-600"}`}>Challenges Faced</h2>
            <ul className="list-disc list-inside space-y-2 text-lg leading-relaxed">
              {project.challenges.map((challenge, i) => (
                <li key={i}>{challenge}</li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Potential Improvements & Future Plans */}
        {project.improvements && project.improvements.length > 0 && (
          <motion.div initial="hidden" animate="visible" variants={sectionVariants} className={`mb-8 p-6 rounded-lg shadow-md ${isDarkMode ? "bg-gray-800" : "bg-white"}`}>
            <h2 className={`text-2xl font-bold mb-3 ${isDarkMode ? "text-blue-400" : "text-blue-600"}`}>Potential Improvements & Future Plans</h2>
            <ul className="list-disc list-inside space-y-2 text-lg leading-relaxed">
              {project.improvements.map((improvement, i) => (
                <li key={i}>{improvement}</li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ProjectDetailsPage;
