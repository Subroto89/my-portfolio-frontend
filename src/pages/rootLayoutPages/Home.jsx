import React from "react";
import HeroSection from "../../components/HeroSection";
import SkillSection from "../../components/SkillSection";
import Projects from "../../components/projects";
import About from "../../components/About";
import Contact from "../../components/Contact";
import Footer from "../../components/Footer";

const Home = () => {
  return (
    <div>
      <div className="w-full h-min-screen flex items-center justify-center">
        <HeroSection />
      </div>
      <div className="w-full h-min-screen flex items-center justify-center">
        <SkillSection />
      </div>
      <div className="w-full h-min-screen flex items-center justify-center">
        <Projects />
      </div>
      <div className="w-full h-min-screen flex items-center justify-center">
        <About />
      </div>
      <div className="w-full h-min-screen flex items-center justify-center">
        <Contact />
      </div>
      <div className="w-full h-min-screen flex items-center justify-center">
        <Footer/>
      </div>
    </div>
  );
};

export default Home;
