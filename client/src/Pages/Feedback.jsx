import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import HeaderBg from "../assets/HeaderBg.mp4";
import "../index.css";

const Feedback = () => {
  return (
    <>
      <Navbar />

      <section className="contact-page">
        <div className="contact-container">
          <video className="contact-form-video" autoPlay loop muted playsInline>
            <source src={HeaderBg} type="video/mp4" />
          </video>

          <div className="contact-form-overlay"></div>

          <div className="contact-form-content">
            <h1>Feedback</h1>
            <p className="contact-intro">
              Your feedback helps improve the platform. Share your thoughts!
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
                <label>Feedback</label>
                <textarea rows="5" placeholder="Write your feedback..." required></textarea>
              </div>

              <button type="submit" className="contact-btn">
                Submit Feedback
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Feedback;