import React from "react";
import "./styles.scss";

function MyServices() {
  return (
    <section id="services" className="my-services">
      <h1>My Services</h1>

      <div className="service-boxes">
        <div className="service-card">
          <h3>Frontend Development</h3>
          <p>Responsive UI using React, HTML, SCSS, Tailwind.</p>
        </div>

        <div className="service-card">
          <h3>Backend Development</h3>
          <p>Node.js, Express, API development & integrations.</p>
        </div>

        <div className="service-card">
          <h3>Full-Stack Projects</h3>
          <p>End-to-end scalable applications with modern tools.</p>
        </div>
      </div>
    </section>
  );
}

export default MyServices;
