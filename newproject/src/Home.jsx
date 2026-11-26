import React from "react";
import "./Home.css";

function Home() {
  return (


  
    <div className="home-page">

      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#home">
            Preeti Sharma
          </a>

          <a href="#home" className="nav-link text-white">
            Home
          </a>
        </div>
      </nav>

      <section id="home" className="home-section">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-7">
              <h4>Hello, Welcome to My Website!</h4>

              <h1>
                I'm <span>Preeti Sharma</span>
              </h1>

              <h2>Aspiring Software Developer</h2>

              <p>
                I am a B.Tech Computer Science student at
                Glocal University. I am passionate about
                technology, web development and learning
                new programming skills.
              </p>

              <p>
                My goal is to become a skilled software
                developer and work at a leading technology
                company like Google or Microsoft.
              </p>

              <a href="#home" className="btn btn-primary">
                Welcome to My Portfolio
              </a>
            </div>

            <div className="col-lg-5 text-center mt-5 mt-lg-0">
              <div className="home-profile">
                <div className="profile-icon">PS</div>
                <h3>Preeti Sharma</h3>
                <p>B.Tech CSE Student</p>
                <p>Future Software Developer</p>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;