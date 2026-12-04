import React from "react";
import "../scss/About.scss";

const About = () => (
  <section id="about" className="about-section">
    <div className="about-section__content">
      <p className="about-section__eyebrow">About me</p>
      <h1 className="about-section__title">Building thoughtful web experiences.</h1>
      <div className="about-card">
        <p>
          Senior Frontend Developer with 10+ years of experience designing,
          building, and scaling enterprise web applications using React.js,
          TypeScript, JavaScript (ES6+), Angular, HTML5, CSS3, GraphQL, Node.js,
          Java, and Spring. Proven expertise in Micro Frontend (MFE)
          architectures, Redux state management, design systems, REST API
          integration, and performance optimization. Experienced integrating
          AI-assisted software engineering tools and agentic coding workflows
          (Claude Code, OpenAI Codex, GitHub Copilot) to accelerate development
          velocity, code reviews, and testing. Strong background in technical
          leadership, mentoring engineering teams, coordinating production
          releases, and collaborating across Agile/Scrum global teams.
        </p>
        <div className="about-card__footer">
          <span className="about-card__status-dot" aria-hidden="true" />
          <span>Senior Frontend Developer</span>
          <span className="about-card__separator" aria-hidden="true">·</span>
          <span>10+ years of experience</span>
        </div>
      </div>
    </div>
  </section>
);

export default About;
