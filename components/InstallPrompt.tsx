
import React, { useState, useEffect } from 'react';

interface InstallPromptProps {
  deferredPrompt: any;
  onInstall: () => void;
}

const InstallPrompt: React.FC<InstallPromptProps> = ({ deferredPrompt, onInstall }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showIOSInstructions, setShowIOSInstructions] = useState(false);

  useEffect(() => {
    // Check if app is already installed/in standalone mode
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches 
      || (window.navigator as any).standalone 
      || document.referrer.includes('android-app://');

    if (isStandalone) return;

    // Detect iOS
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    setIsIOS(ios);

    // Show after 3 seconds delay for better UX
    const timer = setTimeout(() => {
      if (deferredPrompt || ios) {
        setIsVisible(true);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [deferredPrompt]);

  const handleInstallClick = async () => {
    if (isIOS) {
      setShowIOSInstructions(true);
    } else if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        onInstall();
        setIsVisible(false);
      }
    }
  };

  if (!isVisible) return null;

  return (
    <>
      <div className="fixed bottom-6 left-4 right-4 z-50 animate-slide-up">
        <div className="bg-slate-900 text-white p-4 rounded-[2rem] shadow-2xl flex items-center justify-between border border-white/10 backdrop-blur-md bg-opacity-95">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-xl shadow-inner">
              🚚
            </div>
            <div>
              <h4 className="font-bold text-sm">Instale o App</h4>
              <p className="text-[10px] text-slate-400 font-medium">Acesso rápido e ofertas exclusivas</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setIsVisible(false)} 
              className="px-3 py-2 text-slate-400 text-xs font-bold"
            >
              Agora não
            </button>
            <button 
              onClick={handleInstallClick}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl font-bold text-xs transition-all active:scale-95 shadow-lg shadow-blue-500/20"
            >
              Instalar
            </button>
          </div>
        </div>
      </div>

      {/* iOS Modal Instructions */}
      {showIOSInstructions && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setShowIOSInstructions(false)}>
          <div className="bg-white w-full max-w-sm rounded-[2.5rem] p-8 space-y-6 animate-slide-up" onClick={e => e.stopPropagation()}>
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mx-auto text-3xl mb-4">
                📱
              </div>
              <h3 className="text-xl font-black text-slate-900">Adicionar à Tela de Início</h3>
              <p className="text-slate-500 text-sm">Siga os passos abaixo para ter o app no seu iPhone:</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
                  <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                </div>
                <p className="text-sm font-bold text-slate-700">1. Toque no ícone de compartilhar</p>
              </div>
              <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
                  <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <p className="text-sm font-bold text-slate-700">2. Escolha 'Adicionar à Tela de Início'</p>
              </div>
            </div>

            <button 
              onClick={() => setShowIOSInstructions(false)}
              className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all"
            >
              Entendi
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default InstallPrompt;
