import { v4 as uuidv4 } from 'uuid';
import { getDatabase } from '../db/client';
import { outboxEvents } from '../db/schema';
import { eq } from 'drizzle-orm';

export type OutboxStatus = 'pending' | 'syncing' | 'synced' | 'failed';

export interface OutboxEventInput {
  type: string;
  payload: Record<string, unknown>;
  deviceCreatedAt?: string;
}

export async function enqueueOutboxEvent(input: OutboxEventInput): Promise<string> {
  const db = getDatabase();
  const clientUuid = uuidv4();
  const id = uuidv4();

  await db.insert(outboxEvents).values({
    id,
    clientUuid,
    type: input.type,
    payloadJson: JSON.stringify(input.payload),
    deviceCreatedAt: input.deviceCreatedAt ?? new Date().toISOString(),
    retryCount: 0,
    status: 'pending',
  });

  return clientUuid;
}

export async function getPendingOutboxEvents(limit = 50) {
  const db = getDatabase();
  return db.select().from(outboxEvents).where(eq(outboxEvents.status, 'pending')).limit(limit);
}

export async function markOutboxSynced(clientUuid: string) {
  const db = getDatabase();
  await db
    .update(outboxEvents)
    .set({ status: 'synced' })
    .where(eq(outboxEvents.clientUuid, clientUuid));
}

export async function markOutboxFailed(clientUuid: string) {
  const db = getDatabase();
  const rows = await db.select().from(outboxEvents).where(eq(outboxEvents.clientUuid, clientUuid));
  const row = rows[0];
  if (!row) return;

  await db
    .update(outboxEvents)
    .set({ status: 'failed', retryCount: row.retryCount + 1 })
    .where(eq(outboxEvents.clientUuid, clientUuid));
}
