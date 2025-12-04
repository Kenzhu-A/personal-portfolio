import { useState } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Contact from "./components/sections/Contact";
import useScrollSpy from "./hooks/useScrollSpy";

const SECTION_IDS = ["home", "about", "skills", "projects", "experience", "contact"];

function App() {
  const [theme, setTheme] = useState("cupcake");
  const activeSection = useScrollSpy(SECTION_IDS, 120);

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
  };

  return (
    <div data-theme={theme} className="min-h-screen flex flex-col">
      <Navbar
        sections={SECTION_IDS}
        activeSection={activeSection}
        theme={theme}
        onThemeChange={handleThemeChange}
      />

      <main className="flex-1">
        <Hero id="home" />
        <About id="about" />
        <Skills id="skills" />
        <Projects id="projects" />
        <Experience id="experience" />
        <Contact id="contact" />
      </main>

      <Footer />
    </div>
  );
}

export default App;
