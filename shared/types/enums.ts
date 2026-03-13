export const UserRole = {
  admin: 'admin',
  editor: 'editor',
  viewer: 'viewer',
} as const
export type UserRole = typeof UserRole[keyof typeof UserRole]

export const Status = {
  not_started: 'not_started',
  in_progress: 'in_progress',
  done: 'done',
  cancelled: 'cancelled',
  on_hold: 'on_hold',
} as const
export type Status = typeof Status[keyof typeof Status]

export const Priority = {
  low: 'low',
  medium: 'medium',
  high: 'high',
  urgent: 'urgent',
} as const
export type Priority = typeof Priority[keyof typeof Priority]

export const DocType = {
  page: 'page',
  document: 'document',
  note: 'note',
} as const
export type DocType = typeof DocType[keyof typeof DocType]

export const DocStatus = {
  draft: 'draft',
  published: 'published',
  archived: 'archived',
} as const
export type DocStatus = typeof DocStatus[keyof typeof DocStatus]

export const MeetingType = {
  video: 'video',
  audio: 'audio',
  in_person: 'in_person',
  hybrid: 'hybrid',
} as const
export type MeetingType = typeof MeetingType[keyof typeof MeetingType]

export const MeetingStatus = {
  scheduled: 'scheduled',
  in_progress: 'in_progress',
  completed: 'completed',
  cancelled: 'cancelled',
} as const
export type MeetingStatus = typeof MeetingStatus[keyof typeof MeetingStatus]

export const RecurringPattern = {
  daily: 'daily',
  weekly: 'weekly',
  monthly: 'monthly',
} as const
export type RecurringPattern = typeof RecurringPattern[keyof typeof RecurringPattern]

export const EntityType = {
  project: 'project',
  task: 'task',
  doc: 'doc',
  meeting: 'meeting',
} as const
export type EntityType = typeof EntityType[keyof typeof EntityType]

export const MembershipStatus = {
  pending: 'pending',
  active: 'active',
  declined: 'declined',
  removed: 'removed',
} as const
export type MembershipStatus = typeof MembershipStatus[keyof typeof MembershipStatus]

export const InvitationStatus = {
  pending: 'pending',
  accepted: 'accepted',
  declined: 'declined',
  expired: 'expired',
} as const
export type InvitationStatus = typeof InvitationStatus[keyof typeof InvitationStatus]
