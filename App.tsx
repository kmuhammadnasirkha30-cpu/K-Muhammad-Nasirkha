
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout.tsx';
import Dashboard from './views/Dashboard.tsx';
import P2PShare from './views/P2PShare.tsx';
import Settings from './views/Settings.tsx';
import Admin from './views/Admin.tsx';
import { UserRole, AppState } from './types.ts';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    isOnline: navigator.onLine,
    isSyncing: false,
    syncQueue: [],
    currentUser: {
      id: 'field_agent_01',
      name: 'Agent Maverick',
      email: 'maverick@nexus.io',
      role: UserRole.ADMIN 
    },
    theme: 'light'
  });

  // Listen for online/offline events
  useEffect(() => {
    const handleOnline = () => setState(prev => ({ ...prev, isOnline: true }));
    const handleOffline = () => setState(prev => ({ ...prev, isOnline: false }));

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Simulate background sync when coming online
  useEffect(() => {
    if (state.isOnline) {
      setState(prev => ({ ...prev, isSyncing: true }));
      const timer = setTimeout(() => {
        setState(prev => ({ ...prev, isSyncing: false, syncQueue: [] }));
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [state.isOnline]);

  return (
    <HashRouter>
      <Layout 
        isOnline={state.isOnline} 
        isSyncing={state.isSyncing} 
        userRole={state.currentUser?.role}
      >
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/share" element={<P2PShare />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
