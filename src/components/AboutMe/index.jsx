import React from "react";
import "./styles.scss";
import myImage from "../../assets/images/myImage.png";

const AboutMe = () => {
  return (
    <section id="about" className="about-me">
      <div className="content">
        <h1>About Me</h1>

        <h2>Hello! I'm Bhavyasri</h2>

        <p>
          I'm a passionate Frontend Developer focused on building clean,
          responsive, and user-friendly websites. I enjoy learning new tools,
          improving UI/UX, and creating applications that solve real-world
          problems.
          <br /><br />
          In my free time, I explore new tech, build personal projects, and
          sharpen my design skills. I specialize in creating interactive
          front-end interfaces and robust back-end systems that work seamlessly
          together. I enjoy transforming ideas into clean, efficient, and
          high-performance applications.
        </p>

        <button>Download Resume</button>
      </div>

      {/* Right Side Image */}
      <div className="image-container">
        <img src={myImage} alt="Bhavyasri" />
      </div>
    </section>
  );
};

export default AboutMe;
