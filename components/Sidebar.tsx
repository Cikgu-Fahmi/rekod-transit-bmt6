import React from 'react';
import { LayoutDashboard, Users, FileText, Settings, BookOpen, FileBarChart } from 'lucide-react';

interface SidebarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'assessment', label: 'Pentaksiran (Input)', icon: FileText },
    { id: 'analysis', label: 'Laporan Analisis', icon: FileBarChart },
    { id: 'students', label: 'Profil & Ulasan', icon: Users },
    { id: 'dskp', label: 'Rujukan DSKP', icon: BookOpen },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white min-h-screen flex flex-col shadow-xl fixed left-0 top-0 z-20 print:hidden">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-xl font-bold tracking-tight text-emerald-400">PBD BM Tahun 6</h1>
        <p className="text-xs text-slate-400 mt-1">Sistem Rekod Transit</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive 
                  ? 'bg-emerald-600 text-white shadow-md transform scale-[1.02]' 
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-700">
        <div className="bg-slate-800 rounded-lg p-3 text-xs text-slate-400">
          <p className="font-semibold text-slate-200 mb-1">Kelas: 6 Al-Ikhlas</p>
          <p>Guru: Amirul Fahmi bin Yusup</p>
          <p className="mt-2 text-[10px] text-slate-500">Versi 1.0.0</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;