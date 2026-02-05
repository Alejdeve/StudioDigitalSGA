
import React, { useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ProjectArea, TaskStatus, User as UserType, Task } from '../types';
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
  Lock,
  Upload,
  FileText,
  X,
  ExternalLink,
  Eye,
  AlertCircle
} from 'lucide-react';

interface AreaDetailProps {
  roadmap: ProjectArea[];
  user: UserType;
  onToggle: (areaId: string, taskId: string, deliverable?: Task['deliverable']) => void;
}

const AreaDetail: React.FC<AreaDetailProps> = ({ roadmap, user, onToggle }) => {
  const { areaId } = useParams<{ areaId: string }>();
  const area = roadmap.find(a => a.id === areaId);
  const [expandedTask, setExpandedTask] = useState<string | null>(null);
  
  // Modal State
  const [modalTask, setModalTask] = useState<Task | null>(null);
  const [deliverableFile, setDeliverableFile] = useState<{name: string, data: string, type: string} | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const handleToggleClick = (task: Task) => {
    const canToggle = task.assignee === user.name || task.assignee === 'Ambos';
    if (!canToggle) return;

    if (task.status === 'Pending') {
      // Show modal to request deliverable
      setModalTask(task);
      setDeliverableFile(null);
    } else {
      // Simply toggle back to pending
      onToggle(area.id, task.id);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setDeliverableFile({
          name: file.name,
          type: file.type,
          data: reader.result as string
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const submitDeliverable = () => {
    if (modalTask && deliverableFile) {
      onToggle(area.id, modalTask.id, {
        name: deliverableFile.name,
        type: deliverableFile.type,
        data: deliverableFile.data
      });
      setModalTask(null);
      setDeliverableFile(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto pb-20 animate-in fade-in slide-in-from-right-4 duration-500">
      {/* Modal for Deliverable */}
      {modalTask && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] p-8 md:p-10 shadow-2xl relative animate-in zoom-in duration-300 max-h-[90vh] overflow-y-auto scrollbar-hide">
            <button 
              onClick={() => setModalTask(null)}
              className="absolute top-6 right-6 p-2 text-gray-400 hover:text-gray-900 transition-colors"
            >
              <X size={24} />
            </button>

            <div className="mb-8">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6 shadow-sm">
                <Upload size={28} />
              </div>
              <h2 className="text-2xl font-black text-gray-900 leading-tight">Subir Resultado</h2>
              <p className="text-gray-500 mt-2">Para completar "<strong>{modalTask.title}</strong>", adjunta el archivo o resultado final.</p>
            </div>

            {/* Expert Requirements Section */}
            <div className="bg-blue-50/80 rounded-2xl p-6 mb-6 border border-blue-100">
              <div className="flex items-center gap-2 text-blue-700 mb-3">
                <AlertCircle size={18} />
                <span className="text-xs font-black uppercase tracking-widest">Requerimiento del Experto</span>
              </div>
              <p className="text-sm text-blue-900 font-medium leading-relaxed italic">
                {modalTask.deliverableRequirements || "Por favor, sube un archivo que evidencie la finalización correcta de esta tarea."}
              </p>
            </div>

            <div className="space-y-6">
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`
                  border-2 border-dashed rounded-[2rem] p-10 flex flex-col items-center justify-center cursor-pointer transition-all
                  ${deliverableFile ? 'border-emerald-200 bg-emerald-50' : 'border-gray-200 hover:border-blue-400 hover:bg-blue-50/30'}
                `}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  onChange={handleFileChange}
                />
                
                {deliverableFile ? (
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-emerald-500 mx-auto mb-4">
                      {deliverableFile.type.startsWith('image/') ? <Eye size={32} /> : <FileText size={32} />}
                    </div>
                    <p className="text-sm font-bold text-gray-900 truncate max-w-[200px]">{deliverableFile.name}</p>
                    <button 
                      onClick={(e) => { e.stopPropagation(); setDeliverableFile(null); }}
                      className="text-xs text-red-500 font-bold mt-2 uppercase tracking-widest hover:underline"
                    >
                      Cambiar Archivo
                    </button>
                  </div>
                ) : (
                  <div className="text-center">
                    <Upload className="mx-auto text-gray-300 mb-4" size={40} />
                    <p className="text-sm font-bold text-gray-900">Seleccionar archivo</p>
                    <p className="text-xs text-gray-500 mt-1">Logo, Documento, Imagen o Captura</p>
                  </div>
                )}
              </div>

              <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100 flex gap-3">
                <Lightbulb className="text-amber-500 flex-shrink-0" size={20} />
                <p className="text-[11px] text-amber-800 leading-relaxed font-medium italic">
                  Tip Pro: {modalTask.recommendations}
                </p>
              </div>

              <button 
                disabled={!deliverableFile}
                onClick={submitDeliverable}
                className={`
                  w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-xl
                  ${deliverableFile 
                    ? 'bg-blue-600 text-white shadow-blue-200 hover:bg-blue-700 active:scale-95' 
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'}
                `}
              >
                Confirmar y Completar <CheckCircle2 size={20} />
              </button>
            </div>
          </div>
        </div>
      )}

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
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Guía de Tareas (Sube el resultado para completar)</h3>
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
                        handleToggleClick(task);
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
                      {isCompleted ? <Check size={18} /> : !canToggle ? <Lock size={14} className="text-gray-300" /> : <Upload size={14} className="text-gray-400" />}
                    </button>

                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                           <h4 className={`text-lg font-bold transition-all ${isCompleted ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                            {task.title}
                          </h4>
                          {isCompleted && task.deliverable && (
                            <div className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1">
                               <FileText size={10} /> Entregado
                            </div>
                          )}
                        </div>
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

                      {/* Display Deliverable Result */}
                      {isCompleted && task.deliverable && (
                        <div className="mt-4 p-6 bg-white border border-emerald-100 rounded-2xl flex items-center justify-between group">
                           <div className="flex items-center gap-4">
                             <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                                {task.deliverable.type.startsWith('image/') ? <Eye size={24} /> : <FileText size={24} />}
                             </div>
                             <div>
                               <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Resultado Entregado</p>
                               <p className="text-sm font-black text-gray-900 truncate max-w-[200px]">{task.deliverable.name}</p>
                             </div>
                           </div>
                           <div className="flex gap-2">
                              {task.deliverable.data && task.deliverable.type.startsWith('image/') && (
                                <button 
                                  onClick={() => {
                                    const win = window.open();
                                    win?.document.write(`<img src="${task.deliverable?.data}" style="max-width:100%">`);
                                  }}
                                  className="p-3 bg-gray-50 rounded-xl text-gray-600 hover:bg-blue-600 hover:text-white transition-all flex items-center gap-2 text-xs font-bold"
                                >
                                  <Eye size={16} /> Ver Imagen
                                </button>
                              )}
                              <button className="p-3 bg-gray-900 rounded-xl text-white hover:bg-gray-800 transition-all flex items-center gap-2 text-xs font-bold">
                                <ExternalLink size={16} /> Abrir Archivo
                              </button>
                           </div>
                        </div>
                      )}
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
              Recuerda, {user.name}: subir el resultado permite que el mentor valide el avance real de la startup. 
              Usa archivos claros (capturas de pantalla, PDF, diseños en PNG).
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
