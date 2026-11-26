import React from "react";
import "./Service.css";

function Service() {
  const services = [
    {
      icon: "💻",
      title: "Web Development",
      description:
        "I create clean, responsive and user-friendly websites using modern web technologies.",
      tags: ["HTML", "CSS", "JavaScript"],
      number: "01",
    },
    {
      icon: "⚛️",
      title: "React Development",
      description:
        "I build interactive user interfaces and reusable components using React.",
      tags: ["React", "JSX", "Components"],
      number: "02",
    },
    {
      icon: "🎨",
      title: "Responsive Design",
      description:
        "I design websites that look beautiful on mobile phones, tablets and desktops.",
      tags: ["Bootstrap", "CSS", "Flexbox"],
      number: "03",
    },
    {
      icon: "✨",
      title: "UI Styling",
      description:
        "I style web pages with attractive layouts, colors, animations and hover effects.",
      tags: ["CSS", "Bootstrap", "UI"],
      number: "04",
    },
    {
      icon: "🛠️",
      title: "Website Maintenance",
      description:
        "I practice finding bugs, improving layouts and making websites easier to use.",
      tags: ["Debugging", "Testing", "GitHub"],
      number: "05",
    },
    {
      icon: "🚀",
      title: "Portfolio Projects",
      description:
        "I build personal and learning projects to improve my development skills.",
      tags: ["Projects", "Learning", "Growth"],
      number: "06",
    },
  ];

  return (
    <div className="service-page">

      {/* Hero Section */}
      <section className="service-hero">
        <div className="container text-center">
          <span className="service-badge">
            WHAT I CAN DO
          </span>

          <h1>
            My <span>Services</span>
          </h1>

          <p>
            Turning ideas into beautiful digital experiences.
            Explore what I'm learning and building as an aspiring
            software developer.
          </p>

          <a href="#my-services" className="service-main-btn">
            Explore Services <span>↓</span>
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section
        className="container service-content"
        id="my-services"
      >
        <div className="service-heading text-center">
          <span>MY EXPERTISE</span>
          <h2>What I Can Help With</h2>
          <p>
            Creative solutions, modern design and continuous learning.
          </p>
        </div>

        <div className="row g-4">
          {services.map((service) => (
            <div className="col-md-6 col-lg-4" key={service.number}>
              <div className="service-card">

                <div className="service-card-top">
                  <div className="service-icon">
                    {service.icon}
                  </div>

                  <span className="service-number">
                    {service.number}
                  </span>
                </div>

                <h3>{service.title}</h3>

                <p className="service-description">
                  {service.description}
                </p>

                <div className="service-tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <a href="/contact" className="service-link">
                  Let's Connect <span>↗</span>
                </a>

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="service-cta">
        <div className="container text-center">
          <div className="cta-icon">💜</div>

          <h2>Have a Project in Mind?</h2>

          <p>
            Let's discuss your ideas and explore what we can create
            together.
          </p>

          <a href="/contact" className="service-cta-btn">
            Contact Me →
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="service-footer">
        <p>© 2026 Preeti | Learning, Building & Growing 🚀</p>
      </footer>

    </div>
  );
}

export default Service;