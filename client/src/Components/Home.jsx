import React, { useEffect } from "react";
import HeaderBg from "../assets/HeaderBg.mp4";
import "../index.css";
import Navbar from "./Navbar";
import Footer from "./Footer";
const Home = () => {

 

  return (
    <>
      <Navbar />

      <section className="home">
        <div className="video-container">
          <video className="home-video" autoPlay loop muted playsInline>
            <source src={HeaderBg} type="video/mp4" />
          </video>
          <div className="overlay"></div>
        </div>

        <div className="home-content">
          <h1>Jiya Notes Hub</h1>
          <p>
            HandWritten notes, resources, and tools to level up your learning journey — all in one place.
          </p>
          <button className="home-btn">Explore Notes</button>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Home;