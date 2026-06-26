import { z } from 'zod';
import {
  ApprovalAction,
  ExportFormat,
  ExportScope,
  FormFieldType,
  OtpPurpose,
  SubmissionStatus,
  UserRole,
} from './enums';

export const bilingualTextSchema = z.object({
  en: z.string().min(1),
  hi: z.string().min(1),
});

export type BilingualText = z.infer<typeof bilingualTextSchema>;

export const formFieldOptionSchema = z.object({
  id: z.string().uuid(),
  label: bilingualTextSchema,
});

export const formFieldSchema = z.object({
  id: z.string().uuid(),
  type: z.nativeEnum(FormFieldType),
  label: bilingualTextSchema,
  required: z.boolean().default(false),
  options: z.array(formFieldOptionSchema).optional(),
  visibleWhen: z
    .object({
      fieldId: z.string().uuid(),
      equals: z.union([z.string(), z.number(), z.boolean()]),
    })
    .optional(),
});

export const formSchemaJsonSchema = z.object({
  fields: z.array(formFieldSchema),
});

export type FormSchemaJson = z.infer<typeof formSchemaJsonSchema>;

export const loginPasswordSchema = z.object({
  mobile: z
    .string()
    .regex(/^\+91[6-9]\d{9}$/, 'Mobile must be Indian format +91XXXXXXXXXX'),
  password: z.string().min(8),
});

export const loginOtpRequestSchema = z.object({
  mobile: z.string().regex(/^\+91[6-9]\d{9}$/),
});

export const loginOtpVerifySchema = z.object({
  mobile: z.string().regex(/^\+91[6-9]\d{9}$/),
  otp: z.string().length(6),
  purpose: z.nativeEnum(OtpPurpose).default(OtpPurpose.LOGIN),
});

export const forgotPasswordRequestSchema = z.object({
  mobile: z.string().regex(/^\+91[6-9]\d{9}$/),
});

export const resetPasswordSchema = z.object({
  mobile: z.string().regex(/^\+91[6-9]\d{9}$/),
  otp: z.string().length(6),
  newPassword: z.string().min(8),
});

export const createUserSchema = z.object({
  mobile: z.string().regex(/^\+91[6-9]\d{9}$/),
  password: z.string().min(8),
  role: z.nativeEnum(UserRole),
  locale: z.enum(['en', 'hi']).default('en'),
  ownerAdminId: z.string().uuid().optional(),
});

export const createFormSchema = z.object({
  title: bilingualTextSchema,
  description: bilingualTextSchema.optional(),
  defaultInstanceLimit: z.number().int().min(1).default(1),
  schema: formSchemaJsonSchema,
});

export const createAssignmentSchema = z.object({
  formVersionId: z.string().uuid(),
  assigneeUserId: z.string().uuid(),
  expiryDate: z.string().datetime(),
  instanceLimit: z.number().int().min(1).optional(),
});

export const submissionAnswersSchema = z.record(z.unknown());

export const createSubmissionSchema = z.object({
  assignmentId: z.string().uuid(),
  instanceIndex: z.number().int().min(0),
  answers: submissionAnswersSchema,
  clientUuid: z.string().uuid(),
  deviceCreatedAt: z.string().datetime(),
  gpsLat: z.number().optional(),
  gpsLng: z.number().optional(),
});

export const submitForApprovalSchema = z.object({
  remark: z.string().max(1000).optional(),
  selfieClientUuid: z.string().uuid(),
});

export const approvalDecisionSchema = z.object({
  action: z.nativeEnum(ApprovalAction),
  remark: z.string().max(1000).optional(),
});

export const syncPushSchema = z.object({
  events: z.array(
    z.object({
      clientUuid: z.string().uuid(),
      type: z.string(),
      payload: z.record(z.unknown()),
      deviceCreatedAt: z.string().datetime(),
    }),
  ),
});

export const exportRequestSchema = z.object({
  format: z.nativeEnum(ExportFormat),
  scope: z.nativeEnum(ExportScope),
  targetId: z.string().uuid(),
});

export const jwtPayloadSchema = z.object({
  sub: z.string().uuid(),
  role: z.nativeEnum(UserRole),
  mobile: z.string(),
  iat: z.number().optional(),
  exp: z.number().optional(),
});

export type JwtPayload = z.infer<typeof jwtPayloadSchema>;

export const submissionStatusSchema = z.nativeEnum(SubmissionStatus);
