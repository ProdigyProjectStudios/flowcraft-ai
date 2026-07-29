// Switch between memory and database storage by changing the import below
// For database storage (current):
import { DatabaseStorage } from "./database-storage";
export const storage = new DatabaseStorage();
export type { IStorage } from "./database-storage";

// For memory storage, replace the export above with:
// export { storage, type IStorage } from "./storage-memory";