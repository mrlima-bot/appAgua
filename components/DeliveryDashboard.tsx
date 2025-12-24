
import React, { useState } from 'react';
import { Order, OrderStatus, DeliveryPerson } from '../types';

interface DeliveryDashboardProps {
  orders: Order[];
  deliveryPerson: DeliveryPerson;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus, personId?: string) => void;
  onLogout: () => void;
}

const DeliveryDashboard: React.FC<DeliveryDashboardProps> = ({ orders, deliveryPerson, onUpdateOrderStatus, onLogout }) => {
  const [filter, setFilter] = useState<'available' | 'mine'>('mine');

  const mine = orders.filter(o => o.deliveryPersonId === deliveryPerson.id && o.status !== OrderStatus.DELIVERED);
  const available = orders.filter(o => !o.deliveryPersonId && (o.status === OrderStatus.PENDING || o.status === OrderStatus.CONFIRMED));

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="flex items-center justify-between mb-8 bg-blue-600 p-6 rounded-[2rem] text-white shadow-xl">
        <div className="flex items-center gap-4">
          <img src={deliveryPerson.avatar} className="w-16 h-16 rounded-2xl border-2 border-white/20" />
          <div>
            <h2 className="text-xl font-bold">{deliveryPerson.name}</h2>
            <p className="text-blue-100 text-sm">Entregador Parceiro</p>
          </div>
        </div>
        <button onClick={onLogout} className="bg-white/20 hover:bg-white/30 p-3 rounded-xl backdrop-blur-md transition-all">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </div>

      <div className="flex gap-2 mb-6 bg-slate-100 p-1 rounded-2xl w-fit">
        <button onClick={() => setFilter('mine')} className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${filter === 'mine' ? 'bg-white shadow-md text-blue-600' : 'text-slate-500'}`}>
          Minhas Entregas ({mine.length})
        </button>
        <button onClick={() => setFilter('available')} className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${filter === 'available' ? 'bg-white shadow-md text-blue-600' : 'text-slate-500'}`}>
          Disponíveis ({available.length})
        </button>
      </div>

      <div className="space-y-4">
        {filter === 'mine' && (
          mine.length === 0 ? (
            <div className="py-20 text-center text-slate-400 bg-white rounded-3xl border border-slate-100">
              Você não tem entregas ativas no momento.
            </div>
          ) : (
            mine.map(order => (
              <div key={order.id} className="bg-white p-6 rounded-3xl border-2 border-blue-50 shadow-sm space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">PEDIDO #{order.id}</span>
                    <h3 className="font-bold text-slate-800 text-lg">{order.address}</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400 font-bold uppercase">Agendado</p>
                    <p className="font-black text-slate-900">{order.scheduledTime}</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex gap-2">
                    {order.status === OrderStatus.CONFIRMED && (
                      <button 
                        onClick={() => onUpdateOrderStatus(order.id, OrderStatus.OUT_FOR_DELIVERY)}
                        className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-blue-100 active:scale-95 transition-all"
                      >
                        Iniciar Rota 🚚
                      </button>
                    )}
                    {order.status === OrderStatus.OUT_FOR_DELIVERY && (
                      <button 
                        onClick={() => onUpdateOrderStatus(order.id, OrderStatus.DELIVERED)}
                        className="bg-green-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-green-100 active:scale-95 transition-all"
                      >
                        Finalizar Entrega ✅
                      </button>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Pagamento</p>
                    <p className="text-xl font-black text-slate-900">R$ {order.total.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            ))
          )
        )}

        {filter === 'available' && (
          available.length === 0 ? (
            <div className="py-20 text-center text-slate-400 bg-white rounded-3xl border border-slate-100">
              Nenhum pedido disponível para coleta agora.
            </div>
          ) : (
            available.map(order => (
              <div key={order.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">#{order.id}</span>
                  <h3 className="font-bold text-slate-800 line-clamp-1">{order.address}</h3>
                  <p className="text-xs text-blue-600 font-bold">{order.scheduledTime}</p>
                </div>
                <button 
                  onClick={() => onUpdateOrderStatus(order.id, OrderStatus.CONFIRMED, deliveryPerson.id)}
                  className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold active:scale-95 transition-all"
                >
                  Aceitar Entrega
                </button>
              </div>
            ))
          )
        )}
      </div>
    </div>
  );
};

export default DeliveryDashboard;
