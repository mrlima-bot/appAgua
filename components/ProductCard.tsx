
import React from 'react';
import { Product, Category } from '../types';

interface ProductCardProps {
  product: Product;
  category?: Category;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, category, onAddToCart }) => {
  const hasPromo = !!product.originalPrice && product.originalPrice > product.price;
  
  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full relative">
      {hasPromo && (
        <div className="absolute top-3 right-3 z-10 bg-red-600 text-white text-[10px] font-black px-2 py-1 rounded-lg shadow-lg">
          OFERTA
        </div>
      )}
      
      <div className="relative h-48 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold text-white shadow-sm bg-slate-900/50 backdrop-blur-md">
          {category?.name || 'OUTROS'}
        </div>
      </div>
      
      <div className="p-5 flex-grow flex flex-col">
        <h3 className="font-bold text-lg text-slate-800 mb-1">{product.name}</h3>
        <p className="text-slate-500 text-sm mb-4 line-clamp-2">{product.description}</p>
        
        <div className="mt-auto flex items-center justify-between">
          <div>
            <span className="text-sm text-slate-400 font-medium">Preço</span>
            <div className="flex flex-col">
              {hasPromo && (
                <span className="text-xs text-slate-400 line-through">
                  R$ {product.originalPrice?.toFixed(2).replace('.', ',')}
                </span>
              )}
              <div className="text-xl font-extrabold text-slate-900">
                R$ {product.price.toFixed(2).replace('.', ',')}
              </div>
            </div>
          </div>
          
          <button 
            onClick={() => onAddToCart(product)}
            className="w-12 h-12 flex items-center justify-center rounded-2xl bg-blue-600 hover:bg-blue-700 text-white shadow-lg active:scale-95 transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
