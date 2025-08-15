import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext.jsx'; // Ensure this path is correct, check if it's .js or .jsx
import {
  Code, Palette, Zap, Server, Database, GitBranch, Globe, Type,
  LayoutGrid, Upload, Terminal, Image, PenTool, Table, Component, FileCode, Layers,
  Atom, Paintbrush, Router, Container, Rocket, // New and more specific icons
  CircleDot // For MongoDB
} from 'lucide-react'; // Import all necessary icons

const SkillSection = () => {
  const { isDarkMode } = useTheme();

  // Define skills categorized with highly relevant icon assignments
  const categories = {
    'Frontend Development': [
      { name: 'HTML5', description: 'Structuring robust web content.', icon: FileCode },
      { name: 'CSS3', description: 'Crafting responsive and elegant designs.', icon: Palette },
      { name: 'JavaScript', description: 'Bringing interactivity and dynamic behavior to web pages.', icon: Zap },
      { name: 'React.js', description: 'Building modern, component-based user interfaces.', icon: Atom }, // Changed to Atom
      { name: 'Tailwind CSS', description: 'Rapidly styling applications with utility-first CSS.', icon: Paintbrush }, // Changed to Paintbrush
      { name: 'TypeScript', description: 'Enhancing code quality and maintainability with type safety.', icon: Type },
    ],
    'Backend Development': [
      { name: 'Node.js', description: 'Developing scalable server-side applications.', icon: Server },
      { name: 'Express.js', description: 'Creating powerful RESTful APIs with Node.js.', icon: Router }, // Changed to Router
    ],
    'Database Management': [
      { name: 'MongoDB', description: 'Managing flexible NoSQL databases.', icon: CircleDot }, // Changed to CircleDot
      { name: 'PostgreSQL', description: 'Designing robust relational database schemas.', icon: Database },
      { name: 'SQL', description: 'Querying and managing relational databases efficiently.', icon: Table },
      { name: 'MS Access', description: 'Designing and managing small-scale desktop databases.', icon: Database },
    ],
    'Tools & Version Control': [
      { name: 'Git & GitHub', description: 'Version control and collaborative development workflows.', icon: GitBranch },
      { name: 'Docker', description: 'Containerizing applications for consistent environments.', icon: Container }, // Changed to Container
      { name: 'Deployment', description: 'Deploying applications to cloud platforms (e.g., Vercel, Netlify).', icon: Rocket }, // Changed to Rocket
    ],
    'Programming Languages': [
      { name: 'C Programming', description: 'Building high-performance and system-level applications.', icon: Terminal }, // Changed to Terminal
      { name: 'Python', description: 'Versatile language for scripting, web, and data science.', icon: Code },
    ],
    'Design & Prototyping': [
      { name: 'Photoshop', description: 'Image editing and manipulation for stunning visuals.', icon: Image },
      { name: 'Illustrator', description: 'Creating scalable vector graphics and illustrations.', icon: PenTool },
      { name: 'Figma', description: 'Collaborative interface design and prototyping.', icon: Layers }, // Keeping Layers, as Figma icon is not in lucide-react default set
    ],
  };

  // Animation variants for skill cards
  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: i => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: i * 0.08,
        duration: 0.6,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section
      id="skills"
      className={`w-full min-h-screen py-20 flex flex-col items-center justify-center
                 ${isDarkMode ? "bg-gray-900 text-gray-200" : "bg-gray-100 text-gray-600"}
                 transition-colors duration-300 backdrop-blur-sm`}
    >
      <h2 className="text-4xl sm:text-5xl font-extrabold mb-12 sm:mb-16 text-blue-600 dark:text-blue-400 text-center">
        My Expertise <span className={`block text-xl sm:text-2xl ${isDarkMode ? "text-gray-300" : "text-gray-700"} font-normal mt-2`}>Tools, Technologies & Concepts</span>
      </h2>

      <div className="max-w-7xl mx-auto px-4 w-full">
        {Object.entries(categories).map(([categoryName, skillsInCategory], catIndex) => (
          <div key={categoryName} className="mb-16 last:mb-0">
            <motion.h3
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: catIndex * 0.15 }}
              className={`text-3xl font-bold mb-8 ${isDarkMode ? "text-white" : "text-gray-700"} text-center sm:text-left
                          border-b-2 border-blue-600 dark:border-blue-400 pb-2 w-full`}
            >
              {categoryName}
            </motion.h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
              {skillsInCategory.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  custom={index}
                  className={`flex flex-col items-center p-6 rounded-xl shadow-lg
                              ${isDarkMode
                                ? "bg-gradient-to-br from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800"
                                : "bg-gradient-to-br from-white to-gray-50 hover:from-gray-100 hover:to-white"}
                              transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 ease-in-out cursor-pointer
                              border-b-4 ${isDarkMode ? "border-blue-700" : "border-blue-500"}`}
                >
                  <div className="mb-4 text-blue-600 dark:text-blue-400">
                    {React.createElement(skill.icon, { size: 48, strokeWidth: 1.5 })}
                  </div>
                  <h3 className={`text-2xl font-bold mb-2 ${isDarkMode ? "text-white" : "text-gray-900"} text-center`}>
                    {skill.name}
                  </h3>
                  <p className={`text-md text-center ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>
                    {skill.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillSection;
