
import React from 'react';
import { CaveModeSettings } from '../types';

interface CaveModeProps {
  settings: CaveModeSettings;
  setSettings: (s: CaveModeSettings) => void;
}

export const CaveMode: React.FC<CaveModeProps> = ({ settings, setSettings }) => {
  const toggleCaveMode = () => {
    if (!settings.isActive) {
      // Validar se os 3 objetivos estão preenchidos
      if (settings.goals.some(g => !g.trim())) {
        alert("Defina seus 3 objetivos principais antes de iniciar a jornada.");
        return;
      }
      const start = new Date();
      const end = new Date();
      end.setDate(start.getDate() + settings.duration);
      
      setSettings({
        ...settings,
        isActive: true,
        startDate: start.toISOString(),
        endDate: end.toISOString(),
      });
    } else {
      if (confirm("Tem certeza que deseja quebrar o Modo Caverna? A evolução requer consistência.")) {
        setSettings({
          ...settings,
          isActive: false,
          startDate: null,
          endDate: null,
        });
      }
    }
  };

  const handleGoalChange = (index: number, value: string) => {
    const newGoals = [...settings.goals] as [string, string, string];
    newGoals[index] = value;
    setSettings({ ...settings, goals: newGoals });
  };

  return (
    <div className="space-y-12 pb-20">
      <header>
        <p className="text-zinc-500 uppercase tracking-[0.2em] text-xs font-semibold mb-2">Protocolo de Isolamento</p>
        <h2 className="text-4xl font-bold tracking-tight">O Modo Caverna</h2>
        <p className="text-zinc-400 mt-4 leading-relaxed max-w-2xl">
          Nesta fase, você elimina o ruído. Defina três objetivos inegociáveis. 
          Nada mais importa até que o prazo expire.
        </p>
      </header>

      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold">1. Suas 3 Batalhas Principais</h3>
          <span className="text-xs text-zinc-500 uppercase font-mono">Foco Máximo Habilitado</span>
        </div>
        
        <div className="space-y-4">
          {settings.goals.map((goal, idx) => (
            <div key={idx} className="relative group">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-700 font-mono font-bold group-focus-within:text-white transition-colors">
                0{idx + 1}
              </span>
              <input
                type="text"
                disabled={settings.isActive}
                value={goal}
                onChange={(e) => handleGoalChange(idx, e.target.value)}
                placeholder="Ex: Lançar o produto X, Perder 5kg, Aprender React..."
                className={`w-full bg-zinc-900/30 border border-zinc-900 rounded-2xl py-6 pl-16 pr-8 focus:outline-none focus:border-zinc-700 transition-all text-lg placeholder:text-zinc-800 ${
                  settings.isActive ? 'opacity-60 cursor-not-allowed' : ''
                }`}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h3 className="text-xl font-bold">2. Período de Confinamento</h3>
        <div className="grid grid-cols-3 gap-4">
          {[30, 60, 90].map((days) => (
            <button
              key={days}
              disabled={settings.isActive}
              onClick={() => setSettings({ ...settings, duration: days })}
              className={`p-6 rounded-2xl border transition-all duration-300 text-center ${
                settings.duration === days 
                  ? 'border-white bg-zinc-900' 
                  : 'border-zinc-900 bg-zinc-900/10 hover:border-zinc-800'
              } ${settings.isActive && settings.duration !== days ? 'opacity-30' : ''}`}
            >
              <span className="block text-3xl font-bold mb-1">{days}</span>
              <span className="text-xs uppercase tracking-widest text-zinc-500 font-semibold">Dias</span>
            </button>
          ))}
        </div>
      </section>

      <section className="pt-12 border-t border-zinc-900/50 flex flex-col items-center">
        <button
          onClick={toggleCaveMode}
          className={`px-16 py-6 rounded-full text-xl font-bold transition-all transform active:scale-95 duration-500 tracking-tight ${
            settings.isActive 
              ? 'bg-zinc-900 text-zinc-500 border border-zinc-800 hover:text-white hover:border-red-900' 
              : 'bg-white text-black hover:bg-zinc-200 shadow-[0_0_50px_rgba(255,255,255,0.1)]'
          }`}
        >
          {settings.isActive ? 'QUEBRAR PROTOCOLO' : 'SELAR A CAVERNA'}
        </button>
        <p className="mt-6 text-zinc-600 text-sm max-w-xs text-center leading-relaxed">
          {settings.isActive 
            ? "O tempo está correndo. Honre sua palavra." 
            : "Ao iniciar, seu foco será travado nos objetivos acima."}
        </p>
      </section>
    </div>
  );
};
