
import React from 'react';
import { ExtendedIncense } from '../constants';

interface IncenseCardProps {
  incense: ExtendedIncense;
  isDarkMode: boolean;
  quantity: number;
  onUpdateQuantity: (newQuantity: number) => void;
  isLit: boolean;
  onToggleLit: () => void;
}

export const IncenseCard: React.FC<IncenseCardProps> = ({ 
  incense, 
  isDarkMode, 
  quantity, 
  onUpdateQuantity,
  isLit,
  onToggleLit
}) => {

  const handleIncrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    onUpdateQuantity(quantity + 1);
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (quantity > 0) onUpdateQuantity(quantity - 1);
  };

  return (
    <div 
      className={`group relative flex flex-col items-center transition-all duration-[700ms] ease-[cubic-bezier(0.25,1,0.5,1)] cursor-pointer overflow-hidden
        ${isDarkMode ? 'bg-[#1C1C1E]' : 'bg-white shadow-[0_4px_25px_rgba(0,0,0,0.05)]'}
        ${isLit 
          ? 'max-h-[95vh] min-h-[720px] h-auto rounded-[2.5rem] md:rounded-[4rem] ring-1 ring-white/10 z-20 shadow-2xl scale-[1.01] py-8' 
          : 'h-[360px] md:h-[600px] rounded-[2rem] md:rounded-[3rem] z-10 hover:scale-[1.01]'
        }`}
      style={{ 
        boxShadow: isLit ? `0 50px 100px -20px ${incense.stickColor}25` : ''
      }}
      onClick={onToggleLit}
    >
      {/* Indicador de Status */}
      <div className={`absolute top-6 flex items-center gap-2 transition-all duration-500 ${isLit ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}>
        <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
        <span className="text-[10px] uppercase tracking-[0.3em] font-black opacity-60">Aceso</span>
      </div>

      {/* Visual do Incenso */}
      <div className={`flex items-center justify-center transition-all duration-[800ms] w-full ${isLit ? 'mt-14 mb-4 h-24 md:h-40' : 'mt-12 mb-4 h-20 md:h-32'}`}>
        <div 
          className={`transition-all duration-[800ms] flex items-center justify-center rounded-full border-[1px]
            ${isLit ? 'w-24 h-24 md:w-40 md:h-40 border-opacity-40 bg-white/[0.02]' : 'w-16 h-16 md:w-28 md:h-28 border-opacity-10 dark:border-opacity-20'}
          `}
          style={{ 
            borderColor: isLit ? `${incense.stickColor}44` : (isDarkMode ? '#FFFFFF33' : '#00000011'),
          }}
        >
          <div 
            className="rounded-full transition-all duration-[800ms] relative"
            style={{ 
              backgroundColor: incense.stickColor,
              width: isLit ? '3px' : '2px',
              height: isLit ? '60px' : '40px',
              boxShadow: isLit ? `0 0 25px ${incense.stickColor}` : 'none',
              transform: isLit ? 'translateY(-5px)' : 'none'
            }}
          >
            {isLit && (
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 flex flex-col items-center">
                {/* Brasa principal */}
                <div className="w-4 h-4 bg-orange-500 rounded-full blur-[2px] animate-pulse" />
                <div className="w-1.5 h-1.5 bg-white rounded-full absolute top-0.5 left-1/2 -translate-x-1/2 blur-[0.5px] animate-ping" />
                
                {/* Sistema de Partículas de Fumaça */}
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-24 flex justify-center overflow-visible pointer-events-none">
                  <div className="smoke-wisp wisp-1" />
                  <div className="smoke-wisp wisp-2" />
                  <div className="smoke-wisp wisp-3" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Conteúdo Central */}
      <div className={`flex flex-col items-center text-center w-full px-8 flex-1 ${isLit ? 'justify-start pt-2' : 'justify-center'}`}>
        <div className={`transition-all duration-500 ${isLit ? 'mb-4' : 'mb-4'}`}>
          <p className={`uppercase tracking-[0.4em] font-black transition-all duration-500 ${isLit ? 'text-sm mb-2 opacity-80' : 'text-xs mb-1.5 opacity-60'}`} style={{ color: isLit ? incense.stickColor : 'inherit' }}>
            {incense.categoria}
          </p>
          <h3 className={`font-black tracking-tighter transition-all duration-[700ms] leading-none ${isLit ? 'text-4xl md:text-5xl mb-4' : 'text-xl md:text-3xl mb-2 opacity-90'}`}>
            {incense.nome}
          </h3>
          
          <div className={`flex flex-wrap justify-center gap-2 transition-all duration-500 ${isLit ? 'mb-6' : 'mb-4'}`}>
            {incense.tags.map(tag => (
              <span 
                key={tag} 
                className={`rounded-full uppercase tracking-widest font-black border transition-all duration-500
                  ${isLit 
                    ? 'px-4 py-1.5 text-[10px] border-orange-500/20 bg-orange-500/5' 
                    : 'px-2 py-1 text-[9px] border-current opacity-40 bg-transparent'}`}
                style={{ color: isLit ? incense.stickColor : 'inherit', borderColor: isLit ? `${incense.stickColor}22` : undefined }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Controles - Movidos para cima para garantir visibilidade */}
        <div className={`flex items-center bg-black/5 dark:bg-white/5 rounded-full border border-black/5 dark:border-white/5 transition-all duration-500 ${isLit ? 'gap-8 p-2 px-6 mb-6' : 'gap-4 my-2 p-1.5 px-4'}`} onClick={(e) => e.stopPropagation()}>
          <button 
            onClick={handleDecrement}
            className={`flex items-center justify-center rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors font-medium ${isLit ? 'w-10 h-10 text-2xl' : 'w-8 h-8 text-lg'}`}
          >
            –
          </button>
          <span className={`text-center font-black tabular-nums ${isLit ? 'w-10 text-xl' : 'w-6 text-sm'}`}>
            {quantity}
          </span>
          <button 
            onClick={handleIncrement}
            className={`flex items-center justify-center rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors font-medium ${isLit ? 'w-10 h-10 text-2xl' : 'w-8 h-8 text-lg'}`}
          >
            +
          </button>
        </div>

        {/* Bloco de Detalhes */}
        <div 
          className={`transition-all duration-[800ms] overflow-hidden flex flex-col items-center justify-center
            ${isLit ? 'max-h-[400px] opacity-100 mb-4' : 'max-h-0 opacity-0'}`}
        >
          <p className="text-sm md:text-lg italic font-light leading-relaxed tracking-wide opacity-90 max-w-sm mb-6 px-4">
            "{incense.descricaoPoetica}"
          </p>
          
          <div className="pt-4 border-t border-white/5 grid grid-cols-2 gap-4 text-left w-full max-w-[240px]">
            <div>
              <h4 className="text-[9px] uppercase tracking-[0.3em] font-black opacity-60 mb-1.5">Duração</h4>
              <p className="text-xs font-bold opacity-75">~45 min</p>
            </div>
            <div>
              <h4 className="text-[9px] uppercase tracking-[0.3em] font-black opacity-60 mb-1.5">Origem</h4>
              <p className="text-xs font-bold opacity-75">Artesanal</p>
            </div>
          </div>
        </div>
      </div>

      {/* Guia Inferior */}
      <div className={`transition-all duration-500 pb-8 ${isLit ? 'opacity-70' : 'opacity-40'}`}>
        <span className="text-[10px] uppercase tracking-[0.5em] font-black">
          {isLit ? 'Toque para apagar' : 'Toque para acender'}
        </span>
      </div>
    </div>
  );
};
