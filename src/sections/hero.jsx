// src/sections/Hero.jsx
import React, { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "../styles/index.css"; 
import foto01 from "../assets/imgs/YagoPhoto.jpeg";
import foto02 from "../assets/imgs/Foto.webp";

// A CHAVE ABRE AQUI, MAS SÓ FECHA NO FINAL DO ARQUIVO!
export default function Hero({ isDarkMode }) {
  
  // DECLARAÇÃO DOS ESTADOS E REFs (Tudo isso tem que ficar dentro do Hero)
  const [isActivated, setIsActivated] = useState(false);
  const container = useRef();
  const imageRef = useRef();

  // FUNÇÃO DE ATIVAÇÃO
  const toggleActivation = () => {
    setIsActivated(!isActivated);
  };

  // ANIMAÇÕES GSAP
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out", duration: 1.2 } });

    tl.from(".name-line", { y: 100, opacity: 0, stagger: 0.2 }, "-=0.5")
      .from(".fade-up", { y: 20, opacity: 0, stagger: 0.1 }, "-=0.8")
      // CORREÇÃO AQUI: Agora animamos a referência direta da imagem, sem falhas!
      .from(imageRef.current, { scale: 0.85, opacity: 0, duration: 1.5 }, "-=1")
      .from(".side-nav", { x: 50, opacity: 0, duration: 1 }, "-=1"); 

    gsap.to(".hover-arrow", { y: -5, repeat: -1, yoyo: true, duration: 0.8, ease: "sine.inOut" });
  }, { scope: container });

  // FUNÇÕES DE MOUSE (Efeito 3D)
  const handleMouseMove = (e) => {
    if (!imageRef.current) return;
    const { left, top, width, height } = imageRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / 30; 
    const y = (e.clientY - top - height / 2) / 30;

    gsap.to(imageRef.current, { rotationY: x, rotationX: -y, ease: "power2.out", transformPerspective: 1000 });
  };

  const handleMouseLeave = () => {
    gsap.to(imageRef.current, { rotationY: 0, rotationX: 0, ease: "power3.out", duration: 0.5 });
  };

  // O RETURN (O que vai aparecer na tela)
  return (
    <section id="hero" ref={container} className={`relative min-h-screen transition-colors duration-700 flex items-center justify-center px-6 pt-12 pb-24 md:p-12 overflow-hidden font-sans ${isDarkMode ? 'bg-[#0f1115] text-white' : 'bg-slate-100 text-slate-900'}`}>
      
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center relative z-10">
        
        {/* --- LADO ESQUERDO: TEXTO PRINCIPAL --- */}
        <div className="flex flex-col justify-center">
          <div onClick={toggleActivation} className="cursor-pointer group select-none relative z-20">
            <h1 className={`name-line text-pattern ${isActivated ? 'activated' : ''} text-5xl sm:text-7xl md:text-[5rem] lg:text-[7.5rem] xl:text-[9.5rem] font-black tracking-tighter leading-[0.85] uppercase transition-colors duration-500 ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>YAGO</h1>
            <h1 className={`name-line text-pattern ${isActivated ? 'activated' : ''} text-5xl sm:text-7xl md:text-[5rem] lg:text-[7.5rem] xl:text-[9.5rem] font-black tracking-tighter leading-[0.85] uppercase mt-[-0.5vw] md:mt-[-1vw] transition-colors duration-500 ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>RIBEIRO</h1>
          </div>
          
          <div className={`fade-up flex items-center gap-1.5 mt-2.5 font-mono text-xs sm:text-sm ${isDarkMode ? 'text-[#388ba8]' : 'text-blue-600'}`}>
            <span onClick={toggleActivation} className="cursor-pointer hover:underline transition-all">{isActivated ? "Click to reset" : "Click to activate pattern"}</span>
            <span className="hover-arrow">↗</span>
          </div>

          <ul className={`fade-up mt-8 md:mt-14 space-y-4 text-sm md:text-base font-bold tracking-wide uppercase ${isDarkMode ? 'text-blue-500' : 'text-blue-700'}`}>
            <li>Engenheiro de Software</li>

          </ul>
        </div>

        {/* --- LADO DIREITO: IMAGEM --- */}
        <div className="flex flex-col items-center">
          
          <div 
            ref={imageRef} 
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`w-full max-w-md md:max-w-lg aspect-square rounded-3xl overflow-hidden shadow-2xl cursor-pointer relative group border transition-colors duration-500 ${isDarkMode ? 'bg-[#1f2937] border-white/5 hover:border-blue-500/30' : 'bg-slate-300 border-black/5 hover:border-blue-500/50'}`}
          >
          
            {/* IMAGEM DE TRÁS (Que aparece no hover) */}
            <img 
              src={foto02}
              alt="Perfil Hover" 
              className="absolute inset-0 w-full h-full object-cover z-0 scale-105 group-hover:scale-100 transition-transform duration-700"
            />

            {/* IMAGEM DA FRENTE (Normal) - Ela some no hover para revelar a de trás */}
            <img 
              src={foto01} 
              alt="Perfil Normal" 
              className="absolute inset-0 w-full h-full object-cover z-10 transition-opacity duration-700 ease-in-out opacity-100 group-hover:opacity-0 filter grayscale-[20%]"
            />
          </div>

          <div className="fade-up w-full max-w-md md:max-w-lg mt-6 md:mt-8 flex flex-wrap justify-between items-end gap-4 px-2">
            <div className="flex flex-col gap-1.5">
              <a href="/resume" className={`text-sm hover:underline underline-offset-4 transition-colors ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Meu Curriculo(PDF)</a>
            </div>
            
            <div className={`flex gap-5 transition-colors ${isDarkMode ? 'text-slate-500 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>
               <a href="https://github.com/Yago04" className="hover:scale-110 transition-all duration-300"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg></a>
               <a href="https://www.linkedin.com/in/yagooliveira04/" className="hover:text-[#0077b5] hover:scale-110 transition-all duration-500"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg></a>
               <a href="mailto:yagooliveiradev@gmail.com?subject=Contato%20via%20Portfólio"   className="hover:text-[#EA4335] hover:scale-110 transition-all duration-500"title="Enviar E-mail"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"> <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>  <polyline points="22,6 12,13 2,6"></polyline></svg></a>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
} // <-- A CHAVE DA FUNÇÃO HERO SÓ FECHA AQUI!