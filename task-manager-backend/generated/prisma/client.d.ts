import * as runtime from "@prisma/client/runtime/client";
import * as $Class from "./internal/class";
import * as Prisma from "./internal/prismaNamespace";
export * as $Enums from './enums';
export * from "./enums";
/**
 * ## Prisma Client
 *
 * Type-safe database client for TypeScript
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export declare const PrismaClient: $Class.PrismaClientConstructor;
export type PrismaClient<LogOpts extends Prisma.LogLevel = never, OmitOpts extends Prisma.PrismaClientOptions["omit"] = Prisma.PrismaClientOptions["omit"], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = $Class.PrismaClient<LogOpts, OmitOpts, ExtArgs>;
export { Prisma };
/**
 * Model User
 *
 */
export type User = Prisma.UserModel;
/**
 * Model Teamspace
 *
 */
export type Teamspace = Prisma.TeamspaceModel;
/**
 * Model TeamspaceUsersRole
 *
 */
export type TeamspaceUsersRole = Prisma.TeamspaceUsersRoleModel;
/**
 * Model Project
 *
 */
export type Project = Prisma.ProjectModel;
/**
 * Model ProjectMember
 *
 */
export type ProjectMember = Prisma.ProjectMemberModel;
/**
 * Model Task
 *
 */
export type Task = Prisma.TaskModel;
/**
 * Model TaskDependency
 *
 */
export type TaskDependency = Prisma.TaskDependencyModel;
/**
 * Model Comment
 *
 */
export type Comment = Prisma.CommentModel;
/**
 * Model Attachment
 *
 */
export type Attachment = Prisma.AttachmentModel;
/**
 * Model Doc
 *
 */
export type Doc = Prisma.DocModel;
/**
 * Model Meeting
 *
 */
export type Meeting = Prisma.MeetingModel;
/**
 * Model Tag
 *
 */
export type Tag = Prisma.TagModel;
/**
 * Model TagOnEntity
 *
 */
export type TagOnEntity = Prisma.TagOnEntityModel;
/**
 * Model Favorite
 *
 */
export type Favorite = Prisma.FavoriteModel;
//# sourceMappingURL=client.d.ts.map