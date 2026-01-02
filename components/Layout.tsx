
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Wifi, WifiOff, RefreshCw, LayoutDashboard, 
  Share2, Settings, Shield 
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  isOnline: boolean;
  isSyncing: boolean;
  userRole?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, isOnline, isSyncing, userRole }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    ...(userRole === 'ADMIN' ? [{ icon: Shield, label: 'Admin', path: '/admin' }] : []),
    { icon: Share2, label: 'P2P Share', path: '/share' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white overflow-hidden shadow-2xl">
      {/* Android Status Bar Simulation */}
      <div className={`px-4 py-2 flex justify-between items-center text-xs font-medium ${isOnline ? 'bg-indigo-600 text-white' : 'bg-gray-800 text-gray-300'} transition-colors duration-500 z-50 shrink-0`}>
        <div className="flex items-center gap-2">
          {isOnline ? <Wifi size={14} /> : <WifiOff size={14} />}
          <span>{isOnline ? 'Network Connected' : 'No Signal - Offline Mode'}</span>
        </div>
        <div className="flex items-center gap-3">
          {isSyncing && <RefreshCw size={14} className="animate-spin text-indigo-200" />}
          <span>12:30 PM</span>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto scroll-smooth">
        {children}
      </main>

      {/* Bottom Navigation - Fixed as flex item to prevent overlap issues */}
      <nav className="bg-white border-t border-gray-100 flex justify-around items-center py-1 safe-bottom android-shadow z-50 shrink-0 h-16">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center gap-1 transition-all px-6 h-full active:scale-95 cursor-pointer ${
                isActive ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <item.icon size={22} className={isActive ? 'scale-110' : ''} />
              <span className="text-[9px] font-black uppercase tracking-widest">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default Layout;
