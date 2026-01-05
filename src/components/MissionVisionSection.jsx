import React from "react";

const MissionVisionSection = () => {
  return (
    <section id="mission" className="section mission">
      <div className="section-header reveal">
        <p className="eyebrow">Why this studio exists</p>
        <h2>Mission & Vision</h2>
      </div>

      <div className="mission-grid">
        <article className="card mission-card reveal">
          <h3>Mission</h3>
          <p>
            To help founders, solo creators and small teams ship products that
            feel polished enough for big tech — without hiring a big agency.
            HasswebX combines product thinking with hands-on freelance delivery.
          </p>
        </article>

        <article className="card mission-card reveal">
          <h3>Vision</h3>
          <p>
            To be the go-to remote freelance studio for startups that want
            clarity, speed and quality – a trusted partner that can design,
            build and evolve products as they grow.
          </p>
        </article>
      </div>
    </section>
  );
};

export default MissionVisionSection;
