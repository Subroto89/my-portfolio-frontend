import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext'; 
import {
  Heart, Coffee, BookOpen, 
  Code, Briefcase, GraduationCap, Rocket, Award, 
  Users,
  Zap,
  ShieldCheck,
  Lightbulb,
  SquareStack,
  ShoppingCart,
  Sparkles
} from 'lucide-react';

const About = () => {
  const { isDarkMode } = useTheme();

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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const timelineItems = [
    {
      year: '2015',
      title: 'Started Coding Journey',
      subtitle: 'Self-taught',
      description: 'I build the desktop application for maintaining my institution - Gyan Ahoron Academy using Microsoft Access. But, as it was functioning only in the institutinal premise and began learning web development with HTML, CSS. Built my first website and fell in love with creating digital experiences.',
      icon: Code,
    },
    {
      year: '2016',
      title: 'Started Teaching on HTML, CSS',
      subtitle: 'Gyan Ahoron Academy.',
      description: 'Began teaching HTML and CSS to students at Gyan Ahoron Academy. Developed a curriculum that made web designing accessible and fun for beginners. I also started teaching on ICT under HSC curriculum.',
      icon: Briefcase,
    },
    {
      year: '2016',
      title: 'Computer Science Degree',
      subtitle: 'Daffodil University',
      description: 'I admitted to Daffodil International University to pursue a degree in Computer Science. I involved with a group who were doing well in freelancing market place on Web Development. I started to learn JavaScript, MySQL at the time of Studying on Daffodil International University.',
      icon: GraduationCap,
    },
    {
      year: '2017',
      title: 'Freelancing & First Job',
      subtitle: 'Fiverr.',
      description: 'I started freelancing on Fiverr, oDesk(UpWork) building websites for small businesses. My first job was a simple portfolio site, which helped me understand client needs and project management.',
      icon: Rocket,
    },
    {
      year: '2018',
      title: 'Learning C',
      subtitle: 'Independent',
      description: 'Started learning C language. I built several small projects to understand the fundamentals of programming, which helped me in understanding algorithms and data structures. This experience laid a strong foundation for my future programming endeavors. I learned about C programming language, algorithms, and flowcharts. That time I also explored a little on other languages.',
      icon: Award,
    },
    {
      year: '2024',
      title: 'Full Stack Developer',
      subtitle: 'Programming Hero',
      description: 'Started learning Full Stack Development at Programming Hero. I learned about JavaScript in details, React, Tailwind CSS, Node.js, Express.js, MongoDB, Firebase, and many packages. I also learned about Git, GitHub, and how to deploy a website on Vercel, Netlify, and Firebase. Already, I have built several projects using these technologies.',
      icon: Code,
    }
  ];

  const whatILove = [
  { text: 'User Experience', description: 'Crafting intuitive interfaces that users love.', icon: Heart },
  { text: 'Problem Solving', description: 'Turning complex challenges into elegant solutions.', icon: Coffee },
  { text: 'Continuous Learning', description: 'Always exploring new technologies and best practices.', icon: BookOpen },
  { text: 'Collaborative Development', description: 'Working with diverse teams to achieve shared goals.', icon: Users },
  { text: 'Performance & Efficiency', description: 'Optimizing applications for speed and scalability.', icon: Zap },
  { text: 'Building Secure Systems', description: 'Implementing robust measures to protect data and users.', icon: ShieldCheck },
  { text: 'Innovation & Creativity', description: 'Bringing fresh ideas to life and pushing technological boundaries.', icon: Lightbulb },
  { text: 'Component Reusability', description: 'Designing modular and maintainable code for efficient development.', icon: SquareStack },
  { text: 'Academic Management Apps', description: 'Streamlining educational processes for students and institutions.', icon: GraduationCap },
  { text: 'Online Shop Management Apps', description: 'Creating robust solutions for e-commerce operations and sales.', icon: ShoppingCart },
  { text: 'Life-Simplifying Applications', description: 'Conceptualizing and building apps that enhance daily convenience.', icon: Sparkles },
];

  return (
    <section
      id="about"
      className={`w-full min-h-screen py-20 flex flex-col items-center justify-center
                 ${isDarkMode ? "bg-gray-950/80 text-gray-200" : "bg-gray-50/80 text-gray-600"}
                 transition-colors duration-300 backdrop-blur-sm`}
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <motion.p variants={itemVariants} className="text-md uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2 text-center">
          Get To Know Me
        </motion.p>
        <motion.h2 variants={itemVariants} className={`text-4xl sm:text-5xl font-extrabold mb-16 ${isDarkMode ? "text-white" : "text-blue-500"} text-center`}>
          About Me
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8">
          {/* My Mission Section */}
          <motion.div variants={itemVariants} className="flex flex-col">
            <h3 className={`text-3xl font-bold mb-6 ${isDarkMode ? "text-white" : "text-gray-900"}`}>My Mission</h3>
            <p className={`text-lg leading-relaxed mb-6 ${isDarkMode ? "text-white" : "text-gray-700"}`}>
              I believe technology should be a bridge that connects people and solves real-world problems. My passion lies in crafting digital experiences that are not just functional, but delightful and accessible to everyone.
            </p>
            <p className={`text-lg leading-relaxed mb-6 ${isDarkMode ? "text-white" : "text-gray-700"}`}>
              When I'm not coding, you'll find me exploring new frameworks, contributing to open source, or mentoring aspiring developers. I love the constant evolution of web technologies and the endless possibilities they bring to create meaningful digital experiences.
            </p>

            <h4 className={`text-2xl font-bold mb-4 ${isDarkMode ? "text-white" : "text-gray-900"} `}>What I Love Building</h4>
            <div className="space-y-4">
              {whatILove.map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`flex items-start gap-4 p-4 rounded-lg 
                              ${isDarkMode ? "bg-gray-800/50" : "bg-gray-100/50"} 
                              border-l-4 ${isDarkMode ? "border-blue-700" : "border-blue-700"}`}
                >
                  <div className="flex-shrink-0 text-blue-600 dark:text-blue-400">
                    {React.createElement(item.icon, { size: 24, strokeWidth: 2 })}
                  </div>
                  <div>
                    <h5 className={`text-lg font-semibold ${isDarkMode ? "text-white" : "text-gray-800"}`}>{item.text}</h5>
                    <p className={`text-sm ${isDarkMode ? "text-white" : "text-gray-700"}`}>{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* My Developer Journey Timeline */}
          <motion.div variants={itemVariants} className="flex flex-col">
            <h3 className={`text-3xl font-bold mb-6 ${isDarkMode ? "text-white" : "text-gray-900"}`}>My Developer Journey</h3>
            <div className="relative pl-8 sm:pl-16 after:absolute after:inset-y-0 after:left-0 after:w-0.5 after:bg-gray-300 dark:after:bg-gray-700 after:rounded-full">
              {timelineItems.map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="mb-8 relative"
                >
                  {/* Timeline Icon - positioned on the vertical divider */}
                  <motion.div
                   
                    className={`absolute -left-[10px] sm:-left-5 top-1.5 w-6 h-6 sm:w-10 sm:h-10 rounded-full flex items-center justify-center
                                ${isDarkMode ? "bg-blue-700 text-white border-2 border-blue-500" : "bg-blue-500 text-white border-2 border-blue-300"}
                                shadow-md z-10 cursor-pointer`}
                    whileHover={{ scale: 1.2, rotate: 15, transition: { duration: 0.2 } }} 
                    whileTap={{ scale: 0.9 }} 
                  >
                    {React.createElement(item.icon, { size: 18, strokeWidth: 2 })}
                  </motion.div>
                  {/* Timeline Content */}
                  <div className={`p-4 rounded-lg shadow-md ml-6 sm:ml-8
                                  ${isDarkMode ? "bg-gray-800/50" : "bg-white/50"}
                                  border ${isDarkMode ? "border-gray-700" : "border-gray-200"}`}>
                    <p className={`text-sm font-semibold ${isDarkMode ? "text-white" : "text-blue-600"} mb-1`}>{item.year}</p>
                    <h4 className={`text-xl font-bold ${isDarkMode ? "text-white" : "text-gray-800"} mb-1`}>{item.title}</h4>
                    <p className={`text-md ${isDarkMode ? "text-white" : "text-gray-700"} font-medium mb-2`}>{item.subtitle}</p>
                    <p className={`text-sm ${isDarkMode ? "text-white" : "text-gray-700"}`}>{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
