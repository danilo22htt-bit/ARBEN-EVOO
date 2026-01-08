
import React from 'react';
import { CaveModeSettings, RoutineItem } from '../types';

interface OverviewProps {
  settings: CaveModeSettings;
  routine: RoutineItem[];
}

export const Overview: React.FC<OverviewProps> = ({ settings, routine }) => {
  const completedTasks = routine.filter(t => t.completed).length;
  const progressPercent = Math.round((completedTasks / routine.length) * 100) || 0;
  const nextTask = routine.find(t => !t.completed);

  const getDaysRemaining = () => {
    if (!settings.endDate) return 0;
    const end = new Date(settings.endDate);
    const now = new Date();
    const diffTime = end.getTime() - now.getTime();
    // Retorna os dias arredondados para cima para manter a urgência
    return Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
  };

  const formatDateTime = (dateString: string | null) => {
    if (!dateString) return '--/-- 00:00';
    return new Date(dateString).toLocaleString('pt-BR', { 
      day: '2-digit', 
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const daysRemaining = getDaysRemaining();
  const daysPassed = settings.duration - daysRemaining;
  const timeProgress = settings.isActive 
    ? Math.round((daysPassed / settings.duration) * 100)
    : 0;

  const streak = settings.isActive ? Math.min(daysPassed + 1, settings.duration) : 0;

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000 pb-20">
      {/* HEADER E STATUS DO SISTEMA */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-zinc-900 pb-8">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <div className={`w-1.5 h-1.5 rounded-full ${settings.isActive ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)] animate-pulse' : 'bg-zinc-800'}`}></div>
            <span className="text-[9px] uppercase tracking-[0.4em] font-black text-zinc-500">System.Protocol.Arben_v3.2</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter italic">
            {settings.isActive ? 'CENTRAL DE EXECUÇÃO' : 'SISTEMA EM STANDBY'}
          </h2>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="bg-zinc-900/50 px-4 py-2 rounded-xl border border-zinc-800/50 flex flex-col items-end">
            <span className="text-[8px] text-zinc-600 uppercase font-bold tracking-widest">Resiliência</span>
            <span className="text-sm font-black text-white">{streak} DIAS</span>
          </div>
          <div className="bg-emerald-500/10 px-4 py-2 rounded-xl border border-emerald-500/20 flex flex-col items-end">
            <span className="text-[8px] text-emerald-500/70 uppercase font-bold tracking-widest">Status</span>
            <span className="text-sm font-black text-emerald-500">{settings.isActive ? 'ATIVO' : 'OFF'}</span>
          </div>
        </div>
      </div>

      {settings.isActive ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* PAINEL PRINCIPAL DE CONTAGEM REGRESSIVA (HUD) */}
          <div className="lg:col-span-12">
            <div className="bg-zinc-950 border border-zinc-900 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12 group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[100px] pointer-events-none"></div>
              
              <div className="relative z-10 text-center md:text-left">
                <span className="text-[10px] text-zinc-500 uppercase tracking-[0.4em] font-black block mb-2">Cronômetro de Missão</span>
                <div className="flex items-baseline justify-center md:justify-start">
                  <span className="text-8xl md:text-9xl font-black tracking-tighter tabular-nums leading-none">{daysRemaining}</span>
                  <span className="text-xl font-bold text-zinc-700 ml-4 italic">DIAS</span>
                </div>
                
                {/* TIMESTAMPS PRECISOS */}
                <div className="mt-8 grid grid-cols-2 gap-8 max-w-sm">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-zinc-700 rounded-full"></div>
                      <span className="text-[9px] text-zinc-500 uppercase font-black tracking-widest">Início do Ciclo</span>
                    </div>
                    <span className="text-sm font-mono text-zinc-400 block border-l border-zinc-900 pl-3">
                      {formatDateTime(settings.startDate)}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-emerald-500 rounded-full"></div>
                      <span className="text-[9px] text-zinc-600 uppercase font-black tracking-widest">Extração Final</span>
                    </div>
                    <span className="text-sm font-mono text-white block border-l border-emerald-900/30 pl-3">
                      {formatDateTime(settings.endDate)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 w-full md:w-80 space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] uppercase font-black tracking-widest">
                    <span className="text-zinc-500">Progresso Temporal</span>
                    <span className="text-white">{timeProgress}%</span>
                  </div>
                  <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden p-0.5">
                    <div className="h-full bg-white transition-all duration-1000" style={{ width: `${timeProgress}%` }}></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] uppercase font-black tracking-widest">
                    <span className="text-zinc-500">Execução Hoje</span>
                    <span className="text-emerald-500">{progressPercent}%</span>
                  </div>
                  <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden p-0.5">
                    <div className="h-full bg-emerald-500 transition-all duration-1000" style={{ width: `${progressPercent}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* OBJETIVOS DE ELITE (A TRÍADE) */}
          <div className="lg:col-span-7">
            <div className="bg-zinc-900/20 border border-zinc-900/60 p-10 rounded-[2.5rem] h-full">
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.5em] flex items-center">
                  <span className="w-8 h-px bg-zinc-800 mr-4"></span>
                  Objetivos de Elite
                </h3>
                <span className="text-[10px] font-mono text-zinc-700">ORDEM_001</span>
              </div>
              
              <div className="space-y-8">
                {settings.goals.map((goal, i) => (
                  <div key={i} className="flex items-center group/item">
                    <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center mr-6 border border-zinc-800 group-hover/item:border-zinc-500 transition-colors">
                      <span className="text-xs font-black text-zinc-700 group-hover/item:text-white">0{i+1}</span>
                    </div>
                    <p className="text-xl font-bold tracking-tight text-zinc-300 group-hover/item:text-white transition-colors flex-1">
                      {goal || 'Objetivo não definido'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* PRÓXIMA AÇÃO E MÉTRICAS RÁPIDAS */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 p-8 rounded-[2.5rem] relative overflow-hidden group hover:border-emerald-500/50 transition-all cursor-pointer">
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-emerald-500/10 blur-2xl group-hover:bg-emerald-500/20 transition-all"></div>
              <span className="text-[9px] text-zinc-500 uppercase font-black tracking-[0.3em] block mb-4">Próxima Ação</span>
              {nextTask ? (
                <div className="space-y-4">
                  <h4 className="text-2xl font-black tracking-tight leading-tight">{nextTask.task}</h4>
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-0.5 bg-zinc-800 rounded text-[10px] font-mono text-zinc-400">{nextTask.time}</span>
                    <span className="text-[10px] text-zinc-600 font-bold uppercase italic tracking-widest">Aguardando Execução</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-emerald-500 italic tracking-tighter">Missão Diária Concluída</h4>
                  <p className="text-xs text-zinc-600 font-medium">Todos os hábitos foram validados.</p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-zinc-900/30 border border-zinc-900 p-6 rounded-[2rem] flex flex-col justify-between aspect-square">
                <span className="text-[9px] text-zinc-600 uppercase font-black tracking-widest">Foco</span>
                <div>
                  <span className="text-3xl font-black block leading-none">{daysPassed}</span>
                  <span className="text-[10px] text-zinc-500 uppercase font-bold mt-1 block">Dias Conquistados</span>
                </div>
              </div>
              <div className="bg-zinc-900/30 border border-zinc-900 p-6 rounded-[2rem] flex flex-col justify-between aspect-square">
                <span className="text-[9px] text-zinc-600 uppercase font-black tracking-widest">Ritmo</span>
                <div>
                  <span className="text-3xl font-black block leading-none">{completedTasks}</span>
                  <span className="text-[10px] text-zinc-500 uppercase font-bold mt-1 block">Tarefas Hoje</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      ) : (
        /* ESTADO VAZIO (STANDBY) */
        <div className="py-24 px-12 border border-dashed border-zinc-900 bg-zinc-950/20 rounded-[4rem] text-center space-y-10">
           <div className="relative inline-block">
             <div className="w-20 h-20 bg-zinc-900 rounded-2xl mx-auto flex items-center justify-center border border-zinc-800">
               <svg className="w-8 h-8 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
               </svg>
             </div>
             <div className="absolute -top-2 -right-2 w-4 h-4 bg-zinc-800 rounded-full animate-ping"></div>
           </div>
           
           <div className="space-y-4">
             <h3 className="text-3xl font-black tracking-tighter italic">O SISTEMA AGUARDA COMANDOS</h3>
             <p className="text-zinc-600 max-w-sm mx-auto leading-relaxed text-sm font-medium">
               A evolução real exige o sacrifício do conforto. Configure seu Modo Caverna para iniciar o protocolo de alto desempenho.
             </p>
           </div>

           <div className="pt-4">
              <span className="inline-block px-8 py-3 bg-zinc-900/50 border border-zinc-800 rounded-full text-[9px] font-black uppercase tracking-[0.4em] text-zinc-500">
                Aguardando Início da Operação
              </span>
           </div>
        </div>
      )}

      {/* FOOTER MOTIVACIONAL ESTRATÉGICO */}
      <footer className="pt-20 flex flex-col items-center justify-center space-y-4 opacity-40">
        <div className="flex items-center space-x-6">
          <div className="h-px w-12 bg-zinc-900"></div>
          <p className="text-[9px] uppercase tracking-[1em] font-black text-white text-center ml-[1em]">
            EXCELÊNCIA É UM HÁBITO
          </p>
          <div className="h-px w-12 bg-zinc-900"></div>
        </div>
        <p className="text-[8px] text-zinc-700 font-mono">ARBEN EVOLUTION // OPERATIONAL UNIT // ALL SYSTEMS OPTIMIZED</p>
      </footer>
    </div>
  );
};
