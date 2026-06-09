import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import HeaderBg from "../assets/HeaderBg.mp4";
import "../index.css";

const Login = () => {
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
            <h1>Login</h1>
            <p className="contact-intro">
              Welcome back! Login to access your notes and premium resources.
            </p>

            <form className="contact-form">
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="Enter your email" required />
              </div>

              <div className="form-group">
                <label>Password</label>
                <input type="password" placeholder="Enter your password" required />
              </div>

              <button type="submit" className="contact-btn">
                Login
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Login;