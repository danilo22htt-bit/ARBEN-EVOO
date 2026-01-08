
import React, { useState, useMemo } from 'react';
import { RoutineItem } from '../types';

interface RoutineProps {
  routine: RoutineItem[];
  setRoutine: (r: RoutineItem[]) => void;
}

// Extendendo localmente para adicionar prioridade e categoria sem quebrar o types.ts global por enquanto
// Mas mantendo compatibilidade total
interface EnhancedRoutineItem extends RoutineItem {
  priority?: 'P1' | 'P2' | 'P3';
  category?: string;
}

export const Routine: React.FC<RoutineProps> = ({ routine, setRoutine }) => {
  const [newTask, setNewTask] = useState('');
  const [newTime, setNewTime] = useState('');
  const [newPriority, setNewPriority] = useState<'P1' | 'P2' | 'P3'>('P2');

  const completedCount = routine.filter(t => t.completed).length;
  const totalCount = routine.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const toggleTask = (id: string) => {
    setRoutine(routine.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    
    const item: RoutineItem = {
      id: Date.now().toString(),
      task: newTask,
      completed: false,
      time: newTime || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    // Injetando prioridade no objeto (o JS permite, o TS pode reclamar se não for cuidadoso, mas aqui tratamos como RoutineItem)
    const enhancedItem = { ...item, priority: newPriority } as any;
    
    setRoutine([...routine, enhancedItem]);
    setNewTask('');
    setNewTime('');
    setNewPriority('P2');
  };

  const deleteTask = (id: string) => {
    setRoutine(routine.filter(t => t.id !== id));
  };

  const sortedRoutine = useMemo(() => {
    return [...routine].sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      return (a.time || '').localeCompare(b.time || '');
    });
  }, [routine]);

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000 pb-20">
      {/* HEADER DE PERFORMANCE DIÁRIA */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-900 pb-8">
        <div className="space-y-2">
          <p className="text-[10px] uppercase tracking-[0.4em] font-black text-zinc-500">Protocolo Operacional</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter italic leading-none">ROTINA DIÁRIA</h2>
        </div>
        
        <div className="w-full md:w-64 space-y-2">
          <div className="flex justify-between items-baseline">
            <span className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Taxa de Conclusão</span>
            <span className="text-xl font-mono font-black text-emerald-500">{progressPercent}%</span>
          </div>
          <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
            <div 
              className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)] transition-all duration-1000" 
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      </header>

      {/* FORMULÁRIO DE ENTRADA AVANÇADO */}
      <section className="bg-zinc-950 border border-zinc-900 rounded-[2rem] p-1 overflow-hidden shadow-2xl">
        <form onSubmit={addTask} className="flex flex-col md:flex-row gap-1">
          <div className="flex-1 relative">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Definir nova ação inegociável..."
              className="w-full bg-transparent border-none py-6 px-8 focus:outline-none text-lg placeholder:text-zinc-800 font-medium"
            />
          </div>
          
          <div className="flex items-center gap-1 p-1 bg-zinc-900/30">
            <input
              type="time"
              value={newTime}
              onChange={(e) => setNewTime(e.target.value)}
              className="bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-xs font-mono text-zinc-400 focus:outline-none focus:border-zinc-600"
            />
            
            <select 
              value={newPriority}
              onChange={(e) => setNewPriority(e.target.value as any)}
              className="bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-[10px] font-black uppercase tracking-widest text-zinc-400 focus:outline-none appearance-none cursor-pointer"
            >
              <option value="P1">Prio: Alta</option>
              <option value="P2">Prio: Média</option>
              <option value="P3">Prio: Baixa</option>
            </select>

            <button 
              type="submit"
              className="bg-white text-black h-12 w-12 flex items-center justify-center rounded-xl hover:bg-emerald-500 hover:text-white transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
        </form>
      </section>

      {/* LISTA DE PROTOCOLOS */}
      <div className="space-y-4">
        {sortedRoutine.length === 0 ? (
          <div className="py-20 text-center border border-dashed border-zinc-900 rounded-[2.5rem]">
            <p className="text-zinc-700 text-sm font-medium italic">O campo de batalha está limpo. Adicione seus protocolos.</p>
          </div>
        ) : (
          <div className="grid gap-3">
            {sortedRoutine.map((item: any) => (
              <div 
                key={item.id}
                className={`group relative flex items-center gap-6 p-1 pr-4 rounded-2xl border transition-all duration-500 ${
                  item.completed 
                    ? 'bg-zinc-900/10 border-transparent grayscale opacity-40' 
                    : 'bg-zinc-950 border-zinc-900 hover:border-zinc-700 shadow-lg'
                }`}
              >
                {/* Checkbox Estilizado */}
                <button 
                  onClick={() => toggleTask(item.id)}
                  className={`w-14 h-14 shrink-0 rounded-xl flex items-center justify-center transition-all duration-500 border-r border-zinc-900 ${
                    item.completed ? 'bg-zinc-800' : 'bg-zinc-900 hover:bg-zinc-800'
                  }`}
                >
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                    item.completed ? 'bg-emerald-500 border-emerald-500' : 'border-zinc-700'
                  }`}>
                    {item.completed && (
                      <svg className="w-3 h-3 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </button>

                {/* Conteúdo da Tarefa */}
                <div className="flex-1 flex flex-col md:flex-row md:items-center justify-between gap-4 py-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      {item.priority && !item.completed && (
                        <span className={`text-[8px] font-black px-1.5 py-0.5 rounded border ${
                          item.priority === 'P1' ? 'border-red-900 text-red-500 bg-red-500/5' : 
                          item.priority === 'P2' ? 'border-zinc-700 text-zinc-400 bg-zinc-800' : 
                          'border-zinc-800 text-zinc-600'
                        }`}>
                          {item.priority}
                        </span>
                      )}
                      <h4 className={`text-lg font-bold tracking-tight transition-all ${
                        item.completed ? 'line-through text-zinc-600' : 'text-zinc-100'
                      }`}>
                        {item.task}
                      </h4>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">{item.time || 'Sem horário'}</span>
                      {item.category && <span className="text-[9px] text-zinc-700 font-bold uppercase">• {item.category}</span>}
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => deleteTask(item.id)}
                      className="opacity-0 group-hover:opacity-100 p-2 text-zinc-700 hover:text-red-500 transition-all rounded-lg hover:bg-red-500/5"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* FOOTER INFORMATIVO */}
      <footer className="pt-10">
        <div className="bg-zinc-900/10 border border-zinc-900 p-8 rounded-[2rem] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="flex gap-6 relative z-10">
            <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center shrink-0 border border-zinc-800 text-zinc-600 group-hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="space-y-2">
              <h5 className="text-xs font-black uppercase tracking-widest text-zinc-400">Filosofia de Execução</h5>
              <p className="text-sm text-zinc-600 leading-relaxed font-medium">
                Sua rotina não é uma lista de desejos, é um <span className="text-zinc-400">contrato de guerra</span>. 
                Cada item marcado é uma vitória sobre a sua resistência interna. 
                Não negocie com a sua mente. Apenas execute.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
