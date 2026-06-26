import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';

export const assignmentsLocal = sqliteTable('assignments_local', {
  id: text('id').primaryKey(),
  formVersionId: text('form_version_id').notNull(),
  titleEn: text('title_en').notNull(),
  titleHi: text('title_hi').notNull(),
  expiryDate: text('expiry_date').notNull(),
  instanceLimit: integer('instance_limit').notNull(),
  syncedAt: text('synced_at'),
});

export const submissionsLocal = sqliteTable('submissions_local', {
  id: text('id').primaryKey(),
  assignmentId: text('assignment_id').notNull(),
  instanceIndex: integer('instance_index').notNull(),
  answersJson: text('answers_json').notNull(),
  status: text('status').notNull().default('draft'),
  clientUuid: text('client_uuid').notNull().unique(),
  selfieLocalPath: text('selfie_local_path'),
  gpsLat: real('gps_lat'),
  gpsLng: real('gps_lng'),
  deviceCreatedAt: text('device_created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const outboxEvents = sqliteTable('outbox_events', {
  id: text('id').primaryKey(),
  clientUuid: text('client_uuid').notNull().unique(),
  type: text('type').notNull(),
  payloadJson: text('payload_json').notNull(),
  deviceCreatedAt: text('device_created_at').notNull(),
  retryCount: integer('retry_count').notNull().default(0),
  status: text('status').notNull().default('pending'),
});

export const mediaFilesLocal = sqliteTable('media_files_local', {
  id: text('id').primaryKey(),
  clientUuid: text('client_uuid').notNull().unique(),
  localPath: text('local_path').notNull(),
  kind: text('kind').notNull(),
  checksum: text('checksum'),
  uploadedAt: text('uploaded_at'),
});

export const syncCursors = sqliteTable('sync_cursors', {
  key: text('key').primaryKey(),
  value: text('value').notNull(),
});
