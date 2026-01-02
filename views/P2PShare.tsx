
import React, { useState, useEffect } from 'react';
import { Bluetooth, Radio, Smartphone, Share2, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PeerDevice } from '../types.ts';

const P2PShare: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [devices, setDevices] = useState<PeerDevice[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<string | null>(null);

  const startScan = () => {
    setIsScanning(true);
    setDevices([]);
    setTimeout(() => {
      setDevices([
        { id: 'dev1', name: 'Field_Agent_Alpha', type: 'BLUETOOTH', signal: 85, status: 'IDLE' },
        { id: 'dev2', name: 'Village_Node_Primary', type: 'WIFI_DIRECT', signal: 92, status: 'IDLE' },
        { id: 'dev3', name: 'Nexus_Handset_34', type: 'BLUETOOTH', signal: 45, status: 'IDLE' },
      ]);
      setIsScanning(false);
    }, 2000);
  };

  const handleConnect = (id: string) => {
    setDevices(prev => prev.map(d => 
      d.id === id ? { ...d, status: 'CONNECTING' } : d
    ));
    setTimeout(() => {
      setDevices(prev => prev.map(d => 
        d.id === id ? { ...d, status: 'CONNECTED' } : d
      ));
      setSelectedDevice(id);
    }, 1500);
  };

  return (
    <div className="p-4 space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold text-gray-900">P2P Mesh Network</h1>
        <p className="text-sm text-gray-500">Share data without cellular towers</p>
      </header>

      {/* Connection Mode Toggle */}
      <div className="bg-gray-100 p-1 rounded-2xl flex">
        <button className="flex-1 py-2 text-sm font-bold text-gray-700 bg-white rounded-xl shadow-sm">Nearby</button>
        <button className="flex-1 py-2 text-sm font-bold text-gray-400">Direct Link</button>
      </div>

      {/* Scanner Visual */}
      <div className="bg-white border border-gray-100 rounded-3xl p-6 text-center space-y-4 relative overflow-hidden">
        {isScanning && (
          <div className="absolute inset-0 bg-indigo-50/30 flex items-center justify-center">
            <div className="w-32 h-32 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
          </div>
        )}
        
        <div className="flex justify-center">
          <div className={`p-4 rounded-full ${isScanning ? 'bg-indigo-600 text-white animate-pulse' : 'bg-gray-100 text-gray-400'}`}>
            <Radio size={32} />
          </div>
        </div>
        
        <div>
          <h2 className="font-bold text-lg">{isScanning ? 'Searching Nearby...' : 'Ready to Connect'}</h2>
          <p className="text-xs text-gray-400">Scan for Bluetooth or Wi-Fi Direct nodes</p>
        </div>

        <button 
          onClick={startScan}
          disabled={isScanning}
          className="w-full py-3 bg-indigo-600 text-white rounded-2xl font-bold shadow-md active:scale-[0.98] transition-all disabled:opacity-50"
        >
          {isScanning ? 'Initializing Hardware...' : 'Scan for Devices'}
        </button>
      </div>

      {/* Device List */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-700 px-1">Discovered Peers</h3>
        {devices.length === 0 && !isScanning && (
          <div className="text-center py-10 text-gray-400 text-sm italic">
            No devices found nearby.
          </div>
        )}
        <div className="space-y-3">
          {devices.map((device) => (
            <div key={device.id} className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center justify-between group shadow-sm">
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-xl ${device.type === 'BLUETOOTH' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'}`}>
                  {device.type === 'BLUETOOTH' ? <Bluetooth size={20} /> : <Share2 size={20} />}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-900">{device.name}</h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded-md font-bold">{device.type}</span>
                    <span className="text-[10px] text-green-500 font-bold">{device.signal}% signal</span>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => handleConnect(device.id)}
                disabled={device.status !== 'IDLE'}
                className={`flex items-center gap-1 px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  device.status === 'CONNECTED' 
                    ? 'bg-green-100 text-green-700' 
                    : device.status === 'CONNECTING'
                    ? 'bg-indigo-50 text-indigo-400'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm'
                }`}
              >
                {device.status === 'CONNECTED' ? (
                  <><CheckCircle2 size={14} /> Paired</>
                ) : device.status === 'CONNECTING' ? (
                  'Pairing...'
                ) : (
                  <><Smartphone size={14} /> Connect</>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {selectedDevice && (
        <div className="fixed bottom-24 left-4 right-4 animate-bounce z-40">
          <button className="w-full bg-green-600 text-white py-4 rounded-2xl shadow-xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-all">
            Send Data Packet <ArrowRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
};

export default P2PShare;
