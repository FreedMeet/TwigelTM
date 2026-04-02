import type { Prisma } from '../../task-manager-backend/generated/prisma/client'

// ─── Reusable selects ────────────────────────────────────────────────────────

const userCompactSelect = {
  id: true,
  username: true,
  email: true,
  avatar: true,
} satisfies Prisma.UserSelect

const tagInclude = {
  tags: { include: { tag: true } },
} satisfies { tags: Prisma.TagOnEntityFindManyArgs }

const taskDepsInclude = {
  dependencies: {
    include: { to: { select: { id: true, name: true, status: true } } },
  },
  dependents: {
    include: { from: { select: { id: true, name: true, status: true } } },
  },
} satisfies Prisma.TaskInclude

const taskCountSelect = {
  _count: { select: { comments: true, attachments: true } },
} satisfies Prisma.TaskInclude

// ─── Basics ──────────────────────────────────────────────────────────────────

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

// ─── Compact ─────────────────────────────────────────────────────────────────

export type UserCompact = Prisma.UserGetPayload<{
  select: typeof userCompactSelect
}>

export type TaskRefCompact = Prisma.TaskGetPayload<{
  select: { id: true; name: true; status: true; priority: true }
}>

export type DocCompact = Prisma.DocGetPayload<{
  select: {
    id: true
    title: true
    type: true
    status: true
    wordCount: true
    readTime: true
    authorId: true
    createdAt: true
    updatedAt: true
    teamspaceId: true
    projectId: true
    taskId: true
  }
}>

// ─── With Relations ──────────────────────────────────────────────────────────

export type TagOnEntityWithTag = Prisma.TagOnEntityGetPayload<{
  include: { tag: true }
}>

export type CommentWithAuthor = Prisma.CommentGetPayload<{
  include: { author: { select: typeof userCompactSelect } }
}>

export type DocWithDetails = Prisma.DocGetPayload<{
  include: {
    tags: { include: { tag: true } }
    author: { select: typeof userCompactSelect }
  }
}>

export type MeetingWithParticipants = Prisma.MeetingGetPayload<{
  include: { participants: { select: typeof userCompactSelect } }
}>

export type MemberWithUser = Prisma.TeamspaceUsersRoleGetPayload<{
  include: { user: { select: typeof userCompactSelect } }
}>

export type ProjectWithDetails = Prisma.ProjectGetPayload<{
  include: {
    tags: { include: { tag: true } }
    members: {
      where: { status: 'active' }
      include: { user: { select: typeof userCompactSelect } }
    }
    docs: {
      select: {
        id: true
        title: true
        type: true
        status: true
        wordCount: true
        readTime: true
        authorId: true
        createdAt: true
        updatedAt: true
        teamspaceId: true
        projectId: true
        taskId: true
        tags: { include: { tag: true } }
        author: { select: typeof userCompactSelect }
      }
    }
    _count: { select: { comments: true; attachments: true; tasks: true } }
  }
}>

export type TeamspaceWithUsers = Prisma.TeamspaceGetPayload<{
  include: {
    users: { select: typeof userCompactSelect }
    userRoles: true
  }
}>

// ─── Task types ───────────────────────────────────────────────────────────────

const taskIncludeBase = {
  assignees: { select: { id: true, username: true, avatar: true } },
  ...tagInclude,
  ...taskDepsInclude,
  ...taskCountSelect,
} satisfies Prisma.TaskInclude

export type TaskCompact = Prisma.TaskGetPayload<{
  include: typeof taskIncludeBase
}>

export type TaskWithDependencies = Prisma.TaskGetPayload<{
  include: {
    assignees: { select: { id: true; username: true; avatar: true } }
    tags: { include: { tag: true } }
    parentTask: {
      select: {
        id: true
        name: true
        status: true
        priority: true
        dueDate: true
      }
    }
    project: {
      select: {
        members: {
          where: { status: 'active' }
          include: { user: { select: typeof userCompactSelect } }
        }
      }
    }
    subtasks: { include: typeof taskIncludeBase }
    dependencies: {
      include: { to: { select: { id: true; name: true; status: true } } }
    }
    dependents: {
      include: { from: { select: { id: true; name: true; status: true } } }
    }
    docs: {
      include: {
        tags: { include: { tag: true } }
        author: { select: typeof userCompactSelect }
      }
    }
    _count: { select: { comments: true; attachments: true } }
  }
}>
