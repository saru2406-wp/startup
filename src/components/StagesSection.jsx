import React, { useEffect, useRef, useState } from "react";

const StagesSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const progressRef = useRef(null);
  const dotRef = useRef(null);

  const stages = [
    {
      id: "01",
      title: "Discover & Define",
      text: "We understand your idea, users and constraints, and turn them into a clear scope, roadmap and success criteria."
    },
    {
      id: "02",
      title: "Prototype & Experience",
      text: "We translate concepts into flows, wireframes and UI screens that feel intuitive, on-brand and ready to test."
    },
    {
      id: "03",
      title: "Build & Integrate",
      text: "We implement frontend, backend and data layers using modern stacks, integrations and automation suited for your product."
    },
    {
      id: "04",
      title: "Launch & Hand-off",
      text: "We deploy, set up monitoring, hand over documentation and make sure your product is stable in the real world."
    },
    {
      id: "05",
      title: "Evolve & Support",
      text: "We iterate based on feedback and analytics, refine UX and ship new features in lightweight freelance sprints."
    }
  ];

  // Update progress line & moving dot when activeIndex changes
  useEffect(() => {
    const total = stages.length - 1;
    const ratio = total > 0 ? activeIndex / total : 0;

    if (progressRef.current) {
      progressRef.current.style.height = `${ratio * 100}%`;
    }

    if (dotRef.current) {
      dotRef.current.style.top = `${ratio * 100}%`;
    }
  }, [activeIndex, stages.length]);

  return (
    <section id="stages" className="section process">
      <div className="section-header reveal">
        <p className="eyebrow">Approach</p>
        <h2>Stages of working with HasswebX</h2>
      </div>

      <div className="stages-wrapper">
        {/* Progress bar + moving dot */}
        <div className="progress-line">
          <div ref={progressRef} className="progress-inner"></div>
          <div ref={dotRef} className="progress-dot"></div>
        </div>

        {/* Stages list */}
        <div className="stages-list">
          {stages.map((stage, index) => {
            const isActive = index === activeIndex;

            return (
              <article
                key={stage.id}
                className={`stage-card reveal ${
                  isActive ? "stage-card--active" : "stage-card--idle"
                }`}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
              >
                <div className="stage-card-header">
                  <span className="stage-index">{stage.id}</span>
                  <h3>{stage.title}</h3>
                </div>
                <p className="stage-text">{stage.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StagesSection;
