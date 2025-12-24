
import React from 'react';
import { Order, OrderStatus } from '../types';

interface TrackingViewProps {
  order: Order;
}

const TrackingView: React.FC<TrackingViewProps> = ({ order }) => {
  const steps = [
    { status: OrderStatus.PENDING, label: 'Recebido', icon: '📝' },
    { status: OrderStatus.CONFIRMED, label: 'Confirmado', icon: '✅' },
    { status: OrderStatus.OUT_FOR_DELIVERY, label: 'Em Rota', icon: '🚚' },
    { status: OrderStatus.DELIVERED, label: 'Entregue', icon: '🏠' },
  ];

  const getCurrentStepIndex = () => {
    return steps.findIndex(s => s.status === order.status);
  };

  const currentIndex = getCurrentStepIndex();

  return (
    <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl max-w-2xl mx-auto">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Acompanhamento</h2>
          <p className="text-slate-500 font-medium">Pedido #{order.id}</p>
        </div>
        <div className="px-4 py-1.5 bg-green-100 text-green-700 rounded-full text-xs font-black uppercase tracking-widest">
          {order.status === OrderStatus.DELIVERED ? 'Finalizado' : 'Em Preparo'}
        </div>
      </div>

      <div className="relative mb-12 px-4">
        <div className="absolute top-1/2 left-4 right-4 h-1 bg-slate-100 -translate-y-1/2 rounded-full" />
        <div 
          className="absolute top-1/2 left-4 h-1 bg-blue-600 -translate-y-1/2 rounded-full transition-all duration-1000"
          style={{ width: `${(currentIndex / (steps.length - 1)) * 100}%` }}
        />
        
        <div className="relative flex justify-between">
          {steps.map((step, idx) => {
            const isCompleted = idx <= currentIndex;
            const isCurrent = idx === currentIndex;
            
            return (
              <div key={step.status} className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-all border-4 ${
                  isCompleted ? 'bg-blue-600 border-blue-100 shadow-lg' : 'bg-white border-slate-50 text-slate-300'
                }`}>
                  <span className={isCompleted ? '' : 'grayscale opacity-30'}>{step.icon}</span>
                </div>
                <span className={`mt-3 text-[10px] font-black uppercase tracking-wider ${
                  isCurrent ? 'text-blue-600' : isCompleted ? 'text-slate-600' : 'text-slate-300'
                }`}>
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-4 pt-8 border-t border-slate-100">
        <div className="flex justify-between text-sm">
          <span className="text-slate-500 font-medium">Local de Entrega:</span>
          <span className="text-slate-800 font-bold">{order.address}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-500 font-medium">Janela de Horário:</span>
          <span className="text-slate-800 font-bold">{order.scheduledTime}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-500 font-medium">Total Pago:</span>
          <span className="text-blue-600 font-black text-lg">R$ {order.total.toFixed(2).replace('.', ',')}</span>
        </div>
      </div>

      <div className="mt-8 p-4 bg-blue-50 rounded-2xl border border-blue-100 text-center">
        <p className="text-blue-800 text-sm font-bold">
          {order.status === OrderStatus.DELIVERED 
            ? 'Esperamos que aproveite seu pedido! ⭐' 
            : 'Seu pedido está sendo processado por nossa equipe.'}
        </p>
      </div>
    </div>
  );
};

export default TrackingView;
