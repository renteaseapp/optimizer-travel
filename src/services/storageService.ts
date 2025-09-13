import { TravelCollection } from '@/types/travel';

const STORAGE_KEY = 'travel_collections';

export class StorageService {
  static getAllCollections(): TravelCollection[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading collections:', error);
      return [];
    }
  }

  static getCollectionById(id: string): TravelCollection | null {
    const collections = this.getAllCollections();
    return collections.find(c => c.id === id) || null;
  }

  static saveCollection(collection: TravelCollection): void {
    try {
      const collections = this.getAllCollections();
      const existingIndex = collections.findIndex(c => c.id === collection.id);
      
      if (existingIndex >= 0) {
        collections[existingIndex] = { ...collection, updatedAt: new Date().toISOString() };
      } else {
        collections.push(collection);
      }
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(collections));
    } catch (error) {
      console.error('Error saving collection:', error);
    }
  }

  static deleteCollection(id: string): void {
    try {
      const collections = this.getAllCollections();
      const filtered = collections.filter(c => c.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    } catch (error) {
      console.error('Error deleting collection:', error);
    }
  }

  static exportCollection(id: string): string {
    const collection = this.getCollectionById(id);
    return JSON.stringify(collection, null, 2);
  }

  static importCollection(jsonData: string): boolean {
    try {
      const collection: TravelCollection = JSON.parse(jsonData);
      // Generate new ID to avoid conflicts
      collection.id = Date.now().toString();
      collection.updatedAt = new Date().toISOString();
      this.saveCollection(collection);
      return true;
    } catch (error) {
      console.error('Error importing collection:', error);
      return false;
    }
  }
}