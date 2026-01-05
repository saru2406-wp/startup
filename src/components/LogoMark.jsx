import React from "react";

const LogoMark = ({ compact = false }) => {
  return (
    <div className={`logo-mark ${compact ? "logo-mark--compact" : ""}`}>
      <div className="logo-mark-orbit" />
      <div className="logo-mark-core">H</div>
    </div>
  );
};

export default LogoMark;
