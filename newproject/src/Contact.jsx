import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="container text-center">
          <span className="contact-badge">GET IN TOUCH</span>
          <h1>Let's Connect with preeti</h1>
          <p>
            Have a question or an idea? I'd love to hear from you.
            Let's create something amazing together.
          </p>
        </div>
      </section>

      <section className="container contact-section">
        <div className="row g-4">

          {/* Contact Information */}
          <div className="col-lg-5">
            <div className="contact-info">
              <h2>Contact Information</h2>
              <p className="info-description">
                Feel free to contact me anytime. I'll try my best
                to get back to you soon.
              </p>

              <div className="info-item">
                <div className="info-icon">✉</div>
                <div>
                  <h5>Email</h5>
                  <p>pretti9268@gmail.com</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">☎</div>
                <div>
                  <h5>Phone</h5>
                  <p>+91 7830838789</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">⌖</div>
                <div>
                  <h5>Location</h5>
                  <p> Saharanpur,Uttar Pradesh, India</p>
                </div>
              </div>

              <div className="social-links">
                <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a href="https://github.com/" target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-7">
            <div className="contact-form-card">
              <h2>Send Me a Message</h2>
              <p>Fill out the form below to get in touch.</p>

              <form onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you! Your form is ready, but no message has been sent yet.");
              }}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Your Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Your Email</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Subject</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="What is this about?"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">Your Message</label>
                  
                  <textarea
                    className="form-control"
                    rows="5"
                    placeholder="Write your message here..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="send-btn">
                  Send Message <span>➜</span>
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>

      <footer className="contact-footer">
        <p>© 2026 Preeti | Made with ❤️ using React</p>
      </footer>
    </div>
  );
}

export default Contact;