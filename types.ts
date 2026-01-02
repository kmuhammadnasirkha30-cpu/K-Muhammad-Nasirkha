
export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER'
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface SyncItem {
  id: string;
  action: 'CREATE' | 'UPDATE' | 'DELETE';
  entity: string;
  data: any;
  timestamp: number;
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  time: string;
  synced: boolean;
}

export interface PeerDevice {
  id: string;
  name: string;
  type: 'BLUETOOTH' | 'WIFI_DIRECT';
  signal: number;
  status: 'IDLE' | 'CONNECTING' | 'CONNECTED';
}

export interface AppState {
  isOnline: boolean;
  isSyncing: boolean;
  syncQueue: SyncItem[];
  currentUser: UserProfile | null;
  theme: 'light' | 'dark';
}
