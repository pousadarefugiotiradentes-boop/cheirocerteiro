
import React, { useState, useEffect } from 'react';

const LOADING_STEPS = [
  "Inspirando clareza",
  "Identificando a vibe",
  "Expirando",
  "Excluindo a ansiedade e tristeza",
  "Configurando a coluna ereta",
  "Conectando polegar e indicador",
  "Silenciando a mente e ativando modo foco",
  "Acalmando o coração e desativando modo segurança",
  "Inspirando fundo e configurando intenção clara",
  "Acendendo o incenso..."
];

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isBurning, setIsBurning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (!isBurning) {
          if (prev >= 100) { setIsBurning(true); return 100; }
          return prev + 1.5;
        } else {
          if (prev <= 0) {
            clearInterval(interval);
            setTimeout(onComplete, 500);
            return 0;
          }
          return prev - 1.2;
        }
      });
    }, 50);
    return () => clearInterval(interval);
  }, [isBurning, onComplete]);

  const currentLogIndex = Math.min(Math.floor((isBurning ? 1 : (progress / 100)) * LOADING_STEPS.length), LOADING_STEPS.length - 1);

  return (
    <div className="fixed inset-0 z-[100] bg-black text-white flex flex-col items-center justify-center p-8 transition-all duration-1000">
      <div className="w-full max-w-lg space-y-12 font-mono">
        <div className="space-y-4 text-center">
          <h2 className="text-xl md:text-2xl font-black uppercase tracking-[0.2em] animate-pulse mb-8">CHEIRO CERTEIRO: INCENSOS ARTESANAIS</h2>
          <div className="relative w-full h-1 bg-white/10 rounded-full mb-12">
            <div className="h-full bg-white transition-all duration-300 ease-out relative" style={{ width: `${progress}%` }}>
              {isBurning && <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-4 h-4"><div className="absolute inset-0 bg-orange-500 blur-[4px] rounded-full animate-pulse" /><div className="absolute inset-0.5 bg-yellow-300 blur-[1px] rounded-full" /></div>}
            </div>
          </div>
        </div>
        <div className="text-left space-y-2 bg-white/5 p-6 rounded-lg border border-white/10 min-h-[320px] shadow-2xl overflow-hidden">
          {LOADING_STEPS.slice(0, currentLogIndex + 1).map((step, idx) => (
            <div key={idx} className="flex gap-3 animate-in fade-in slide-in-from-left-2">
              <span className="opacity-40 text-green-500">C:\&gt;</span>
              <span className="text-sm md:text-base tracking-wider uppercase font-bold text-green-400">{step}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
