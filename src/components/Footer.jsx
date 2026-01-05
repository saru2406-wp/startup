import React from "react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>© {year} HasswebX Freelance Studio. Crafted with intention.</p>
        <div className="footer-links">
          <a href="#hero">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
