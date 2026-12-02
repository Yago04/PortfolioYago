// src/components/FloatingNav.jsx
import React from "react";

export default function FloatingNav({ isDarkMode, toggleTheme }) {
  const navItems = [
    { name: "SYSTEM", href: "#hero", icon: "monitor" },
    { name: "ABOUT", href: "#about" },
    { name: "PROJECTS", href: "#projects" },
    { name: "CONTACT", href: "#contact" },
  ];

  return (
    <nav className={`fixed bottom-4 left-1/2 -translate-x-1/2 md:bottom-auto md:left-auto md:translate-x-0 md:right-8 md:top-1/2 md:-translate-y-1/2 flex flex-row md:flex-col items-center gap-5 md:gap-7 py-3 px-5 md:py-8 md:px-3 rounded-full border shadow-xl z-50 backdrop-blur-xl transition-all duration-500 ${isDarkMode ? 'bg-[#0a1520]/80 border-white/5' : 'bg-white/90 border-slate-200'}`}>
      
      {/* Toggle Theme */}
      <div className="group relative flex items-center justify-center cursor-pointer p-1" onClick={toggleTheme}>
        <span className={`hidden md:block absolute right-12 px-3 py-1.5 rounded-md text-xs font-bold font-mono uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none ${isDarkMode ? 'bg-[#1e293b] text-blue-400' : 'bg-slate-800 text-white'}`}>
          {isDarkMode ? 'Light Mode' : 'Dark Mode'}
        </span>
        {isDarkMode ? (
          <svg className="text-yellow-400" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
        ) : (
          <svg className="text-slate-700" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
        )}
      </div>

      <div className={`w-[1px] h-4 md:w-4 md:h-[1px] ${isDarkMode ? 'bg-white/10' : 'bg-slate-300'}`}></div>

      {/* Mapeamento dos Itens de Navegação */}
      {navItems.map((item, index) => (
        <a key={index} href={item.href} aria-label={item.name} className="group relative flex items-center justify-center p-1 md:p-0">
          <span className={`hidden md:block absolute right-12 px-3 py-1.5 rounded-md text-xs font-bold font-mono uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none ${isDarkMode ? 'bg-[#1e293b] text-blue-400' : 'bg-slate-800 text-white'}`}>
            {item.name}
          </span>
          
          {item.icon === "monitor" ? (
            <svg className="text-blue-500" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
          ) : (
            <div className={`rounded-full transition-all duration-300 ${index === 1 ? 'w-3 h-3 bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.8)]' : `w-2.5 h-2.5 ${isDarkMode ? 'bg-slate-600 hover:bg-slate-400' : 'bg-slate-300 hover:bg-slate-500'}`}`}></div>
          )}
        </a>
      ))}
    </nav>
  );
}