import React from "react";

const Services = () => {
  const services = [
    {
      title: "Product UI / UX Design",
      tag: "Workshops • Wireframes • Design systems",
      text: "From first idea to high-fidelity interfaces, we create usable, elegant flows that match your brand and convert users."
    },
    {
      title: "Full-stack Web Development",
      tag: "React • Node • MongoDB",
      text: "We build responsive, accessible web apps with reliable backend APIs and databases, ready for real users and real traffic."
    },
    {
      title: "MVPs & Rapid Prototypes",
      tag: "Launch in weeks, not months",
      text: "Test your idea with a focused, shippable MVP that covers the core experience without unnecessary complexity."
    },
    {
      title: "Dashboards & Internal Tools",
      tag: "Automation • Admin panels",
      text: "Turn messy spreadsheets into clean dashboards, admin panels and automations that save your team hours each week."
    }
  ];

  return (
    <section id="services" className="section services">
      <div className="section-header reveal">
        <p className="eyebrow">What we do</p>
        <h2>Freelance services you can plug into your roadmap</h2>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <article key={service.title} className="card service-card reveal">
            <h3>{service.title}</h3>
            <p className="service-tag">{service.tag}</p>
            <p className="service-text">{service.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Services;
