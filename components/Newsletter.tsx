
import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
      setEmail('');
    }
  };

  return (
    <div className="w-full max-w-sm">
      <form onSubmit={handleSubscribe} className="relative group">
        <input 
          type="email" 
          placeholder="Tu mejor email..."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-white border border-gray-200 px-6 py-4 rounded-2xl pr-32 outline-none focus:ring-4 focus:ring-blue-100 transition-all shadow-sm group-hover:shadow-md"
          required
        />
        <button 
          type="submit"
          className="absolute right-2 top-2 bottom-2 bg-gray-900 text-white px-5 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-800 transition-all active:scale-95"
        >
          {subscribed ? <CheckCircle size={18} /> : 'Unirse'}
        </button>
      </form>
      {subscribed && (
        <p className="text-emerald-600 text-xs font-bold mt-3 animate-in fade-in slide-in-from-top-1">
          ¡Gracias! Te avisaremos de las novedades.
        </p>
      )}
    </div>
  );
};

export default Newsletter;
