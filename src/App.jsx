import React from "react";
import Navbar from "./components/Navbar";
import AboutMe from "./components/AboutMe";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import MyServices from "./components/MyServices";
import Contact from "./components/Contact";


const App = () => {
  return (
    <>
      <Navbar />
      <AboutMe/>
      <Skills />
      <Projects />
      <MyServices/>
      <Contact/>
      
    </>
  );
};

export default App;

