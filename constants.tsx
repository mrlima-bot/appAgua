
import { Product, Category } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: 'cat-water', name: 'Água Mineral', color: 'blue' },
  { id: 'cat-gas', name: 'Gás de Cozinha', color: 'orange' }
];

export const PRODUCTS: Product[] = [
  {
    id: 'w1',
    name: 'Garrafão 20L - Nova',
    categoryId: 'cat-water',
    price: 18.00,
    image: 'https://images.unsplash.com/photo-1523362622744-8c130750b39e?auto=format&fit=crop&q=80&w=400',
    description: 'Água mineral cristalina. Galão novo incluso.',
    unit: 'un'
  },
  {
    id: 'w2',
    name: 'Garrafão 20L - Refil',
    categoryId: 'cat-water',
    price: 10.90,
    originalPrice: 12.00,
    isPromo: true,
    image: 'https://images.unsplash.com/photo-1548919973-5cdf5916ad52?auto=format&fit=crop&q=80&w=400',
    description: 'Troca de vasilhame por água mineral fresca. Oferta especial!',
    unit: 'un'
  },
  {
    id: 'g1',
    name: 'Gás de Cozinha P13',
    categoryId: 'cat-gas',
    price: 105.00,
    originalPrice: 115.00,
    isPromo: true,
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=400',
    description: 'Botijão de 13kg para uso doméstico padrão. Super desconto!',
    unit: 'un'
  }
];

export const DELIVERY_WINDOWS = [
  'Agora (30-50 min)',
  'Hoje, 14:00 - 15:00',
  'Hoje, 15:00 - 16:00',
  'Hoje, 16:00 - 17:00',
  'Hoje, 17:00 - 18:00',
  'Amanhã, 08:00 - 09:00'
];

export const LOYALTY_CONFIG = {
  POINTS_PER_REAL: 1,
  REDEMPTION_THRESHOLD: 50,
  REDEMPTION_VALUE: 5.00
};
