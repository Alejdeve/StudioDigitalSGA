
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { INITIAL_ROADMAP } from './data';
import { ProjectArea, User, TaskStatus, Task } from './types';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import AreaDetail from './pages/AreaDetail';
import Login from './components/Login';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [roadmap, setRoadmap] = useState<ProjectArea[]>(() => {
    const saved = localStorage.getItem('sga_roadmap');
    return saved ? JSON.parse(saved) : INITIAL_ROADMAP;
  });

  useEffect(() => {
    localStorage.setItem('sga_roadmap', JSON.stringify(roadmap));
  }, [roadmap]);

  const toggleTask = (areaId: string, taskId: string, deliverable?: Task['deliverable']) => {
    if (!user) return;

    setRoadmap(prev => prev.map(area => {
      if (area.id !== areaId) return area;
      return {
        ...area,
        tasks: area.tasks.map(task => {
          if (task.id !== taskId) return task;
          
          // Role-based permission check
          const canEdit = task.assignee === user.name || task.assignee === 'Ambos';
          if (!canEdit) {
            alert(`Acceso denegado: Esta tarea está asignada a ${task.assignee}. Solo él puede modificarla.`);
            return task;
          }

          // Sequential check is handled in the UI (disabled button), but this is a secondary guard
          const allTasksSorted = roadmap.flatMap(a => a.tasks.map(t => ({...t, areaId: a.id})))
            .sort((a, b) => {
              const numA = parseInt(a.id.replace('t', ''));
              const numB = parseInt(b.id.replace('t', ''));
              return numA - numB;
            });
          
          const index = allTasksSorted.findIndex(t => t.id === task.id);
          if (task.status === 'Pending' && index > 0) {
            const prevTask = allTasksSorted[index - 1];
            if (prevTask.status !== 'Completed') {
              alert(`Primero debes completar la tarea anterior: ${prevTask.title}`);
              return task;
            }
          }

          const nextStatus: TaskStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
          return { 
            ...task, 
            status: nextStatus,
            deliverable: nextStatus === 'Completed' ? deliverable : undefined 
          };
        })
      };
    }));
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Landing onLogin={handleLogin} isAuthenticated={!!user} />} />
        <Route 
          path="/login" 
          element={user ? <Navigate to="/dashboard" /> : <div className="min-h-screen flex items-center justify-center bg-gray-50"><Login onLogin={handleLogin} /></div>} 
        />
        
        <Route element={<Layout user={user} onLogout={handleLogout} roadmap={roadmap} />}>
          <Route 
            path="/dashboard" 
            element={user ? <Dashboard roadmap={roadmap} user={user} onToggle={toggleTask} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/area/:areaId" 
            element={user ? <AreaDetail roadmap={roadmap} user={user} onToggle={toggleTask} /> : <Navigate to="/login" />} 
          />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
