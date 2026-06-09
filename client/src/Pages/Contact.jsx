import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import HeaderBg from "../assets/HeaderBg.mp4";
import "../index.css";

const Contact = () => {
  return (
    <>
      <Navbar />

      <section className="contact-page">
        {/* Page background is handled via gradient in CSS */}

        {/* Form container with video background */}
        <div className="contact-container">
          <video className="contact-form-video" autoPlay loop muted playsInline>
            <source src={HeaderBg} type="video/mp4" />
          </video>
          <div className="contact-form-overlay"></div>

          <div className="contact-form-content">
            <h1>Contact Me</h1>
            <p className="contact-intro">
              If you have any questions, suggestions, or want to collaborate,
              feel free to reach out. I’ll try to reply as soon as possible.
            </p>

            <form className="contact-form">
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="Enter your name" required />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="Enter your email" required />
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea rows="5" placeholder="Write your message..." required></textarea>
              </div>

              <button type="submit" className="contact-btn">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Contact;