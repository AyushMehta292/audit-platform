export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
  SUPERADMIN = 'superadmin',
}

export enum PrincipalType {
  USER = 'user',
}

export enum PermissionScope {
  SELF = 'self',
  OWNED = 'owned',
  SYSTEM = 'system',
}

export enum SubmissionStatus {
  DRAFT = 'draft',
  SUBMITTED = 'submitted',
  ADMIN_APPROVED = 'admin_approved',
  SUPER_APPROVED = 'super_approved',
  REJECTED = 'rejected',
  REOPENED = 'reopened',
}

export enum ApprovalLevel {
  ADMIN = 'admin',
  SUPERADMIN = 'superadmin',
}

export enum ApprovalAction {
  APPROVE = 'approve',
  REJECT = 'reject',
  REOPEN = 'reopen',
}

export enum FormFieldType {
  SHORT_TEXT = 'short_text',
  LONG_TEXT = 'long_text',
  NUMBER = 'number',
  SINGLE_CHOICE = 'single_choice',
  MULTI_CHOICE = 'multi_choice',
  DROPDOWN = 'dropdown',
  DATE = 'date',
  TIME = 'time',
  RATING = 'rating',
  SECTION = 'section',
  PHOTO = 'photo',
}

export enum MediaKind {
  SELFIE = 'selfie',
  FORM_PHOTO = 'form_photo',
  EXPORT_PDF = 'export_pdf',
  EXPORT_XLSX = 'export_xlsx',
}

export enum ExportFormat {
  PDF = 'pdf',
  XLSX = 'xlsx',
}

export enum ExportScope {
  FORM = 'form',
  USER = 'user',
  ADMIN = 'admin',
}

export enum SyncEventType {
  SUBMISSION_UPSERT = 'submission.upsert',
  MEDIA_UPLOAD = 'media.upload',
}

export enum OtpPurpose {
  LOGIN = 'login',
  FORGOT_PASSWORD = 'forgot_password',
  VERIFY_MOBILE = 'verify_mobile',
}
