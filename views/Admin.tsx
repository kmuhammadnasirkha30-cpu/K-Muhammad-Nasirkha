
import React, { useState, useEffect } from 'react';
import { 
  Users, Activity, Server, Zap, Globe, 
  ArrowUpRight, RefreshCcw, HardDrive, 
  Trash2, Shield, User as UserIcon, X, Plus
} from 'lucide-react';
import { LocalDatabase } from '../services/db.ts';
import { UserRole, UserProfile, ActivityItem } from '../types.ts';

const Admin: React.FC = () => {
  const [pendingCount, setPendingCount] = useState(0);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newUserData, setNewUserData] = useState({ name: '', email: '', role: UserRole.USER });
  
  const nodes = [
    { id: '1', name: 'Alpha-01', location: 'Northern Highlands', status: 'Online', battery: '92%' },
    { id: '2', name: 'Beta-42', location: 'River Basin', status: 'Offline', battery: '14%' },
    { id: '3', name: 'Gamma-09', location: 'South Caves', status: 'Online', battery: '78%' },
  ];

  useEffect(() => {
    // Calculate pending operations
    const activities = LocalDatabase.getAllEntities<ActivityItem>('activity_');
    const unsynced = activities.filter(a => !a.synced).length;
    setPendingCount(unsynced);

    // Load managed users
    const loadedUsers = LocalDatabase.getAllEntities<UserProfile>('managed_user_');
    if (loadedUsers.length === 0) {
      const initialUsers: UserProfile[] = [
        { id: 'admin_01', name: 'Administrator', email: 'admin@nexus.io', role: UserRole.ADMIN },
        { id: 'agent_42', name: 'Field Agent Delta', email: 'delta@nexus.io', role: UserRole.USER },
      ];
      initialUsers.forEach(u => LocalDatabase.save(`managed_user_${u.id}`, u));
      setUsers(initialUsers);
    } else {
      setUsers(loadedUsers);
    }
  }, []);

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserData.name || !newUserData.email) return;

    const newUser: UserProfile = {
      id: `user_${Date.now()}`,
      name: newUserData.name,
      email: newUserData.email,
      role: newUserData.role
    };

    LocalDatabase.save(`managed_user_${newUser.id}`, newUser);
    setUsers(prev => [...prev, newUser]);
    setNewUserData({ name: '', email: '', role: UserRole.USER });
    setIsAdding(false);
  };

  const handleDeleteUser = (id: string) => {
    LocalDatabase.remove(`managed_user_${id}`);
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  const toggleUserRole = (user: UserProfile) => {
    const updatedRole = user.role === UserRole.ADMIN ? UserRole.USER : UserRole.ADMIN;
    const updatedUser = { ...user, role: updatedRole };
    LocalDatabase.save(`managed_user_${user.id}`, updatedUser);
    setUsers(prev => prev.map(u => u.id === user.id ? updatedUser : u));
  };

  const metrics = [
    { icon: Users, label: 'Agents', value: users.length.toString(), color: 'text-indigo-500' },
    { icon: Server, label: 'Active Nodes', value: nodes.filter(n => n.status === 'Online').length.toString(), color: 'text-blue-600' },
    { 
      icon: RefreshCcw, 
      label: 'Pending Sync', 
      value: pendingCount.toString(), 
      color: 'text-amber-500',
      highlight: true 
    },
    { icon: HardDrive, label: 'Total Data Stored', value: '2.4 GB', color: 'text-rose-500' },
    { icon: Activity, label: 'Uptime', value: '98%', color: 'text-green-500' },
    { icon: Globe, label: 'Clusters', value: '3', color: 'text-slate-500' },
  ];

  return (
    <div className="p-4 space-y-6 bg-gray-50 min-h-full pb-32">
      <header className="space-y-1 text-left pt-2">
        <h1 className="text-2xl font-bold text-gray-900">Admin Control</h1>
        <p className="text-sm text-gray-500 font-medium">Network & User Monitoring</p>
      </header>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {metrics.map((metric, idx) => (
          <div 
            key={idx} 
            className={`bg-white p-4 rounded-3xl border border-gray-100 text-center space-y-1 shadow-sm transition-all ${
              metric.highlight ? 'ring-1 ring-amber-200 bg-amber-50/20' : ''
            }`}
          >
            <metric.icon size={18} className={`mx-auto ${metric.color}`} />
            <div className="text-xl font-black text-gray-900">{metric.value}</div>
            <div className="text-[8px] font-black uppercase text-gray-400 tracking-wider leading-tight">
              {metric.label}
            </div>
          </div>
        ))}
      </div>

      {/* User Management */}
      <section className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h2 className="font-bold text-gray-800 flex items-center gap-2">
            <UserIcon size={18} className="text-indigo-500" /> User Management
          </h2>
          <button 
            onClick={() => setIsAdding(!isAdding)}
            className="p-2 bg-indigo-600 text-white rounded-xl shadow-md active:scale-90 transition-transform"
          >
            {isAdding ? <X size={16} /> : <Plus size={16} />}
          </button>
        </div>

        {isAdding && (
          <form onSubmit={handleAddUser} className="bg-white p-5 rounded-[2rem] border-2 border-dashed border-indigo-100 space-y-4 shadow-sm">
            <h3 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Provision New Identity</h3>
            <div className="space-y-3">
              <input 
                type="text" 
                placeholder="Full Name"
                className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500"
                value={newUserData.name}
                onChange={e => setNewUserData({...newUserData, name: e.target.value})}
                required
              />
              <input 
                type="email" 
                placeholder="Email Address"
                className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500"
                value={newUserData.email}
                onChange={e => setNewUserData({...newUserData, email: e.target.value})}
                required
              />
              <div className="flex gap-2">
                <button 
                  type="button"
                  onClick={() => setNewUserData({...newUserData, role: UserRole.USER})}
                  className={`flex-1 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${newUserData.role === UserRole.USER ? 'bg-indigo-600 text-white border-indigo-600' : 'border-gray-100 text-gray-400'}`}
                >
                  Field User
                </button>
                <button 
                  type="button"
                  onClick={() => setNewUserData({...newUserData, role: UserRole.ADMIN})}
                  className={`flex-1 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${newUserData.role === UserRole.ADMIN ? 'bg-indigo-600 text-white border-indigo-600' : 'border-gray-100 text-gray-400'}`}
                >
                  System Admin
                </button>
              </div>
            </div>
            <button 
              type="submit"
              className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold text-xs shadow-lg active:scale-95 transition-transform"
            >
              Confirm Deployment
            </button>
          </form>
        )}

        <div className="space-y-3">
          {users.map(user => (
            <div key={user.id} className="bg-white p-4 rounded-3xl border border-gray-100 flex items-center justify-between group shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center text-indigo-500">
                  <UserIcon size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-900">{user.name}</h4>
                  <p className="text-[10px] text-gray-400 font-medium leading-none mt-0.5">{user.email}</p>
                  <div className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md mt-1.5 text-[8px] font-black uppercase tracking-wider ${user.role === UserRole.ADMIN ? 'bg-indigo-50 text-indigo-600' : 'bg-gray-50 text-gray-500'}`}>
                    {user.role === UserRole.ADMIN && <Shield size={8} />}
                    {user.role}
                  </div>
                </div>
              </div>
              <div className="flex gap-1">
                <button 
                  onClick={() => toggleUserRole(user)}
                  className="p-2.5 text-gray-400 hover:text-indigo-600 transition-colors"
                  title="Toggle Role"
                >
                  <Shield size={16} />
                </button>
                <button 
                  onClick={() => handleDeleteUser(user.id)}
                  className="p-2.5 text-gray-400 hover:text-red-500 transition-colors"
                  title="Remove User"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Active Nodes List */}
      <section className="space-y-4">
        <h2 className="font-bold text-gray-800 px-1 flex items-center gap-2">
          <Server size={18} className="text-indigo-500" /> Active Nodes
        </h2>
        <div className="space-y-3">
          {nodes.map(node => (
            <div key={node.id} className="bg-white p-5 rounded-[2rem] border border-gray-100 flex items-center justify-between hover:border-indigo-200 transition-colors shadow-sm">
              <div className="flex items-center gap-4">
                <div className={`w-3 h-3 rounded-full ${node.status === 'Online' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-gray-300'}`}></div>
                <div>
                  <h4 className="font-bold text-sm text-gray-900">{node.name}</h4>
                  <p className="text-[10px] text-gray-400 font-semibold">{node.location}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs font-black text-gray-900">{node.battery}</div>
                <div className="text-[8px] font-bold uppercase text-gray-400">Battery</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* System Integrity Footer */}
      <div className="bg-gray-900 text-white p-6 rounded-[2.5rem] space-y-4 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
        <div className="flex justify-between items-start relative z-10">
          <Zap size={24} className="text-yellow-400" />
          <ArrowUpRight size={20} className="text-gray-500" />
        </div>
        <div className="relative z-10">
          <h3 className="text-lg font-bold">System Integrity</h3>
          <p className="text-xs text-gray-400 font-medium leading-relaxed">
            All local encryption keys are verified. Peer discovery protocol stable.
          </p>
        </div>
        <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden relative z-10">
          <div className="h-full bg-indigo-500 w-4/5 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
