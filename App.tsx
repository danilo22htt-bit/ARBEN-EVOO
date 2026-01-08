
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Overview } from './components/Overview';
import { CaveMode } from './components/CaveMode';
import { Routine } from './components/Routine';
import { ViewType, RoutineItem, CaveModeSettings } from './types';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('overview');
  const [caveSettings, setCaveSettings] = useState<CaveModeSettings>(() => {
    const saved = localStorage.getItem('arben_cave_settings');
    return saved ? JSON.parse(saved) : {
      duration: 30,
      startDate: null,
      endDate: null,
      isActive: false,
      goals: ['', '', ''],
      nonNegotiables: ['Treino Diário', 'Leitura (20 min)', 'Sem Redes Sociais']
    };
  });

  const [routine, setRoutine] = useState<RoutineItem[]>(() => {
    const saved = localStorage.getItem('arben_routine');
    return saved ? JSON.parse(saved) : [
      { id: '1', task: 'Meditação matinal', completed: false, time: '06:00' },
      { id: '2', task: 'Sessão de Foco #1', completed: false, time: '08:00' },
      { id: '3', task: 'Treino Intenso', completed: false, time: '17:00' },
    ];
  });

  useEffect(() => {
    localStorage.setItem('arben_cave_settings', JSON.stringify(caveSettings));
  }, [caveSettings]);

  useEffect(() => {
    localStorage.setItem('arben_routine', JSON.stringify(routine));
  }, [routine]);

  const renderView = () => {
    switch (activeView) {
      case 'overview':
        return <Overview settings={caveSettings} routine={routine} />;
      case 'cave-mode':
        return <CaveMode settings={caveSettings} setSettings={setCaveSettings} />;
      case 'routine':
        return <Routine routine={routine} setRoutine={setRoutine} />;
      default:
        return <Overview settings={caveSettings} routine={routine} />;
    }
  };

  return (
    <div className="flex h-screen bg-black text-white selection:bg-zinc-800">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 overflow-y-auto p-6 md:p-12 lg:p-16">
        <div className="max-w-4xl mx-auto animate-in fade-in duration-700">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
