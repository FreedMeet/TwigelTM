export type Status = 'not_started' | 'in_progress' | 'done' | 'cancelled' | 'on_hold';
export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type UserRole = 'admin' | 'editor' | 'viewer';
export type UserStatus = 'pending' | 'active' | 'declined' | 'removed'
export type InvitationStatus = 'pending' | 'accepted' | 'declined' | 'expired'
export type ProjectRole = 'owner' | 'admin' | 'member' | 'editor' | 'viewer' | 'guest'
export type typeFilterEnum = "all" | "page" | "document" | "note";
export type DocType = "page" | "document" | "note";
export type DocStatus = "draft" | "published" | "archived";
export type SortByEnum = "createdAt" | "updatedAt" | "dueDate" | "name" | "priority";
export type ViewModeEnum = "grid" | "list";

export type MeetingType = 'video' | 'audio' | 'in_person' | 'hybrid'
export type MeetingStatus = 'scheduled' | 'in_progress' | 'completed' | 'cancelled'
export type MeetingPattern = 'daily' | 'weekly' | 'monthly'

export type EntityType = 'project' | 'task' | 'doc' | 'meeting'
