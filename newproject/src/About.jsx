import React from "react";
import "./About.css";

// Apni photo src/assets folder mein rakhkar yahan path add karein
// Example: import myPhoto from "./assets/preeti.jpg";

function About() {
  return (
    <div className="about-page">

      {/* About Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="row align-items-center g-5">

            {/* Left Side - Image */}
            <div className="col-lg-5 text-center">
              <div className="about-image-wrapper">

                {/* Apni image add karne ke liye neeche wala div replace karein */}
                <div className="about-photo-placeholder">
                  <span>👩🏻‍💻</span>
                  <h4>Your Photo Here</h4>
                  <p>Add your own image</p>
                </div>

              </div>
            </div>

            {/* Right Side - About Content */}
            <div className="col-lg-7">
              <p className="about-subtitle">GET TO KNOW ME</p>

              <h1 className="about-title">
                About <span>Me</span>
              </h1>

              <h3 className="about-name">
                Hi, I'm Preeti Sharma!
              </h3>

              <p className="about-description">
                I am a B.Tech Computer Science student at
                Glocal University. I am passionate about
                technology, web development and programming.
              </p>

              <p className="about-description">
                I enjoy learning new technologies, improving
                my coding skills and creating useful websites.
                Currently, I am learning React and working on
                my web development projects.
              </p>

              <p className="about-description">
                My goal is to become a skilled software developer
                and work with a leading technology company like
                Google or Microsoft.
              </p>

              <a href="#about-details" className="about-btn">
                Discover More →
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Information Cards */}
      <section id="about-details" className="about-details">
        <div className="container">

          <div className="about-section-heading">
            <p>MY JOURNEY</p>
            <h2>Know More <span>About Me</span></h2>
          </div>

          <div className="row g-4">

            <div className="col-md-6 col-lg-4">
              <div className="about-info-card">
                <div className="about-card-icon">🎓</div>
                <h3>Education</h3>
                <p>
                  Pursuing B.Tech in Computer Science
                  at Glocal University.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="about-info-card">
                <div className="about-card-icon">💻</div>
                <h3>My Skills</h3>
                <p>
                  Learning HTML, CSS, JavaScript, React
                  and Bootstrap, with basic knowledge
                  of C, C++ and Java.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="about-info-card">
                <div className="about-card-icon">🚀</div>
                <h3>My Career Goal</h3>
                <p>
                  To become a professional software developer
                  and build projects that solve real problems.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Personal Message */}
      <section className="about-message">
        <div className="container text-center">
          <h2>Learning Today, Leading Tomorrow.</h2>

          <p>
            I believe in continuous learning, consistency
            and improving myself every day.
          </p>

          <a href="#about-details" className="about-btn">
            Explore My Journey
          </a>
        </div>
      </section>

    </div>
  );
}

export default About;