// src/data/projectsData.js

// Import project images - Ensure these paths are correct relative to THIS file (src/data/)
import mediMart from '../assets/mediMart.png';
import carRentals from '../assets/carRentals.png';
import findRoommate from '../assets/findRoommate.png';

export const projectsData = [
  {
    id: 'medimart-ecommerce',
    title: 'MediMart E-commerce',
    description: 'A comprehensive e-commerce platform for medical supplies, featuring secure authentication, product browsing, cart management, and payment gateway integration. Built with a focus on intuitive user experience and robust backend functionality for seamless transactions and inventory management.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Redux', 'Stripe', 'Tailwind CSS'],
    liveLink: 'https://medi-mart-cure.web.app',
    githubLink: 'https://github.com/Subroto89/multi-vendor-medicine-management',
    image: mediMart,
    challenges: [
      'Optimizing database queries for large product catalogs and complex search filters to ensure fast response times.',
      'Implementing real-time inventory updates and handling concurrent orders efficiently to prevent overselling.',
      'Ensuring robust payment gateway integration with extensive error handling and secure transaction processes.',
      'Developing a scalable architecture to support future feature expansions and increased user load.'
    ],
    improvements: [
      'Add a comprehensive admin dashboard for enhanced order, product, and user management.',
      'Implement advanced search and filtering options, including faceted navigation, for improved product discovery.',
      'Integrate a recommendation engine to provide personalized product suggestions to users.',
      'Introduce real-time chat support for customers to enhance service and resolve queries quickly.'
    ],
  },
  {
    id: 'car-rentals-management',
    title: 'Car Rentals Management',
    description: 'An intuitive web application for managing car rental operations, including vehicle availability, booking, and user management. Designed for efficient fleet handling and streamlined customer experience.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Context API', 'Framer Motion'],
    liveLink: 'https://get-car-rentals.web.app/',
    githubLink: 'https://github.com/Subroto89/car-rentals',
    image: carRentals,
    challenges: [
      'Managing complex booking logic, including date ranges, vehicle availability, and handling user-specific bookings and cancellations.',
      'Implementing secure user authentication and authorization with Firebase, ensuring data privacy and access control.',
      'Optimizing image uploads and storage for car listings to ensure fast loading times and efficient resource usage.',
      'Designing a flexible data model to accommodate various car types, rental options, and pricing structures.'
    ],
    improvements: [
      'Integrate a map feature for vehicle pickup/drop-off locations with real-time availability updates.',
      'Add a robust notification system for booking confirmations, reminders, and status changes.',
      'Develop a comprehensive admin panel for efficient fleet management, user monitoring, and reporting.',
      'Expand to include seamless payment processing and automated invoicing features.'
    ],
  },
  {
    id: 'find-roommate-app',
    title: 'Find Roommate App',
    description: 'A social application designed to help users find compatible roommates based on preferences, with features like user profiles, matching algorithms, and direct messaging. Fosters community and simplifies the search for ideal living partners.',
    technologies: ['React', 'Node.js', 'Socket.IO', 'PostgreSQL', 'Express.js', 'WebSockets'],
    liveLink: 'https://find-roommate-6e2e8.web.app',
    githubLink: 'https://github.com/Subroto89/find-roommate',
    image: findRoommate,
    challenges: [
      'Implementing real-time chat functionality with Socket.IO, ensuring low latency and reliable message delivery.',
      'Developing a robust matching algorithm based on various user preferences and lifestyle choices for accurate pairing.',
      'Handling user profile creation, image uploads, and comprehensive data validation to ensure data integrity.',
      'Securing user data and communications, especially for personal information shared within the platform.'
    ],
    improvements: [
      'Add video call functionality within the chat for more personal interactions between potential roommates.',
      'Integrate advanced search filters and preference matching capabilities to refine roommate searches.',
      'Implement a rating and review system for users to foster trust and accountability within the community.',
      'Develop a comprehensive notification system for new matches, messages, and application updates.'
    ],
  },
  {
    id: 'personal-blog-site',
    title: 'Personal Blog Site',
    description: 'A content management system for blogging with markdown support, rich text capabilities, user comments, and an intuitive admin dashboard for post management. Designed for ease of content creation and consumption.',
    technologies: ['Next.js', 'GraphQL', 'Strapi', 'Tailwind CSS', 'Markdown', 'SSR'],
    liveLink: 'https://your-blog-live-link.com', // Placeholder
    githubLink: 'https://github.com/yourusername/personal-blog-client', // Placeholder
    image: 'https://placehold.co/600x350/000000/FFFFFF?text=Personal+Blog',
    challenges: [
      'Setting up a headless CMS (Strapi) and integrating it seamlessly with Next.js using GraphQL for data fetching.',
      'Implementing server-side rendering (SSR) for optimal SEO and fast initial page loads.',
      'Ensuring secure comment submission and robust moderation functionalities to maintain content quality.',
      'Handling media uploads and embedding within blog posts efficiently.'
    ],
    improvements: [
      'Add user authentication for comments and likes, enabling personalized interactions.',
      'Implement a rich text editor for a more flexible and user-friendly blog post creation experience.',
      'Integrate social media sharing features to extend content reach and engagement.',
      'Develop an analytics dashboard for authors to track blog post performance and audience engagement.'
    ],
  },
  {
    id: 'weather-dashboard',
    title: 'Weather Dashboard',
    description: 'An interactive weather dashboard fetching real-time weather data from an external API, with advanced location search, dynamic forecast display, and visually appealing weather conditions.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'RESTful API', 'Fetch API', 'OpenWeatherMap API'],
    liveLink: 'https://your-weather-dashboard-live-link.com', // Placeholder
    githubLink: 'https://github.com/yourusername/weather-dashboard', // Placeholder
    image: 'https://placehold.co/600x350/000000/FFFFFF?text=Weather+Dashboard',
    challenges: [
      'Handling asynchronous data fetching from a third-party weather API efficiently and gracefully.',
      'Parsing and displaying complex JSON responses into a clear, user-friendly format across different devices.',
      'Implementing dynamic background changes based on current weather conditions for an immersive user experience.',
      'Managing API rate limits and optimizing requests to minimize latency.'
    ],
    improvements: [
      'Add location auto-suggestion feature using a geolocation API for faster city searches.',
      'Implement a comprehensive 5-day weather forecast with hourly details.',
      'Allow users to save favorite locations for quick access to weather updates.',
      'Improve UI/UX with more advanced animations and interactive data visualizations.'
    ],
  },
  {
    id: 'recipe-finder',
    title: 'Recipe Finder',
    description: 'A web application that allows users to search for recipes based on ingredients, dietary preferences, and cuisines using an external API. Provides detailed recipe instructions and nutritional information.',
    technologies: ['React', 'Sass', 'Axios', 'External API', 'Responsive Design', 'Edamam API'],
    liveLink: 'https://your-recipe-finder-live-link.com', // Placeholder
    githubLink: 'https://github.com/yourusername/recipe-finder', // Placeholder
    image: 'https://placehold.co/600x350/000000/FFFFFF?text=Recipe+Finder',
    challenges: [
      'Integrating with a complex recipe API and handling various search parameters effectively.',
      'Optimizing image loading for a large number of recipe results to maintain performance.',
      'Ensuring robust error handling for API requests and providing clear user feedback.',
      'Designing a responsive layout that works well across different screen sizes for recipe display.'
    ],
    improvements: [
      'Add a recipe saving/bookmarking feature for logged-in users.',
      'Implement user-contributed recipes with a moderation system.',
      'Integrate a shopping list generator based on selected recipes and available ingredients.',
      'Develop a detailed nutrition information breakdown for each recipe to help users with dietary planning.'
    ],
  },
];
