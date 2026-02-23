import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models';
export type * from './prismaNamespace';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
/**
 * Helper for filtering JSON entries that have `null` on the database (empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const DbNull: import("@prisma/client-runtime-utils").DbNullClass;
/**
 * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
/**
 * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
export declare const ModelName: {
    readonly User: "User";
    readonly Teamspace: "Teamspace";
    readonly TeamspaceUsersRole: "TeamspaceUsersRole";
    readonly Project: "Project";
    readonly ProjectMember: "ProjectMember";
    readonly Task: "Task";
    readonly TaskDependency: "TaskDependency";
    readonly Comment: "Comment";
    readonly Attachment: "Attachment";
    readonly Doc: "Doc";
    readonly Meeting: "Meeting";
    readonly Tag: "Tag";
    readonly TagOnEntity: "TagOnEntity";
    readonly Favorite: "Favorite";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const UserScalarFieldEnum: {
    readonly id: "id";
    readonly email: "email";
    readonly username: "username";
    readonly avatar: "avatar";
    readonly bio: "bio";
    readonly passwordHash: "passwordHash";
    readonly isActive: "isActive";
    readonly emailVerified: "emailVerified";
    readonly settings: "settings";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly lastLoginAt: "lastLoginAt";
    readonly deletedAt: "deletedAt";
    readonly refreshToken: "refreshToken";
    readonly tokenExpiresAt: "tokenExpiresAt";
};
export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum];
export declare const TeamspaceScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
};
export type TeamspaceScalarFieldEnum = (typeof TeamspaceScalarFieldEnum)[keyof typeof TeamspaceScalarFieldEnum];
export declare const TeamspaceUsersRoleScalarFieldEnum: {
    readonly id: "id";
    readonly teamspaceId: "teamspaceId";
    readonly userId: "userId";
    readonly role: "role";
};
export type TeamspaceUsersRoleScalarFieldEnum = (typeof TeamspaceUsersRoleScalarFieldEnum)[keyof typeof TeamspaceUsersRoleScalarFieldEnum];
export declare const ProjectScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly description: "description";
    readonly status: "status";
    readonly priority: "priority";
    readonly startDate: "startDate";
    readonly endDate: "endDate";
    readonly budget: "budget";
    readonly progress: "progress";
    readonly category: "category";
    readonly managerId: "managerId";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly teamspaceId: "teamspaceId";
};
export type ProjectScalarFieldEnum = (typeof ProjectScalarFieldEnum)[keyof typeof ProjectScalarFieldEnum];
export declare const ProjectMemberScalarFieldEnum: {
    readonly id: "id";
    readonly projectId: "projectId";
    readonly userId: "userId";
    readonly status: "status";
    readonly joinedAt: "joinedAt";
};
export type ProjectMemberScalarFieldEnum = (typeof ProjectMemberScalarFieldEnum)[keyof typeof ProjectMemberScalarFieldEnum];
export declare const TaskScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly description: "description";
    readonly status: "status";
    readonly priority: "priority";
    readonly summary: "summary";
    readonly dueDate: "dueDate";
    readonly estimatedTime: "estimatedTime";
    readonly actualTime: "actualTime";
    readonly completedAt: "completedAt";
    readonly authorId: "authorId";
    readonly projectId: "projectId";
    readonly parentTaskId: "parentTaskId";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type TaskScalarFieldEnum = (typeof TaskScalarFieldEnum)[keyof typeof TaskScalarFieldEnum];
export declare const TaskDependencyScalarFieldEnum: {
    readonly id: "id";
    readonly fromId: "fromId";
    readonly toId: "toId";
};
export type TaskDependencyScalarFieldEnum = (typeof TaskDependencyScalarFieldEnum)[keyof typeof TaskDependencyScalarFieldEnum];
export declare const CommentScalarFieldEnum: {
    readonly id: "id";
    readonly text: "text";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly authorId: "authorId";
    readonly projectId: "projectId";
    readonly taskId: "taskId";
    readonly docId: "docId";
    readonly meetingId: "meetingId";
};
export type CommentScalarFieldEnum = (typeof CommentScalarFieldEnum)[keyof typeof CommentScalarFieldEnum];
export declare const AttachmentScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly url: "url";
    readonly type: "type";
    readonly createdAt: "createdAt";
    readonly projectId: "projectId";
    readonly taskId: "taskId";
    readonly docId: "docId";
    readonly meetingId: "meetingId";
};
export type AttachmentScalarFieldEnum = (typeof AttachmentScalarFieldEnum)[keyof typeof AttachmentScalarFieldEnum];
export declare const DocScalarFieldEnum: {
    readonly id: "id";
    readonly title: "title";
    readonly content: "content";
    readonly type: "type";
    readonly status: "status";
    readonly category: "category";
    readonly wordCount: "wordCount";
    readonly readTime: "readTime";
    readonly authorId: "authorId";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly teamspaceId: "teamspaceId";
};
export type DocScalarFieldEnum = (typeof DocScalarFieldEnum)[keyof typeof DocScalarFieldEnum];
export declare const MeetingScalarFieldEnum: {
    readonly id: "id";
    readonly title: "title";
    readonly description: "description";
    readonly startTime: "startTime";
    readonly type: "type";
    readonly status: "status";
    readonly location: "location";
    readonly meetingUrl: "meetingUrl";
    readonly agenda: "agenda";
    readonly notes: "notes";
    readonly isRecurring: "isRecurring";
    readonly recurringPattern: "recurringPattern";
    readonly reminderMinutes: "reminderMinutes";
    readonly category: "category";
    readonly organizerId: "organizerId";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly teamspaceId: "teamspaceId";
};
export type MeetingScalarFieldEnum = (typeof MeetingScalarFieldEnum)[keyof typeof MeetingScalarFieldEnum];
export declare const TagScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
};
export type TagScalarFieldEnum = (typeof TagScalarFieldEnum)[keyof typeof TagScalarFieldEnum];
export declare const TagOnEntityScalarFieldEnum: {
    readonly id: "id";
    readonly tagId: "tagId";
    readonly entityId: "entityId";
    readonly entityType: "entityType";
    readonly projectId: "projectId";
    readonly taskId: "taskId";
    readonly docId: "docId";
};
export type TagOnEntityScalarFieldEnum = (typeof TagOnEntityScalarFieldEnum)[keyof typeof TagOnEntityScalarFieldEnum];
export declare const FavoriteScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly entityId: "entityId";
    readonly entityType: "entityType";
    readonly createdAt: "createdAt";
};
export type FavoriteScalarFieldEnum = (typeof FavoriteScalarFieldEnum)[keyof typeof FavoriteScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const JsonNullValueInput: {
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
};
export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const JsonNullValueFilter: {
    readonly DbNull: import("@prisma/client-runtime-utils").DbNullClass;
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
    readonly AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
//# sourceMappingURL=prismaNamespaceBrowser.d.ts.map