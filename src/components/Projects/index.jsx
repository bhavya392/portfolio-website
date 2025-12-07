import React from "react";
import "./styles.scss";
import agencyimg1 from "../../assets/images/agencyimg1.PNG";
import weatherimg1 from "../../assets/images/weatherimg1.png";
import emartimg1 from "../../assets/images/emartimg1.PNG";
import restaurantimg1 from "../../assets/images/restaurantimg1.PNG";

const Projects = () => {
  const projectData = [
    {
      title: "Agency website & mobile app using React Vite",
      description:
        "Built a dynamic agency website from scratch with responsive UI, smooth navigation, and mobile friendly design. Technologies: React Vite, SCSS, Bootstrap.",
      github: "https://github.com/bhavya392/Agency.git",
      demo: "https://agency-jade-nine.vercel.app/",
      image: agencyimg1,
   },
    {
      title: "Live weather forecast website",
      description:
        "Displays live weather data using public APIs for web and mobile. Built with HTML, CSS, Bootstrap, and jQuery.",
      github:"https://github.com/bhavya392/weather-app.git",
      demo: "https://weather-app-nine-theta-82.vercel.app",
      image: weatherimg1,
    },
    {
      title: "E-Mart – Online Shopping Website",
      description:
        "Developed a complete online shopping website with product listings, cart system, and responsive UI. Tech stack: React, SCSS, JavaScript.",
      github: "https://github.com/bhavya392/E-mart-.git",
      demo: "https://e-mart-ruby-rho.vercel.app/",
      image: emartimg1,
    },
    {
      title: "Restaurant Website",
      description:
        "A fully responsive restaurant website with menu sections, booking UI, and animations. Built using HTML, SCSS, Bootstrap.",
      github: "https://github.com/bhavya392/images.git",
      demo: "https://images-tan-five.vercel.app/",
      image: restaurantimg1,
    },
  ];

  return (
    <section className="projects" id="projects">
      <h1 className="section-title">My Projects</h1>

      <div className="projects-container">
        {projectData.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-left">
              <h2>{project.title}</h2>
              <p>{project.description}</p>

              <div className="buttons">
                <a href={project.github} target="_blank" className="btn github">
                  GitHub
                </a>
                <a href={project.demo} target="_blank" className="btn demo">
                  Demo
                </a>
              </div>
            </div>

            <div className="project-right">
              <img src={project.image} alt="project" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
