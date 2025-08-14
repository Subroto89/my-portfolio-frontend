import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext'; // Ensure this path is correct
import { Github, ExternalLink } from 'lucide-react'; // Icons for GitHub and Live Demo

// Import project images
import mediMart from '../assets/mediMart.png';
import carRentals from '../assets/carRentals.png';
import findRoommate from '../assets/findRoommate.png';

const Projects = () => {
  const { isDarkMode } = useTheme();

  // Define your project data here, now including image paths
  const projects = [
    {
      title: 'MediMart E-commerce',
      description: 'A comprehensive e-commerce platform for medical supplies, featuring secure authentication, product browsing, cart management, and payment gateway integration.',
      technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Redux', 'Stripe'],
      liveLink: 'https://medi-mart-cure.web.app', // Replace with actual link
      githubLink: 'https://github.com/Subroto89/multi-vendor-medicine-management', // Replace with actual link
      image: mediMart,
    },
    {
      title: 'Car Rentals Management',
      description: 'An intuitive web application for managing car rental operations, including vehicle availability, booking, and user management. Designed for efficient fleet handling.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase'],
      liveLink: 'https://get-car-rentals.web.app/', // Replace with actual link
      githubLink: 'https://github.com/Subroto89/car-rentals', // Replace with actual link
      image: carRentals,
    },
    {
      title: 'Find Roommate App',
      description: 'A social application designed to help users find compatible roommates based on preferences, with features like user profiles, matching algorithms, and direct messaging.',
      technologies: ['React', 'Node.js', 'Socket.IO', 'PostgreSQL'],
      liveLink: 'https://find-roommate-6e2e8.web.app', // Replace with actual link
      githubLink: 'https://github.com/Subroto89/find-roommate', // Replace with actual link
      image: findRoommate,
    },
    {
      title: 'Personal Blog Site',
      description: 'A content management system for blogging with markdown support, comments, and admin dashboard for post management.',
      technologies: ['Next.js', 'GraphQL', 'Strapi', 'Tailwind CSS'],
      liveLink: '#',
      githubLink: '#',
      // Placeholder image for projects without specific provided images
      image: 'https://placehold.co/600x350/000000/FFFFFF?text=Personal+Blog',
    },
    {
      title: 'Weather Dashboard',
      description: 'An interactive weather dashboard fetching real-time weather data from an external API, with location search and forecast display.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'RESTful API'],
      liveLink: '#',
      githubLink: '#',
      image: 'https://placehold.co/600x350/000000/FFFFFF?text=Weather+Dashboard',
    },
    {
      title: 'Recipe Finder',
      description: 'A web application that allows users to search for recipes based on ingredients and dietary preferences using an external API.',
      technologies: ['React', 'Sass', 'Axios', 'External API'],
      liveLink: '#',
      githubLink: '#',
      image: 'https://placehold.co/600x350/000000/FFFFFF?text=Recipe+Finder',
    },
  ];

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
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid 
                      grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={index}
            whileHover="hover" // This handles the subtle scale-up for the entire card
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
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" // Image scales on parent card hover
              />
              {/* Overlay for buttons - appears on hover over THIS div (the image container) */}
              <motion.div
                variants={imageOverlayVariants}
                initial="hidden"
                whileHover="visible" // This triggers the overlay animation when hovering over the image container
                className="absolute inset-0 flex items-center justify-center gap-4 rounded-b-xl
                           bg-black/50 backdrop-blur-sm" // Changed to semi-transparent black with blur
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

            {/* Project Description (Technologies removed from here) */}
            <div className="p-6 pt-2 flex-grow"> 
              <p className={`text-md ${isDarkMode ? "text-gray-300" : "text-gray-700"} mb-4`}>
                {project.description}
              </p>
              {/* Technology badges removed as requested */}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
