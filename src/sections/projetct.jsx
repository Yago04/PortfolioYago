import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projectsData } from "../data/projects";

gsap.registerPlugin(ScrollTrigger);

const ProjectCard = ({ project, isDarkMode }) => {
  return (
    <a 
      href={`/project/${project.slug}`} 
      // Usamos as classes de layout que vêm dos dados (bentoLayout)
      // E adicionamos as classes de estilo e animação
      className={`project-card group relative block overflow-hidden rounded-3xl border transition-all duration-700 hover:-translate-y-2 opacity-0 translate-y-12
        ${project.className || 'col-span-1 row-span-1 h-[300px]'}
        ${isDarkMode 
          ? 'border-neutral-800 bg-[#0c0e12] shadow-2xl hover:border-blue-500/50' 
          : 'border-slate-200 bg-white shadow-lg hover:border-blue-400'}`}
    >
      {/* Imagem de Fundo com zoom suave */}
      <img 
        src={project.image} 
        alt={project.title} 
        // Usamos imageClass dos dados para controlar o encaixe (cover vs contain)
        className={`absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-110 group-hover:blur-sm group-hover:brightness-50 
          ${project.imageClass || 'object-cover'}`}
      />

      {/* Overlay de Conteúdo - Minimalista e refinado */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10 z-10 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black/85 via-black/35 to-transparent">
        <div className="transform translate-y-0 md:translate-y-6 md:group-hover:translate-y-0 transition-transform duration-500 ease-out">
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter text-white leading-none">
            {project.title}
          </h3>
          <p className="mt-2 md:mt-3 font-mono text-xs sm:text-sm font-medium uppercase text-blue-400 tracking-wider">
            {project.tech}
          </p>
        </div>
      </div>
    </a>
  );
};

export default function Projects({ isDarkMode }) {
  const container = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top 70%", // Começa a animar um pouco antes
      }
    });

    tl.to(".work-title", { x: 0, opacity: 1, duration: 1, ease: "power4.out" })
      .to(".project-card", { 
        y: 0, 
        opacity: 1, 
        stagger: 0.15, // Efeito cascata suave entre os cards
        duration: 0.8, 
        ease: "back.out(1.2)" // Um leve "pulo" na entrada
      }, "-=0.6");

  }, { scope: container });

  return (
    <section 
      id="projects" 
      ref={container}
      className={`relative min-h-screen py-20 pb-24 md:py-32 px-6 md:px-12 transition-colors duration-700 ${isDarkMode ? 'bg-[#0f1115]' : 'bg-slate-50'}`}
    >
      <div className="max-w-[1400px] mx-auto"> {/* Max-width maior para o bento grid respirar */}
        
        <header className="mb-12 md:mb-20">
          <h2 className="work-title text-5xl sm:text-7xl md:text-9xl font-black uppercase tracking-tighter text-blue-500 opacity-0 -translate-x-16 leading-none">
            Meus<br/> <span className={isDarkMode ? 'text-white' : 'text-slate-900'}>Projetos</span>
          </h2>
        </header>

        {/* MÁGICA DO TAILWIND: Bento Grid de 4 colunas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 grid-flow-row-dense">
          {projectsData.map((project) => (
            <ProjectCard 
              key={project.slug}
              project={project}
              isDarkMode={isDarkMode}
            />
          ))}
        </div>

      </div>
    </section>
  );
}