
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ProjectArea, TaskStatus, User as UserType } from '../types';
import { 
  ChevronLeft, 
  LayoutDashboard, 
  Palette, 
  Code, 
  Megaphone, 
  Check, 
  Wrench, 
  Lightbulb, 
  User as UserIcon,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Lock
} from 'lucide-react';

interface AreaDetailProps {
  roadmap: ProjectArea[];
  user: UserType;
  onToggle: (areaId: string, taskId: string) => void;
}

const AreaDetail: React.FC<AreaDetailProps> = ({ roadmap, user, onToggle }) => {
  const { areaId } = useParams<{ areaId: string }>();
  const area = roadmap.find(a => a.id === areaId);
  const [expandedTask, setExpandedTask] = useState<string | null>(null);

  if (!area) return <div className="p-20 text-center text-gray-500">Área no encontrada</div>;

  const IconMap: any = {
    'general': LayoutDashboard,
    'branding': Palette,
    'dev': Code,
    'marketing': Megaphone
  };
  const AreaIcon = IconMap[area.id] || LayoutDashboard;

  const completedCount = area.tasks.filter(t => t.status === 'Completed').length;
  const progress = Math.round((completedCount / area.tasks.length) * 100);

  return (
    <div className="max-w-5xl mx-auto pb-20 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 font-medium group">
          <div className="w-8 h-8 rounded-full border group-hover:border-blue-200 group-hover:bg-blue-50 flex items-center justify-center transition-all">
            <ChevronLeft size={16} />
          </div>
          Volver al Dashboard
        </Link>
        <div className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-blue-100">
           <UserIcon size={16} />
           Sesión de: {user.name}
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border overflow-hidden shadow-sm mb-8">
        <div className="p-8 md:p-12 border-b">
           <div className="flex items-center gap-6 mb-8">
             <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-100">
                <AreaIcon size={32} />
             </div>
             <div>
               <h1 className="text-4xl font-black text-gray-900">{area.name}</h1>
               <p className="text-blue-600 font-bold tracking-widest text-xs uppercase mt-1">Responsable Principal: {area.responsible}</p>
             </div>
           </div>
           <p className="text-gray-600 text-lg leading-relaxed mb-8">{area.description}</p>
           
           <div className="space-y-3">
             <div className="flex justify-between items-center px-1">
               <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Progreso de Área</span>
               <span className="text-sm font-black text-gray-900">{progress}%</span>
             </div>
             <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden shadow-inner">
               <div 
                 className="bg-blue-600 h-full transition-all duration-1000 ease-out" 
                 style={{ width: `${progress}%` }}
               />
             </div>
           </div>
        </div>

        <div className="bg-gray-50/50 p-6 md:p-12">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Guía de Tareas (Solo puedes marcar tus propias tareas)</h3>
            <span className="text-xs text-gray-400">Total: {area.tasks.length} tareas</span>
          </div>

          <div className="space-y-4">
            {area.tasks.map((task) => {
              const isExpanded = expandedTask === task.id;
              const isCompleted = task.status === 'Completed';
              const canToggle = task.assignee === user.name || task.assignee === 'Ambos';

              return (
                <div 
                  key={task.id}
                  className={`
                    rounded-3xl border-2 transition-all overflow-hidden
                    ${isCompleted 
                      ? 'bg-emerald-50/30 border-emerald-100 shadow-sm' 
                      : 'bg-white border-gray-100 shadow-sm hover:shadow-md'
                    }
                    ${!canToggle ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}
                  `}
                >
                  <div 
                    className="p-6 flex items-start gap-5"
                    onClick={() => setExpandedTask(isExpanded ? null : task.id)}
                  >
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggle(area.id, task.id);
                      }}
                      disabled={!canToggle}
                      className={`
                        flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center border-2 transition-all
                        ${isCompleted 
                          ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-100' 
                          : 'bg-white border-gray-200 text-gray-300'
                        }
                        ${canToggle && !isCompleted ? 'hover:border-blue-400' : ''}
                        ${!canToggle ? 'cursor-not-allowed' : 'cursor-pointer'}
                      `}
                    >
                      {isCompleted ? <Check size={18} /> : !canToggle ? <Lock size={14} className="text-gray-300" /> : <div className="w-1.5 h-1.5 rounded-full bg-gray-200" />}
                    </button>

                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className={`text-lg font-bold transition-all ${isCompleted ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                          {task.title}
                        </h4>
                        <div className="flex items-center gap-2">
                           <span className={`text-[10px] font-bold uppercase tracking-tighter px-2 py-0.5 rounded border ${
                             task.assignee === user.name 
                             ? 'bg-blue-50 text-blue-600 border-blue-100' 
                             : task.assignee === 'Ambos'
                             ? 'bg-purple-50 text-purple-600 border-purple-100'
                             : 'bg-gray-100 text-gray-500 border-gray-200'
                           }`}>
                             {task.assignee}
                           </span>
                           {isExpanded ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
                        </div>
                      </div>
                      <p className={`text-sm leading-relaxed transition-all ${isCompleted ? 'text-gray-400' : 'text-gray-500'}`}>
                        {task.description}
                      </p>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="px-6 pb-6 pt-0 animate-in fade-in slide-in-from-top-2 duration-300">
                      <div className="grid md:grid-cols-3 gap-6 mt-4 p-6 bg-gray-50 rounded-2xl border border-gray-100">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-blue-600">
                            <UserIcon size={14} />
                            <span className="text-xs font-black uppercase tracking-widest">Rol & Responsable</span>
                          </div>
                          <p className="text-sm font-bold text-gray-900">{task.role}</p>
                          <p className={`text-xs font-bold ${task.assignee === user.name ? 'text-blue-600' : 'text-gray-400'}`}>
                            {task.assignee === user.name ? '¡Es tu tarea!' : `Asignado a: ${task.assignee}`}
                          </p>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-indigo-600">
                            <Wrench size={14} />
                            <span className="text-xs font-black uppercase tracking-widest">Herramientas & Recursos</span>
                          </div>
                          <p className="text-sm text-gray-700 leading-relaxed font-medium">{task.tools}</p>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-amber-600">
                            <Lightbulb size={14} />
                            <span className="text-xs font-black uppercase tracking-widest">Recomendación Mentor</span>
                          </div>
                          <p className="text-sm text-gray-700 italic leading-relaxed">{task.recommendations}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-gray-900 rounded-[2.5rem] p-10 text-white flex flex-col md:flex-row items-center gap-10 shadow-2xl relative overflow-hidden">
         <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/20 blur-3xl rounded-full translate-x-10 -translate-y-10" />
         <div className="flex-1 relative z-10">
            <h3 className="text-2xl font-black mb-4">Acompañamiento Estratégico</h3>
            <p className="text-gray-400 text-lg leading-relaxed">
              Recuerda, {user.name}: el éxito del e-commerce depende de la coordinación entre marketing y desarrollo. 
              Usa la sección de recursos si tienes dudas técnicas.
            </p>
         </div>
         <button className="whitespace-nowrap bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 active:scale-95 flex items-center gap-2">
           <CheckCircle2 size={20} /> Marcar Área como OK
         </button>
      </div>
    </div>
  );
};

export default AreaDetail;
