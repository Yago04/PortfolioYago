// src/App.jsx
import React, { useState } from "react";
import FloatingNav from "./components/FloatingNav";
import Hero from "./sections/hero";
import About from "./sections/about";
import Projects from "./sections/projetct" // CORRIGIDO PARA SECTIONS!
import Contact from "./sections/contact";
import ProjectDetail from "./sections/ProjectDetail"; 
import Resume from "./sections/resume";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const path = window.location.pathname;

  if (path.startsWith("/project/")) {
    const slug = path.split("/")[2];
    return <ProjectDetail isDarkMode={isDarkMode} slug={slug} />;
  }

  if (path === "/resume") {
    return <Resume isDarkMode={isDarkMode} />;
  }

  return (
    <main className={isDarkMode ? "bg-[#0f1115]" : "bg-slate-100"}>
       <FloatingNav isDarkMode={isDarkMode} toggleTheme={() => setIsDarkMode(!isDarkMode)} />
       <Hero isDarkMode={isDarkMode} />
       <About isDarkMode={isDarkMode} />
       <Projects isDarkMode={isDarkMode} />
       <Contact isDarkMode={isDarkMode} /> 
    </main>
  );
}

export default App;