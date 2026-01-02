
import React from 'react';
import { 
  Lock, Moon, Globe, HardDrive, 
  BatteryLow, Trash2, Download, LogOut, ChevronRight, Shield
} from 'lucide-react';

const Settings: React.FC = () => {
  const sections = [
    {
      title: 'Security & Access',
      items: [
        { icon: Lock, label: 'Biometric Lock', detail: 'Enabled (Face ID)', toggle: true },
        { icon: Shield, label: 'Encrypted Database', detail: 'AES-256 Validated' },
      ]
    },
    {
      title: 'Performance',
      items: [
        { icon: BatteryLow, label: 'Low Battery Optimization', detail: 'On', toggle: true },
        { icon: Moon, label: 'Dark Mode', detail: 'System Default' },
        { icon: Globe, label: 'Language', detail: 'English (US)' },
      ]
    },
    {
      title: 'Storage & Sync',
      items: [
        { icon: HardDrive, label: 'Local Storage Used', detail: '14.2 MB' },
        { icon: Download, label: 'Export Data (CSV/PDF)', action: true },
        { icon: Trash2, label: 'Clear Sync Cache', detail: '0 bytes', color: 'text-red-500' },
      ]
    }
  ];

  return (
    <div className="p-4 space-y-6 pb-24">
      <header>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500">Device Configuration</p>
      </header>

      <div className="space-y-6">
        {sections.map((section, idx) => (
          <div key={idx} className="space-y-2">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">{section.title}</h3>
            <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
              {section.items.map((item, itemIdx) => (
                <div 
                  key={itemIdx} 
                  className={`flex items-center justify-between p-4 ${itemIdx !== section.items.length - 1 ? 'border-b border-gray-50' : ''} hover:bg-gray-50 transition-colors cursor-pointer active:bg-gray-100`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-xl bg-gray-100 ${item.color || 'text-gray-600'}`}>
                      <item.icon size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-gray-900">{item.label}</h4>
                      {item.detail && <p className="text-[10px] text-gray-400 font-medium">{item.detail}</p>}
                    </div>
                  </div>
                  {item.toggle ? (
                    <div className="w-10 h-6 bg-indigo-600 rounded-full relative p-1 shadow-inner">
                      <div className="absolute right-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  ) : (
                    <ChevronRight size={16} className="text-gray-300" />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        <button className="w-full p-4 flex items-center justify-center gap-2 text-red-500 font-bold bg-white border border-red-50 rounded-3xl hover:bg-red-50 transition-colors active:scale-[0.98] transition-all">
          <LogOut size={20} /> Sign Out Nexus Node
        </button>
        
        <div className="text-center pb-6">
          <p className="text-[10px] text-gray-300 font-bold uppercase tracking-widest">Version 2.4.0 (Build 992)</p>
        </div>
      </div>
    </div>
  );
};

export default Settings;
