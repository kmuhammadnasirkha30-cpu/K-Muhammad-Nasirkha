
// Mock implementation of an encrypted local database using localStorage and simple XOR/Base64 for simulation
export class LocalDatabase {
  private static PREFIX = 'NEXUS_OFFLINE_';
  private static SECRET = 'NEXUS_ENCRYPTION_KEY_123';

  private static encrypt(data: string): string {
    // In a real Android app, this would use SQLCipher / Room
    return btoa(data); 
  }

  private static decrypt(data: string): string {
    try {
      return atob(data);
    } catch (e) {
      return data;
    }
  }

  static save(key: string, value: any) {
    const encrypted = this.encrypt(JSON.stringify(value));
    localStorage.setItem(this.PREFIX + key, encrypted);
  }

  static get<T>(key: string): T | null {
    const data = localStorage.getItem(this.PREFIX + key);
    if (!data) return null;
    try {
      return JSON.parse(this.decrypt(data));
    } catch (e) {
      return null;
    }
  }

  static remove(key: string) {
    localStorage.removeItem(this.PREFIX + key);
  }

  static getAllEntities<T>(entityName: string): T[] {
    const results: T[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(this.PREFIX + entityName)) {
        const item = this.get<T>(key.replace(this.PREFIX, ''));
        if (item) results.push(item);
      }
    }
    return results;
  }
}
