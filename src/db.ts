import Dexie, { type Table } from 'dexie';

export type EntityType = 'tasks' | 'projects' | 'notes' | 'events' | 'journal' | 'transactions' | 'places' | 'areas' | 'habits';
export type RecordItem = { id: string; title: string; created: string; updated: string; done?: boolean; [key: string]: unknown };

class LifeDB extends Dexie {
  tasks!: Table<RecordItem>; projects!: Table<RecordItem>; notes!: Table<RecordItem>; events!: Table<RecordItem>;
  journal!: Table<RecordItem>; transactions!: Table<RecordItem>; places!: Table<RecordItem>; areas!: Table<RecordItem>; settings!: Table<RecordItem>;
  constructor() {
    super('life-os');
    this.version(1).stores({ tasks: 'id,done,created', notes: 'id,created' });
    this.version(2).stores({ tasks: 'id,done,created,updated,due,projectId', notes: 'id,created,updated', projects: 'id,status,created', events: 'id,start,created', journal: 'id,date,created', transactions: 'id,date,type,created', places: 'id,status,created', areas: 'id,created', settings: 'id' });
    this.version(3).stores({ tasks: 'id,done,created,updated,due,reminderAt,projectId', notes: 'id,created,updated', projects: 'id,status,created', events: 'id,start,reminderAt,created', journal: 'id,date,created', transactions: 'id,date,type,created', places: 'id,status,created', areas: 'id,created', habits: 'id,done,date,created', settings: 'id' });
  }
}
export const db = new LifeDB();
export const tables: EntityType[] = ['tasks','projects','notes','events','journal','transactions','places','areas','habits'];
export async function snapshot() { const result: Record<string, RecordItem[]> = {}; for (const key of tables) result[key] = await db.table(key).toArray(); return result; }
export async function restore(payload: Record<string, RecordItem[]>) { for (const key of tables) if (Array.isArray(payload[key])) await db.table(key).bulkPut(payload[key]); }
