import React, { useState } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import HeaderBg from "../assets/HeaderBg.mp4";
import "../index.css";

const Register = () => {

  const [branch, setBranch] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (branch !== "B.Tech IT" && branch !== "B.Tech CSE") {
      alert("Access allowed only for B.Tech IT or CSE students.");
      return;
    }

    alert("Registration Successful");
  };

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
            <h1>Create Account</h1>
            <p className="contact-intro">
              Join the platform to access handwritten notes and study resources.
            </p>

            <form className="contact-form" onSubmit={handleSubmit}>

              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="Enter your name" required />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="Enter your email" required />
              </div>

              <div className="form-group">
                <label>College Name</label>
                <input type="text" placeholder="Enter your college name" required />
              </div>

              <div className="form-group">
                <label>Branch</label>
                <select
                  required
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                >
                  <option value="">Select Branch</option>
                  <option value="B.Tech IT">B.Tech IT</option>
                  <option value="B.Tech CSE">B.Tech CSE</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Year</label>
                <select required>
                  <option value="">Select Year</option>
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>4th Year</option>
                </select>
              </div>

              <div className="form-group">
                <label>Password</label>
                <input type="password" placeholder="Create password" required />
              </div>

              <div className="form-group">
                <label>Confirm Password</label>
                <input type="password" placeholder="Confirm password" required />
              </div>

              <button type="submit" className="contact-btn">
                Register
              </button>

            </form>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Register;