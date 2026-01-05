import React from "react";
import LogoMark from "./LogoMark";

const IntroOverlay = () => {
  return (
    <div className="intro-overlay">
      <div className="intro-overlay-gradient" />

      <div className="intro-inner">
        <div className="intro-mark reveal-intro">
          <LogoMark />
        </div>

        <div className="intro-text-block">
          <p className="intro-eyebrow">Freelance Digital Studio</p>
          <h1 className="intro-main-text">
            HasswebX
            <span>Freelance Studio</span>
          </h1>
          <p className="intro-sub">
            Build, scale & launch products for the web — crafted by a remote
            team of independent makers.
          </p>
        </div>
      </div>
    </div>
  );
};

export default IntroOverlay;
