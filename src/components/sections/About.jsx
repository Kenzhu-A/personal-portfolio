import SectionWrapper from "../layout/SectionWrapper";

function About({ id }) {
  return (
    <SectionWrapper id={id} title="About Me" eyebrow="Who I am">
      <p className="leading-relaxed">
        I’m a software developer with a strong interest in fullstack
        development, mobile apps, and machine learning. I love turning complex
        requirements into clean, usable interfaces and maintainable code.
      </p>
      <p className="leading-relaxed">
        Recently, I’ve been working on student management systems, assistive
        technology for visually-impaired users, and various practice projects
        to sharpen my skills in React, Node.js, and C++.
      </p>
    </SectionWrapper>
  );
}

export default About;
