
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ProjectArea } from '../types';
import { ChevronRight, ArrowUpRight, CheckCircle2, Clock, PlayCircle } from 'lucide-react';

interface DashboardProps {
  roadmap: ProjectArea[];
}

const Dashboard: React.FC<DashboardProps> = ({ roadmap }) => {
  const navigate = useNavigate();

  const getStats = (area: ProjectArea) => {
    const total = area.tasks.length;
    const completed = area.tasks.filter(t => t.status === 'Completed').length;
    const progress = Math.round((completed / total) * 100);
    return { total, completed, progress };
  };

  const overallProgress = () => {
    const allTasks = roadmap.flatMap(a => a.tasks);
    const completed = allTasks.filter(t => t.status === 'Completed').length;
    return Math.round((completed / allTasks.length) * 100);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-2">Roadmap del Proyecto</h1>
          <p className="text-gray-500 text-lg">Visualización global del progreso y ejecución por áreas.</p>
        </div>
        <div className="flex items-center gap-6 bg-white px-8 py-5 rounded-3xl border shadow-sm">
           <div className="text-center border-r pr-6">
             <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Tareas</p>
             <p className="text-2xl font-black text-gray-900">{roadmap.flatMap(a => a.tasks).length}</p>
           </div>
           <div className="text-center border-r pr-6">
             <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Completadas</p>
             <p className="text-2xl font-black text-emerald-600">{roadmap.flatMap(a => a.tasks).filter(t => t.status === 'Completed').length}</p>
           </div>
           <div className="text-center">
             <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total</p>
             <div className="flex items-center gap-2">
                <p className="text-2xl font-black text-blue-600">{overallProgress()}%</p>
             </div>
           </div>
        </div>
      </header>

      {/* Grid of Areas */}
      <div className="grid md:grid-cols-2 gap-6">
        {roadmap.map((area) => {
          const stats = getStats(area);
          return (
            <div 
              key={area.id}
              onClick={() => navigate(`/area/${area.id}`)}
              className="bg-white rounded-[2rem] border p-8 hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 transform translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform">
                <ArrowUpRight className="text-gray-300 group-hover:text-blue-500" size={32} />
              </div>

              <div className="flex items-start justify-between mb-8">
                <div className="space-y-1">
                  <h3 className="text-2xl font-black text-gray-900">{area.name}</h3>
                  <p className="text-gray-500 text-sm">{area.responsible}</p>
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-8 line-clamp-2 min-h-[40px]">
                {area.description}
              </p>

              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <div className="flex gap-2">
                    <span className="flex items-center gap-1 text-xs font-bold bg-gray-50 text-gray-600 px-3 py-1 rounded-full border">
                       {stats.total} Tareas
                    </span>
                    <span className="flex items-center gap-1 text-xs font-bold bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full border border-emerald-100">
                       {stats.completed} OK
                    </span>
                  </div>
                  <span className="text-lg font-black text-gray-900">{stats.progress}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-700 rounded-full ${stats.progress === 100 ? 'bg-emerald-500' : 'bg-blue-600'}`} 
                    style={{ width: `${stats.progress}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity or Next Steps */}
      <div className="bg-gray-900 rounded-[2.5rem] p-10 text-white shadow-2xl overflow-hidden relative">
         <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
         <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1 space-y-6">
               <h2 className="text-3xl font-black leading-tight">Estado Crítico de Ejecución</h2>
               <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-2xl">
                    <PlayCircle className="text-blue-400" />
                    <div>
                      <p className="text-sm font-bold">En curso</p>
                      <p className="text-xs text-gray-400">Branding y Naming se encuentra en fase de validación.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-2xl">
                    <Clock className="text-amber-400" />
                    <div>
                      <p className="text-sm font-bold">Próximo Hito</p>
                      <p className="text-xs text-gray-400">Instalación técnica de la plataforma web por Samuel.</p>
                    </div>
                  </div>
               </div>
            </div>
            <div className="w-full md:w-auto text-center md:text-left">
               <div className="inline-block p-1 bg-white/10 rounded-full mb-6">
                  <div className="w-40 h-40 bg-white/5 rounded-full border-4 border-white/20 flex flex-col items-center justify-center">
                    <span className="text-4xl font-black">2</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Días para Lanzamiento</span>
                  </div>
               </div>
               <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Fecha Objetivo: {new Date().toLocaleDateString()}</p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Dashboard;
