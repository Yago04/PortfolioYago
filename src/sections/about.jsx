// src/sections/About.jsx
import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

// CORREÇÃO: Recebe { isDarkMode } entre chaves!
export default function About({ isDarkMode }) {
  const container = useRef();

  useGSAP(() => {
    // Animação de entrada suave
    gsap.from(".about-fade", {
      y: 40,
      opacity: 0,
      stagger: 0.15,
      duration: 1.2,
      ease: "power3.out",
    });
  }, { scope: container });

  return (
    <section 
      ref={container} 
      id="about" // ID para navegação
      className={`relative min-h-screen flex items-center justify-center px-6 py-16 pb-24 md:p-12 overflow-x-clip transition-colors duration-700 font-sans ${isDarkMode ? 'bg-[#0f1115] text-white' : 'bg-slate-50 text-slate-900'}`}
    >
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 lg:gap-16 items-start">
        
        {/* --- LADO ESQUERDO: Título e Vídeo do YouTube (Asimétrico) --- */}
        <div className="md:sticky md:top-12 flex flex-col gap-6 md:gap-8">
          
          <div className="about-fade">
            <h2 className={`text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none transition-colors duration-500 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Sobre<br/>Mim .
            </h2>
            <div className="mt-4 flex items-center gap-4">
              <div className={`h-[1px] w-12 shrink-0 transition-colors duration-500 ${isDarkMode ? 'bg-[#1D546D]' : 'bg-blue-600'}`}></div>
              <span className={`font-mono text-xs sm:text-sm tracking-widest uppercase transition-colors duration-500 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Se sua curiosidade bater aperta o play
              </span>
            </div>
          </div>

          {/* Container do Vídeo do YouTube */}
          <div className={`about-fade w-full aspect-video rounded-3xl overflow-hidden shadow-2xl border transition-all duration-500 group relative ${isDarkMode ? 'border-white/10 bg-[#1f2937] shadow-black/50 hover:border-blue-500/30' : 'border-slate-300 bg-slate-200 hover:border-blue-500/30'}`}>
            
            {/* SUBSTITUA O LINK DO SRC PELO LINK "EMBED" DO SEU VÍDEO DO YOUTUBE */}
            <iframe 
              className="w-full h-full grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?si=exemplo" 
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              allowFullScreen
            ></iframe>
            
            {/* Brilho neon sutil no Dark Mode no hover */}
            {isDarkMode && (
              <div className="absolute -inset-1 bg-linear-to-r from-cyan-500/0 via-blue-500/10 to-purple-500/0 blur-lg pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            )}
          </div>

        </div>

        {/* --- LADO DIREITO: Biografia e Skills --- */}
        <div className="flex flex-col gap-8 md:gap-10 mt-4 md:mt-0">
  
  <div className="about-fade space-y-5 md:space-y-6">
    <h3 className="text-2xl md:text-3xl font-bold tracking-tight">
    Código é como piada — se você precisa explicar, é porque tá ruim. <span className={isDarkMode ? 'text-blue-400' : 'text-blue-600'}></span>
    </h3>
    
    <p className={`text-base md:text-lg leading-relaxed font-light transition-colors duration-500 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
      Tenho 23 anos e sou Engenheiro de Software — na prática, o cara que pega ideia bagunçada, requisito confuso e prazo curto e transforma em sistema que funciona de verdade (e sem drama). Formado pela <strong className={isDarkMode ? 'text-white' : 'text-slate-900'}>Universidade Católica de Brasília</strong>, não me contento com “só funcionar”: eu estruturo, organizo e penso no que isso vai virar daqui a 6 meses.
    </p>

    <p className={`text-base md:text-lg leading-relaxed font-light transition-colors duration-500 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
      Trabalho com JavaScript (React e Node.js), criando aplicações rápidas, escaláveis e bem resolvidas — sem maquiagem de frontend pra esconder problema no backend. Já liderei projetos como a <span className="italic font-medium">Binacle.sh</span> e a <span className="italic font-medium">Sway</span>, sempre focando em performance, clareza e evolução contínua. No fim, eu escrevo código, resolvo problema e ainda tento não transformar a cozinha em um ambiente de testes.
    </p>
  </div>

          {/* Grid de Experiência/Skills */}
          <div className={`about-fade grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 pt-8 border-t transition-colors duration-500 ${isDarkMode ? 'border-white/10' : 'border-slate-300'}`}>
            <div>
              <h4 className={`text-xs font-mono uppercase tracking-widest mb-4 transition-colors duration-500 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>// FRONTEND</h4>
              <ul className={`space-y-2 font-medium transition-colors duration-500 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>
                <li>React / Vite</li>
                <li>Bootstrap / Tailwind CSS </li>
                <li>Nextjs</li>
                <li>UI / UX Design</li>
                <li>GSAP / Animações</li>
                <li>Web Performance</li>
              </ul>
            </div>
            <div>
              <h4 className={`text-xs font-mono uppercase tracking-widest mb-4 transition-colors duration-500 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>// Backend</h4>
              <ul className={`space-y-2 font-medium transition-colors duration-500 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>
                <li>php/ laravel </li>
                <li>Javascript</li>
                <li>Node.js</li>
                <li>Express</li>
                <li>MongoDB / MySQL</li>
                <li>Git Actions</li>

              </ul>
            </div>
            <div>
              <h4 className={`text-xs font-mono uppercase tracking-widest mb-4 transition-colors duration-500 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>// Infra/ferramentas</h4>
              <ul className={`space-y-2 font-medium transition-colors duration-500 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>
                <li>CI/CD</li>
                <li>AWS </li>
                <li>Git flow </li>
                <li>Docker</li>
                <li>figma</li>
                <li>Postman</li>

              </ul>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}