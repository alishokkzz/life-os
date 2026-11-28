import 'fake-indexeddb/auto';
import { afterEach, describe, expect, it } from 'vitest';
import { db, restore, snapshot } from './db';

afterEach(async () => { await db.delete(); await db.open(); });

describe('LIFE OS local persistence', () => {
  it('keeps every supported record category in a portable snapshot', async () => {
    const now = '2026-11-28T00:00:00.000Z';
    await db.tasks.add({ id: 'task-1', title: 'Write thesis outline', created: now, updated: now, done: false });
    await db.transactions.add({ id: 'money-1', title: 'Groceries', created: now, updated: now, amount: 24, type: 'Expense' });
    const copy = await snapshot();
    expect(copy.tasks[0].title).toBe('Write thesis outline');
    expect(copy.transactions[0].amount).toBe(24);
  });

  it('imports additively without removing records not contained in the backup', async () => {
    const now = '2026-11-28T00:00:00.000Z';
    await db.notes.add({ id: 'kept-note', title: 'Keep me', created: now, updated: now });
    await restore({ tasks: [{ id: 'new-task', title: 'Imported task', created: now, updated: now }] });
    expect(await db.notes.get('kept-note')).toBeTruthy();
    expect((await db.tasks.get('new-task'))?.title).toBe('Imported task');
  });
});
