import React from "react";

const PortfolioSection = () => {
  const projects = [
    {
      label: "SaaS Dashboard",
      title: "Analytics platform for subscription businesses",
      text: "Full-stack dashboard with billing, retention reports and user management for a B2B SaaS startup.",
      role: "Product design • Frontend • Backend"
    },
    {
      label: "College ERP Lite",
      title: "Academic performance tracking for campuses",
      text: "Responsively designed portal for students, faculty and parents with rich charts and low-performance flags.",
      role: "Architecture • React • MongoDB"
    },
    {
      label: "Seminar Hall Booking",
      title: "AI-assisted booking for college events",
      text: "Smart scheduling system that recommends optimal halls based on availability, capacity and previous usage.",
      role: "Full-stack build • UX • APIs"
    }
  ];

  return (
    <section id="portfolio" className="section portfolio">
      <div className="section-header reveal">
        <p className="eyebrow">Selected work</p>
        <h2>Freelance projects & experiments</h2>
      </div>

      <div className="portfolio-grid">
        {projects.map((p) => (
          <article key={p.title} className="card portfolio-card reveal">
            <p className="portfolio-label">{p.label}</p>
            <h3>{p.title}</h3>
            <p className="portfolio-text">{p.text}</p>
            <p className="portfolio-role">{p.role}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default PortfolioSection;
