import React from "react";

const TechStackWave = () => {
  const techIcons = [
    { src: "/tech/react.svg", label: "React" },
    { src: "/tech/js.svg", label: "JavaScript" },
    { src: "/tech/html.svg", label: "HTML" },
    { src: "/tech/css.svg", label: "CSS / Tailwind" },
    { src: "/tech/node.svg", label: "Node.js" },
    { src: "/tech/mongo.svg", label: "MongoDB" },
    { src: "/tech/firebase.svg", label: "Firebase" },
    { src: "/tech/github.svg", label: "GitHub" },
    { src: "/tech/iot.svg", label: "APIs" },
    { src: "/tech/pcb.svg", label: "Architecture" }
  ];

  // duplicate for seamless scroll
  const wave = [...techIcons, ...techIcons];

  return (
    <section className="section tech-wave">
      <div className="section-header reveal">
        <p className="eyebrow">Tools of the trade</p>
        <h2>Stacks we love to freelance with</h2>
      </div>

      <div className="tech-strip-wrapper">
        <div className="tech-strip">
          {wave.map((t, index) => (
            <div key={index} className="tech-pill">
              <img src={t.src} alt={t.label} />
              <span>{t.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackWave;
