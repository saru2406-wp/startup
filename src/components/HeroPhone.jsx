import React from "react";

const HeroPhone = () => {
  return (
    <section id="hero" className="section hero">
      <div className="hero-grid">
        <div className="hero-copy reveal">
          <p className="eyebrow">HasswebX • Freelance Studio</p>
          <h1>
            Build, scale & launch with{" "}
            <span className="accent-gradient">
              HasswebX Freelance Studio.
            </span>
          </h1>
          <p className="hero-sub">
            A compact remote team that designs, develops and ships digital
            products end-to-end — from brand-new MVPs to production-ready web
            platforms.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn primary">
              Book a free discovery call
            </a>
            <a href="#portfolio" className="btn ghost">
              View selected work
            </a>
          </div>

          <div className="hero-meta">
            <span>⚡ Freelance-friendly engagement</span>
            <span>✨ Design • Frontend • Backend • DevOps</span>
          </div>
        </div>

        {/* Phone + tech stack */}
        <div className="hero-phone-wrap reveal">
          <div className="hero-phone">
            <div className="phone-notch" />
            <div className="phone-screen">
              <div className="phone-logo">
                <div className="phone-logo-ring" />
                <span className="phone-logo-text">HasswebX Studio</span>
              </div>

              <p className="phone-caption">Full-stack freelance arsenal</p>

              <div className="phone-stack-group">
                <p className="phone-stack-label">Frontend</p>
                <div className="chip-row">
                  <span className="chip floating delay-1">
                    <img src="/tech/react.svg" alt="React" className="chip-icon" />
                    React
                  </span>
                  <span className="chip floating delay-2">
                    <img src="/tech/js.svg" alt="JS" className="chip-icon" />
                    Next.js • JS
                  </span>
                  <span className="chip floating delay-3">
                    <img src="/tech/html.svg" alt="HTML" className="chip-icon" />
                    HTML • UI
                  </span>
                  <span className="chip floating delay-4">
                    <img src="/tech/css.svg" alt="CSS" className="chip-icon" />
                    CSS • Tailwind
                  </span>
                </div>
              </div>

              <div className="phone-stack-group">
                <p className="phone-stack-label">Backend</p>
                <div className="chip-row">
                  <span className="chip floating delay-2">
                    <img src="/tech/node.svg" alt="Node" className="chip-icon" />
                    Node.js • Express
                  </span>
                  <span className="chip floating delay-1">
                    <img
                      src="/tech/firebase.svg"
                      alt="Firebase"
                      className="chip-icon"
                    />
                    REST • Auth
                  </span>
                  <span className="chip floating delay-3">
                    <img src="/tech/iot.svg" alt="API" className="chip-icon" />
                    APIs • Integrations
                  </span>
                  <span className="chip floating delay-4">
                    <img src="/tech/github.svg" alt="GitHub" className="chip-icon" />
                    CI • GitHub
                  </span>
                </div>
              </div>

              <div className="phone-stack-group">
                <p className="phone-stack-label">Databases</p>
                <div className="chip-row">
                  <span className="chip floating delay-3">
                    <img src="/tech/mongo.svg" alt="MongoDB" className="chip-icon" />
                    MongoDB
                  </span>
                  <span className="chip floating delay-4">
                    <img src="/tech/pcb.svg" alt="Data" className="chip-icon" />
                    SQL & NoSQL
                  </span>
                  <span className="chip floating delay-1">
                    <img
                      src="/tech/embeded.svg"
                      alt="Cloud"
                      className="chip-icon"
                    />
                    Cloud-ready
                  </span>
                  <span className="chip floating delay-2">
                    <img src="/tech/js.svg" alt="Analytics" className="chip-icon" />
                    Dashboards
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="phone-glow" />
        </div>
      </div>
    </section>
  );
};

export default HeroPhone;
