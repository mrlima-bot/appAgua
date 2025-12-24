
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import TrackingView from './components/TrackingView';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import InstallPrompt from './components/InstallPrompt';
import { PRODUCTS as INITIAL_PRODUCTS_RAW, INITIAL_CATEGORIES, DELIVERY_WINDOWS, LOYALTY_CONFIG } from './constants';
import { Product, Category, CartItem, Order, OrderStatus, LoyaltySettings } from './types';

// Initialize products with isActive true
const INITIAL_PRODUCTS: Product[] = INITIAL_PRODUCTS_RAW.map(p => ({ ...p, isActive: true }));

enum View {
  CATALOG,
  CHECKOUT,
  TRACKING,
  HISTORY,
  PROMOTIONS,
  ADMIN_LOGIN,
  ADMIN_DASHBOARD
}

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.CATALOG);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  
  // Customization Settings
  const [logoImage, setLogoImage] = useState<string | null>(null);
  const [bannerImage, setBannerImage] = useState('https://images.unsplash.com/photo-1523362622744-8c130750b39e?auto=format&fit=crop&q=80&w=1200');
  const [bannerTitle, setBannerTitle] = useState('Entrega Express em Minutos.');

  // Store Settings
  const [whatsappNumber, setWhatsappNumber] = useState('5511999999999');
  const [loyaltySettings, setLoyaltySettings] = useState<LoyaltySettings>({
    enabled: true,
    pointsPerReal: LOYALTY_CONFIG.POINTS_PER_REAL,
    redemptionThreshold: LOYALTY_CONFIG.REDEMPTION_THRESHOLD,
    redemptionValue: LOYALTY_CONFIG.REDEMPTION_VALUE
  });

  // PWA Install State
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [loyaltyPoints, setLoyaltyPoints] = useState(120); 
  const [redeemPoints, setRedeemPoints] = useState(false);
  const [address, setAddress] = useState('');
  const [selectedTime, setSelectedTime] = useState(DELIVERY_WINDOWS[0]);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountAmount = (loyaltySettings.enabled && redeemPoints) ? loyaltySettings.redemptionValue : 0;
  const total = Math.max(0, subtotal - discountAmount);

  const activeProducts = products.filter(p => p.isActive);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => {
      const updated = prev.map(item => {
        if (item.product.id === id) {
          const newQty = Math.max(0, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      });
      return updated.filter(item => item.quantity > 0);
    });
  };

  const placeOrder = () => {
    if (!address.trim()) return alert('Informe o endereço.');
    
    const orderId = Math.random().toString(36).substr(2, 9).toUpperCase();
    const pointsEarned = loyaltySettings.enabled ? Math.floor(total * loyaltySettings.pointsPerReal) : 0;
    
    // 1. Format WhatsApp Message
    const itemDetails = cart.map(item => `- ${item.quantity}x ${item.product.name} (R$ ${(item.product.price * item.quantity).toFixed(2)})`).join('\n');
    
    const message = `*NOVO PEDIDO - ACQUAGÁS* 🚚\n` +
                    `--------------------------\n` +
                    `*Pedido:* #${orderId}\n` +
                    `*Endereço:* ${address}\n` +
                    `*Horário:* ${selectedTime}\n\n` +
                    `*ITENS:*\n${itemDetails}\n\n` +
                    `*RESUMO:*\n` +
                    `Subtotal: R$ ${subtotal.toFixed(2)}\n` +
                    (discountAmount > 0 ? `Desconto Fidelidade: -R$ ${discountAmount.toFixed(2)}\n` : '') +
                    `*TOTAL: R$ ${total.toFixed(2)}*\n\n` +
                    `_Enviado via AcquaGás Express_`;

    // 2. Open WhatsApp - ALWAYS USES THE CURRENT REGISTERED NUMBER
    const encodedMessage = encodeURIComponent(message);
    const cleanNumber = whatsappNumber.replace(/\D/g, ''); // Ensure only digits
    const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');

    // 3. Update Internal State
    const newOrder: Order = {
      id: orderId, items: cart, total, status: OrderStatus.PENDING,
      address, scheduledTime: selectedTime, createdAt: new Date(),
      pointsEarned, discountApplied: discountAmount
    };

    if (loyaltySettings.enabled) {
      setLoyaltyPoints(prev => prev + pointsEarned - (redeemPoints ? loyaltySettings.redemptionThreshold : 0));
    }

    setOrders([newOrder, ...orders]);
    setActiveOrder(newOrder);
    setCart([]); 
    setRedeemPoints(false);
    setCurrentView(View.TRACKING);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        logoImage={logoImage}
        cartCount={cart.reduce((s, i) => s + i.quantity, 0)}
        loyaltyPoints={loyaltyPoints}
        loyaltyEnabled={loyaltySettings.enabled}
        onCartClick={() => setIsCartOpen(true)}
        onHomeClick={() => setCurrentView(View.CATALOG)}
        onHistoryClick={() => setCurrentView(View.HISTORY)}
        onAdminClick={() => setCurrentView(isAdminAuthenticated ? View.ADMIN_DASHBOARD : View.ADMIN_LOGIN)}
      />

      <main className="container mx-auto px-4 py-8 flex-grow">
        {(currentView === View.CATALOG || currentView === View.PROMOTIONS) && (
          <div className="space-y-12">
            <section className="rounded-[3rem] p-8 sm:p-12 text-white shadow-2xl overflow-hidden relative min-h-[300px] flex items-center">
              <img 
                src={bannerImage} 
                alt="Banner" 
                className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/40 to-transparent" />
              
              <div className="max-w-2xl relative z-10">
                {loyaltySettings.enabled && (
                  <div className="inline-flex bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold mb-4 backdrop-blur-md">
                    FIDELIDADE ATIVA
                  </div>
                )}
                <h1 className="text-4xl sm:text-5xl font-black mb-4 leading-tight drop-shadow-lg">
                  {bannerTitle}
                </h1>
                <p className="text-blue-100 text-lg font-medium max-w-md drop-shadow-md">
                  Peça agora e receba em casa com a velocidade que você precisa.
                </p>
              </div>
            </section>

            <div className="flex flex-wrap gap-4 mb-8">
              <button onClick={() => setCurrentView(View.CATALOG)} className={`px-6 py-2 rounded-2xl font-bold ${currentView === View.CATALOG ? 'bg-blue-600 text-white shadow-lg' : 'bg-white text-slate-600 border border-slate-100'}`}>Todos</button>
              <button onClick={() => setCurrentView(View.PROMOTIONS)} className={`px-6 py-2 rounded-2xl font-bold ${currentView === View.PROMOTIONS ? 'bg-red-600 text-white shadow-lg' : 'bg-white text-slate-600 border border-slate-100'}`}>Ofertas</button>
            </div>

            {currentView === View.PROMOTIONS ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {activeProducts.filter(p => p.isPromo).map(p => (
                  <ProductCard key={p.id} product={p} category={categories.find(c => c.id === p.categoryId)} onAddToCart={addToCart} />
                ))}
              </div>
            ) : (
              categories.map(cat => {
                const catProducts = activeProducts.filter(p => p.categoryId === cat.id);
                if (catProducts.length === 0) return null;
                return (
                  <div key={cat.id} className="space-y-6">
                    <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3">
                      <span className="w-1.5 h-6 bg-blue-600 rounded-full"></span>
                      {cat.name}
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                      {catProducts.map(p => (
                        <ProductCard key={p.id} product={p} category={cat} onAddToCart={addToCart} />
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {currentView === View.CHECKOUT && (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-black text-slate-900 mb-8">Checkout</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                  <h3 className="text-xl font-bold mb-4">📍 Entrega</h3>
                  <textarea value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Endereço completo..." className="w-full h-32 p-4 rounded-2xl bg-slate-50 outline-none" />
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                  <h3 className="text-xl font-bold mb-4">⏰ Horário</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {DELIVERY_WINDOWS.map(window => (
                      <button key={window} onClick={() => setSelectedTime(window)} className={`text-left p-4 rounded-xl border transition-all ${selectedTime === window ? 'bg-blue-50 border-blue-600 text-blue-700 font-bold' : 'bg-white border-slate-100'}`}>{window}</button>
                    ))}
                  </div>
                </div>

                {loyaltySettings.enabled && loyaltyPoints >= loyaltySettings.redemptionThreshold && (
                  <div className="bg-amber-50 p-6 rounded-3xl border border-amber-200 shadow-sm flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-amber-900">🎁 Usar Desconto Fidelidade?</h4>
                      <p className="text-sm text-amber-700">Você tem {loyaltyPoints} pontos. Troque {loyaltySettings.redemptionThreshold} pontos por R$ {loyaltySettings.redemptionValue.toFixed(2)} de desconto!</p>
                    </div>
                    <button 
                      onClick={() => setRedeemPoints(!redeemPoints)}
                      className={`px-6 py-2 rounded-xl font-bold transition-all ${redeemPoints ? 'bg-amber-500 text-white' : 'bg-white text-amber-600 border border-amber-300'}`}
                    >
                      {redeemPoints ? 'Aplicado!' : 'Resgatar'}
                    </button>
                  </div>
                )}
              </div>
              <div className="lg:col-span-1">
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm sticky top-24">
                  <h3 className="text-xl font-bold mb-6">Resumo</h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-slate-500"><span>Subtotal</span><span>R$ {subtotal.toFixed(2)}</span></div>
                    {redeemPoints && (
                       <div className="flex justify-between text-green-600 font-bold"><span>Desconto Fidelidade</span><span>-R$ {discountAmount.toFixed(2)}</span></div>
                    )}
                  </div>
                  <div className="pt-6 border-t border-slate-100 mb-8 space-y-2 text-2xl font-black text-slate-900">
                    <div className="flex justify-between"><span>Total</span><span>R$ {total.toFixed(2)}</span></div>
                  </div>
                  <button onClick={placeOrder} className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 active:scale-95 transition-all">Confirmar e Enviar WhatsApp</button>
                  <p className="text-[10px] text-center text-slate-400 mt-4">Ao confirmar, o pedido será enviado para o WhatsApp cadastrado: <strong>{whatsappNumber}</strong></p>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentView === View.TRACKING && activeOrder && <TrackingView order={activeOrder} />}
        
        {currentView === View.HISTORY && (
          <div className="max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl font-black">Histórico</h2>
            <div className="grid grid-cols-1 gap-4">
              {orders.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 text-slate-400">Nenhum pedido realizado ainda.</div>
              ) : (
                orders.map(o => (
                  <div key={o.id} className="bg-white p-6 rounded-3xl border border-slate-100 flex justify-between items-center shadow-sm">
                    <div><span className="text-xs text-slate-400 font-bold">#{o.id}</span><h4 className="font-bold text-slate-800">{o.address}</h4></div>
                    <button onClick={() => { setActiveOrder(o); setCurrentView(View.TRACKING); }} className="px-6 py-3 bg-slate-100 text-slate-700 rounded-2xl font-bold text-sm hover:bg-slate-200">Ver Tracking</button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {currentView === View.ADMIN_LOGIN && <AdminLogin onLogin={(s) => { if(s) { setIsAdminAuthenticated(true); setCurrentView(View.ADMIN_DASHBOARD); }}} />}
        
        {currentView === View.ADMIN_DASHBOARD && isAdminAuthenticated && (
          <AdminDashboard 
            products={products} categories={categories} whatsappNumber={whatsappNumber} loyaltySettings={loyaltySettings}
            bannerImage={bannerImage}
            bannerTitle={bannerTitle}
            logoImage={logoImage || ''}
            onUpdateBanner={(img, title) => { setBannerImage(img); setBannerTitle(title); }}
            onUpdateLogo={(img) => setLogoImage(img)}
            onAddProduct={(p) => setProducts([p, ...products])} 
            onUpdateProduct={(up) => setProducts(products.map(p => p.id === up.id ? up : p))}
            onRemoveProduct={(id) => setProducts(products.filter(p => p.id !== id))}
            onAddCategory={(c) => setCategories([...categories, c])}
            onRemoveCategory={(id) => setCategories(categories.filter(c => c.id !== id))}
            onUpdateWhatsapp={setWhatsappNumber} onUpdateLoyalty={setLoyaltySettings}
            onLogout={() => { setIsAdminAuthenticated(false); setCurrentView(View.CATALOG); }} 
          />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-12 text-center">
        <p className="text-slate-300 text-[10px] font-medium uppercase tracking-widest">© 2024 • AcquaGás Express • Qualidade em cada entrega</p>
      </footer>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} items={cart} onUpdateQuantity={updateQuantity} onCheckout={() => { setIsCartOpen(false); setCurrentView(View.CHECKOUT); }} />
      <InstallPrompt deferredPrompt={deferredPrompt} onInstall={() => setDeferredPrompt(null)} />
    </div>
  );
};

export default App;
