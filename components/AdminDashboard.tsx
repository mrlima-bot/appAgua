
import React, { useState, useEffect, useRef } from 'react';
import { Product, Category, LoyaltySettings } from '../types';

interface AdminDashboardProps {
  products: Product[];
  categories: Category[];
  whatsappNumber: string;
  loyaltySettings: LoyaltySettings;
  bannerImage: string;
  bannerTitle: string;
  logoImage: string;
  onUpdateBanner: (img: string, title: string) => void;
  onUpdateLogo: (img: string) => void;
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onRemoveProduct: (id: string) => void;
  onAddCategory: (category: Category) => void;
  onRemoveCategory: (id: string) => void;
  onUpdateWhatsapp: (num: string) => void;
  onUpdateLoyalty: (settings: LoyaltySettings) => void;
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  products, categories, whatsappNumber, loyaltySettings,
  bannerImage, bannerTitle, logoImage, onUpdateBanner, onUpdateLogo,
  onAddProduct, onUpdateProduct, onRemoveProduct, onAddCategory, onRemoveCategory,
  onUpdateWhatsapp, onUpdateLoyalty, onLogout 
}) => {
  const [tab, setTab] = useState<'products' | 'categories' | 'settings'>('products');
  
  // Product Form states
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [catId, setCatId] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [isPromo, setIsPromo] = useState(false);
  const [originalPrice, setOriginalPrice] = useState('');

  // Refs for file inputs
  const productFileRef = useRef<HTMLInputElement>(null);
  const bannerFileRef = useRef<HTMLInputElement>(null);
  const logoFileRef = useRef<HTMLInputElement>(null);

  // Settings local states
  const [localWhatsapp, setLocalWhatsapp] = useState(whatsappNumber);
  const [localBannerImg, setLocalBannerImg] = useState(bannerImage);
  const [localBannerTitle, setLocalBannerTitle] = useState(bannerTitle);
  const [localLogoImg, setLocalLogoImg] = useState(logoImage);

  useEffect(() => {
    if (categories.length > 0 && !catId) setCatId(categories[0].id);
  }, [categories, catId]);

  const resetProductForm = () => {
    setEditingId(null); setName(''); setPrice(''); setCatId(categories[0]?.id || '');
    setDescription(''); setImage(''); setIsPromo(false); setOriginalPrice('');
  };

  const handleEditClick = (p: Product) => {
    setEditingId(p.id); setName(p.name); setPrice(p.price.toString());
    setCatId(p.categoryId); setDescription(p.description); setImage(p.image);
    setIsPromo(!!p.isPromo); setOriginalPrice(p.originalPrice?.toString() || '');
    setTab('products'); window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'product' | 'banner' | 'logo') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        if (target === 'product') setImage(base64String);
        else if (target === 'banner') setLocalBannerImg(base64String);
        else setLocalLogoImg(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGlobalSettingsUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateWhatsapp(localWhatsapp);
    onUpdateBanner(localBannerImg, localBannerTitle);
    onUpdateLogo(localLogoImg);
    alert('Configurações da Loja atualizadas com sucesso!');
  };

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900">Painel de Controle</h2>
          <p className="text-slate-500">Gestão do seu negócio</p>
        </div>
        <div className="flex gap-2">
          <div className="bg-slate-100 p-1 rounded-2xl flex">
            <button onClick={() => setTab('products')} className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${tab === 'products' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}>Produtos</button>
            <button onClick={() => setTab('categories')} className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${tab === 'categories' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}>Categorias</button>
            <button onClick={() => setTab('settings')} className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${tab === 'settings' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}>Ajustes</button>
          </div>
          <button onClick={onLogout} className="px-4 py-2 bg-red-50 text-red-600 font-bold rounded-xl hover:bg-red-100 transition-colors">Sair</button>
        </div>
      </div>

      {tab === 'products' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl sticky top-24">
              <h3 className="text-lg font-bold mb-4">{editingId ? 'Editar Produto' : 'Novo Produto'}</h3>
              <form onSubmit={(e) => {
                e.preventDefault();
                const pData = { id: editingId || `p-${Date.now()}`, name, price: parseFloat(price), categoryId: catId, description, image, unit: 'un', isPromo, originalPrice: originalPrice ? parseFloat(originalPrice) : undefined, isActive: true };
                editingId ? onUpdateProduct(pData) : onAddProduct(pData);
                resetProductForm();
              }} className="space-y-3">
                <input value={name} onChange={(e) => setName(e.target.value)} className="w-full p-3 rounded-xl bg-slate-50 border-none text-sm" placeholder="Nome do Produto" required />
                <select value={catId} onChange={(e) => setCatId(e.target.value)} className="w-full p-3 rounded-xl bg-slate-50 border-none text-sm">
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full p-3 rounded-xl bg-slate-50 border-none text-sm" placeholder="Preço (R$)" required />
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full p-3 rounded-xl bg-slate-50 border-none text-sm h-20" placeholder="Descrição rápida" required />
                <div className="flex gap-2">
                  <input value={image} onChange={(e) => setImage(e.target.value)} className="flex-grow p-3 rounded-xl bg-slate-50 border-none text-xs" placeholder="URL ou Upload" required />
                  <button type="button" onClick={() => productFileRef.current?.click()} className="px-3 bg-blue-50 text-blue-600 rounded-xl"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" /></svg></button>
                  <input type="file" ref={productFileRef} onChange={(e) => handleFileUpload(e, 'product')} className="hidden" accept="image/*" />
                </div>
                <button type="submit" className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold">{editingId ? 'Salvar' : 'Adicionar'}</button>
              </form>
            </div>
          </div>
          <div className="lg:col-span-2 space-y-4">
            {products.map(p => (
              <div key={p.id} className="bg-white p-4 rounded-3xl border border-slate-100 flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <img src={p.image} className="w-16 h-16 rounded-2xl object-cover" />
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">{p.name}</h4>
                    <p className="text-xs text-blue-600 font-bold">R$ {p.price.toFixed(2)}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleEditClick(p)} className="px-4 py-2 bg-slate-100 rounded-xl text-xs font-bold">Editar</button>
                  <button onClick={() => onRemoveProduct(p.id)} className="px-4 py-2 bg-red-50 text-red-500 rounded-xl text-xs font-bold">Excluir</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'categories' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl">
              <h3 className="text-lg font-bold mb-4">Nova Categoria</h3>
              <form onSubmit={(e) => { e.preventDefault(); const n = (e.target as any).catName.value; if(n) onAddCategory({ id: `cat-${Date.now()}`, name: n }); (e.target as any).reset(); }} className="space-y-3">
                <input name="catName" className="w-full p-3 rounded-xl bg-slate-50 border-none text-sm" placeholder="Nome" required />
                <button type="submit" className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold">Adicionar</button>
              </form>
            </div>
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 gap-4">
            {categories.map(c => <div key={c.id} className="bg-white p-5 rounded-3xl border border-slate-100 flex items-center justify-between group shadow-sm"><h4 className="font-bold text-slate-800">{c.name}</h4><button onClick={() => onRemoveCategory(c.id)} className="text-red-400 opacity-0 group-hover:opacity-100 p-2 hover:bg-red-50 rounded-lg">Remover</button></div>)}
          </div>
        </div>
      )}

      {tab === 'settings' && (
        <form onSubmit={handleGlobalSettingsUpdate} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-8">
            {/* Contact Info */}
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">📱 Contato e Pedidos</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-500 mb-1 block">Número de WhatsApp (Recebimento de Pedidos)</label>
                  <input 
                    value={localWhatsapp} 
                    onChange={(e) => setLocalWhatsapp(e.target.value)} 
                    className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" 
                    placeholder="Ex: 5511999999999" 
                    required 
                  />
                  <p className="text-[10px] text-slate-400 mt-2">Este é o número que receberá as mensagens automáticas do sistema.</p>
                </div>
              </div>
            </div>

            {/* Loyalty */}
            <div className="bg-white p-8 rounded-3xl border-2 border-amber-100 shadow-xl">
              <h3 className="text-xl font-bold mb-4 text-amber-900">🏆 Fidelidade</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button type="button" onClick={() => onUpdateLoyalty({...loyaltySettings, enabled: !loyaltySettings.enabled})} className={`w-full py-3 rounded-xl font-bold ${loyaltySettings.enabled ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-400'}`}>{loyaltySettings.enabled ? 'ATIVADO' : 'DESATIVADO'}</button>
                <input type="number" value={loyaltySettings.redemptionValue} onChange={(e) => onUpdateLoyalty({...loyaltySettings, redemptionValue: parseFloat(e.target.value)})} className="w-full p-3 rounded-xl bg-slate-50" placeholder="Valor Desconto" />
              </div>
            </div>
          </div>

          {/* Branding */}
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl space-y-8">
            <h3 className="text-xl font-bold flex items-center gap-2">🖼️ Identidade Visual</h3>
            <div className="space-y-6">
              <div>
                <label className="text-xs font-bold text-slate-500 mb-1 block">Logo da Loja</label>
                <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl">
                   <div className="w-16 h-16 rounded-xl border-2 border-slate-200 bg-white flex items-center justify-center overflow-hidden">
                     {localLogoImg ? <img src={localLogoImg} className="w-full h-full object-contain" /> : <span className="text-slate-300 font-bold text-xl">A</span>}
                   </div>
                   <button type="button" onClick={() => logoFileRef.current?.click()} className="flex-grow py-3 bg-white border border-slate-200 text-slate-600 rounded-xl font-bold text-xs hover:bg-slate-50">Alterar Imagem</button>
                   <input type="file" ref={logoFileRef} onChange={(e) => handleFileUpload(e, 'logo')} className="hidden" accept="image/*" />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 mb-1 block">Banner Principal</label>
                <input value={localBannerTitle} onChange={(e) => setLocalBannerTitle(e.target.value)} className="w-full p-3 rounded-xl bg-slate-50 border-none mb-3" placeholder="Título do Banner" />
                <div className="flex gap-2">
                  <input value={localBannerImg} onChange={(e) => setLocalBannerImg(e.target.value)} className="flex-grow p-3 rounded-xl bg-slate-50 border-none text-xs" placeholder="URL ou Upload" />
                  <button type="button" onClick={() => bannerFileRef.current?.click()} className="px-4 bg-slate-900 text-white rounded-xl"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" /></svg></button>
                  <input type="file" ref={bannerFileRef} onChange={(e) => handleFileUpload(e, 'banner')} className="hidden" accept="image/*" />
                </div>
              </div>
            </div>

            <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 shadow-lg transition-all mt-4">Salvar Todas as Configurações</button>
          </div>
        </form>
      )}
    </div>
  );
};

export default AdminDashboard;
