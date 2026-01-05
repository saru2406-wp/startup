import React from "react";

const ContactSection = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      "Thanks for reaching out to HasswebX! We'll reply with a project plan soon."
    );
  };

  return (
    <section id="contact" className="section contact">
      <div className="contact-inner card reveal">
        <div className="contact-copy">
          <p className="eyebrow">Start something</p>
          <h2>Tell us about your product or idea.</h2>
          <p>
            Share a bit of context, and we’ll send back a lightweight plan with
            scope, timeline and freelance engagement options.
          </p>

          <div className="contact-details">
            <p>
              <strong>Email:</strong> hello@hasswebx.com
            </p>
            <p>
              <strong>Phone:</strong> +91-98765-43210
            </p>
            <p>
              <strong>Based in:</strong> India • working with clients globally
            </p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="name">Name</label>
              <input id="name" type="text" required placeholder="Your full name" />
            </div>
            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                required
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="company">Company / Project</label>
              <input
                id="company"
                type="text"
                placeholder="Startup or product name"
              />
            </div>
            <div className="form-field">
              <label htmlFor="budget">Rough budget</label>
              <select id="budget" defaultValue="">
                <option value="" disabled>
                  Choose a range
                </option>
                <option>₹50K – ₹1L</option>
                <option>₹1L – ₹5L</option>
                <option>₹5L+</option>
              </select>
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="message">Project details</label>
            <textarea
              id="message"
              rows="4"
              placeholder="Timeline, problem, features, links…"
            />
          </div>

          <button type="submit" className="btn primary full-width">
            Send message
          </button>
          <p className="form-note">
            No spam, no pressure. Just a thoughtful reply from the HasswebX
            team.
          </p>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
