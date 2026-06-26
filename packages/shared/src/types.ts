import type { UserRole, SubmissionStatus, FormFieldType } from './enums';
import type { BilingualText, FormSchemaJson } from './schemas';

export interface UserDto {
  id: string;
  mobile: string;
  role: UserRole;
  locale: 'en' | 'hi';
  ownerAdminId: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface FormDto {
  id: string;
  currentVersionId: string;
  createdById: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface FormVersionDto {
  id: string;
  formId: string;
  version: number;
  title: BilingualText;
  description?: BilingualText;
  defaultInstanceLimit: number;
  schema: FormSchemaJson;
  createdAt: string;
}

export interface AssignmentDto {
  id: string;
  formVersionId: string;
  assigneeUserId: string;
  assignedByAdminId: string;
  expiryDate: string;
  instanceLimit: number;
  createdAt: string;
  updatedAt: string;
}

export interface SubmissionDto {
  id: string;
  assignmentId: string;
  instanceIndex: number;
  answers: Record<string, unknown>;
  status: SubmissionStatus;
  clientUuid: string;
  selfieImageId: string | null;
  gpsLat: number | null;
  gpsLng: number | null;
  userRemark: string | null;
  deviceCreatedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApprovalEventDto {
  id: string;
  submissionId: string;
  actorId: string;
  action: string;
  level: string;
  remark: string | null;
  createdAt: string;
}

export interface SyncReceiptDto {
  clientUuid: string;
  serverId: string;
  status: 'accepted' | 'duplicate';
}

export interface ExportJobDto {
  id: string;
  format: string;
  scope: string;
  targetId: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  downloadUrl: string | null;
  createdAt: string;
}

export interface AuthTokensDto {
  accessToken: string;
  refreshToken: string;
  user: UserDto;
}

export interface FormFieldDefinition {
  id: string;
  type: FormFieldType;
  label: BilingualText;
  required: boolean;
}
