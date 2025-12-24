
import React from 'react';

interface HeaderProps {
  logoImage: string | null;
  onCartClick: () => void;
  cartCount: number;
  loyaltyPoints: number;
  loyaltyEnabled: boolean;
  onHomeClick: () => void;
  onHistoryClick: () => void;
  onAdminClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ logoImage, onCartClick, cartCount, loyaltyPoints, loyaltyEnabled, onHomeClick, onHistoryClick, onAdminClick }) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={onHomeClick}
        >
          {logoImage ? (
            <img 
              src={logoImage} 
              alt="Logo" 
              className="w-10 h-10 rounded-xl object-contain shadow-lg bg-white p-0.5 border border-slate-100" 
            />
          ) : (
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-200">
              A
            </div>
          )}
          <span className="font-bold text-xl tracking-tight hidden sm:block">
            Acqua<span className="text-orange-500">Gás</span>
          </span>
        </div>

        <nav className="flex items-center gap-2 sm:gap-4">
          <div className="hidden md:flex items-center gap-4 border-r border-slate-200 pr-4 mr-2">
            <button 
              onClick={onHomeClick}
              className="text-slate-600 hover:text-blue-600 font-medium transition-colors text-sm"
            >
              Catálogo
            </button>
            <button 
              onClick={onHistoryClick}
              className="text-slate-600 hover:text-blue-600 font-medium transition-colors text-sm"
            >
              Meus Pedidos
            </button>
          </div>

          {/* Loyalty Badge */}
          {loyaltyEnabled && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 rounded-full border border-amber-100">
              <span className="text-amber-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </span>
              <span className="text-xs font-bold text-amber-700">{loyaltyPoints} pts</span>
            </div>
          )}
          
          <div className="flex items-center gap-1">
            <button 
              onClick={onAdminClick}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-all"
              title="Área Administrativa"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
            </button>

            <button 
              onClick={onCartClick}
              className="relative p-2 bg-slate-100 hover:bg-slate-200 rounded-full transition-all group"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
