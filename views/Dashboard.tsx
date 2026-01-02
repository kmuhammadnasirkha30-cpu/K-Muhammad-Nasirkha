
import React, { useState, useEffect } from 'react';
import { Database, CloudSync, Clock, Search, Filter, Plus } from 'lucide-react';
import { LocalDatabase } from '../services/db.ts';
import { ActivityItem } from '../types.ts';

const Dashboard: React.FC = () => {
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Load data from "Room" storage
    const stored = LocalDatabase.getAllEntities<ActivityItem>('activity_');
    if (stored.length === 0) {
      // Mock initial data
      const mockData: ActivityItem[] = [
        { id: '1', title: 'Survey Completed', description: 'Village Field Data - Area 42', time: '10:30 AM', synced: true },
        { id: '2', title: 'Medical Log', description: 'Patient Record Updated', time: '11:15 AM', synced: false },
        { id: '3', title: 'Resource Report', description: 'Stock updated in storage B', time: '12:05 PM', synced: false },
      ];
      mockData.forEach(item => LocalDatabase.save(`activity_${item.id}`, item));
      setActivities(mockData);
    } else {
      setActivities(stored);
    }
  }, []);

  const filteredActivities = activities.filter(a => 
    a.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    a.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-4 space-y-6">
      <header className="flex justify-between items-center pt-2">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">NexHub</h1>
          <p className="text-sm text-gray-500">Field Operations Dashboard</p>
        </div>
        <div className="bg-indigo-50 p-2 rounded-full text-indigo-600">
          <Database size={24} />
        </div>
      </header>

      {/* Offline Indexing Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input 
          type="text" 
          placeholder="Search local records..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-gray-100 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-sm"
        />
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-indigo-600 p-4 rounded-3xl text-white space-y-2 shadow-lg hover:bg-indigo-700 transition-colors">
          <Clock size={24} />
          <div className="text-xl font-bold">12h 45m</div>
          <div className="text-xs opacity-80 font-medium">Offline Runtime</div>
        </div>
        <div className="bg-white p-4 rounded-3xl border border-gray-100 space-y-2 shadow-sm">
          <CloudSync size={24} className="text-indigo-600" />
          <div className="text-xl font-bold text-gray-900">{activities.filter(a => !a.synced).length}</div>
          <div className="text-xs text-gray-500 font-medium">Pending Sync</div>
        </div>
      </div>

      {/* List section */}
      <section className="space-y-3">
        <div className="flex justify-between items-center px-1">
          <h2 className="font-bold text-gray-800">Recent Records</h2>
          <Filter size={16} className="text-gray-400" />
        </div>
        
        <div className="space-y-3 pb-24">
          {filteredActivities.length > 0 ? (
            filteredActivities.map((activity) => (
              <div key={activity.id} className="bg-white p-4 rounded-2xl border border-gray-100 flex items-start gap-4 hover:shadow-md transition-all shadow-sm">
                <div className={`p-2 rounded-xl ${activity.synced ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'}`}>
                  {activity.synced ? <CloudSync size={20} /> : <Database size={20} />}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between">
                    <h3 className="font-bold text-sm text-gray-900">{activity.title}</h3>
                    <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">{activity.time}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">{activity.description}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-gray-400 text-sm">No records found matching your search.</div>
          )}
        </div>
      </section>

      {/* Floating Action Button */}
      <button className="fixed bottom-24 right-6 w-14 h-14 bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-transform z-40">
        <Plus size={28} />
      </button>
    </div>
  );
};

export default Dashboard;
