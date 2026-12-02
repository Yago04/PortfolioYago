// src/sections/Resume.jsx
import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

// Estilos de impressão injetados via JS para gerar um PDF limpo
const printStyles = `
  @media print {
    body * { visibility: hidden !important; }
    #resume-printable, #resume-printable * { visibility: visible !important; }
    #resume-printable {
      position: absolute !important;
      left: 0 !important;
      top: 0 !important;
      width: 100% !important;
      background: white !important;
      color: black !important;
      padding: 2rem !important;
      font-family: 'Inter', sans-serif !important;
    }
    .no-print { display: none !important; }
    .print-name { color: #2563eb !important; }
    .print-section-title { color: #6b7280 !important; border-bottom: 1px solid #e5e7eb; padding-bottom: 0.25rem; margin-bottom: 1rem; }
    .print-role { color: #2563eb !important; }
    h1, h2, h3, h4, p, li { color: black !important; }
  }
`;

export default function Resume({ isDarkMode }) {
  const container = useRef();

  // Injeta estilos de impressão no <head>
  useEffect(() => {
    const styleEl = document.createElement("style");
    styleEl.id = "resume-print-styles";
    styleEl.innerHTML = printStyles;
    document.head.appendChild(styleEl);
    return () => {
      const existing = document.getElementById("resume-print-styles");
      if (existing) existing.remove();
    };
  }, []);

  // Garante que a página abre no topo
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.8 } });

    tl.from(".back-btn", { x: -20, opacity: 0 })
      .from(".resume-box", { y: 30, opacity: 0 }, "-=0.4")
      .from(".resume-header", { y: 20, opacity: 0 }, "-=0.2")
      .from(".resume-section", { y: 20, opacity: 0, stagger: 0.15 }, "-=0.4")
      .from(".download-btn", { y: 20, opacity: 0 }, "-=0.4");
  }, { scope: container });

  return (
    <section
      ref={container}
      className={`min-h-screen py-8 px-4 sm:px-6 md:py-12 md:px-12 flex flex-col items-center transition-colors duration-700 font-sans ${isDarkMode ? 'bg-[#0f1115] text-white' : 'bg-slate-50 text-slate-900'}`}
    >
      <div className="max-w-4xl w-full">

        {/* BOTÃO VOLTAR */}
        <button
          onClick={() => window.history.back()}
          className="back-btn no-print flex items-center gap-2 font-bold text-blue-500 hover:text-blue-400 hover:-translate-x-2 transition-all mb-6 md:mb-8"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          Back
        </button>

        {/* CAIXA DO CURRÍCULO */}
        <div
          id="resume-printable"
          className={`resume-box relative border-2 p-5 sm:p-8 md:p-14 transition-colors duration-500 ${isDarkMode ? 'border-blue-600 bg-[#0a101f] shadow-[0_0_30px_rgba(37,99,235,0.15)]' : 'border-blue-500 bg-white shadow-xl'}`}
        >

          {/* HEADER DO CURRÍCULO */}
          <div className="resume-header flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 md:mb-12">
            <div>
              <h1 className="print-name text-3xl sm:text-4xl md:text-6xl font-black tracking-tighter text-blue-500 leading-none">
                Yago Ribeiro de Oliveira
              </h1>
              <p className={`mt-2 font-mono text-xs sm:text-sm tracking-widest uppercase ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Desenvolvedor Full Stack Júnior
              </p>
            </div>

            <div className={`text-sm md:text-right space-y-1 break-words max-w-full ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              <p>Brasília, DF</p>
              <p>(61) 99694-5181</p>
              <p>yagooliveiradev@gmail.com</p>
              <p>
                <a
                  href="https://www.linkedin.com/in/yagooliveira04"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-500 transition-colors"
                >
                  linkedin.com/in/yagooliveira04
                </a>
              </p>
              <p>
                <a
                  href="https://github.com/Yago04"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-500 transition-colors"
                >
                  github.com/Yago04
                </a>
              </p>
            </div>
          </div>

          {/* RESUMO PROFISSIONAL */}
          <div className="resume-section mb-12">
            <h3 className={`print-section-title text-sm font-mono tracking-widest uppercase mb-4 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Resumo Profissional
            </h3>
            <p className={`leading-relaxed text-base md:text-lg ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              Bacharel em Engenharia de Software com experiência em aplicações web com PHP, Laravel, JavaScript, React e MySQL. Desenvolveu ferramentas internas para a BB Seguros e entregou projetos sob demanda de e-commerce e sites institucionais.
            </p>
          </div>

          {/* EXPERIÊNCIA PROFISSIONAL */}
          <div className="resume-section mb-12">
            <h3 className={`print-section-title text-sm font-mono tracking-widest uppercase mb-6 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Experiência Profissional
            </h3>

            <div className="space-y-10">

              {/* Experiência 1 */}
              <div>
                <div className="flex flex-col md:flex-row justify-between md:items-end mb-2">
                  <div>
                    <h4 className="print-role text-xl font-bold text-blue-500">Desenvolvedor Full Stack</h4>
                    <p className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>Ae Studio</p>
                  </div>
                  <span className={`text-sm italic ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Contrato por projeto | jan. 2025</span>
                </div>
                <ul className={`list-disc ml-4 space-y-2 text-sm leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  <li>Desenvolvi um site responsivo para um escritório de arquitetura com React, Tailwind CSS e PHP.</li>
                  <li>Implementei a galeria de projetos, o blog e o formulário de contato e apliquei técnicas básicas de SEO.</li>
                </ul>
              </div>

              {/* Experiência 2 */}
              <div>
                <div className="flex flex-col md:flex-row justify-between md:items-end mb-2">
                  <div>
                    <h4 className="print-role text-xl font-bold text-blue-500">Desenvolvedor Full Stack</h4>
                    <p className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>Edytudo</p>
                  </div>
                  <span className={`text-sm italic ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Contrato por projeto | dez. 2024</span>
                </div>
                <ul className={`list-disc ml-4 space-y-2 text-sm leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  <li>Desenvolvi um e-commerce de roupas com WordPress, PHP e Bootstrap.</li>
                  <li>Integrei meios de pagamento e implementei carrinho de compras, filtros por categoria, autenticação de usuários e painel administrativo para produtos e estoque.</li>
                </ul>
              </div>

              {/* Experiência 3 */}
              <div>
                <div className="flex flex-col md:flex-row justify-between md:items-end mb-2">
                  <div>
                    <h4 className="print-role text-xl font-bold text-blue-500">Estagiário de Programação</h4>
                    <p className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>Banco do Brasil Seguridade</p>
                  </div>
                  <span className={`text-sm italic ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Brasília, DF | jun. 2022 – jun. 2024</span>
                </div>
                <ul className={`list-disc ml-4 space-y-2 text-sm leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  <li>Migrei formulários de Excel para aplicações da intranet da BB Seguros, com armazenamento das respostas em MySQL. Desenvolvi páginas e funcionalidades com PHP, Laravel, JavaScript e React.</li>
                  <li>Criei roteiros de teste e documentação para aplicações internas. Participei do planejamento e das revisões de sprint com a equipe Scrum.</li>
                </ul>
              </div>

              {/* Experiência 4 */}
              <div>
                <div className="flex flex-col md:flex-row justify-between md:items-end mb-2">
                  <div>
                    <h4 className="print-role text-xl font-bold text-blue-500">Estagiário de Desenvolvimento de Infraestrutura</h4>
                    <p className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>Niiw</p>
                  </div>
                  <span className={`text-sm italic ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Florianópolis, SC | mar. 2023 – jun. 2023</span>
                </div>
                <ul className={`list-disc ml-4 space-y-2 text-sm leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  <li>Configurei servidores locais e em nuvem e implementei uma esteira de CI/CD para automatizar build, testes e deploy.</li>
                  <li>Mantive contêineres Docker, organizei serviços com Docker Compose e documentei os ambientes.</li>
                </ul>
              </div>

            </div>
          </div>

          {/* FORMAÇÃO ACADÊMICA */}
          <div className="resume-section mb-12">
            <h3 className={`print-section-title text-sm font-mono tracking-widest uppercase mb-4 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Formação Acadêmica
            </h3>
            <div>
              <h4 className="print-role text-xl font-bold text-blue-500">Bacharelado em Engenharia de Software</h4>
              <p className={`font-bold mt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Universidade Católica de Brasília (UCB)</p>
            </div>
          </div>

          {/* COMPETÊNCIAS TÉCNICAS */}
          <div className="resume-section">
            <h3 className={`print-section-title text-sm font-mono tracking-widest uppercase mb-4 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Competências Técnicas
            </h3>
            <div className={`space-y-1.5 leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              <p><strong className={isDarkMode ? 'text-white' : 'text-black'}>Desenvolvimento web:</strong> JavaScript, PHP, Laravel, React.js, HTML, CSS, Tailwind CSS e Bootstrap.</p>
              <p><strong className={isDarkMode ? 'text-white' : 'text-black'}>Bancos de dados:</strong> MySQL e PostgreSQL.</p>
              <p><strong className={isDarkMode ? 'text-white' : 'text-black'}>Infraestrutura e testes:</strong> Docker, Docker Compose, CI/CD, Postman e Selenium.</p>
              <p><strong className={isDarkMode ? 'text-white' : 'text-black'}>Metodologias:</strong> Scrum e Kanban.</p>
              <p><strong className={isDarkMode ? 'text-white' : 'text-black'}>Idioma:</strong> Inglês básico (A1).</p>
            </div>
          </div>

        </div>

        {/* BOTÃO DE DOWNLOAD PDF */}
        <div className="download-btn no-print flex justify-center mt-8 md:mt-12">
          <a
            href="/Curriculo_Yago_Full_Stack.pdf"
            download="Curriculo_Yago_Full_Stack.pdf"
            className={`group w-full sm:w-auto justify-center flex items-center gap-4 px-8 py-4 border-2 font-bold tracking-widest uppercase text-sm transition-all duration-300 ${isDarkMode ? 'border-blue-500 text-blue-100 hover:bg-blue-600 hover:text-white hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]' : 'border-blue-600 text-blue-700 bg-transparent hover:bg-blue-600 hover:text-white'}`}
          >
            Download PDF
            <svg className="w-5 h-5 group-hover:translate-y-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
          </a>
        </div>

      </div>
    </section>
  );
}