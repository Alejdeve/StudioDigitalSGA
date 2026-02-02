
import React, { useState } from 'react';
import { User } from '../types';
import { ShieldCheck, ArrowRight, Lock, Mail, AlertCircle } from 'lucide-react';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Specific logic requested by user:
    // Username must be "Studio digital SGA"
    // Password determines the user role
    
    setTimeout(() => {
      const validUser = "Studio digital SGA";
      const isSamuel = password.trim().toLowerCase() === 'samuel';
      const isAlejandro = password.trim().toLowerCase() === 'alejandro';

      if (username.trim() !== validUser) {
        setError('El usuario debe ser "Studio digital SGA"');
        setIsLoading(false);
        return;
      }

      if (!isSamuel && !isAlejandro) {
        setError('Contraseña incorrecta. Use "Samuel" o "Alejandro".');
        setIsLoading(false);
        return;
      }

      const name = isSamuel ? 'Samuel' : 'Alejandro';
      const role = isSamuel ? 'Desarrollo Web & UX' : 'Branding & Marketing Digital';

      onLogin({
        id: name.toLowerCase(),
        name: name,
        email: 'admin@studio.sga',
        role: role
      });
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="w-full max-w-md p-4 animate-in fade-in zoom-in duration-500">
      <div className="bg-white rounded-[2.5rem] border shadow-2xl overflow-hidden p-10">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-blue-600 rounded-3xl mx-auto mb-6 flex items-center justify-center text-white shadow-xl shadow-blue-100 rotate-3">
            <ShieldCheck size={32} />
          </div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Acceso Privado</h2>
          <p className="text-gray-500 mt-2">Introduce tus credenciales de equipo</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-3 text-sm font-medium animate-in slide-in-from-top-2">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Usuario</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
              <input 
                type="text" 
                placeholder="Studio digital SGA"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all font-medium text-gray-900"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Contraseña (Tu Nombre)</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
              <input 
                type="password" 
                placeholder="Ej: Samuel o Alejandro"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all font-medium text-gray-900"
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-gray-900 text-white py-5 rounded-2xl font-bold text-lg hover:bg-gray-800 transition-all flex items-center justify-center gap-2 group disabled:opacity-70 shadow-lg shadow-gray-200"
          >
            {isLoading ? (
              <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            ) : (
              <>Entrar al Roadmap <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} /></>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
