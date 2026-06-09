import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import HeaderBg from "../assets/HeaderBg.mp4";
import "../index.css";

const About = () => {
  return (
    <>
      <Navbar />

      <section className="about-page">
        {/* Video background */}
        <div className="about-video-container">
          <video className="about-video" autoPlay loop muted playsInline>
            <source src={HeaderBg} type="video/mp4" />
          </video>
          <div className="about-overlay"></div>
        </div>

        {/* Single glass card container */}
        <div className="about-glass-card">
          <h1>Hi, I'm Jiya</h1>

          <p>
            These are all my notes of 1st year, 2nd <strong>and</strong> 3rd/4th year, which I have not made yet. 
            These have been made with the guidance of my teachers so that you can learn from them. 
            <strong>Must read!</strong> PPT has also been made for the C language, which is explained in Hindi as well. 
            You will find almost all of it in the notes.
          </p>

          <h2>About Me</h2>

          <p>
            I’m a passionate full-stack web developer skilled in MERN stack (MongoDB, Express.js, React.js, Node.js) 
            and modern web technologies. I love building interactive, scalable, and performance-focused applications 
            that deliver real-world value.
          </p>

          <p>
            My work involves designing frontends with React and Tailwind CSS, integrating robust Express and MongoDB 
            backends, and creating seamless user experiences from start to finish. I also enjoy exploring areas like 
            API integration, authentication systems, compiler logic, and project deployment.
          </p>

          <p>
            Currently developing <strong>CodeVibe</strong>, a full-stack learning platform that combines coding practice, 
            compiler-based challenges, and certificate generation systems.
          </p>

          <p>
            I’m constantly improving my understanding of DSA, DBMS, Operating Systems, and web architecture 
            to strengthen my backend and system design knowledge.
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default About;