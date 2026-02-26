
import React, { useState, useEffect, useMemo, useRef, memo, useCallback } from 'react';
import { INCENSES } from './constants';
import { IncenseCard } from './components/IncenseCard';
import { BRAZIL_STATES } from './locations';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Logo } from './components/Logo';
import { LoadingScreen } from './components/LoadingScreen';
import { Typewriter } from './components/Typewriter';

// Trilhas sonoras oficiais do projeto
const MAIN_AUDIO_URL = "https://www.dropbox.com/scl/fi/ng7ba0ifk7whpx2rcwo2k/RESPIRACAO-NORMAL-Som-respira-o-Rubens-Borges-youtube.mp3?rlkey=r7sk6pl3weav5nq5b3gho1bef&st=jbb8sdvv&raw=1";
const AUX_AUDIO_URL = "https://www.dropbox.com/scl/fi/cwf40x5mn41io6md7hv85/Gilberto-Gil-Three-Little-Birds-Gilberto-Gil-youtube.mp3?rlkey=hdts46zb0xlt9z2oihrvxic5c&st=n8e65jci&raw=1";

const PIX_KEY = "cheirocerto@gmail.com";

// --- COMPONENTES ATÔMICOS MEMOIZADOS ---

const MemoizedIncenseCard = memo(IncenseCard);

type CheckoutStep = 'summary' | 'selection' | 'shipping' | 'identification' | 'payment' | 'final_pix' | 'final_cash';

// --- MAIN APP COMPONENT ---

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [appState, setAppState] = useState<'intro' | 'loading' | 'main'>('intro');
  const [tutorialStep, setTutorialStep] = useState<'sound' | 'theme' | 'start' | null>(null);
  const [litIncense, setLitIncense] = useState<string | null>(null);
  
  const [cart, setCart] = useState<Record<string, number>>({});
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<CheckoutStep>('summary');
  const [showGiftPopup, setShowGiftPopup] = useState(false);
  const [hasSeenGiftPopup, setHasSeenGiftPopup] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'dinheiro' | null>(null);
  const [deliveryMethod, setDeliveryMethod] = useState<'hands' | 'shipping' | null>(null);
  const [copied, setCopied] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [allCitiesData, setAllCitiesData] = useState<Record<string, string[]> | null>(null);
  
  const [userData, setUserData] = useState(() => {
    const saved = localStorage.getItem('cc_user_data');
    return saved ? JSON.parse(saved) : { 
      nome: '', email: '', cep: '', rua: '', numero: '', complemento: '', bairro: '', cidade: '', uf: '', documento: '', telefone: '' 
    };
  });

  const audioMainRef = useRef<HTMLAudioElement | null>(null);
  const audioAuxRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<number | null>(null);

  const MAX_VOL_MAIN = 0.5;
  const MAX_VOL_AUX = 1.0;

  useEffect(() => {
    localStorage.setItem('cc_user_data', JSON.stringify(userData));
  }, [userData]);

  useEffect(() => {
    document.body.style.backgroundColor = isDarkMode ? '#000000' : '#F5F5F7';
    document.body.style.color = isDarkMode ? '#FFFFFF' : '#000000';
    document.body.className = 'transition-theme';
  }, [isDarkMode]);

  useEffect(() => {
    if (appState === 'intro') {
      const timer1 = setTimeout(() => setTutorialStep('sound'), 1500);
      const timer2 = setTimeout(() => setTutorialStep('theme'), 5500);
      const timer3 = setTimeout(() => setTutorialStep('start'), 9500);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    } else {
      setTutorialStep(null);
    }
  }, [appState]);

  const totals = useMemo(() => {
    const totalItems = (Object.values(cart) as number[]).reduce((sum: number, q: number) => sum + q, 0);
    let totalPrice = 0;
    if (totalItems >= 5) totalPrice = totalItems * 3.00;
    else if (totalItems === 4) totalPrice = 15;
    else if (totalItems === 3) totalPrice = 12;
    else if (totalItems === 2) totalPrice = 9;
    else if (totalItems === 1) totalPrice = 5;
    return { totalItems, totalPrice };
  }, [cart]);

  useEffect(() => {
    if (totals.totalItems === 4 && !hasSeenGiftPopup) {
      setShowGiftPopup(true);
      setHasSeenGiftPopup(true);
    }
  }, [totals.totalItems, hasSeenGiftPopup]);

  useEffect(() => {
    if ((checkoutStep === 'shipping' || checkoutStep === 'identification') && !allCitiesData) {
      import('./locations').then(m => setAllCitiesData(m.CITIES_BY_STATE));
    }
  }, [checkoutStep, allCitiesData]);

  useEffect(() => {
    if (appState === 'intro') return;
    const main = audioMainRef.current;
    const aux = audioAuxRef.current;
    if (!main || !aux) return;
    
    if (fadeIntervalRef.current !== null) clearInterval(fadeIntervalRef.current);
    
    const shouldPlayAux = totals.totalItems > 0 || litIncense !== null;
    const fadeStep = 0.05;
    
    if (!isMuted) {
      main.play().catch(() => {});
      aux.play().catch(() => {});
    } else {
      main.pause();
      aux.pause();
    }
    
    fadeIntervalRef.current = window.setInterval(() => {
      let mainVol = main.volume;
      let auxVol = aux.volume;
      if (shouldPlayAux) {
        mainVol = Math.max(0, mainVol - fadeStep);
        auxVol = Math.min(MAX_VOL_AUX, auxVol + fadeStep);
      } else {
        mainVol = Math.min(MAX_VOL_MAIN, mainVol + fadeStep);
        auxVol = Math.max(0, auxVol - fadeStep);
      }
      main.volume = Number(mainVol.toFixed(2));
      aux.volume = Number(auxVol.toFixed(2));
      if ((shouldPlayAux && mainVol === 0 && auxVol === MAX_VOL_AUX) || 
          (!shouldPlayAux && mainVol === MAX_VOL_MAIN && auxVol === 0)) {
        if (fadeIntervalRef.current !== null) {
          clearInterval(fadeIntervalRef.current);
          fadeIntervalRef.current = null;
        }
      }
    }, 100);
    
    return () => { if (fadeIntervalRef.current !== null) clearInterval(fadeIntervalRef.current); };
  }, [totals.totalItems, litIncense, appState, isMuted]);

  const startExperience = () => {
    setAppState('loading');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (audioMainRef.current) { audioMainRef.current.volume = MAX_VOL_MAIN; audioMainRef.current.loop = true; audioMainRef.current.play().catch(() => {}); }
    if (audioAuxRef.current) { audioAuxRef.current.volume = 0; audioAuxRef.current.loop = true; audioAuxRef.current.play().catch(() => {}); }
  };

  const updateQuantity = useCallback((nome: string, quantity: number) => {
    if (quantity < 0) return;
    setCart(prev => {
      const newCart = { ...prev };
      if (quantity === 0) delete newCart[nome];
      else newCart[nome] = quantity;
      return newCart;
    });
  }, []);

  const formatTelefone = (val: string) => {
    const n = val.replace(/\D/g, '').slice(0, 11);
    if (n.length <= 2) return n;
    if (n.length <= 6) return `(${n.slice(0, 2)}) ${n.slice(2)}`;
    if (n.length <= 10) return `(${n.slice(0, 2)}) ${n.slice(2, 6)}-${n.slice(6)}`;
    return `(${n.slice(0, 2)}) ${n.slice(2, 7)}-${n.slice(7)}`;
  };

  const getValidationError = (step: CheckoutStep) => {
    if (step === 'identification' || step === 'shipping') {
      const nameParts = userData.nome.trim().split(/\s+/).filter(p => p.length >= 2);
      if (nameParts.length < 2) return "NOME INVÁLIDO: Insira seu nome completo (nome e sobrenome) para continuarmos.";
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|com\.br)$/i;
      if (!emailRegex.test(userData.email.trim())) return "E-MAIL INVÁLIDO: Verifique se o e-mail segue o formato correto (ex: voce@exemplo.com) e não contém espaços.";
      const phoneDigits = userData.telefone.replace(/\D/g, '');
      if (phoneDigits.length < 10) return "TELEFONE INVÁLIDO: Insira o DDD mais o número (mínimo de 10 dígitos).";
      const cepDigits = userData.cep.replace(/\D/g, '');
      if (cepDigits.length !== 8) return "CEP INVÁLIDO: O CEP deve conter exatamente 8 números.";
    }
    if (step === 'shipping') {
      if (!userData.rua.trim()) return "ENDEREÇO: O campo Rua/Logradouro é obrigatório.";
      if (!userData.numero.trim()) return "NÚMERO: O campo Número é obrigatório.";
      if (!userData.bairro.trim()) return "BAIRRO: O campo Bairro é obrigatório.";
      if (!userData.uf) return "UF: Por favor, selecione seu estado.";
      if (!userData.cidade) return "CIDADE: Por favor, selecione sua cidade.";
      const docDigits = userData.documento.replace(/\D/g, '');
      if (docDigits.length !== 11 && docDigits.length !== 14) return "DOCUMENTO INVÁLIDO: Insira um CPF ou CNPJ válido.";
    }
    return null;
  };

  const sendWhatsAppOrder = () => {
    const entries = Object.entries(cart) as [string, number][];
    const itemsText = entries.filter(([_, q]) => q > 0).map(([n, q]) => `${q}x%20${n}`).join('%0A');
    const deliveryInfo = deliveryMethod === 'shipping' 
      ? `DADOS%20DE%20ENVIO:%0ANome:%20${userData.nome}%0AContato:%20${userData.telefone}%0ACEP:%20${userData.cep}%0ARua:%20${userData.rua},%20${userData.numero}%0ABairro:%20${userData.bairro}%0ACidade:%20${userData.cidade}-${userData.uf}%0ADOC:%20${userData.documento}`
      : `ENTREGA:%20Em%20Mãos%0ANOME:%20${userData.nome}%0AEmail:%20${userData.email}%0AContato:%20${userData.telefone}%0ACEP:%20${userData.cep}`;
    const message = `Olá,%20gostaria%20de%20confirmar%20minha%20encomenda:%0A%0APEDIDO:%0A${itemsText}%0A%0A${deliveryInfo}%0A%0APAGAMENTO:%20${paymentMethod === 'pix' ? 'PIX' : 'Dinheiro'}%0A%0ATOTAL:%20R$${totals.totalPrice.toFixed(2).replace('.', ',')}`;
    window.open(`https://api.whatsapp.com/send?phone=5532998344329&text=${message}`, '_blank');
  };

  const handleCheckoutNext = () => {
    if (checkoutStep === 'summary') setCheckoutStep('selection');
    else if (checkoutStep === 'selection') {
      // O fluxo é direcionado diretamente pelos botões de seleção para evitar race condition
    }
    else if (checkoutStep === 'shipping') { 
      const error = getValidationError('shipping');
      if (error) { setValidationError(error); return; }
      setCheckoutStep('payment'); 
    }
    else if (checkoutStep === 'identification') {
      const error = getValidationError('identification');
      if (error) { setValidationError(error); return; }
      // Após identificar, escolhe o pagamento
      setCheckoutStep('payment');
    }
    else if (checkoutStep === 'payment') {
      setCheckoutStep(paymentMethod === 'pix' ? 'final_pix' : 'final_cash');
    }
  };

  const cartEntries = useMemo(() => (Object.entries(cart) as [string, number][]).filter(([_, q]) => q > 0), [cart]);
  const availableCities = useMemo(() => userData.uf && allCitiesData ? (allCitiesData[userData.uf] || []) : [], [userData.uf, allCitiesData]);

  const scrollToGrid = () => {
    const grid = document.getElementById('incense-grid');
    if (grid) {
      grid.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <ErrorBoundary>
      <div className={`min-h-screen transition-theme ${isDarkMode ? 'dark bg-black text-white' : 'bg-[#F5F5F7] text-black'}`}>
        <audio ref={audioMainRef} src={MAIN_AUDIO_URL} preload="auto" loop />
        <audio ref={audioAuxRef} src={AUX_AUDIO_URL} preload="auto" loop />

        <nav className="fixed top-0 w-full z-50 backdrop-blur-2xl bg-opacity-70 border-b border-white/5 dark:border-white/10 px-6 md:px-8 py-4 md:py-6 flex justify-between items-center">
          <div className="flex items-center gap-4"><Logo size="sm" className="opacity-80" /><span className="font-black tracking-tighter text-xl md:text-2xl uppercase">CHEIRO CERTEIRO</span></div>
          <div className="flex items-center gap-2 md:gap-4">
            <div className="relative">
              <button 
                onClick={() => setIsMuted(!isMuted)} 
                aria-label={isMuted ? "Ativar som" : "Desativar som"} 
                className={`p-3 md:p-4 rounded-full transition-all duration-500 hover:scale-110 active:scale-95 bg-white/5 border border-white/10 ${tutorialStep === 'sound' ? 'animate-pulse ring-2 ring-amber-500 ring-offset-2 ring-offset-black' : ''}`}
              >
                {isMuted ? <svg className="h-5 w-5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" /></svg>
                          : <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>}
              </button>
              {tutorialStep === 'sound' && (
                <div className="absolute top-full right-0 mt-4 w-48 p-3 bg-amber-500 text-black text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-[0_0_30px_rgba(245,158,11,0.4)] animate-in fade-in slide-in-from-top-2 z-[60]">
                  Ative ou desative a trilha sonora clicando aqui.
                  <div className="absolute -top-1 right-6 w-2 h-2 bg-amber-500 rotate-45" />
                </div>
              )}
            </div>

            <div className="relative">
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)} 
                aria-label={isDarkMode ? "Modo claro" : "Modo escuro"} 
                className={`p-3 md:p-4 rounded-full transition-all duration-500 hover:scale-110 active:scale-95 bg-white/5 border border-white/10 ${tutorialStep === 'theme' ? 'animate-pulse ring-2 ring-amber-500 ring-offset-2 ring-offset-black' : ''}`}
              >
                {isDarkMode ? <svg className="h-5 w-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M16.242 17.657l.707.707M6.343 6.343l.707.707" /></svg>
                          : <svg className="h-5 w-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9 9 0 0012 21a9 9 0 008.354-5.646z" /></svg>}
              </button>
              {tutorialStep === 'theme' && (
                <div className="absolute top-full right-0 mt-4 w-48 p-3 bg-amber-500 text-black text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-[0_0_30px_rgba(245,158,11,0.4)] animate-in fade-in slide-in-from-top-2 z-[60]">
                  Alterne para o modo claro aqui, se preferir.
                  <div className="absolute -top-1 right-6 w-2 h-2 bg-amber-500 rotate-45" />
                </div>
              )}
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-6 md:px-8 pt-20 md:pt-32">
          {appState === 'loading' && <LoadingScreen onComplete={() => setAppState('main')} />}

          <header 
            onClick={appState === 'main' ? scrollToGrid : undefined}
            className={`mb-24 md:mb-48 text-center space-y-8 md:space-y-12 flex flex-col items-center relative min-h-[85vh] md:min-h-[90vh] justify-center ${appState === 'main' ? 'cursor-pointer' : ''}`}
          >
            <Logo size="lg" className="mb-4 md:mb-8 opacity-40 animate-pulse" />
            <div className="inline-block px-5 py-2 rounded-full border border-current opacity-50 text-xs uppercase tracking-[0.3em] font-black">Incensos Artesanais</div>
            <h1 className="text-6xl md:text-[10rem] font-black tracking-tight leading-[0.8] animate-in fade-in slide-in-from-bottom-6">CHEIRO <br /> <span className="opacity-40">CERTEIRO!</span></h1>
            <div className="space-y-6 md:space-y-10 max-w-3xl mx-auto w-full">
              <Typewriter />
              {appState === 'intro' ? (
                <div className="relative flex flex-col items-center">
                  <button onClick={startExperience} className={`px-12 py-5 rounded-full font-black text-sm md:text-base uppercase tracking-[0.4em] hover:scale-105 active:scale-95 transition-all shadow-2xl ${isDarkMode ? 'bg-white text-black' : 'bg-black text-white'}`}>INICIAR EXPERIÊNCIA</button>
                </div>
              ) : <p className="text-lg md:text-2xl font-light opacity-65 px-4">Toque em um dos incensos para expandir sua essência e descobrir suas propriedades.</p>}
            </div>

            {appState === 'main' && (
              <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
                <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </div>
            )}
          </header>

          {appState === 'main' && (
            <div id="incense-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-20 pb-48 animate-in fade-in">
              {INCENSES.map((incense) => (
                <MemoizedIncenseCard 
                  key={incense.nome} 
                  incense={incense} 
                  isDarkMode={isDarkMode} 
                  quantity={cart[incense.nome] || 0} 
                  onUpdateQuantity={(q) => updateQuantity(incense.nome, q)} 
                  isLit={litIncense === incense.nome} 
                  onToggleLit={() => setLitIncense(litIncense === incense.nome ? null : incense.nome)} 
                />
              ))}
            </div>
          )}

          {isCheckoutOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-in fade-in">
              <div className="absolute inset-0 backdrop-blur-[64px] bg-black/60" onClick={() => setIsCheckoutOpen(false)} />
              <div className={`relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[3rem] p-6 md:p-12 border border-white/10 shadow-2xl flex flex-col ${isDarkMode ? 'bg-[#1C1C1E] text-white' : 'bg-white text-black'}`}>
                <button onClick={() => setIsCheckoutOpen(false)} aria-label="Fechar checkout" className="absolute top-6 right-6 opacity-60 hover:opacity-100"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" /></svg></button>
                
                {checkoutStep === 'summary' && (
                  <div className="space-y-8 animate-in slide-in-from-bottom-8 flex-1 flex flex-col">
                    <div className="text-center space-y-4"><h2 className="text-3xl md:text-5xl font-black tracking-tight">Seu Pedido</h2><p className="opacity-60 uppercase tracking-widest text-[10px] md:text-xs font-bold">Ajuste seus aromas selecionados</p></div>
                    <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar flex-1 max-h-[40vh]">
                      {cartEntries.length === 0 ? <div className="text-center py-12 opacity-40 italic">Vazio.</div> : cartEntries.map(([nome, q]) => (
                        <div key={nome} className="flex justify-between items-center py-4 border-b border-current border-opacity-5 gap-4">
                          <span className="font-bold text-base md:text-lg flex-1">{nome}</span>
                          <div className="flex items-center gap-3 bg-white/5 rounded-full p-1 border border-white/5">
                            <button onClick={() => updateQuantity(nome, q - 1)} aria-label={`Remover um ${nome}`} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors font-black text-lg">–</button>
                            <span className="w-6 text-center font-black text-sm" aria-live="polite">{q}</span>
                            <button onClick={() => updateQuantity(nome, q + 1)} aria-label={`Adicionar um ${nome}`} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors font-black text-lg">+</button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="pt-6 border-t border-white/5 space-y-2"><div className="flex justify-between items-center"><span className="text-sm md:text-lg font-black uppercase opacity-60">Total</span><span className="text-2xl md:text-4xl font-black tracking-tighter tabular-nums">R$ {totals.totalPrice.toFixed(2).replace('.', ',')}</span></div></div>
                    <button onClick={handleCheckoutNext} disabled={totals.totalItems === 0} className={`w-full py-5 rounded-full font-black text-sm uppercase tracking-[0.3em] transition-all disabled:opacity-20 ${isDarkMode ? 'bg-white text-black' : 'bg-black text-white'}`}>Avançar para Entrega</button>
                  </div>
                )}

                {checkoutStep === 'selection' && (
                  <div className="text-center space-y-8 animate-in slide-in-from-bottom-8 flex-1">
                    <div className="space-y-4"><h2 className="text-3xl md:text-4xl font-black tracking-tight">Como deseja receber?</h2><p className="opacity-60 uppercase tracking-widest text-[10px] md:text-xs font-bold">Selecione o tipo de entrega</p></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <button onClick={() => { setDeliveryMethod('hands'); setCheckoutStep('identification'); }} className={`p-8 rounded-[2rem] border transition-all ${isDarkMode ? 'border-white/5 bg-white/5 hover:bg-white/10' : 'border-black/5 bg-black/5 hover:bg-black/10'}`}><div className="text-3xl mb-4">🤝</div><h3 className="font-black text-lg uppercase tracking-tighter">Em Mãos</h3></button>
                      <button onClick={() => { setDeliveryMethod('shipping'); setCheckoutStep('shipping'); }} className={`p-8 rounded-[2rem] border transition-all ${isDarkMode ? 'border-white/5 bg-white/5 hover:bg-white/10' : 'border-black/5 bg-black/5 hover:bg-black/10'}`}><div className="text-3xl mb-4">📦</div><h3 className="font-black text-lg uppercase tracking-tighter">Correio</h3></button>
                    </div>
                  </div>
                )}

                {checkoutStep === 'shipping' && (
                  <div className="space-y-8 animate-in slide-in-from-bottom-8 flex-1 overflow-y-auto custom-scrollbar">
                    <div className="text-center space-y-4">
                      <h2 className="text-3xl md:text-4xl font-black tracking-tight">Dados de Envio</h2>
                      <p className="opacity-60 uppercase tracking-widest text-[10px] md:text-xs font-bold mb-8">Informações completas para entrega via Correios</p>
                    </div>
                    <div className="space-y-4 px-1">
                      <input type="text" value={userData.nome} onChange={(e) => setUserData({...userData, nome: e.target.value})} placeholder="Nome Completo" className={`w-full px-6 py-4 rounded-full border transition-all ${isDarkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10 text-black'} outline-none focus:border-orange-500/50`} />
                      <input type="email" value={userData.email} onChange={(e) => setUserData({...userData, email: e.target.value.replace(/\s/g, '')})} placeholder="Seu melhor e-mail" className={`w-full px-6 py-4 rounded-full border transition-all ${isDarkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10 text-black'} outline-none focus:border-orange-500/50`} />
                      <input type="text" value={userData.telefone} onChange={(e) => setUserData({...userData, telefone: formatTelefone(e.target.value)})} placeholder="Telefone (DDD + Número)" className={`w-full px-6 py-4 rounded-full border transition-all ${isDarkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10 text-black'} outline-none focus:border-orange-500/50`} />
                      <input type="text" value={userData.rua} onChange={(e) => setUserData({...userData, rua: e.target.value})} placeholder="Rua / Logradouro" className={`w-full px-6 py-4 rounded-full border transition-all ${isDarkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10 text-black'} outline-none focus:border-orange-500/50`} />
                      <div className="grid grid-cols-2 gap-4">
                          <input type="text" value={userData.numero} onChange={(e) => setUserData({...userData, numero: e.target.value})} placeholder="Número" className={`w-full px-6 py-4 rounded-full border transition-all ${isDarkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10 text-black'} outline-none focus:border-orange-500/50`} />
                          <input type="text" value={userData.bairro} onChange={(e) => setUserData({...userData, bairro: e.target.value})} placeholder="Bairro" className={`w-full px-6 py-4 rounded-full border transition-all ${isDarkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10 text-black'} outline-none focus:border-orange-500/50`} />
                      </div>
                      <div className="grid grid-cols-[1fr_80px] gap-4">
                        <input list="city-options-shipping" value={userData.cidade} disabled={!userData.uf} onChange={(e) => setUserData({...userData, cidade: e.target.value})} placeholder="Cidade" className={`w-full px-6 py-4 rounded-full border transition-all ${isDarkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10 text-black'} outline-none focus:border-orange-500/50`} />
                        <datalist id="city-options-shipping">{availableCities.map(city => <option key={city} value={city} />)}</datalist>
                        <select value={userData.uf} onChange={(e) => setUserData({...userData, uf: e.target.value, cidade: ''})} className={`w-full px-4 py-4 rounded-full border bg-transparent ${isDarkMode ? 'border-white/10 text-white' : 'border-black/10 text-black'} outline-none`}><option value="">UF</option>{BRAZIL_STATES.map(st => <option key={st.code} value={st.code} className="bg-stone-900">{st.code}</option>)}</select>
                      </div>
                      <input type="text" value={userData.cep} onChange={(e) => setUserData({...userData, cep: e.target.value.replace(/\D/g, '').slice(0, 8)})} placeholder="CEP (8 dígitos)" className={`w-full px-6 py-4 rounded-full border transition-all ${isDarkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10 text-black'} outline-none focus:border-orange-500/50`} />
                      <input type="text" value={userData.documento} onChange={(e) => setUserData({...userData, documento: e.target.value.replace(/\D/g, '')})} placeholder="CPF ou CNPJ" className={`w-full px-6 py-4 rounded-full border transition-all ${isDarkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10 text-black'} outline-none focus:border-orange-500/50`} />
                    </div>
                    <button onClick={handleCheckoutNext} className={`w-full py-6 rounded-full font-black text-sm uppercase tracking-[0.3em] transition-all shadow-2xl ${isDarkMode ? 'bg-white text-black' : 'bg-black text-white'}`}>Continuar para Pagamento</button>
                  </div>
                )}

                {checkoutStep === 'payment' && (
                  <div className="text-center space-y-12 animate-in slide-in-from-bottom-8 flex-1">
                    <div className="space-y-4">
                      <h2 className="text-3xl md:text-4xl font-black tracking-tight">Pagamento</h2>
                      <p className="opacity-60 uppercase tracking-widest text-[10px] md:text-xs font-bold mb-8">Escolha sua forma de preferência</p>
                    </div>
                    <div className={`grid gap-4 ${deliveryMethod === 'shipping' ? 'grid-cols-1 max-w-xs mx-auto' : 'grid-cols-1 md:grid-cols-2'}`}>
                      <button onClick={() => { setPaymentMethod('pix'); handleCheckoutNext(); }} className={`p-8 rounded-[2rem] border transition-all ${isDarkMode ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-black/5 border-black/10 hover:bg-black/10'}`}>📱 PIX</button>
                      {deliveryMethod !== 'shipping' && (
                        <button onClick={() => { setPaymentMethod('dinheiro'); handleCheckoutNext(); }} className={`p-8 rounded-[2rem] border transition-all ${isDarkMode ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-black/5 border-black/10 hover:bg-black/10'}`}>💵 Dinheiro</button>
                      )}
                    </div>
                  </div>
                )}

                {checkoutStep === 'identification' && (
                  <div className="space-y-10 animate-in slide-in-from-bottom-8 text-center flex-1">
                    <h2 className="text-3xl md:text-4xl font-black tracking-tight">Contato Final</h2>
                    <p className="opacity-60 uppercase tracking-widest text-[10px] md:text-xs font-bold mb-8">Dados essenciais para sua retirada</p>
                    <div className="space-y-4">
                      <input type="text" value={userData.nome} onChange={(e) => setUserData({...userData, nome: e.target.value})} placeholder="Nome Completo" className={`w-full px-6 py-4 rounded-full border transition-all ${isDarkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10 text-black'} outline-none focus:border-orange-500/50`} />
                      <input type="email" value={userData.email} onChange={(e) => setUserData({...userData, email: e.target.value.replace(/\s/g, '')})} placeholder="E-mail" className={`w-full px-6 py-4 rounded-full border transition-all ${isDarkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10 text-black'} outline-none focus:border-orange-500/50`} />
                      <input type="text" value={userData.telefone} onChange={(e) => setUserData({...userData, telefone: formatTelefone(e.target.value)})} placeholder="Telefone (DDD + Número)" className={`w-full px-6 py-4 rounded-full border transition-all ${isDarkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10 text-black'} outline-none focus:border-orange-500/50`} />
                      <input type="text" value={userData.cep} onChange={(e) => setUserData({...userData, cep: e.target.value.replace(/\D/g, '').slice(0, 8)})} placeholder="CEP (8 dígitos)" className={`w-full px-6 py-4 rounded-full border transition-all ${isDarkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10 text-black'} outline-none focus:border-orange-500/50`} />
                    </div>
                    <button onClick={handleCheckoutNext} className={`w-full py-6 rounded-full font-black text-sm uppercase tracking-[0.3em] transition-all shadow-2xl ${isDarkMode ? 'bg-white text-black' : 'bg-black text-white'}`}>Continuar para Pagamento</button>
                  </div>
                )}

                {checkoutStep === 'final_pix' && (
                  <div className="text-center space-y-8 animate-in slide-in-from-bottom-8 flex-1">
                    <h2 className="text-3xl font-black tracking-tight">Pagamento PIX</h2>
                    <p className="opacity-75 text-sm md:text-base leading-relaxed max-w-xs mx-auto">
                      Para finalizar encomenda, basta fazer o PIX para nossa chave:
                    </p>
                    <div className="p-6 rounded-[2rem] border border-amber-500/20 bg-amber-500/5">
                      <p className="text-lg font-black text-amber-500 break-all mb-4">{PIX_KEY}</p>
                      <button 
                        onClick={() => { navigator.clipboard.writeText(PIX_KEY); setCopied(true); setTimeout(() => setCopied(false), 2000); }} 
                        className={`px-8 py-3 rounded-full font-black text-[10px] uppercase tracking-widest transition-all ${copied ? 'bg-green-500 text-white' : 'bg-white/10'}`}
                      >
                        {copied ? '✓ COPIADO!' : 'COPIAR CHAVE'}
                      </button>
                    </div>
                    <p className="text-2xl md:text-4xl font-black tabular-nums">R$ {totals.totalPrice.toFixed(2).replace('.', ',')}</p>
                    <button onClick={sendWhatsAppOrder} className={`w-full py-6 rounded-full font-black text-sm uppercase tracking-[0.3em] transition-all shadow-2xl ${isDarkMode ? 'bg-white text-black' : 'bg-black text-white'}`}>Enviar comprovante no whatsapp</button>
                  </div>
                )}

                {checkoutStep === 'final_cash' && (
                  <div className="text-center space-y-12 animate-in slide-in-from-bottom-8 flex-1">
                    <h2 className="text-3xl md:text-4xl font-black tracking-tight leading-tight">Pagamento em Dinheiro</h2>
                    <p className="opacity-75 text-base md:text-lg leading-relaxed">Acertaremos pessoalmente na entrega.</p>
                    <p className="text-2xl md:text-4xl font-black tabular-nums">R$ {totals.totalPrice.toFixed(2).replace('.', ',')}</p>
                    <button onClick={sendWhatsAppOrder} className={`w-full py-6 rounded-full font-black text-sm uppercase tracking-[0.3em] transition-all shadow-2xl ${isDarkMode ? 'bg-white text-black' : 'bg-black text-white'}`}>Confirmar no WhatsApp</button>
                  </div>
                )}
              </div>
            </div>
          )}

          {validationError && (
            <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 animate-in fade-in zoom-in-95" role="alert">
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setValidationError(null)} />
              <div className={`relative max-w-sm w-full p-8 rounded-[2.5rem] border border-red-500/20 text-center shadow-2xl ${isDarkMode ? 'bg-[#1C1C1E] text-white' : 'bg-white text-black'}`}>
                <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6"><svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg></div>
                <h2 className="text-xl font-black mb-4 uppercase tracking-tight">Ops! Dados Incompletos</h2>
                <p className="opacity-75 text-sm leading-relaxed mb-8">{validationError}</p>
                <button onClick={() => setValidationError(null)} className="w-full py-4 rounded-full bg-red-500 text-white font-black uppercase tracking-widest text-xs hover:bg-red-600 transition-colors">Vou corrigir</button>
              </div>
            </div>
          )}

          {showGiftPopup && (
            <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 animate-in fade-in" role="dialog">
              <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setShowGiftPopup(false)} />
              <div className={`relative max-w-sm w-full p-10 rounded-[3rem] border border-orange-500/30 text-center shadow-2xl ${isDarkMode ? 'bg-[#1C1C1E] text-white' : 'bg-white text-black'}`}>
                <div className="text-6xl mb-6 animate-bounce">🎁</div><h2 className="text-2xl font-black mb-4">Você ganhou um presente!</h2><p className="opacity-75 text-sm mb-8">O quinto incenso é por conta da casa, viu?</p>
                <button onClick={() => setShowGiftPopup(false)} className="w-full py-5 rounded-full bg-orange-500 text-white font-black uppercase tracking-widest text-xs">Vou escolher!</button>
              </div>
            </div>
          )}

          <footer className="mt-20 pt-20 pb-20 border-t border-white/5 text-center flex flex-col items-center gap-16">
            <p className="opacity-80 text-xl md:text-2xl tracking-[0.3em] font-black uppercase">CHEIRO CERTEIRO</p>
            <div className="flex flex-col md:flex-row items-center gap-6 pt-12"><Logo size="md" className="opacity-75" /><p className="opacity-60 text-xs md:text-sm tracking-widest font-bold uppercase">Cheiro Certeiro:<br />Desde 1988 criando aromas memoráveis.</p></div>
          </footer>
        </main>

        {appState === 'main' && totals.totalItems > 0 && !isCheckoutOpen && (
          <div className="fixed bottom-0 left-0 w-full z-[80] px-4 pb-4 md:px-8 md:pb-8 pointer-events-none animate-in slide-in-from-bottom-full duration-500">
            <div className={`max-w-2xl mx-auto backdrop-blur-[40px] border border-white/10 shadow-2xl rounded-[2.5rem] px-6 md:px-8 py-4 md:py-6 flex items-center justify-between gap-4 pointer-events-auto transition-all ${isDarkMode ? 'bg-black/70' : 'bg-white/70'}`}>
              <div className="flex items-center gap-3">
                <div className="bg-orange-600 text-white w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-black text-[10px] md:text-sm shadow-xl shadow-orange-600/30 tabular-nums">{totals.totalItems}</div>
                <span className="font-black text-lg md:text-2xl tracking-tighter tabular-nums">R$ {totals.totalPrice.toFixed(2).replace('.', ',')}</span>
              </div>
              <button onClick={() => { setCheckoutStep('summary'); setIsCheckoutOpen(true); }} className={`px-6 md:px-10 py-3 md:py-4 rounded-[1.5rem] font-black text-[10px] md:text-sm uppercase tracking-[0.15em] hover:scale-105 active:scale-95 transition-all shadow-xl ${isDarkMode ? 'bg-white text-black' : 'bg-black text-white'}`}>AVANÇAR</button>
            </div>
          </div>
        )}

        <style>{`
          .custom-scrollbar::-webkit-scrollbar { width: 4px; }
          .custom-scrollbar::-webkit-scrollbar-track { background: rgba(255, 255, 255, 0.05); border-radius: 10px; }
          .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.2); border-radius: 10px; }
        `}</style>
      </div>
    </ErrorBoundary>
  );
};

export default App;
