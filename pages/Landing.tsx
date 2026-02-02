
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Rocket, Shield, Clock, MousePointer2, ChevronRight, CheckCircle2 } from 'lucide-react';
import { User } from '../types';
import Newsletter from '../components/Newsletter';

interface LandingProps {
  onLogin: (user: User) => void;
  isAuthenticated: boolean;
}

const Landing: React.FC<LandingProps> = ({ isAuthenticated }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white text-gray-900 font-sans selection:bg-blue-100">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">S</div>
            <span className="font-bold text-xl tracking-tight">Studio Digital SGA</span>
          </div>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <Link 
                to="/dashboard" 
                className="bg-blue-600 text-white px-5 py-2 rounded-full font-medium hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
              >
                Dashboard
              </Link>
            ) : (
              <Link 
                to="/login" 
                className="bg-gray-900 text-white px-5 py-2 rounded-full font-medium hover:bg-gray-800 transition-all"
              >
                Acceder
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 animate-bounce">
            <Rocket size={16} /> Roadmap Interactivo para Startups
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-8 leading-[1.1]">
            Convierte tu idea en una <span className="text-blue-600">startup real</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Un método estructurado paso a paso para studio digital sga, cubriendo desde el branding inicial hasta el lanzamiento y escalado.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => navigate(isAuthenticated ? '/dashboard' : '/login')}
              className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-2xl shadow-blue-200"
            >
              Comenzar Roadmap <ChevronRight size={20} />
            </button>
            <Newsletter />
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <Shield size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4">Estructura Profesional</h3>
              <p className="text-gray-600 leading-relaxed">Tareas organizadas por áreas estratégicas: Branding, Desarrollo y Marketing Digital.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <Clock size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4">Control de Tiempos</h3>
              <p className="text-gray-600 leading-relaxed">Monitoriza el estado de cada tarea y visualiza el progreso global de tu proyecto en tiempo real.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                <MousePointer2 size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4">Interactividad Total</h3>
              <p className="text-gray-600 leading-relaxed">Checklists guiados diseñados para el equipo de Studio Digital SGA. Simple e intuitivo.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Trust */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-4xl font-bold mb-6">Optimizado para el éxito</h2>
            <ul className="space-y-4">
              {['Dirección General Estratégica', 'Identidad Visual Coherente', 'Desarrollo Web de Alto Rendimiento', 'Marketing basado en Datos'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-lg text-gray-700">
                  <CheckCircle2 className="text-emerald-500" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1 bg-gray-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Rocket size={120} />
            </div>
            <p className="text-2xl font-medium mb-8 italic">"Este sistema nos permite no olvidar ningún paso crítico en el lanzamiento de nuestros proyectos."</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-500" />
              <div>
                <p className="font-bold">Studio Digital SGA</p>
                <p className="text-gray-400 text-sm">Innovación Digital</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Studio Digital SGA. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
};

export default Landing;
