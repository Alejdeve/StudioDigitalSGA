
import React from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Palette, 
  Code, 
  Megaphone, 
  LogOut, 
  Menu, 
  X,
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import { User, ProjectArea } from '../types';

interface LayoutProps {
  user: User | null;
  onLogout: () => void;
  roadmap: ProjectArea[];
}

const Layout: React.FC<LayoutProps> = ({ user, onLogout, roadmap }) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { name: 'General', path: '/area/general', icon: LayoutDashboard },
    { name: 'Branding', path: '/area/branding', icon: Palette },
    { name: 'Desarrollo', path: '/area/dev', icon: Code },
    { name: 'Marketing', path: '/area/marketing', icon: Megaphone },
  ];

  const handleLogoutClick = () => {
    onLogout();
    navigate('/');
  };

  const calculateOverallProgress = () => {
    const allTasks = roadmap.flatMap(a => a.tasks);
    const completed = allTasks.filter(t => t.status === 'Completed').length;
    return Math.round((completed / allTasks.length) * 100);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Mobile Top Header */}
      <header className="md:hidden bg-white border-b px-4 py-3 flex items-center justify-between sticky top-0 z-50">
        <Link to="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">S</div>
          <span className="font-bold text-gray-900 tracking-tight">Studio Digital SGA</span>
        </Link>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-1">
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`
        fixed md:static inset-y-0 left-0 z-50 w-64 bg-white border-r transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="h-full flex flex-col">
          <div className="p-6 hidden md:block">
            <Link to="/dashboard" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-blue-200">S</div>
              <div className="flex flex-col">
                <span className="font-bold text-gray-900 leading-none">Studio Digital</span>
                <span className="text-xs text-blue-600 font-medium tracking-widest uppercase mt-1">SGA Roadmap</span>
              </div>
            </Link>
          </div>

          <div className="px-4 py-2">
            <div className="bg-blue-50 rounded-xl p-4 mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">Progreso Global</span>
                <span className="text-sm font-bold text-blue-800">{calculateOverallProgress()}%</span>
              </div>
              <div className="w-full bg-blue-200 rounded-full h-1.5 overflow-hidden">
                <div 
                  className="bg-blue-600 h-full transition-all duration-500" 
                  style={{ width: `${calculateOverallProgress()}%` }}
                />
              </div>
            </div>

            <nav className="space-y-1">
              <Link
                to="/dashboard"
                onClick={() => setIsSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === '/dashboard' 
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-100' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <TrendingUp size={18} />
                Dashboard Global
              </Link>
              <div className="pt-4 pb-2 px-4">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Áreas de Proyecto</span>
              </div>
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsSidebarOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      isActive 
                        ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600 rounded-l-none' 
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={18} className={isActive ? 'text-blue-600' : 'text-gray-400'} />
                      {item.name}
                    </div>
                    {isActive && <ChevronRight size={14} />}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="mt-auto p-4 border-t">
            <div className="flex items-center gap-3 px-4 py-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
                {user?.name.charAt(0)}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-bold text-gray-900 truncate">{user?.name}</span>
                <span className="text-xs text-gray-500 truncate">{user?.role}</span>
              </div>
            </div>
            <button 
              onClick={handleLogoutClick}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut size={18} />
              Cerrar Sesión
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative">
        <div className="flex-1 p-4 md:p-8 lg:p-12 overflow-y-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
