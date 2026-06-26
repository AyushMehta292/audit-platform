export const PERMISSIONS = {
  // Users
  USER_READ: 'user:read',
  USER_CREATE: 'user:create',
  USER_UPDATE: 'user:update',
  USER_DEACTIVATE: 'user:deactivate',

  // Forms
  FORM_READ: 'form:read',
  FORM_CREATE: 'form:create',
  FORM_UPDATE: 'form:update',
  FORM_DELETE: 'form:delete',

  // Assignments
  ASSIGNMENT_READ: 'assignment:read',
  ASSIGNMENT_CREATE: 'assignment:create',
  ASSIGNMENT_UPDATE: 'assignment:update',

  // Submissions
  SUBMISSION_READ: 'submission:read',
  SUBMISSION_CREATE: 'submission:create',
  SUBMISSION_UPDATE: 'submission:update',
  SUBMISSION_SUBMIT: 'submission:submit',

  // Approvals
  APPROVAL_ADMIN: 'approval:admin',
  APPROVAL_SUPERADMIN: 'approval:superadmin',
  APPROVAL_REOPEN: 'approval:reopen',

  // Exports
  EXPORT_CREATE: 'export:create',
  EXPORT_READ: 'export:read',

  // Sync
  SYNC_PUSH: 'sync:push',
  SYNC_PULL: 'sync:pull',
} as const;

export type PermissionKey = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export const ALL_PERMISSIONS = Object.values(PERMISSIONS);
