import { z } from 'zod'
import { DocType, DocStatus, MeetingType, MeetingStatus, Status, Priority, UserRole, MembershipStatus } from '../types/enums'

// ─── Base ─────────────────────────────────────────────────────────────────────

export const userCompactSchema = z.object({
  id: z.number(),
  username: z.string(),
  email: z.string(),
  avatar: z.string().nullable(),
})

export const tagSchema = z.object({
  id: z.number(),
  name: z.string(),
  color: z.string().nullable(),
})

export const tagOnEntitySchema = z.object({
  tag: tagSchema,
})

export const taskRefSchema = z.object({
  id: z.number(),
  name: z.string(),
  status: z.enum(Status),
  priority: z.enum(Priority),
})

// ─── Doc ──────────────────────────────────────────────────────────────────────

export const docCompactSchema = z.object({
  id: z.number(),
  title: z.string(),
  type: z.enum(DocType),
  status: z.enum(DocStatus),
  wordCount: z.number(),
  readTime: z.number(),
  authorId: z.number(),
  createdAt: z.string(),
  updatedAt: z.string(),
  teamspaceId: z.number(),
  projectId: z.number().nullable(),
  taskId: z.number().nullable(),
  tags: z.array(tagOnEntitySchema),
  author: userCompactSchema,
})

export const docFullSchema = docCompactSchema.extend({
  content: z.string(),
  category: z.string().nullable(),
})

// ─── Comment ──────────────────────────────────────────────────────────────────

export const commentSchema = z.object({
  id: z.number(),
  text: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  author: userCompactSchema,
})

// ─── Task ─────────────────────────────────────────────────────────────────────

export const taskCompactSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  status: z.enum(Status),
  priority: z.enum(Priority),
  summary: z.string().nullable(),
  dueDate: z.string().nullable(),
  estimatedTime: z.number().nullable(),
  actualTime: z.number().nullable(),
  completedAt: z.string().nullable(),
  authorId: z.number(),
  projectId: z.number(),
  parentTaskId: z.number().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  assignees: z.array(userCompactSchema.pick({ id: true, username: true, avatar: true })),
  tags: z.array(tagOnEntitySchema),
  dependencies: z.array(z.object({ to: taskRefSchema })),
  dependents: z.array(z.object({ from: taskRefSchema })),
  _count: z.object({ comments: z.number(), attachments: z.number() }),
})

export const taskFullSchema = taskCompactSchema.extend({
  parentTask: taskRefSchema.extend({ dueDate: z.string().nullable() }).nullable(),
  subtasks: z.array(taskCompactSchema),
  docs: z.array(docCompactSchema),
})

// ─── Project ──────────────────────────────────────────────────────────────────

export const projectMemberSchema = z.object({
  id: z.number(),
  projectId: z.number(),
  userId: z.number(),
  status: z.nativeEnum(MembershipStatus),
  joinedAt: z.string(),
  user: userCompactSchema,
})

export const projectCompactSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  status: z.enum(Status),
  priority: z.enum(Priority),
  startDate: z.date().nullable(),
  endDate: z.date().nullable(),
  category: z.string().nullable(),
  managerId: z.number(),
  teamspaceId: z.number(),
  createdAt: z.string(),
  updatedAt: z.string(),
  tags: z.array(tagOnEntitySchema),
  _count: z.object({ comments: z.number(), attachments: z.number(), tasks: z.number(), members: z.number() }),
})

export const projectFullSchema = projectCompactSchema.extend({
  members: z.array(projectMemberSchema),
  docs: z.array(docCompactSchema),
})

// ─── Meeting ──────────────────────────────────────────────────────────────────

export const meetingSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string().nullable(),
  startTime: z.string(),
  type: z.enum(MeetingType),
  status: z.enum(MeetingStatus),
  location: z.string().nullable(),
  meetingUrl: z.string().nullable(),
  agenda: z.array(z.string()),
  notes: z.string().nullable(),
  isRecurring: z.boolean(),
  recurringPattern: z.string().nullable(),
  reminderMinutes: z.number(),
  category: z.string().nullable(),
  organizerId: z.number(),
  teamspaceId: z.number(),
  createdAt: z.string(),
  updatedAt: z.string(),
  participants: z.array(userCompactSchema),
})

// ─── Teamspace / Member ───────────────────────────────────────────────────────

export const teamspaceMemberSchema = z.object({
  id: z.number(),
  teamspaceId: z.number(),
  userId: z.number(),
  role: z.enum(UserRole),
  user: userCompactSchema,
})

export const teamspaceSchema = z.object({
  id: z.number(),
  name: z.string(),
  isPrivate: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
})

export const teamspaceFullSchema = teamspaceSchema.extend({
  userRoles: z.array(teamspaceMemberSchema),
})

// ─── Types ────────────────────────────────────────────────────────────────────

export type UserCompactDto = z.infer<typeof userCompactSchema>
export type TagDto = z.infer<typeof tagSchema>
export type DocCompactDto = z.infer<typeof docCompactSchema>
export type DocFullDto = z.infer<typeof docFullSchema>
export type CommentDto = z.infer<typeof commentSchema>
export type TaskCompactDto = z.infer<typeof taskCompactSchema>
export type TaskFullDto = z.infer<typeof taskFullSchema>
export type ProjectCompactDto = z.infer<typeof projectCompactSchema>
export type ProjectFullDto = z.infer<typeof projectFullSchema>
export type MeetingDto = z.infer<typeof meetingSchema>
export type TeamspaceMemberDto = z.infer<typeof teamspaceMemberSchema>
export type TeamspaceFullDto = z.infer<typeof teamspaceFullSchema>
