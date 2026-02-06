
import React, { useState, useEffect, useRef } from 'react';
import { useGameLogic } from './hooks/useGameLogic';
import { GameView, GameItem, Objective } from './types';
import { UI_STRINGS, GRID_SIZE, ITEM_DATA, BUTTON_UPGRADES } from './constants';

const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); onComplete(); return 100; }
        return p + 2;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-indigo-600 z-[10000] flex flex-col items-center justify-center p-8">
      <div className="text-white text-4xl font-black mb-8 animate-bounce">🏙️ Merge City</div>
      <div className="w-full max-w-xs h-3 bg-indigo-400 rounded-full overflow-hidden shadow-inner">
        <div className="h-full bg-white transition-all duration-300" style={{ width: `${progress}%` }}></div>
      </div>
      <div className="mt-4 text-indigo-100 font-bold tracking-widest">{progress}%</div>
    </div>
  );
};

const OrientationGuard: React.FC = () => (
  <div className="fixed inset-0 bg-indigo-900 flex flex-col items-center justify-center text-white p-8 text-center z-[9999] lg:hidden portrait:hidden">
    <div className="text-8xl mb-6 animate-pulse">📱</div>
    <h2 className="text-3xl font-black mb-2">{UI_STRINGS.rotate}</h2>
    <p className="text-indigo-300">Игра поддерживает только портретный режим</p>
  </div>
);

const TutorialOverlay: React.FC<{ step: number, onNext: () => void }> = ({ step, onNext }) => {
  const messages = [
    UI_STRINGS.tutorialMerge,
    UI_STRINGS.tutorialCitizens,
    UI_STRINGS.tutorialGems,
    UI_STRINGS.tutorialUpgrades
  ];
  if (step < 1 || step > 4) return null;
  return (
    <div className="fixed inset-0 z-[200] bg-black/40 backdrop-blur-sm pointer-events-none flex flex-col items-center justify-center p-8">
       <div className="bg-white p-6 rounded-3xl shadow-2xl pointer-events-auto border-4 border-indigo-500 max-w-sm animate-pop text-center">
         <div className="text-indigo-600 font-black mb-2 uppercase tracking-tighter">Совет {step}/4</div>
         <p className="text-gray-800 font-bold mb-6">{messages[step-1]}</p>
         <button onClick={onNext} className="w-full bg-indigo-600 text-white py-3 rounded-2xl font-black shadow-lg">Понятно!</button>
       </div>
    </div>
  );
};

// Added ObjectiveNotification component to fix missing name error
const ObjectiveNotification: React.FC<{ obj: Objective, onClose: () => void }> = ({ obj, onClose }) => (
  <div className="fixed inset-0 z-[1100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-8 animate-fade-in">
    <div className="bg-white rounded-[48px] w-full max-w-sm p-10 flex flex-col items-center text-center shadow-2xl animate-pop relative border-8 border-emerald-400">
      <div className="absolute -top-12 w-24 h-24 bg-white rounded-full flex items-center justify-center text-5xl shadow-xl border-4 border-emerald-400">🎯</div>
      <div className="text-emerald-600 font-black text-sm mb-6 uppercase tracking-widest">{UI_STRINGS.objectiveComplete}</div>
      <h2 className="text-3xl font-black mb-4 text-gray-800">{obj.title}</h2>
      
      <div className="w-full bg-gray-50 p-6 rounded-[32px] flex flex-col gap-2 mb-10 border border-gray-100 shadow-sm">
         <div className="text-[10px] font-black text-gray-400 uppercase mb-1">{UI_STRINGS.reward}</div>
         <div className="flex justify-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-2xl">💰</span>
              <span className="font-black text-amber-700 text-xl">{obj.rewardCoins}</span>
            </div>
            {obj.rewardGems > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-2xl">💎</span>
                <span className="font-black text-blue-700 text-xl">{obj.rewardGems}</span>
              </div>
            )}
         </div>
      </div>
      
      <button onClick={onClose} className="w-full bg-emerald-600 text-white py-5 rounded-[28px] font-black text-xl shadow-xl active:scale-95 border-b-8 border-emerald-800 transition-all">
        {UI_STRINGS.ok}
      </button>
    </div>
  </div>
);

const Header: React.FC<{ coins: number, gems: number, income: number, citizens: number, isPulse: boolean, onSettings: () => void, onCollection: () => void }> = ({ coins, gems, income, citizens, isPulse, onSettings, onCollection }) => (
  <div className="bg-white/95 backdrop-blur-md border-b-2 border-indigo-50 z-50 p-4 shadow-sm">
    <div className="flex justify-between items-center mb-2">
      <div className="flex gap-2">
        <div className={`bg-amber-50 px-3 py-1.5 rounded-2xl border-2 border-amber-100 flex items-center shadow-sm transition-transform duration-150 ${isPulse ? 'scale-110' : ''}`}>
          <span className="mr-1.5">💰</span>
          <span className="font-black text-amber-700 text-sm tabular-nums">{Math.floor(coins).toLocaleString()}</span>
        </div>
        <div className="bg-blue-50 px-3 py-1.5 rounded-2xl border-2 border-blue-100 flex items-center shadow-sm">
          <span className="mr-1.5 animate-bounce-subtle">💎</span>
          <span className="font-black text-blue-700 text-sm">{gems}</span>
        </div>
      </div>
      <div className="flex gap-2">
        <button onClick={onCollection} className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center text-xl shadow-sm active:scale-90 transition-transform">📖</button>
        <button onClick={onSettings} className="w-10 h-10 bg-gray-50 text-gray-600 rounded-xl flex items-center justify-center text-xl shadow-sm active:scale-90 transition-transform">⚙️</button>
      </div>
    </div>
    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">
      <div className="flex items-center gap-1">
        <span className="text-xs">👥</span> {UI_STRINGS.citizens}: <span className="text-gray-800 ml-1">{citizens.toLocaleString()}</span>
      </div>
      <div className="flex items-center gap-1">
        <span className="text-xs">📈</span> {UI_STRINGS.income}: <span className="text-emerald-600 ml-1">+{income.toFixed(1)} {UI_STRINGS.perSecond}</span>
      </div>
    </div>
  </div>
);

const Game: React.FC = () => {
  const { 
    gameState, view, setView, handleCellClick, selectedCell, spawnItem, undo, 
    claimObjective, claimAllObjectives, newUnlock, setNewUnlock, 
    completedObjective, setCompletedObjective, notification, gemNotification, upgradeButton, 
    isIncomePulse, manualSave, resetGame, setMute, setTutorialStep 
  } = useGameLogic();
  
  const [showObjectives, setShowObjectives] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const calculateTotalStats = () => {
    let citizens = 0; let income = 0;
    gameState.grid.forEach(c => { if (c.item) { citizens += c.item.capacity; income += c.item.capacity * c.item.incomePerCitizen; } });
    return { citizens, income };
  };
  const { citizens, income } = calculateTotalStats();

  // Find if current selection can merge anywhere
  const getMergeableHighlights = () => {
    if (selectedCell === null) return [];
    const source = gameState.grid[selectedCell];
    if (!source.item) return [];
    return gameState.grid.filter(c => c.id !== selectedCell && c.item?.tier === source.item?.tier).map(c => c.id);
  };
  const highlights = getMergeableHighlights();

  const hasUnclaimed = gameState.activeObjectives.some(o => o.completed && !o.claimed);

  if (isLoading) return <LoadingScreen onComplete={() => setIsLoading(false)} />;

  if (view === GameView.Menu) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-[#f8fafc] p-8 text-gray-800 relative">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-indigo-600 rounded-b-[80px] -z-10 shadow-2xl"></div>
        <h1 className="text-5xl font-black mb-4 text-white text-center drop-shadow-xl tracking-tighter">CITY MERGE</h1>
        <p className="text-indigo-100 mb-12 font-bold uppercase tracking-widest text-xs opacity-80">Merge & Grow Together</p>
        <div className="w-48 h-48 bg-white rounded-[56px] mb-16 shadow-2xl flex items-center justify-center text-8xl relative border-8 border-indigo-400 animate-pulse">🏙️</div>
        <button onClick={() => setView(GameView.Play)} className="w-full max-w-xs bg-indigo-600 text-white py-5 rounded-[32px] text-2xl font-black shadow-xl active:scale-95 transition-all border-b-8 border-indigo-800 mb-6 group">
          <span className="group-active:translate-y-1 block">{UI_STRINGS.start}</span>
        </button>
        <button onClick={() => setView(GameView.Settings)} className="w-full max-w-xs bg-white text-gray-700 py-4 rounded-[28px] text-xl font-bold shadow-md active:scale-95 transition-all border-b-4 border-gray-100 uppercase tracking-widest">{UI_STRINGS.settings}</button>
      </div>
    );
  }

  if (view === GameView.Settings) {
    return (
      <div className="h-full bg-white flex flex-col p-8 items-center animate-fade-in">
        <button onClick={() => setView(GameView.Play)} className="self-start w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-xl mb-8 active:scale-90">⬅️</button>
        <h2 className="text-4xl font-black mb-16 text-gray-800">{UI_STRINGS.settings}</h2>
        <div className="w-full max-w-sm space-y-4">
          <button onClick={() => setMute(!gameState.isMuted)} className="w-full flex justify-between items-center p-6 bg-gray-50 rounded-3xl font-black text-xl text-gray-700 active:scale-95">
            <span>{UI_STRINGS.mute}</span> <span className="text-2xl">{gameState.isMuted ? '🔇' : '🔊'}</span>
          </button>
          <button onClick={manualSave} className="w-full flex justify-between items-center p-6 bg-indigo-50 text-indigo-700 rounded-3xl font-black text-xl active:scale-95">
            <span>{UI_STRINGS.save}</span> <span className="text-2xl">💾</span>
          </button>
          <button onClick={() => setShowResetConfirm(true)} className="w-full flex justify-between items-center p-6 bg-red-50 text-red-500 rounded-3xl font-black text-xl active:scale-95">
            <span>{UI_STRINGS.reset}</span> <span className="text-2xl">🗑️</span>
          </button>
          <button onClick={() => setView(GameView.Menu)} className="w-full p-6 text-gray-400 font-bold uppercase tracking-widest active:scale-95">{UI_STRINGS.exit}</button>
        </div>
        {showResetConfirm && (
          <div className="fixed inset-0 z-[500] bg-black/80 flex items-center justify-center p-8 text-center animate-fade-in">
            <div className="bg-white p-8 rounded-[40px] shadow-2xl animate-pop">
              <h3 className="text-2xl font-black mb-4 text-gray-800">СБРОС?</h3>
              <p className="text-gray-500 mb-8 font-bold">{UI_STRINGS.resetConfirm}</p>
              <div className="flex gap-4">
                <button onClick={() => setShowResetConfirm(false)} className="flex-1 bg-gray-100 py-4 rounded-2xl font-bold">ОТМЕНА</button>
                <button onClick={() => { resetGame(); setShowResetConfirm(false); }} className="flex-1 bg-red-500 text-white py-4 rounded-2xl font-bold">СБРОСИТЬ</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  const currentUpgrade = BUTTON_UPGRADES[gameState.buttonLevel];
  const nextUpgrade = BUTTON_UPGRADES[gameState.buttonLevel + 1];
  const canUpgrade = nextUpgrade && gameState.gems >= nextUpgrade.cost && gameState.totalBuildingsBought >= nextUpgrade.req;

  return (
    <div className="h-full bg-[#f1f5f9] flex flex-col relative overflow-hidden font-sans">
      <OrientationGuard />
      <TutorialOverlay step={gameState.tutorialStep} onNext={() => setTutorialStep(gameState.tutorialStep + 1)} />

      <Header 
        coins={gameState.coins} gems={gameState.gems} income={income} citizens={citizens} isPulse={isIncomePulse}
        onSettings={() => setView(GameView.Settings)} onCollection={() => setView(GameView.Collection)} 
      />
      
      {notification && <div className="fixed top-32 left-1/2 -translate-x-1/2 z-[80] bg-white px-8 py-3 rounded-full shadow-2xl border-4 border-emerald-400 text-emerald-800 font-black animate-pop text-sm uppercase tracking-widest">{notification}</div>}
      {gemNotification && <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[100] bg-blue-600 text-white px-8 py-6 rounded-[40px] shadow-2xl font-black animate-gem-drop flex items-center gap-3 border-4 border-white/20"><span className="text-3xl">+{gemNotification}</span><span className="text-5xl">💎</span></div>}

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="relative w-full max-w-[400px] aspect-[6/8] bg-white/40 rounded-[48px] p-2 shadow-inner border-2 border-white/60">
          <div className="grid grid-cols-6 grid-rows-8 gap-1 w-full h-full">
            {gameState.grid.map((cell) => (
              <div key={cell.id} onClick={() => handleCellClick(cell.id)} className={`relative rounded-xl flex items-center justify-center transition-all duration-200 active:scale-95 bg-white/60 shadow-sm ${selectedCell === cell.id ? 'ring-4 ring-indigo-400 ring-offset-2 z-10 scale-110 bg-white' : ''} ${highlights.includes(cell.id) ? 'ring-2 ring-emerald-400 animate-pulse bg-emerald-50' : ''}`}>
                {cell.item && (
                  <div className="animate-pop w-full h-full flex items-center justify-center relative">
                    <span className="text-[7vw] sm:text-3xl drop-shadow-md select-none">{cell.item.icon}</span>
                    <div className="absolute top-1 right-1 bg-indigo-600 text-white text-[7px] font-black px-1 rounded-full shadow-sm">
                      {cell.item.capacity > 999 ? (cell.item.capacity/1000).toFixed(1)+'k' : cell.item.capacity}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 py-6 bg-white border-t-2 border-indigo-50 flex items-center gap-3 z-40 shadow-[0_-10px_40px_rgba(79,70,229,0.08)]">
        <button onClick={undo} disabled={!gameState.history} className={`h-16 px-4 rounded-[28px] flex flex-col items-center justify-center min-w-[76px] transition-all active:scale-90 ${gameState.history ? 'bg-indigo-50 text-indigo-700 border-b-4 border-indigo-200' : 'bg-gray-50 text-gray-300 opacity-50'}`}>
          <span className="text-2xl">↩️</span><span className="text-[10px] font-black uppercase tracking-tighter">{UI_STRINGS.undo}</span>
        </button>
        
        <div className="flex-1 flex flex-col gap-2">
          <button onClick={spawnItem} className={`h-20 rounded-[32px] font-black text-lg shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2 border-b-8 ${currentUpgrade.border} bg-white text-gray-800 hover:brightness-105`}>
            <span>🔨</span><span>{currentUpgrade.name}</span><span className="bg-gray-100 px-3 py-1 rounded-xl text-xs font-black">10 💰</span>
          </button>
          {nextUpgrade && (
            <button onClick={upgradeButton} className={`h-10 rounded-2xl text-[9px] font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all border-b-4 ${canUpgrade ? 'bg-indigo-600 text-white border-indigo-800 animate-pulse-subtle' : 'bg-gray-100 text-gray-400 border-gray-200'}`}>
              🚀 {UI_STRINGS.upgrade} Ур.{gameState.buttonLevel+1} <span className="bg-white/20 px-2 py-0.5 rounded-lg">{nextUpgrade.cost} 💎</span>
            </button>
          )}
        </div>

        <button onClick={() => setShowObjectives(true)} className="h-16 px-4 bg-white border-2 border-indigo-100 rounded-[28px] flex flex-col items-center justify-center min-w-[76px] shadow-sm relative transition-all active:scale-90">
          {hasUnclaimed && <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 border-2 border-white rounded-full animate-ping"></div>}
          <span className="text-2xl">🎯</span><span className="text-[10px] font-black uppercase tracking-tighter">{UI_STRINGS.objectives}</span>
        </button>
      </div>

      {showObjectives && (
        <div className="fixed inset-0 z-[300] bg-black/60 backdrop-blur-sm flex items-end justify-center p-4 animate-fade-in" onClick={() => setShowObjectives(false)}>
          <div className="bg-white rounded-[48px] w-full max-w-lg p-8 animate-slide-up flex flex-col max-h-[75vh] mb-4 shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-3xl font-black text-gray-800">{UI_STRINGS.objectives}</h3>
              <button onClick={() => setShowObjectives(false)} className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-xl font-bold">✕</button>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
              {gameState.activeObjectives.map(obj => (
                <div key={obj.id} className={`p-5 rounded-3xl border-2 transition-all ${obj.completed && !obj.claimed ? 'bg-amber-50 border-amber-400 shadow-md scale-[1.02]' : 'bg-gray-50 border-gray-100'} ${obj.claimed ? 'opacity-50' : ''}`}>
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-black text-sm text-gray-700 leading-tight">{obj.title}</span>
                    <div className="flex flex-col items-end shrink-0">
                      <span className="text-[10px] font-black text-emerald-600">+{obj.rewardCoins}💰</span>
                      {obj.rewardGems > 0 && <span className="text-[10px] font-black text-blue-600">+{obj.rewardGems}💎</span>}
                    </div>
                  </div>
                  <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden mb-4"><div className={`h-full transition-all duration-700 ${obj.completed ? 'bg-green-500' : 'bg-indigo-500'}`} style={{ width: `${Math.min(100, (obj.current / obj.targetValue) * 100)}%` }}></div></div>
                  {obj.completed && !obj.claimed && <button onClick={() => claimObjective(obj.id)} className="w-full bg-green-500 text-white py-3 rounded-2xl text-xs font-black shadow-lg">ЗАБРАТЬ</button>}
                </div>
              ))}
            </div>
            {hasUnclaimed && <button onClick={claimAllObjectives} className="w-full bg-indigo-600 text-white py-4 rounded-3xl font-black mt-6 shadow-xl">ЗАБРАТЬ ВСЕ</button>}
          </div>
        </div>
      )}

      {completedObjective && <ObjectiveNotification obj={completedObjective} onClose={() => setCompletedObjective(null)} />}
      {view === GameView.Collection && (
        <div className="fixed inset-0 z-[300] bg-black/60 backdrop-blur-sm flex items-end justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-[48px] w-full max-w-lg h-[80vh] p-8 flex flex-col shadow-2xl animate-slide-up mb-4 overflow-hidden">
            <div className="flex justify-between items-center mb-8">
              <div><h2 className="text-3xl font-black text-gray-800">{UI_STRINGS.collection}</h2><p className="text-gray-400 font-bold">Уровень: {gameState.unlockedTiers.length}/{ITEM_DATA.length}</p></div>
              <button onClick={() => setView(GameView.Play)} className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-xl font-bold">✕</button>
            </div>
            <div className="flex-1 overflow-y-auto grid grid-cols-3 gap-4 pb-12 custom-scrollbar pr-2">
              {ITEM_DATA.map(item => {
                const unlocked = gameState.unlockedTiers.includes(item.tier);
                return (
                  <div key={item.tier} className={`aspect-square rounded-[32px] p-4 flex flex-col items-center justify-center relative shadow-sm border-2 ${unlocked ? 'bg-indigo-50 border-indigo-100 animate-fade-in' : 'bg-gray-50 border-gray-100 grayscale'}`}>
                    {unlocked ? <><span className="text-4xl mb-2">{item.icon}</span><span className="text-[9px] font-black text-indigo-700 text-center uppercase truncate w-full px-1">{item.name}</span><div className="absolute top-2 right-2 bg-indigo-600 text-white text-[8px] font-black px-1.5 py-0.5 rounded-full">T{item.tier}</div></> : <span className="text-3xl text-gray-200">❓</span>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
      {newUnlock && (
        <div className="fixed inset-0 z-[1000] bg-black/85 backdrop-blur-md flex items-center justify-center p-8 animate-fade-in">
          <div className="bg-white rounded-[56px] w-full max-sm p-10 flex flex-col items-center text-center shadow-2xl animate-pop relative border-8 border-indigo-400">
            <div className="absolute -top-12 w-24 h-24 bg-white rounded-full flex items-center justify-center text-5xl shadow-xl border-4 border-indigo-400">🎉</div>
            <div className="text-indigo-600 font-black text-sm mb-6 uppercase tracking-widest">{UI_STRINGS.newUnlock}</div>
            <div className="w-40 h-40 bg-indigo-50 rounded-[48px] flex items-center justify-center text-7xl mb-8 shadow-inner animate-bounce-subtle">{newUnlock.icon}</div>
            <h2 className="text-4xl font-black mb-4 text-gray-800">{newUnlock.name}</h2>
            <p className="text-gray-500 mb-8 font-medium italic">"{newUnlock.description}"</p>
            <div className="w-full bg-gray-50 p-6 rounded-[32px] grid grid-cols-2 gap-4 mb-10 border border-gray-100 shadow-sm">
               <div><div className="text-[10px] font-black text-gray-400 uppercase mb-1">Жители</div><div className="font-black text-gray-800 text-lg">+{newUnlock.capacity.toLocaleString()}</div></div>
               <div><div className="text-[10px] font-black text-gray-400 uppercase mb-1">Доход</div><div className="font-black text-emerald-600 text-lg">+{newUnlock.capacity * newUnlock.incomePerCitizen}/с</div></div>
            </div>
            <button onClick={() => setNewUnlock(null)} className="w-full bg-indigo-600 text-white py-5 rounded-[28px] font-black text-xl shadow-xl active:scale-95 border-b-8 border-indigo-800 transition-all">{UI_STRINGS.ok}</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() { return (<><Game /></>); }
