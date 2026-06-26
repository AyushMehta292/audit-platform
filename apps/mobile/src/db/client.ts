import * as SQLite from 'expo-sqlite';
import { drizzle } from 'drizzle-orm/expo-sqlite';
import * as schema from './schema';

let dbInstance: ReturnType<typeof drizzle<typeof schema>> | null = null;

export function getDatabase() {
  if (!dbInstance) {
    const sqlite = SQLite.openDatabaseSync('audit_offline.db');
    dbInstance = drizzle(sqlite, { schema });
  }
  return dbInstance;
}

export async function initLocalDatabase() {
  const sqlite = SQLite.openDatabaseSync('audit_offline.db');
  sqlite.execSync(`
    CREATE TABLE IF NOT EXISTS assignments_local (
      id TEXT PRIMARY KEY,
      form_version_id TEXT NOT NULL,
      title_en TEXT NOT NULL,
      title_hi TEXT NOT NULL,
      expiry_date TEXT NOT NULL,
      instance_limit INTEGER NOT NULL,
      synced_at TEXT
    );
    CREATE TABLE IF NOT EXISTS submissions_local (
      id TEXT PRIMARY KEY,
      assignment_id TEXT NOT NULL,
      instance_index INTEGER NOT NULL,
      answers_json TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'draft',
      client_uuid TEXT NOT NULL UNIQUE,
      selfie_local_path TEXT,
      gps_lat REAL,
      gps_lng REAL,
      device_created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS outbox_events (
      id TEXT PRIMARY KEY,
      client_uuid TEXT NOT NULL UNIQUE,
      type TEXT NOT NULL,
      payload_json TEXT NOT NULL,
      device_created_at TEXT NOT NULL,
      retry_count INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'pending'
    );
    CREATE TABLE IF NOT EXISTS media_files_local (
      id TEXT PRIMARY KEY,
      client_uuid TEXT NOT NULL UNIQUE,
      local_path TEXT NOT NULL,
      kind TEXT NOT NULL,
      checksum TEXT,
      uploaded_at TEXT
    );
    CREATE TABLE IF NOT EXISTS sync_cursors (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);
  return getDatabase();
}
