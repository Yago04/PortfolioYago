// src/sections/Contact.jsx
import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Contact({ isDarkMode }) {
  const container = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1 } });

    tl.from(".contact-header", { y: 30, opacity: 0 })
      .from(".contact-giant-text", { y: 50, opacity: 0, stagger: 0.1 }, "-=0.6")
      .from(".contact-desc", { y: 20, opacity: 0 }, "-=0.8")
      .from(".form-group", { x: 30, opacity: 0, stagger: 0.1 }, "-=0.6")
      .from(".submit-btn", { y: 20, opacity: 0 }, "-=0.4");
  }, { scope: container });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Mensagem enviada com sucesso!");
  };

  return (
    <section 
      id="contact" 
      ref={container}
      className={`relative min-h-screen pt-20 pb-28 md:py-24 px-6 md:px-12 flex items-center transition-colors duration-700 font-sans ${isDarkMode ? 'bg-[#0f1115] text-white' : 'bg-slate-50 text-slate-900'}`}
    >
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
        
        {/* --- LADO ESQUERDO: Tipografia Gigante --- */}
        <div className="flex flex-col">
          <p className={`contact-header text-sm font-mono tracking-widest uppercase mb-4 md:mb-10 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Entrar em Contato!
          </p>
          
          <h2 className="contact-giant-text text-4xl sm:text-6xl md:text-[5rem] lg:text-[6.5rem] font-black uppercase leading-[0.95] md:leading-[0.9] tracking-tighter mb-2 text-blue-500">
            Bora marcar um café?
          </h2>
          {/* Usamos break-all para o email quebrar a linha certinho sem vazar a tela, igual na sua imagem */} 
          <p className={`contact-desc mt-6 md:mt-12 text-base sm:text-lg md:text-xl font-light leading-relaxed max-w-md transition-colors duration-500 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
          Entre em contato comigo para oportunidades em tempo integral, meio período ou freelance. Se preferir, fique à vontade para mandar uma mensagem — seja para trocar uma ideia ou até tomar um bom café em Brasília.          </p>
        </div>

        {/* --- LADO DIREITO: Formulário Estilo "Terminal/App" --- */}
        <div className="flex flex-col w-full">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
            
            {/* First & Last Name */}
            <div className="form-group flex flex-col gap-2">
              <label htmlFor="name" className={`text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                Primeiro & Último Nome
              </label>
              <input 
                type="text" 
                id="name" 
                placeholder="michael jackson"
                required
                className={`w-full p-4 rounded-sm border focus:outline-none transition-all duration-300 ${isDarkMode ? 'bg-[#0a0c10] border-blue-900/50 text-white focus:border-blue-500 placeholder:text-slate-700' : 'bg-white border-blue-200 text-slate-900 focus:border-blue-500 placeholder:text-slate-300 shadow-sm'}`}
              />
            </div>

            {/* Email Address */}
            <div className="form-group flex flex-col gap-2">
              <label htmlFor="email" className={`text-sm flex items-center gap-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                Email  <span className="text-blue-500 text-lg leading-none">*</span>
              </label>
              <input 
                type="email" 
                id="email" 
                placeholder="michaelbahia@gmail.com"
                required
                className={`w-full p-4 rounded-sm border focus:outline-none transition-all duration-300 ${isDarkMode ? 'bg-[#0a0c10] border-blue-900/50 text-white focus:border-blue-500 placeholder:text-slate-700' : 'bg-white border-blue-200 text-slate-900 focus:border-blue-500 placeholder:text-slate-300 shadow-sm'}`}
              />
            </div>

            {/* Phone Number */}
            <div className="form-group flex flex-col gap-2">
              <label htmlFor="phone" className={`text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                Telefone
              </label>
              <input 
                type="tel" 
                id="phone" 
                placeholder="(61) 99999-9999"
                className={`w-full p-4 rounded-sm border focus:outline-none transition-all duration-300 ${isDarkMode ? 'bg-[#0a0c10] border-blue-900/50 text-white focus:border-blue-500 placeholder:text-slate-700' : 'bg-white border-blue-200 text-slate-900 focus:border-blue-500 placeholder:text-slate-300 shadow-sm'}`}
              />
            </div>

            {/* Message */}
            <div className="form-group flex flex-col gap-2">
              <label htmlFor="message" className={`text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                Menssagem
                </label>
              <textarea 
                id="message" 
                rows="5"
                placeholder="gostei muito do seu portfólio, e que cara lindo da foto de cima bora marcar um café para conversar sobre oportunidades de trabalho?"
                className={`w-full p-4 rounded-sm border focus:outline-none resize-none transition-all duration-300 ${isDarkMode ? 'bg-[#0a0c10] border-blue-900/50 text-white focus:border-blue-500 placeholder:text-slate-700' : 'bg-white border-blue-200 text-slate-900 focus:border-blue-500 placeholder:text-slate-300 shadow-sm'}`}
              ></textarea>
            </div>

            {/* Botão de Enviar (Alinhado à direita no desktop, largura total no mobile) */}
            <div className="submit-btn flex justify-end mt-4">
              <button 
                type="submit" 
                className={`w-full sm:w-auto px-8 py-4 font-bold tracking-widest uppercase text-sm border-2 rounded-sm transition-all duration-300 ${isDarkMode ? 'border-blue-500 text-white hover:bg-blue-500 hover:text-white hover:shadow-[0_0_15px_rgba(37,99,235,0.4)]' : 'border-blue-600 text-blue-700 bg-transparent hover:bg-blue-600 hover:text-white'}`}
              >
                Enviar Mensagem
              </button>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
}