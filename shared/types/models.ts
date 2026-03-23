import type { Prisma } from '../../task-manager-backend/generated/prisma/client'

const taskInclude = {
  assignees: { select: { id: true, username: true, avatar: true } },
  tags: { include: { tag: true } },
  dependencies: {
    include: { to: { select: { id: true, name: true, status: true } } }
  },
  dependents: {
    include: { from: { select: { id: true, name: true, status: true } } }
  },
  _count: { select: { comments: true, attachments: true } }
} satisfies Prisma.TaskInclude

// Basics Types
export type User = Prisma.UserGetPayload<{}>
export type Teamspace = Prisma.TeamspaceGetPayload<{}>
export type Invitation = Prisma.InvitationGetPayload<{}>
export type TeamspaceUsersRole = Prisma.TeamspaceUsersRoleGetPayload<{}>
export type Project = Prisma.ProjectGetPayload<{}>
export type ProjectMember = Prisma.ProjectMemberGetPayload<{}>
export type Task = Prisma.TaskGetPayload<{}>
export type TaskDependency = Prisma.TaskDependencyGetPayload<{}>
export type Comment = Prisma.CommentGetPayload<{}>
export type Attachment = Prisma.AttachmentGetPayload<{}>
export type Doc = Prisma.DocGetPayload<{}>
export type Meeting = Prisma.MeetingGetPayload<{}>
export type Tag = Prisma.TagGetPayload<{}>
export type TagOnEntity = Prisma.TagOnEntityGetPayload<{}>
export type Favorite = Prisma.FavoriteGetPayload<{}>

export type UserProfile = Pick<User, 'id' | 'email' | 'username' | 'avatar'>

// With Relations 
export type TagOnEntityWithTag = Prisma.TagOnEntityGetPayload<{
  include: { tag: true }
}>
export type CommentsWithAuthor = Prisma.CommentGetPayload<{
  include: { author: true }
}>
export type DocWithDetails = Prisma.DocGetPayload<{
  include: { tags: { include: { tag: true } }, author: true }
}>
export type MeetingWithParticipants = Prisma.MeetingGetPayload<{
  include: { participants: true }
}>
export type MemberWithUser = Prisma.TeamspaceUsersRoleGetPayload<{
  include: { user: true }
}>
export type ProjectWithDetails = Prisma.ProjectGetPayload<{
  include: {
    tags: {
      include: { tag: true }
    },
    members: {
      include: { user: true },
      where: { status: 'active' }
    },
    docs: { include: { tags: { include: { tag: true } }, author: true } },
    _count: { select: { comments: true, attachments: true, tasks: true } }
  }
}>
export type TaskWithDependencies = Prisma.TaskGetPayload<{
  include: {
    assignees: { select: { id: true, username: true, avatar: true } },
    tags: { include: { tag: true } },
    parentTask: {
      include: {
        assignees: { select: { id: true, username: true, avatar: true } },
        tags: { include: { tag: true } },
        dependencies: {
          include: { to: { select: { id: true, name: true, status: true } } }
        },
        dependents: {
          include: { from: { select: { id: true, name: true, status: true } } }
        },
        _count: { select: { comments: true, attachments: true } }
      }
    },
    project: {
      select: {
        members: { select: { user: true } }
      }
    },
    subtasks: {
      include: {
        assignees: { select: { id: true, username: true, avatar: true } },
        tags: { include: { tag: true } },
        dependencies: {
          include: { to: { select: { id: true, name: true, status: true } } }
        },
        dependents: {
          include: { from: { select: { id: true, name: true, status: true } } }
        },
        _count: { select: { comments: true, attachments: true } }
      }
    },
    dependencies: {
      include: { to: { select: { id: true, name: true, status: true } } }
    },
    dependents: {
      include: { from: { select: { id: true, name: true, status: true } } }
    },
    docs: { include: { tags: { include: { tag: true } }, author: true } },
    _count: { select: { comments: true, attachments: true } }
  }
}>
export type TaskCompact = Prisma.TaskGetPayload<{
  include: typeof taskInclude
}>
export type TeamspaceWithUsers = Prisma.TeamspaceGetPayload<{
  include: { users: true, userRoles: true }
}>


