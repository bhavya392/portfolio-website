import React from "react";
import { MdEmail, MdPhone } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa";
import "./styles.scss";

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h1 className="title">Contact Me</h1>

        <div className="contact-list">
          <div className="contact-item">
            <MdEmail className="icon" />
            <a href="mailto:bhavyasripulugujju@gmail.com">
              bhavyasripulugujju@gmail.com
            </a>
          </div>

          <div className="contact-item">
            <MdPhone className="icon" />
            <a href="tel:+919182471643">+91 9182471643</a>
          </div>

          <div className="contact-item">
            <FaLinkedin className="icon" />
            <a
              href="https://www.linkedin.com/in/bhavyasripulugujju"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/bhavyasripulugujju
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
