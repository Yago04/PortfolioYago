import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projectsData } from "../data/projects.jsx";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectDetail({ isDarkMode, slug }) {
  const project = projectsData.find((p) => p.slug === slug);
  const container = useRef();

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  useGSAP(() => {
    if (!project) return;

    const tl = gsap.timeline({ defaults: { ease: "expo.out", duration: 1.5 } });

    // Animação de Entrada
    tl.from(".nav-back", { y: -30, opacity: 0 })
      .from(".project-title span", { y: 150, stagger: 0.1, skewY: 7 }, "-=1")
      .from(".info-item", { y: 20, opacity: 0, stagger: 0.1 }, "-=0.8")
      .from(".hero-wrapper", { scale: 1.2, opacity: 0, duration: 2 }, "-=1.2");

    // Efeito Parallax na Imagem Hero
    gsap.to(".hero-image", {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-wrapper",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    // Revelação das Seções de Texto no Scroll
    gsap.utils.toArray(".reveal-section").forEach((section) => {
      gsap.from(section, {
        opacity: 0,
        y: 50,
        duration: 1,
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
        }
      });
    });

  }, { scope: container, dependencies: [slug] });

  if (!project) return <div className="p-24 text-center text-2xl font-bold">Projeto não encontrado.</div>;

  return (
    <section ref={container} className={`min-h-screen pb-32 overflow-hidden ${isDarkMode ? 'bg-[#0f1115] text-white' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* Botão de Voltar Minimalista/Glass */}
      <nav className="nav-back fixed top-0 left-0 w-full p-4 md:p-6 z-[100] flex justify-between items-center pointer-events-none">
        <a 
          href="/"
          className={`pointer-events-auto group flex items-center gap-3 px-5 py-2.5 md:px-6 md:py-3 rounded-full backdrop-blur-md border text-xs font-bold uppercase tracking-[0.2em] hover:bg-blue-600 hover:text-white transition-all active:scale-95 ${isDarkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-white/80 border-slate-300 text-slate-900 shadow-sm'}`}
        >
          <span className="group-hover:-translate-x-2 transition-transform duration-300">←</span> 
          Back to Work
        </a>
      </nav>

      <div className="max-w-[1400px] mx-auto px-6 pt-28 md:pt-40 pb-12 md:pb-20">
        <h1 className="project-title overflow-hidden text-[11vw] sm:text-7xl md:text-[7rem] lg:text-[9rem] xl:text-[11rem] font-black tracking-tighter uppercase leading-[0.9] md:leading-[0.85] mb-8 md:mb-12 break-words">
          <span className="inline-block">{project.title}</span>
        </h1>

        {/* Grid de Informações Refinado */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 pt-8 md:pt-12 border-t ${isDarkMode ? 'border-white/10' : 'border-slate-200'}`}>
          {[
            { label: "Role", value: project.role },
            { label: "Stack", value: project.tech, color: "text-blue-500" },
            { label: "Year", value: project.year },
            { label: "Client", value: project.client }
          ].map((item, idx) => (
            <div key={idx} className="info-item">
              <p className="text-[10px] font-mono opacity-40 uppercase tracking-widest mb-2">{item.label}</p>
              <p className={`text-base md:text-lg font-bold break-words ${item.color || ''}`}>{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Hero Image com Container para Parallax */}
      <div className="hero-wrapper relative w-full h-[45vh] sm:h-[65vh] md:h-[90vh] overflow-hidden bg-slate-900">
        <img 
          src={project.image} 
          alt={project.title} 
          className="hero-image w-full h-[120%] object-cover absolute top-[-10%]" 
        />
      </div>

      {/* Conteúdo Detalhado */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-32 grid md:grid-cols-2 gap-12 md:gap-20">
        <div className="reveal-section">
          <h2 className="text-sm font-mono text-blue-500 mb-4 uppercase tracking-widest">// The Challenge</h2>
          <p className="text-xl md:text-3xl font-medium leading-tight opacity-90">{project.challenge}</p>
        </div>
        <div className="reveal-section">
          <h2 className="text-sm font-mono text-emerald-500 mb-4 uppercase tracking-widest">// The Solution</h2>
          <p className="text-lg md:text-xl opacity-70 leading-relaxed">{project.solution}</p>
        </div>
      </div>

      {/* Galeria de Telas / Templates (quando há múltiplas imagens) */}
      {project.images && project.images.length > 1 && (
        <div className="reveal-section max-w-7xl mx-auto px-6 pb-16 md:pb-24">
          <h2 className="text-sm font-mono text-blue-500 mb-8 uppercase tracking-widest">// Screens &amp; Templates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {project.images.map((item, idx) => {
              const src = typeof item === "string" ? item : item.src;
              const label = typeof item === "string" ? `${project.title} — Tela ${idx + 1}` : item.label;
              const isMobile = typeof item !== "string" && item.isMobile;

              if (isMobile) {
                return (
                  <div key={idx} className="md:col-span-2 flex flex-col items-center gap-3 pt-4">
                    <div className={`w-full max-w-[280px] rounded-[2rem] overflow-hidden border-4 shadow-2xl ${isDarkMode ? 'border-slate-700 bg-slate-900' : 'border-slate-800 bg-white'}`}>
                      <img src={src} alt={label} className="w-full h-auto block" />
                    </div>
                    <span className="text-xs font-mono opacity-60 uppercase tracking-widest">{label}</span>
                  </div>
                );
              }

              return (
                <div key={idx} className="flex flex-col gap-3">
                  <div className={`rounded-2xl overflow-hidden border shadow-xl ${isDarkMode ? 'border-white/10 bg-slate-900' : 'border-slate-200 bg-white'}`}>
                    <img src={src} alt={label} className="w-full h-auto object-cover block" />
                  </div>
                  <span className="text-xs font-mono opacity-60 uppercase tracking-widest">{label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Link externo do projeto (quando existe) */}
      {project.link && (
        <div className="reveal-section max-w-7xl mx-auto px-6 pb-16 flex justify-start">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-blue-500 text-blue-400 font-bold tracking-widest uppercase text-sm hover:bg-blue-600 hover:text-white hover:border-blue-600 hover:shadow-[0_0_24px_rgba(37,99,235,0.4)] transition-all duration-300"
          >
            Ver Projeto ao Vivo
            <svg className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
            </svg>
          </a>
        </div>
      )}

      {/* Link para Próximo Projeto - Experiência Imersiva */}
      <div className={`reveal-section text-center py-20 md:py-40 px-4 border-t ${isDarkMode ? 'border-white/5' : 'border-slate-200'}`}>
        <p className="text-[10px] font-mono opacity-40 mb-6 md:mb-8 uppercase tracking-[0.5em]">Next Case Study</p>
        <a 
          href={`/project/${project.nextSlug}`} 
          className="group relative inline-block text-4xl sm:text-5xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter transition-transform hover:scale-105 break-words max-w-full"
        >
          <span className="relative z-10">{project.nextSlug?.replace(/-/g, " ")}</span>
          <div className="absolute bottom-2 left-0 w-0 h-2 bg-blue-600 group-hover:w-full transition-all duration-500 ease-in-out" />
        </a>
      </div>
    </section>
  );
}