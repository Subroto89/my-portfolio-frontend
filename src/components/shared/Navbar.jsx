import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { useTheme } from "../../contexts/ThemeContext";
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { isDarkMode, toggleDarkMode } = useTheme();

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <div
      style={{ opacity: 1 }}
      className={`w-full fixed top-0 z-50 ${
        isDarkMode ? "bg-gray-950/80" : "bg-gray-50/80"
      }  border-b ${
        isDarkMode ? "border-gray-800" : "border-gray-200"
      } text-gray-500 px-6 py-4 backdrop-blur-md`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* my logo */}
        <div>
          <motion.h1 whileHover={{ scale: 1.05 }}>
            <h1 className="uppercase text-xm font-extrabold">subroto</h1>
          </motion.h1>
        </div>

        <div className="flex items-center gap-8">
          {/* Desktop Navigation Links  */}
       <div className="hidden md:flex">
           {["Home", "Skills", "Projects", "About", "Contact"].map(
            (link, index) => (
              <motion.button
                key={index}
                onClick={() => scrollToSection(link.toLowerCase())}
                whileHover={{ y: -2 }}
                className={`text-sm uppercase tracking-wider transition-colors
                          ${
                            isDarkMode
                              ? "text-gray-400 hover:text-white"
                              : "text-gray-600 hover:text-gray-900"
                          } duration-300`}
              >
                {link}
              </motion.button>
            )
          )}
       </div>

          {/* Theme Toggler */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => toggleDarkMode(isDarkMode ? "light" : "dark")}
            className={`p-2 rounded-full transition-colors ${
              isDarkMode
                ? "text-gray-400 hover:text-white hover:bg-gray-800"
                : "text-gray-600 hover:text-gray-900"
            }  ${isDarkMode?"bg-gray-800":"bg-gray-200"}`}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </motion.button>
        </div>

        {/* Hamburger Menu For Mobile */}
        <motion.button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`md:hidden p-2 rounded-full transition-colors ${isDarkMode? "text-gray-400 hover:text-white bg-gray-800" : "text-gray-600 hover:text-gray-900 bg-gray-200"} `}
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </motion.button>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`md:hidden ${
              isDarkMode ? "bg-gray-950/80" : "bg-gray-50/80"
            }          border ${
              isDarkMode ? "border-gray-800" : "border-gray-200"
            }  rounded-b-2xl mt-6 absolute top-11 left-0 w-full`}
          >
            {["Home", "Skills", "Projects", "About", "Contact"].map(
              (link, index) => (
                <motion.button
                  key={index}
                  whileHover={{ x: 5 }}
                  className={`block w-full text-left py-2 text-sm uppercase tracking-wider transition-colors ${isDarkMode? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-gray-900"} pl-6`}
                >
                  {link}
                </motion.button>
              )
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
