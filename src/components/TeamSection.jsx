import React from "react";

const TeamSection = () => {
  const members = [
    {
      name: "Saruha Somasundaram",
      role: "Founder • Full-stack",
      img: "/team/saruha.jpg"
    },
    {
      name: "Abinanthana",
      role: "Frontend & UX",
      img: "/team/abinanthana.jpg"
    },
    {
      name: "Akshayaa",
      role: "UI Design",
      img: "/team/akshayaa.jpg"
    },
    {
      name: "Harsha",
      role: "Backend & APIs",
      img: "/team/harsha.jpg"
    },
    {
      name: "Nandhini",
      role: "Data & QA",
      img: "/team/nandhini.jpg"
    },
    {
      name: "Sowmithaa",
      role: "Project co-ordination",
      img: "/team/sowmithaa.jpg"
    },
    {
      name: "Suruthi",
      role: "Content & UX writing",
      img: "/team/suruthi.jpg"
    }
  ];

  return (
    <section id="team" className="section team">
      <div className="section-header reveal">
        <p className="eyebrow">People</p>
        <h2>The HasswebX freelance crew</h2>
      </div>

      <div className="team-grid">
        {members.map((m) => (
          <article key={m.name} className="card team-card reveal">
            <div className="team-avatar">
              <img src={m.img} alt={m.name} />
            </div>
            <h3>{m.name}</h3>
            <p className="role">{m.role}</p>
            <p className="bio">
              Remote-first collaborator focused on clear communication, clean
              delivery and long-term partnerships.
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default TeamSection;
