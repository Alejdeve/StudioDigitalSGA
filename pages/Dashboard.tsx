
import React, { useState, useRef, useMemo } from 'react';
import { ProjectArea, User, Task, TaskStatus } from '../types';
import * as XLSX from 'xlsx';
import { 
  CheckCircle2, 
  Clock, 
  Lock, 
  Upload, 
  FileText, 
  X, 
  Eye, 
  ExternalLink,
  ChevronDown,
  ChevronUp,
  User as UserIcon,
  Lightbulb,
  Wrench,
  Check,
  AlertCircle,
  Download,
  FileSpreadsheet,
  Printer
} from 'lucide-react';

interface DashboardProps {
  roadmap: ProjectArea[];
  user: User;
  onToggle: (areaId: string, taskId: string, deliverable?: Task['deliverable']) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ roadmap, user, onToggle }) => {
  const [expandedRole, setExpandedRole] = useState<string | null>(null);
  const [modalTask, setModalTask] = useState<(Task & { areaId: string }) | null>(null);
  const [deliverableFile, setDeliverableFile] = useState<{name: string, data: string, type: string} | null>(null);
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Flatten and sort tasks for global sequence check
  const allTasksSorted = useMemo(() => {
    return roadmap.flatMap(area => area.tasks.map(t => ({ ...t, areaId: area.id, areaName: area.name })))
      .sort((a, b) => {
        const numA = parseInt(a.id.replace('t', ''));
        const numB = parseInt(b.id.replace('t', ''));
        return numA - numB;
      });
  }, [roadmap]);

  const nextTask = useMemo(() => {
    return allTasksSorted.find(t => t.status === 'Pending');
  }, [allTasksSorted]);

  // Group tasks by Role
  const rolesWithTasks = useMemo(() => {
    const roles: Record<string, (Task & { areaId: string })[]> = {};
    allTasksSorted.forEach(task => {
      if (!roles[task.role]) roles[task.role] = [];
      roles[task.role].push(task);
    });
    return roles;
  }, [allTasksSorted]);

  const calculateOverallProgress = () => {
    const completed = allTasksSorted.filter(t => t.status === 'Completed').length;
    return Math.round((completed / allTasksSorted.length) * 100);
  };

  const isTaskUnlocked = (taskId: string) => {
    const index = allTasksSorted.findIndex(t => t.id === taskId);
    if (index === 0) return true;
    return allTasksSorted[index - 1].status === 'Completed';
  };

  const handleToggleClick = (task: Task & { areaId: string }) => {
    const unlocked = isTaskUnlocked(task.id);
    const canEdit = task.assignee === user.name || task.assignee === 'Ambos';
    
    if (!unlocked || !canEdit) return;

    if (task.status === 'Pending') {
      setModalTask(task);
      setDeliverableFile(null);
    } else {
      onToggle(task.areaId, task.id);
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
      onToggle(modalTask.areaId, modalTask.id, {
        name: deliverableFile.name,
        type: deliverableFile.type,
        data: deliverableFile.data
      });
      setModalTask(null);
      setDeliverableFile(null);
    }
  };

  const exportToExcel = () => {
    const data = allTasksSorted.map(task => ({
      'Área': task.areaName,
      'Tarea': task.title,
      'Rol': task.role,
      'Responsable': task.assignee,
      'Estado': task.status === 'Completed' ? 'Completada' : 'Pendiente',
      'Entregable': task.deliverable?.name || 'Ninguno'
    }));

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Roadmap de Startup");
    XLSX.writeFile(wb, `Reporte_Startup_${new Date().toISOString().split('T')[0]}.xlsx`);
    setIsExportMenuOpen(false);
  };

  const exportToPDF = () => {
    window.print();
    setIsExportMenuOpen(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Printable Report View (Visible only during print) */}
      <div className="print-only">
        <div className="border-b-4 border-gray-900 pb-8 mb-10 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-black text-gray-900 uppercase tracking-tighter">Informe de Proyecto SGA</h1>
            <p className="text-gray-500 font-bold mt-2">Estado del Roadmap a día {new Date().toLocaleDateString()}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-black text-blue-600 uppercase tracking-widest">Progreso Global</p>
            <p className="text-5xl font-black">{calculateOverallProgress()}%</p>
          </div>
        </div>

        {roadmap.map(area => (
          <div key={area.id} className="mb-12 page-break">
            <h2 className="text-2xl font-black bg-gray-900 text-white px-6 py-3 rounded-lg mb-6 flex justify-between items-center">
              {area.name}
              <span className="text-sm opacity-70">Responsable: {area.responsible}</span>
            </h2>
            <div className="space-y-4">
              {area.tasks.map(task => (
                <div key={task.id} className="border-b pb-4 flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                      {task.status === 'Completed' ? <CheckCircle2 size={16} className="text-emerald-500" /> : <Clock size={16} className="text-gray-300" />}
                      {task.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">{task.description}</p>
                    {task.deliverable && (
                      <p className="text-xs font-bold text-blue-600 mt-2 bg-blue-50 inline-block px-2 py-1 rounded">
                        ✓ Entregado: {task.deliverable.name}
                      </p>
                    )}
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-1">{task.role}</p>
                    <p className="text-sm font-bold text-gray-800">{task.assignee}</p>
                    <p className={`text-[10px] font-bold mt-1 px-2 py-0.5 rounded-full inline-block ${task.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      {task.status === 'Completed' ? 'COMPLETADA' : 'PENDIENTE'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Main Dashboard UI */}
      <div className="no-print">
        {/* Modal Result Upload */}
        {modalTask && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[100] flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-lg rounded-[2.5rem] p-8 shadow-2xl relative animate-in zoom-in duration-300 max-h-[90vh] overflow-y-auto scrollbar-hide">
              <button onClick={() => setModalTask(null)} className="absolute top-6 right-6 p-2 text-gray-400 hover:text-gray-900 transition-colors"><X /></button>
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-blue-600 rounded-3xl mx-auto flex items-center justify-center text-white mb-4 shadow-xl shadow-blue-200">
                  <Upload size={32} />
                </div>
                <h2 className="text-2xl font-black text-gray-900 leading-tight">Subir Resultado</h2>
                <p className="text-gray-500 mt-2 text-sm italic">"{modalTask.title}"</p>
              </div>

              <div className="bg-blue-50/80 rounded-2xl p-6 mb-6 border border-blue-100">
                <div className="flex items-center gap-2 text-blue-700 mb-3">
                  <AlertCircle size={18} />
                  <span className="text-xs font-black uppercase tracking-widest">Requerimiento del Experto</span>
                </div>
                <p className="text-sm text-blue-900 font-medium leading-relaxed italic">
                  {modalTask.deliverableRequirements || "Por favor, sube un archivo que evidencie la finalización correcta de esta tarea."}
                </p>
              </div>

              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-[2rem] p-10 flex flex-col items-center justify-center cursor-pointer transition-all ${deliverableFile ? 'border-emerald-500 bg-emerald-50' : 'border-gray-200 hover:border-blue-400 hover:bg-gray-50/50'}`}
              >
                <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} />
                {deliverableFile ? (
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-emerald-500 mx-auto mb-4">
                      {deliverableFile.type.startsWith('image/') ? <Eye size={32} /> : <FileText size={32} />}
                    </div>
                    <p className="text-sm font-bold truncate max-w-[200px] text-gray-900">{deliverableFile.name}</p>
                    <p className="text-[10px] text-gray-400 mt-1 uppercase font-bold">Clic para cambiar</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <Upload className="mx-auto text-gray-300 mb-4" size={40} />
                    <p className="text-sm font-bold text-gray-900">Seleccionar archivo</p>
                    <p className="text-xs text-gray-500 mt-1">PDF, Imágenes o Documentos</p>
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-start gap-3 p-4 bg-amber-50 rounded-xl border border-amber-100">
                <Lightbulb className="text-amber-500 flex-shrink-0" size={18} />
                <p className="text-[11px] text-amber-900 leading-relaxed font-medium">
                  Tip: {modalTask.recommendations}
                </p>
              </div>

              <button 
                disabled={!deliverableFile}
                onClick={submitDeliverable}
                className={`w-full mt-8 py-5 rounded-2xl font-bold text-lg shadow-xl transition-all ${deliverableFile ? 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
              >
                Completar y Habilitar Siguiente <CheckCircle2 size={20} className="inline ml-1" />
              </button>
            </div>
          </div>
        )}

        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="bg-blue-600 text-white text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest">Startup Live</span>
              <h1 className="text-4xl font-black text-gray-900 tracking-tight">Mapa de Roles</h1>
            </div>
            <p className="text-gray-500 text-lg">Ejecuta las tareas en el orden lógico para habilitar los siguientes pasos.</p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Export Menu Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setIsExportMenuOpen(!isExportMenuOpen)}
                className="bg-white border-2 border-gray-100 px-6 py-5 rounded-3xl font-bold text-gray-700 flex items-center gap-3 hover:border-blue-200 transition-all shadow-sm active:scale-95"
              >
                <Download size={20} className="text-blue-600" /> Exportar Proyecto <ChevronDown size={16} />
              </button>
              
              {isExportMenuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsExportMenuOpen(false)} />
                  <div className="absolute right-0 mt-3 w-64 bg-white border rounded-3xl shadow-2xl z-20 py-3 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
                    <button 
                      onClick={exportToExcel}
                      className="w-full px-6 py-4 flex items-center gap-4 text-sm font-bold text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                    >
                      <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                        <FileSpreadsheet size={20} />
                      </div>
                      <div className="text-left">
                        <p>Descargar Excel</p>
                        <p className="text-[10px] opacity-60 font-medium">Formato de datos (.xlsx)</p>
                      </div>
                    </button>
                    <button 
                      onClick={exportToPDF}
                      className="w-full px-6 py-4 flex items-center gap-4 text-sm font-bold text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors border-t border-gray-50"
                    >
                      <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center text-red-600">
                        <Printer size={20} />
                      </div>
                      <div className="text-left">
                        <p>Descargar PDF</p>
                        <p className="text-[10px] opacity-60 font-medium">Informe visual impreso</p>
                      </div>
                    </button>
                  </div>
                </>
              )}
            </div>

            <div className="bg-white px-8 py-5 rounded-3xl border shadow-sm flex items-center gap-8">
               <div className="text-center">
                 <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Global</p>
                 <p className="text-2xl font-black text-blue-600">{calculateOverallProgress()}%</p>
               </div>
               <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                 <div className="h-full bg-blue-600 transition-all duration-1000" style={{ width: `${calculateOverallProgress()}%` }} />
               </div>
            </div>
          </div>
        </header>

        {/* Role Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(Object.entries(rolesWithTasks) as [string, (Task & { areaId: string })[]][]).map(([roleName, tasks]) => {
            const isUserRole = tasks.some(t => t.assignee === user.name);
            const completedCount = tasks.filter(t => t.status === 'Completed').length;
            const roleProgress = Math.round((completedCount / tasks.length) * 100);
            const isExpanded = expandedRole === roleName;

            return (
              <div 
                key={roleName}
                className={`bg-white rounded-[2.5rem] border transition-all overflow-hidden flex flex-col ${isExpanded ? 'lg:col-span-2 shadow-2xl' : 'hover:shadow-lg shadow-sm'}`}
              >
                {/* Card Header */}
                <div 
                  className={`p-8 cursor-pointer group transition-colors ${isUserRole ? 'bg-blue-50/30' : ''}`}
                  onClick={() => setExpandedRole(isExpanded ? null : roleName)}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-black text-gray-900">{roleName}</h3>
                        {isUserRole && <span className="text-[9px] font-black bg-blue-600 text-white px-1.5 py-0.5 rounded uppercase">Tú</span>}
                      </div>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{tasks.length} Tareas en total</p>
                    </div>
                    <div className={`p-2 rounded-xl border transition-all ${isExpanded ? 'bg-gray-900 text-white rotate-180' : 'bg-gray-50 group-hover:border-blue-200'}`}>
                      <ChevronDown size={20} />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-gray-400">Progreso del Rol</span>
                      <span className="font-black text-gray-900">{roleProgress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-700 ${roleProgress === 100 ? 'bg-emerald-500' : 'bg-blue-600'}`} 
                        style={{ width: `${roleProgress}%` }} 
                      />
                    </div>
                  </div>
                </div>

                {/* Task List (Visible when expanded) */}
                {isExpanded && (
                  <div className="flex-1 bg-gray-50/50 p-8 border-t animate-in fade-in duration-500">
                    <div className="space-y-4">
                      {tasks.map((task) => {
                        const unlocked = isTaskUnlocked(task.id);
                        const isCompleted = task.status === 'Completed';
                        const canEdit = task.assignee === user.name || task.assignee === 'Ambos';

                        return (
                          <div 
                            key={task.id}
                            className={`bg-white p-5 rounded-2xl border transition-all ${!unlocked ? 'opacity-40' : 'hover:shadow-md'}`}
                          >
                            <div className="flex items-start gap-4">
                              <button 
                                disabled={!unlocked || !canEdit}
                                onClick={() => handleToggleClick(task)}
                                className={`w-8 h-8 rounded-xl flex items-center justify-center border-2 flex-shrink-0 transition-all ${
                                  isCompleted ? 'bg-emerald-500 border-emerald-500 text-white' : 
                                  !unlocked ? 'bg-gray-100 border-gray-100 text-gray-300' : 
                                  !canEdit ? 'bg-gray-50 border-gray-200 text-gray-300' : 'bg-white border-blue-200 text-blue-600 hover:bg-blue-50'
                                }`}
                              >
                                {isCompleted ? <Check size={18} /> : !unlocked ? <Lock size={14} /> : <Upload size={14} />}
                              </button>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="text-[10px] font-black text-gray-400">#{task.id.replace('t', '')}</span>
                                  <h4 className={`text-sm font-bold truncate ${isCompleted ? 'text-gray-400 line-through' : 'text-gray-900'}`}>{task.title}</h4>
                                </div>
                                <p className="text-xs text-gray-500 line-clamp-1">{task.description}</p>
                                
                                {isCompleted && task.deliverable && (
                                  <div className="mt-3 pt-3 border-t flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-emerald-600">
                                      <FileText size={12} />
                                      <span className="text-[10px] font-bold uppercase truncate max-w-[100px]">{task.deliverable.name}</span>
                                    </div>
                                    <button 
                                      onClick={() => {
                                        if (task.deliverable?.data) {
                                          const win = window.open();
                                          win?.document.write(`<img src="${task.deliverable.data}" style="max-width:100%">`);
                                        }
                                      }}
                                      className="text-[10px] font-black text-blue-600 hover:underline flex items-center gap-1"
                                    >
                                      Ver Resultado <ExternalLink size={10} />
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Global Status Banner */}
        <div className="bg-gray-900 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/20 blur-[100px] rounded-full -translate-x-20 -translate-y-20" />
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <h2 className="text-3xl font-black mb-4">Hoja de Ruta del Studio Digital</h2>
              <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">
                Hola {user.name}, las tareas están bloqueadas jerárquicamente. 
                Completa cada hito para habilitar el siguiente paso en la cadena de desarrollo de tu Startup.
              </p>
            </div>
            
            <div className="w-full md:w-auto flex items-center gap-6 bg-white/10 p-6 rounded-[2rem] border border-white/20 hover:bg-white/15 transition-all group backdrop-blur-sm">
              <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-500/20 group-hover:scale-110 transition-transform">
                <Clock size={28} />
              </div>
              <div className="min-w-[200px]">
                <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-1">Siguiente Hito Crítico</p>
                {nextTask ? (
                  <div className="space-y-2">
                    <p className="text-sm font-black text-white leading-tight">{nextTask.title}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-bold px-2 py-0.5 bg-white/10 rounded-md text-gray-300 uppercase tracking-tighter whitespace-nowrap">
                        {nextTask.role}
                      </span>
                      <div className="flex items-center gap-1">
                        <div className={`w-1.5 h-1.5 rounded-full ${nextTask.assignee === 'Samuel' ? 'bg-indigo-400' : 'bg-emerald-400'}`} />
                        <span className={`text-[10px] font-black uppercase tracking-wider ${
                          nextTask.assignee === 'Samuel' ? 'text-indigo-300' : 
                          nextTask.assignee === 'Alejandro' ? 'text-emerald-300' : 'text-blue-300'
                        }`}>
                          {nextTask.assignee}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 size={16} />
                    <p className="text-sm font-bold">¡Proyecto Lanzado!</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
