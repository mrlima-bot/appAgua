
import React, { useState } from 'react';
import { DeliveryPerson } from '../types';

interface DeliveryLoginProps {
  deliveryPeople: DeliveryPerson[];
  onLogin: (person: DeliveryPerson) => void;
}

const DeliveryLogin: React.FC<DeliveryLoginProps> = ({ deliveryPeople, onLogin }) => {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const person = deliveryPeople.find(p => p.phone === phone && p.password === password);
    
    if (person) {
      onLogin(person);
    } else {
      setError('WhatsApp ou senha incorretos. Verifique seus dados.');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-8 bg-white rounded-[2rem] border border-slate-100 shadow-2xl">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
          🚚
        </div>
        <h2 className="text-2xl font-black text-slate-900">Acesso Entregador</h2>
        <p className="text-slate-500">Entre com seus dados para ver entregas</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-1">WhatsApp</label>
          <input 
            type="text" 
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            placeholder="Ex: 5511999999999"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-1">Senha</label>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            placeholder="Sua senha pessoal"
            required
          />
        </div>

        {error && <p className="text-red-500 text-sm font-medium text-center">{error}</p>}

        <button 
          type="submit"
          className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all active:scale-95"
        >
          Entrar na Área
        </button>
      </form>
    </div>
  );
};

export default DeliveryLogin;
