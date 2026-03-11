import Dexie, { Table } from 'dexie';
import { PrescriptionMedicine } from './data/medicines'; // Adjust this import to your actual type

// 1. Define the Database Class
export class PrescriptionDB extends Dexie {
  medicines!: Table<PrescriptionMedicine>;

  constructor() {
    super('PrescriptionAppDB');
    // Define the schema: 'id' is primary key, 'brand' and 'generic' are indexed for fast searching
    this.version(1).stores({
      medicines: 'id, brand, generic' 
    });
  }
}

export const db = new PrescriptionDB();

// 2. The Loading Function
export const initializeDatabase = async () => {
  try {
    // Check if we already have data
    const count = await db.medicines.count();
    
    // If empty, fetch the JSON and load it into Dexie
    if (count === 0) {
      console.log("Seeding database for the first time...");
      
      // Fetches from public/medicines.json
      const response = await fetch('/medicines.json');
      if (!response.ok) throw new Error("Failed to fetch medicines.json");
      
      const data = await response.json();
      
      // Fast bulk insert
      await db.medicines.bulkAdd(data);
      console.log("Database seeded successfully!");
    }
  } catch (error) {
    console.error("Error initializing database:", error);
  }
};