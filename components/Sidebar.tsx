
import React from 'react';
import { ViewType } from '../types';

interface SidebarProps {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  const navItems = [
    { id: 'overview', label: 'Visão Geral', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' },
    { id: 'cave-mode', label: 'Modo Caverna', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
    { id: 'routine', label: 'Rotina', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
  ];

  return (
    <aside className="w-20 md:w-64 border-r border-zinc-900 bg-black flex flex-col h-full transition-all">
      <div className="p-6 mb-8">
        <h1 className="text-xl font-bold tracking-tighter hidden md:block">ARBEN <span className="text-zinc-500 font-light italic">EVOLUTION</span></h1>
        <div className="w-8 h-8 bg-white rounded-sm md:hidden mx-auto"></div>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id as ViewType)}
            className={`w-full flex items-center p-3 rounded-lg transition-all duration-200 group ${
              activeView === item.id 
                ? 'bg-zinc-900 text-white' 
                : 'text-zinc-500 hover:text-white hover:bg-zinc-900/50'
            }`}
          >
            <svg
              className={`w-6 h-6 shrink-0 ${activeView === item.id ? 'text-white' : 'text-zinc-600 group-hover:text-zinc-300'}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
            </svg>
            <span className="ml-4 font-medium hidden md:block">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 mt-auto">
        <div className="flex items-center space-x-3 text-zinc-600 md:px-2">
          <div className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center text-xs font-bold text-white">U</div>
          <span className="text-sm hidden md:block truncate">Usuário Arben</span>
        </div>
      </div>
    </aside>
  );
};
