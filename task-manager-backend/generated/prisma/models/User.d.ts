import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model User
 *
 */
export type UserModel = runtime.Types.Result.DefaultSelection<Prisma.$UserPayload>;
export type AggregateUser = {
    _count: UserCountAggregateOutputType | null;
    _avg: UserAvgAggregateOutputType | null;
    _sum: UserSumAggregateOutputType | null;
    _min: UserMinAggregateOutputType | null;
    _max: UserMaxAggregateOutputType | null;
};
export type UserAvgAggregateOutputType = {
    id: number | null;
};
export type UserSumAggregateOutputType = {
    id: number | null;
};
export type UserMinAggregateOutputType = {
    id: number | null;
    email: string | null;
    username: string | null;
    avatar: string | null;
    bio: string | null;
    passwordHash: string | null;
    isActive: boolean | null;
    emailVerified: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    lastLoginAt: Date | null;
    deletedAt: Date | null;
    refreshToken: string | null;
    tokenExpiresAt: Date | null;
};
export type UserMaxAggregateOutputType = {
    id: number | null;
    email: string | null;
    username: string | null;
    avatar: string | null;
    bio: string | null;
    passwordHash: string | null;
    isActive: boolean | null;
    emailVerified: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    lastLoginAt: Date | null;
    deletedAt: Date | null;
    refreshToken: string | null;
    tokenExpiresAt: Date | null;
};
export type UserCountAggregateOutputType = {
    id: number;
    email: number;
    username: number;
    avatar: number;
    bio: number;
    passwordHash: number;
    isActive: number;
    emailVerified: number;
    settings: number;
    createdAt: number;
    updatedAt: number;
    lastLoginAt: number;
    deletedAt: number;
    refreshToken: number;
    tokenExpiresAt: number;
    _all: number;
};
export type UserAvgAggregateInputType = {
    id?: true;
};
export type UserSumAggregateInputType = {
    id?: true;
};
export type UserMinAggregateInputType = {
    id?: true;
    email?: true;
    username?: true;
    avatar?: true;
    bio?: true;
    passwordHash?: true;
    isActive?: true;
    emailVerified?: true;
    createdAt?: true;
    updatedAt?: true;
    lastLoginAt?: true;
    deletedAt?: true;
    refreshToken?: true;
    tokenExpiresAt?: true;
};
export type UserMaxAggregateInputType = {
    id?: true;
    email?: true;
    username?: true;
    avatar?: true;
    bio?: true;
    passwordHash?: true;
    isActive?: true;
    emailVerified?: true;
    createdAt?: true;
    updatedAt?: true;
    lastLoginAt?: true;
    deletedAt?: true;
    refreshToken?: true;
    tokenExpiresAt?: true;
};
export type UserCountAggregateInputType = {
    id?: true;
    email?: true;
    username?: true;
    avatar?: true;
    bio?: true;
    passwordHash?: true;
    isActive?: true;
    emailVerified?: true;
    settings?: true;
    createdAt?: true;
    updatedAt?: true;
    lastLoginAt?: true;
    deletedAt?: true;
    refreshToken?: true;
    tokenExpiresAt?: true;
    _all?: true;
};
export type UserAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: Prisma.UserWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Users to fetch.
     */
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.UserWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Users from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Users.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType;
};
export type GetUserAggregateType<T extends UserAggregateArgs> = {
    [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUser[P]> : Prisma.GetScalarType<T[P], AggregateUser[P]>;
};
export type UserGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithAggregationInput | Prisma.UserOrderByWithAggregationInput[];
    by: Prisma.UserScalarFieldEnum[] | Prisma.UserScalarFieldEnum;
    having?: Prisma.UserScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: UserCountAggregateInputType | true;
    _avg?: UserAvgAggregateInputType;
    _sum?: UserSumAggregateInputType;
    _min?: UserMinAggregateInputType;
    _max?: UserMaxAggregateInputType;
};
export type UserGroupByOutputType = {
    id: number;
    email: string;
    username: string;
    avatar: string | null;
    bio: string | null;
    passwordHash: string;
    isActive: boolean;
    emailVerified: boolean;
    settings: runtime.JsonValue;
    createdAt: Date;
    updatedAt: Date;
    lastLoginAt: Date | null;
    deletedAt: Date | null;
    refreshToken: string | null;
    tokenExpiresAt: Date | null;
    _count: UserCountAggregateOutputType | null;
    _avg: UserAvgAggregateOutputType | null;
    _sum: UserSumAggregateOutputType | null;
    _min: UserMinAggregateOutputType | null;
    _max: UserMaxAggregateOutputType | null;
};
type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<UserGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], UserGroupByOutputType[P]> : Prisma.GetScalarType<T[P], UserGroupByOutputType[P]>;
}>>;
export type UserWhereInput = {
    AND?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    OR?: Prisma.UserWhereInput[];
    NOT?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    id?: Prisma.IntFilter<"User"> | number;
    email?: Prisma.StringFilter<"User"> | string;
    username?: Prisma.StringFilter<"User"> | string;
    avatar?: Prisma.StringNullableFilter<"User"> | string | null;
    bio?: Prisma.StringNullableFilter<"User"> | string | null;
    passwordHash?: Prisma.StringFilter<"User"> | string;
    isActive?: Prisma.BoolFilter<"User"> | boolean;
    emailVerified?: Prisma.BoolFilter<"User"> | boolean;
    settings?: Prisma.JsonFilter<"User">;
    createdAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    lastLoginAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    deletedAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    refreshToken?: Prisma.StringNullableFilter<"User"> | string | null;
    tokenExpiresAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    managedProjects?: Prisma.ProjectListRelationFilter;
    assignedTasks?: Prisma.TaskListRelationFilter;
    createdTasks?: Prisma.TaskListRelationFilter;
    comments?: Prisma.CommentListRelationFilter;
    docs?: Prisma.DocListRelationFilter;
    organizedMeetings?: Prisma.MeetingListRelationFilter;
    meetings?: Prisma.MeetingListRelationFilter;
    favorites?: Prisma.FavoriteListRelationFilter;
    projectMemberships?: Prisma.ProjectMemberListRelationFilter;
    teamspaces?: Prisma.TeamspaceListRelationFilter;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleListRelationFilter;
};
export type UserOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    username?: Prisma.SortOrder;
    avatar?: Prisma.SortOrderInput | Prisma.SortOrder;
    bio?: Prisma.SortOrderInput | Prisma.SortOrder;
    passwordHash?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    emailVerified?: Prisma.SortOrder;
    settings?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    lastLoginAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    refreshToken?: Prisma.SortOrderInput | Prisma.SortOrder;
    tokenExpiresAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    managedProjects?: Prisma.ProjectOrderByRelationAggregateInput;
    assignedTasks?: Prisma.TaskOrderByRelationAggregateInput;
    createdTasks?: Prisma.TaskOrderByRelationAggregateInput;
    comments?: Prisma.CommentOrderByRelationAggregateInput;
    docs?: Prisma.DocOrderByRelationAggregateInput;
    organizedMeetings?: Prisma.MeetingOrderByRelationAggregateInput;
    meetings?: Prisma.MeetingOrderByRelationAggregateInput;
    favorites?: Prisma.FavoriteOrderByRelationAggregateInput;
    projectMemberships?: Prisma.ProjectMemberOrderByRelationAggregateInput;
    teamspaces?: Prisma.TeamspaceOrderByRelationAggregateInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleOrderByRelationAggregateInput;
};
export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    email?: string;
    username?: string;
    refreshToken?: string;
    AND?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    OR?: Prisma.UserWhereInput[];
    NOT?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    avatar?: Prisma.StringNullableFilter<"User"> | string | null;
    bio?: Prisma.StringNullableFilter<"User"> | string | null;
    passwordHash?: Prisma.StringFilter<"User"> | string;
    isActive?: Prisma.BoolFilter<"User"> | boolean;
    emailVerified?: Prisma.BoolFilter<"User"> | boolean;
    settings?: Prisma.JsonFilter<"User">;
    createdAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    lastLoginAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    deletedAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    tokenExpiresAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    managedProjects?: Prisma.ProjectListRelationFilter;
    assignedTasks?: Prisma.TaskListRelationFilter;
    createdTasks?: Prisma.TaskListRelationFilter;
    comments?: Prisma.CommentListRelationFilter;
    docs?: Prisma.DocListRelationFilter;
    organizedMeetings?: Prisma.MeetingListRelationFilter;
    meetings?: Prisma.MeetingListRelationFilter;
    favorites?: Prisma.FavoriteListRelationFilter;
    projectMemberships?: Prisma.ProjectMemberListRelationFilter;
    teamspaces?: Prisma.TeamspaceListRelationFilter;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleListRelationFilter;
}, "id" | "email" | "username" | "refreshToken">;
export type UserOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    username?: Prisma.SortOrder;
    avatar?: Prisma.SortOrderInput | Prisma.SortOrder;
    bio?: Prisma.SortOrderInput | Prisma.SortOrder;
    passwordHash?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    emailVerified?: Prisma.SortOrder;
    settings?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    lastLoginAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    refreshToken?: Prisma.SortOrderInput | Prisma.SortOrder;
    tokenExpiresAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.UserCountOrderByAggregateInput;
    _avg?: Prisma.UserAvgOrderByAggregateInput;
    _max?: Prisma.UserMaxOrderByAggregateInput;
    _min?: Prisma.UserMinOrderByAggregateInput;
    _sum?: Prisma.UserSumOrderByAggregateInput;
};
export type UserScalarWhereWithAggregatesInput = {
    AND?: Prisma.UserScalarWhereWithAggregatesInput | Prisma.UserScalarWhereWithAggregatesInput[];
    OR?: Prisma.UserScalarWhereWithAggregatesInput[];
    NOT?: Prisma.UserScalarWhereWithAggregatesInput | Prisma.UserScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"User"> | number;
    email?: Prisma.StringWithAggregatesFilter<"User"> | string;
    username?: Prisma.StringWithAggregatesFilter<"User"> | string;
    avatar?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    bio?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    passwordHash?: Prisma.StringWithAggregatesFilter<"User"> | string;
    isActive?: Prisma.BoolWithAggregatesFilter<"User"> | boolean;
    emailVerified?: Prisma.BoolWithAggregatesFilter<"User"> | boolean;
    settings?: Prisma.JsonWithAggregatesFilter<"User">;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"User"> | Date | string;
    lastLoginAt?: Prisma.DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null;
    refreshToken?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    tokenExpiresAt?: Prisma.DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null;
};
export type UserCreateInput = {
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    managedProjects?: Prisma.ProjectCreateNestedManyWithoutManagerInput;
    assignedTasks?: Prisma.TaskCreateNestedManyWithoutAssigneesInput;
    createdTasks?: Prisma.TaskCreateNestedManyWithoutAuthorInput;
    comments?: Prisma.CommentCreateNestedManyWithoutAuthorInput;
    docs?: Prisma.DocCreateNestedManyWithoutAuthorInput;
    organizedMeetings?: Prisma.MeetingCreateNestedManyWithoutOrganizerInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutParticipantsInput;
    favorites?: Prisma.FavoriteCreateNestedManyWithoutUserInput;
    projectMemberships?: Prisma.ProjectMemberCreateNestedManyWithoutUserInput;
    teamspaces?: Prisma.TeamspaceCreateNestedManyWithoutUsersInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateInput = {
    id?: number;
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    managedProjects?: Prisma.ProjectUncheckedCreateNestedManyWithoutManagerInput;
    assignedTasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssigneesInput;
    createdTasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAuthorInput;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutAuthorInput;
    docs?: Prisma.DocUncheckedCreateNestedManyWithoutAuthorInput;
    organizedMeetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutOrganizerInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutParticipantsInput;
    favorites?: Prisma.FavoriteUncheckedCreateNestedManyWithoutUserInput;
    projectMemberships?: Prisma.ProjectMemberUncheckedCreateNestedManyWithoutUserInput;
    teamspaces?: Prisma.TeamspaceUncheckedCreateNestedManyWithoutUsersInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUncheckedCreateNestedManyWithoutUserInput;
};
export type UserUpdateInput = {
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    managedProjects?: Prisma.ProjectUpdateManyWithoutManagerNestedInput;
    assignedTasks?: Prisma.TaskUpdateManyWithoutAssigneesNestedInput;
    createdTasks?: Prisma.TaskUpdateManyWithoutAuthorNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutAuthorNestedInput;
    docs?: Prisma.DocUpdateManyWithoutAuthorNestedInput;
    organizedMeetings?: Prisma.MeetingUpdateManyWithoutOrganizerNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutParticipantsNestedInput;
    favorites?: Prisma.FavoriteUpdateManyWithoutUserNestedInput;
    projectMemberships?: Prisma.ProjectMemberUpdateManyWithoutUserNestedInput;
    teamspaces?: Prisma.TeamspaceUpdateManyWithoutUsersNestedInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    managedProjects?: Prisma.ProjectUncheckedUpdateManyWithoutManagerNestedInput;
    assignedTasks?: Prisma.TaskUncheckedUpdateManyWithoutAssigneesNestedInput;
    createdTasks?: Prisma.TaskUncheckedUpdateManyWithoutAuthorNestedInput;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutAuthorNestedInput;
    docs?: Prisma.DocUncheckedUpdateManyWithoutAuthorNestedInput;
    organizedMeetings?: Prisma.MeetingUncheckedUpdateManyWithoutOrganizerNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutParticipantsNestedInput;
    favorites?: Prisma.FavoriteUncheckedUpdateManyWithoutUserNestedInput;
    projectMemberships?: Prisma.ProjectMemberUncheckedUpdateManyWithoutUserNestedInput;
    teamspaces?: Prisma.TeamspaceUncheckedUpdateManyWithoutUsersNestedInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateManyInput = {
    id?: number;
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
};
export type UserUpdateManyMutationInput = {
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type UserUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type UserCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    username?: Prisma.SortOrder;
    avatar?: Prisma.SortOrder;
    bio?: Prisma.SortOrder;
    passwordHash?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    emailVerified?: Prisma.SortOrder;
    settings?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    lastLoginAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
    refreshToken?: Prisma.SortOrder;
    tokenExpiresAt?: Prisma.SortOrder;
};
export type UserAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type UserMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    username?: Prisma.SortOrder;
    avatar?: Prisma.SortOrder;
    bio?: Prisma.SortOrder;
    passwordHash?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    emailVerified?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    lastLoginAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
    refreshToken?: Prisma.SortOrder;
    tokenExpiresAt?: Prisma.SortOrder;
};
export type UserMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    username?: Prisma.SortOrder;
    avatar?: Prisma.SortOrder;
    bio?: Prisma.SortOrder;
    passwordHash?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    emailVerified?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    lastLoginAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
    refreshToken?: Prisma.SortOrder;
    tokenExpiresAt?: Prisma.SortOrder;
};
export type UserSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type UserListRelationFilter = {
    every?: Prisma.UserWhereInput;
    some?: Prisma.UserWhereInput;
    none?: Prisma.UserWhereInput;
};
export type UserOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type UserNullableScalarRelationFilter = {
    is?: Prisma.UserWhereInput | null;
    isNot?: Prisma.UserWhereInput | null;
};
export type UserScalarRelationFilter = {
    is?: Prisma.UserWhereInput;
    isNot?: Prisma.UserWhereInput;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type UserCreateNestedManyWithoutTeamspacesInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutTeamspacesInput, Prisma.UserUncheckedCreateWithoutTeamspacesInput> | Prisma.UserCreateWithoutTeamspacesInput[] | Prisma.UserUncheckedCreateWithoutTeamspacesInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutTeamspacesInput | Prisma.UserCreateOrConnectWithoutTeamspacesInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
};
export type UserUncheckedCreateNestedManyWithoutTeamspacesInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutTeamspacesInput, Prisma.UserUncheckedCreateWithoutTeamspacesInput> | Prisma.UserCreateWithoutTeamspacesInput[] | Prisma.UserUncheckedCreateWithoutTeamspacesInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutTeamspacesInput | Prisma.UserCreateOrConnectWithoutTeamspacesInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
};
export type UserUpdateManyWithoutTeamspacesNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutTeamspacesInput, Prisma.UserUncheckedCreateWithoutTeamspacesInput> | Prisma.UserCreateWithoutTeamspacesInput[] | Prisma.UserUncheckedCreateWithoutTeamspacesInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutTeamspacesInput | Prisma.UserCreateOrConnectWithoutTeamspacesInput[];
    upsert?: Prisma.UserUpsertWithWhereUniqueWithoutTeamspacesInput | Prisma.UserUpsertWithWhereUniqueWithoutTeamspacesInput[];
    set?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    disconnect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    delete?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    update?: Prisma.UserUpdateWithWhereUniqueWithoutTeamspacesInput | Prisma.UserUpdateWithWhereUniqueWithoutTeamspacesInput[];
    updateMany?: Prisma.UserUpdateManyWithWhereWithoutTeamspacesInput | Prisma.UserUpdateManyWithWhereWithoutTeamspacesInput[];
    deleteMany?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
};
export type UserUncheckedUpdateManyWithoutTeamspacesNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutTeamspacesInput, Prisma.UserUncheckedCreateWithoutTeamspacesInput> | Prisma.UserCreateWithoutTeamspacesInput[] | Prisma.UserUncheckedCreateWithoutTeamspacesInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutTeamspacesInput | Prisma.UserCreateOrConnectWithoutTeamspacesInput[];
    upsert?: Prisma.UserUpsertWithWhereUniqueWithoutTeamspacesInput | Prisma.UserUpsertWithWhereUniqueWithoutTeamspacesInput[];
    set?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    disconnect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    delete?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    update?: Prisma.UserUpdateWithWhereUniqueWithoutTeamspacesInput | Prisma.UserUpdateWithWhereUniqueWithoutTeamspacesInput[];
    updateMany?: Prisma.UserUpdateManyWithWhereWithoutTeamspacesInput | Prisma.UserUpdateManyWithWhereWithoutTeamspacesInput[];
    deleteMany?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
};
export type UserCreateNestedOneWithoutTeamspaceRolesInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutTeamspaceRolesInput, Prisma.UserUncheckedCreateWithoutTeamspaceRolesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutTeamspaceRolesInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneWithoutTeamspaceRolesNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutTeamspaceRolesInput, Prisma.UserUncheckedCreateWithoutTeamspaceRolesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutTeamspaceRolesInput;
    upsert?: Prisma.UserUpsertWithoutTeamspaceRolesInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutTeamspaceRolesInput, Prisma.UserUpdateWithoutTeamspaceRolesInput>, Prisma.UserUncheckedUpdateWithoutTeamspaceRolesInput>;
};
export type UserCreateNestedOneWithoutManagedProjectsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutManagedProjectsInput, Prisma.UserUncheckedCreateWithoutManagedProjectsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutManagedProjectsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneWithoutManagedProjectsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutManagedProjectsInput, Prisma.UserUncheckedCreateWithoutManagedProjectsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutManagedProjectsInput;
    upsert?: Prisma.UserUpsertWithoutManagedProjectsInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutManagedProjectsInput, Prisma.UserUpdateWithoutManagedProjectsInput>, Prisma.UserUncheckedUpdateWithoutManagedProjectsInput>;
};
export type UserCreateNestedOneWithoutProjectMembershipsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutProjectMembershipsInput, Prisma.UserUncheckedCreateWithoutProjectMembershipsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutProjectMembershipsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutProjectMembershipsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutProjectMembershipsInput, Prisma.UserUncheckedCreateWithoutProjectMembershipsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutProjectMembershipsInput;
    upsert?: Prisma.UserUpsertWithoutProjectMembershipsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutProjectMembershipsInput, Prisma.UserUpdateWithoutProjectMembershipsInput>, Prisma.UserUncheckedUpdateWithoutProjectMembershipsInput>;
};
export type UserCreateNestedOneWithoutCreatedTasksInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutCreatedTasksInput, Prisma.UserUncheckedCreateWithoutCreatedTasksInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutCreatedTasksInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserCreateNestedManyWithoutAssignedTasksInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAssignedTasksInput, Prisma.UserUncheckedCreateWithoutAssignedTasksInput> | Prisma.UserCreateWithoutAssignedTasksInput[] | Prisma.UserUncheckedCreateWithoutAssignedTasksInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAssignedTasksInput | Prisma.UserCreateOrConnectWithoutAssignedTasksInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
};
export type UserUncheckedCreateNestedManyWithoutAssignedTasksInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAssignedTasksInput, Prisma.UserUncheckedCreateWithoutAssignedTasksInput> | Prisma.UserCreateWithoutAssignedTasksInput[] | Prisma.UserUncheckedCreateWithoutAssignedTasksInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAssignedTasksInput | Prisma.UserCreateOrConnectWithoutAssignedTasksInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
};
export type UserUpdateOneRequiredWithoutCreatedTasksNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutCreatedTasksInput, Prisma.UserUncheckedCreateWithoutCreatedTasksInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutCreatedTasksInput;
    upsert?: Prisma.UserUpsertWithoutCreatedTasksInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutCreatedTasksInput, Prisma.UserUpdateWithoutCreatedTasksInput>, Prisma.UserUncheckedUpdateWithoutCreatedTasksInput>;
};
export type UserUpdateManyWithoutAssignedTasksNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAssignedTasksInput, Prisma.UserUncheckedCreateWithoutAssignedTasksInput> | Prisma.UserCreateWithoutAssignedTasksInput[] | Prisma.UserUncheckedCreateWithoutAssignedTasksInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAssignedTasksInput | Prisma.UserCreateOrConnectWithoutAssignedTasksInput[];
    upsert?: Prisma.UserUpsertWithWhereUniqueWithoutAssignedTasksInput | Prisma.UserUpsertWithWhereUniqueWithoutAssignedTasksInput[];
    set?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    disconnect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    delete?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    update?: Prisma.UserUpdateWithWhereUniqueWithoutAssignedTasksInput | Prisma.UserUpdateWithWhereUniqueWithoutAssignedTasksInput[];
    updateMany?: Prisma.UserUpdateManyWithWhereWithoutAssignedTasksInput | Prisma.UserUpdateManyWithWhereWithoutAssignedTasksInput[];
    deleteMany?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
};
export type UserUncheckedUpdateManyWithoutAssignedTasksNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAssignedTasksInput, Prisma.UserUncheckedCreateWithoutAssignedTasksInput> | Prisma.UserCreateWithoutAssignedTasksInput[] | Prisma.UserUncheckedCreateWithoutAssignedTasksInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAssignedTasksInput | Prisma.UserCreateOrConnectWithoutAssignedTasksInput[];
    upsert?: Prisma.UserUpsertWithWhereUniqueWithoutAssignedTasksInput | Prisma.UserUpsertWithWhereUniqueWithoutAssignedTasksInput[];
    set?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    disconnect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    delete?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    update?: Prisma.UserUpdateWithWhereUniqueWithoutAssignedTasksInput | Prisma.UserUpdateWithWhereUniqueWithoutAssignedTasksInput[];
    updateMany?: Prisma.UserUpdateManyWithWhereWithoutAssignedTasksInput | Prisma.UserUpdateManyWithWhereWithoutAssignedTasksInput[];
    deleteMany?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
};
export type UserCreateNestedOneWithoutCommentsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutCommentsInput, Prisma.UserUncheckedCreateWithoutCommentsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutCommentsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutCommentsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutCommentsInput, Prisma.UserUncheckedCreateWithoutCommentsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutCommentsInput;
    upsert?: Prisma.UserUpsertWithoutCommentsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutCommentsInput, Prisma.UserUpdateWithoutCommentsInput>, Prisma.UserUncheckedUpdateWithoutCommentsInput>;
};
export type UserCreateNestedOneWithoutDocsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutDocsInput, Prisma.UserUncheckedCreateWithoutDocsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutDocsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutDocsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutDocsInput, Prisma.UserUncheckedCreateWithoutDocsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutDocsInput;
    upsert?: Prisma.UserUpsertWithoutDocsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutDocsInput, Prisma.UserUpdateWithoutDocsInput>, Prisma.UserUncheckedUpdateWithoutDocsInput>;
};
export type UserCreateNestedOneWithoutOrganizedMeetingsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutOrganizedMeetingsInput, Prisma.UserUncheckedCreateWithoutOrganizedMeetingsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutOrganizedMeetingsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserCreateNestedManyWithoutMeetingsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutMeetingsInput, Prisma.UserUncheckedCreateWithoutMeetingsInput> | Prisma.UserCreateWithoutMeetingsInput[] | Prisma.UserUncheckedCreateWithoutMeetingsInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutMeetingsInput | Prisma.UserCreateOrConnectWithoutMeetingsInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
};
export type UserUncheckedCreateNestedManyWithoutMeetingsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutMeetingsInput, Prisma.UserUncheckedCreateWithoutMeetingsInput> | Prisma.UserCreateWithoutMeetingsInput[] | Prisma.UserUncheckedCreateWithoutMeetingsInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutMeetingsInput | Prisma.UserCreateOrConnectWithoutMeetingsInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
};
export type UserUpdateOneRequiredWithoutOrganizedMeetingsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutOrganizedMeetingsInput, Prisma.UserUncheckedCreateWithoutOrganizedMeetingsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutOrganizedMeetingsInput;
    upsert?: Prisma.UserUpsertWithoutOrganizedMeetingsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutOrganizedMeetingsInput, Prisma.UserUpdateWithoutOrganizedMeetingsInput>, Prisma.UserUncheckedUpdateWithoutOrganizedMeetingsInput>;
};
export type UserUpdateManyWithoutMeetingsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutMeetingsInput, Prisma.UserUncheckedCreateWithoutMeetingsInput> | Prisma.UserCreateWithoutMeetingsInput[] | Prisma.UserUncheckedCreateWithoutMeetingsInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutMeetingsInput | Prisma.UserCreateOrConnectWithoutMeetingsInput[];
    upsert?: Prisma.UserUpsertWithWhereUniqueWithoutMeetingsInput | Prisma.UserUpsertWithWhereUniqueWithoutMeetingsInput[];
    set?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    disconnect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    delete?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    update?: Prisma.UserUpdateWithWhereUniqueWithoutMeetingsInput | Prisma.UserUpdateWithWhereUniqueWithoutMeetingsInput[];
    updateMany?: Prisma.UserUpdateManyWithWhereWithoutMeetingsInput | Prisma.UserUpdateManyWithWhereWithoutMeetingsInput[];
    deleteMany?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
};
export type UserUncheckedUpdateManyWithoutMeetingsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutMeetingsInput, Prisma.UserUncheckedCreateWithoutMeetingsInput> | Prisma.UserCreateWithoutMeetingsInput[] | Prisma.UserUncheckedCreateWithoutMeetingsInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutMeetingsInput | Prisma.UserCreateOrConnectWithoutMeetingsInput[];
    upsert?: Prisma.UserUpsertWithWhereUniqueWithoutMeetingsInput | Prisma.UserUpsertWithWhereUniqueWithoutMeetingsInput[];
    set?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    disconnect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    delete?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    update?: Prisma.UserUpdateWithWhereUniqueWithoutMeetingsInput | Prisma.UserUpdateWithWhereUniqueWithoutMeetingsInput[];
    updateMany?: Prisma.UserUpdateManyWithWhereWithoutMeetingsInput | Prisma.UserUpdateManyWithWhereWithoutMeetingsInput[];
    deleteMany?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
};
export type UserCreateNestedOneWithoutFavoritesInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutFavoritesInput, Prisma.UserUncheckedCreateWithoutFavoritesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutFavoritesInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutFavoritesNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutFavoritesInput, Prisma.UserUncheckedCreateWithoutFavoritesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutFavoritesInput;
    upsert?: Prisma.UserUpsertWithoutFavoritesInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutFavoritesInput, Prisma.UserUpdateWithoutFavoritesInput>, Prisma.UserUncheckedUpdateWithoutFavoritesInput>;
};
export type UserCreateWithoutTeamspacesInput = {
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    managedProjects?: Prisma.ProjectCreateNestedManyWithoutManagerInput;
    assignedTasks?: Prisma.TaskCreateNestedManyWithoutAssigneesInput;
    createdTasks?: Prisma.TaskCreateNestedManyWithoutAuthorInput;
    comments?: Prisma.CommentCreateNestedManyWithoutAuthorInput;
    docs?: Prisma.DocCreateNestedManyWithoutAuthorInput;
    organizedMeetings?: Prisma.MeetingCreateNestedManyWithoutOrganizerInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutParticipantsInput;
    favorites?: Prisma.FavoriteCreateNestedManyWithoutUserInput;
    projectMemberships?: Prisma.ProjectMemberCreateNestedManyWithoutUserInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutTeamspacesInput = {
    id?: number;
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    managedProjects?: Prisma.ProjectUncheckedCreateNestedManyWithoutManagerInput;
    assignedTasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssigneesInput;
    createdTasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAuthorInput;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutAuthorInput;
    docs?: Prisma.DocUncheckedCreateNestedManyWithoutAuthorInput;
    organizedMeetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutOrganizerInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutParticipantsInput;
    favorites?: Prisma.FavoriteUncheckedCreateNestedManyWithoutUserInput;
    projectMemberships?: Prisma.ProjectMemberUncheckedCreateNestedManyWithoutUserInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutTeamspacesInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutTeamspacesInput, Prisma.UserUncheckedCreateWithoutTeamspacesInput>;
};
export type UserUpsertWithWhereUniqueWithoutTeamspacesInput = {
    where: Prisma.UserWhereUniqueInput;
    update: Prisma.XOR<Prisma.UserUpdateWithoutTeamspacesInput, Prisma.UserUncheckedUpdateWithoutTeamspacesInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutTeamspacesInput, Prisma.UserUncheckedCreateWithoutTeamspacesInput>;
};
export type UserUpdateWithWhereUniqueWithoutTeamspacesInput = {
    where: Prisma.UserWhereUniqueInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutTeamspacesInput, Prisma.UserUncheckedUpdateWithoutTeamspacesInput>;
};
export type UserUpdateManyWithWhereWithoutTeamspacesInput = {
    where: Prisma.UserScalarWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyWithoutTeamspacesInput>;
};
export type UserScalarWhereInput = {
    AND?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
    OR?: Prisma.UserScalarWhereInput[];
    NOT?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
    id?: Prisma.IntFilter<"User"> | number;
    email?: Prisma.StringFilter<"User"> | string;
    username?: Prisma.StringFilter<"User"> | string;
    avatar?: Prisma.StringNullableFilter<"User"> | string | null;
    bio?: Prisma.StringNullableFilter<"User"> | string | null;
    passwordHash?: Prisma.StringFilter<"User"> | string;
    isActive?: Prisma.BoolFilter<"User"> | boolean;
    emailVerified?: Prisma.BoolFilter<"User"> | boolean;
    settings?: Prisma.JsonFilter<"User">;
    createdAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    lastLoginAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    deletedAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    refreshToken?: Prisma.StringNullableFilter<"User"> | string | null;
    tokenExpiresAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
};
export type UserCreateWithoutTeamspaceRolesInput = {
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    managedProjects?: Prisma.ProjectCreateNestedManyWithoutManagerInput;
    assignedTasks?: Prisma.TaskCreateNestedManyWithoutAssigneesInput;
    createdTasks?: Prisma.TaskCreateNestedManyWithoutAuthorInput;
    comments?: Prisma.CommentCreateNestedManyWithoutAuthorInput;
    docs?: Prisma.DocCreateNestedManyWithoutAuthorInput;
    organizedMeetings?: Prisma.MeetingCreateNestedManyWithoutOrganizerInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutParticipantsInput;
    favorites?: Prisma.FavoriteCreateNestedManyWithoutUserInput;
    projectMemberships?: Prisma.ProjectMemberCreateNestedManyWithoutUserInput;
    teamspaces?: Prisma.TeamspaceCreateNestedManyWithoutUsersInput;
};
export type UserUncheckedCreateWithoutTeamspaceRolesInput = {
    id?: number;
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    managedProjects?: Prisma.ProjectUncheckedCreateNestedManyWithoutManagerInput;
    assignedTasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssigneesInput;
    createdTasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAuthorInput;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutAuthorInput;
    docs?: Prisma.DocUncheckedCreateNestedManyWithoutAuthorInput;
    organizedMeetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutOrganizerInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutParticipantsInput;
    favorites?: Prisma.FavoriteUncheckedCreateNestedManyWithoutUserInput;
    projectMemberships?: Prisma.ProjectMemberUncheckedCreateNestedManyWithoutUserInput;
    teamspaces?: Prisma.TeamspaceUncheckedCreateNestedManyWithoutUsersInput;
};
export type UserCreateOrConnectWithoutTeamspaceRolesInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutTeamspaceRolesInput, Prisma.UserUncheckedCreateWithoutTeamspaceRolesInput>;
};
export type UserUpsertWithoutTeamspaceRolesInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutTeamspaceRolesInput, Prisma.UserUncheckedUpdateWithoutTeamspaceRolesInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutTeamspaceRolesInput, Prisma.UserUncheckedCreateWithoutTeamspaceRolesInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutTeamspaceRolesInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutTeamspaceRolesInput, Prisma.UserUncheckedUpdateWithoutTeamspaceRolesInput>;
};
export type UserUpdateWithoutTeamspaceRolesInput = {
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    managedProjects?: Prisma.ProjectUpdateManyWithoutManagerNestedInput;
    assignedTasks?: Prisma.TaskUpdateManyWithoutAssigneesNestedInput;
    createdTasks?: Prisma.TaskUpdateManyWithoutAuthorNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutAuthorNestedInput;
    docs?: Prisma.DocUpdateManyWithoutAuthorNestedInput;
    organizedMeetings?: Prisma.MeetingUpdateManyWithoutOrganizerNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutParticipantsNestedInput;
    favorites?: Prisma.FavoriteUpdateManyWithoutUserNestedInput;
    projectMemberships?: Prisma.ProjectMemberUpdateManyWithoutUserNestedInput;
    teamspaces?: Prisma.TeamspaceUpdateManyWithoutUsersNestedInput;
};
export type UserUncheckedUpdateWithoutTeamspaceRolesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    managedProjects?: Prisma.ProjectUncheckedUpdateManyWithoutManagerNestedInput;
    assignedTasks?: Prisma.TaskUncheckedUpdateManyWithoutAssigneesNestedInput;
    createdTasks?: Prisma.TaskUncheckedUpdateManyWithoutAuthorNestedInput;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutAuthorNestedInput;
    docs?: Prisma.DocUncheckedUpdateManyWithoutAuthorNestedInput;
    organizedMeetings?: Prisma.MeetingUncheckedUpdateManyWithoutOrganizerNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutParticipantsNestedInput;
    favorites?: Prisma.FavoriteUncheckedUpdateManyWithoutUserNestedInput;
    projectMemberships?: Prisma.ProjectMemberUncheckedUpdateManyWithoutUserNestedInput;
    teamspaces?: Prisma.TeamspaceUncheckedUpdateManyWithoutUsersNestedInput;
};
export type UserCreateWithoutManagedProjectsInput = {
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    assignedTasks?: Prisma.TaskCreateNestedManyWithoutAssigneesInput;
    createdTasks?: Prisma.TaskCreateNestedManyWithoutAuthorInput;
    comments?: Prisma.CommentCreateNestedManyWithoutAuthorInput;
    docs?: Prisma.DocCreateNestedManyWithoutAuthorInput;
    organizedMeetings?: Prisma.MeetingCreateNestedManyWithoutOrganizerInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutParticipantsInput;
    favorites?: Prisma.FavoriteCreateNestedManyWithoutUserInput;
    projectMemberships?: Prisma.ProjectMemberCreateNestedManyWithoutUserInput;
    teamspaces?: Prisma.TeamspaceCreateNestedManyWithoutUsersInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutManagedProjectsInput = {
    id?: number;
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    assignedTasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssigneesInput;
    createdTasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAuthorInput;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutAuthorInput;
    docs?: Prisma.DocUncheckedCreateNestedManyWithoutAuthorInput;
    organizedMeetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutOrganizerInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutParticipantsInput;
    favorites?: Prisma.FavoriteUncheckedCreateNestedManyWithoutUserInput;
    projectMemberships?: Prisma.ProjectMemberUncheckedCreateNestedManyWithoutUserInput;
    teamspaces?: Prisma.TeamspaceUncheckedCreateNestedManyWithoutUsersInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutManagedProjectsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutManagedProjectsInput, Prisma.UserUncheckedCreateWithoutManagedProjectsInput>;
};
export type UserUpsertWithoutManagedProjectsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutManagedProjectsInput, Prisma.UserUncheckedUpdateWithoutManagedProjectsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutManagedProjectsInput, Prisma.UserUncheckedCreateWithoutManagedProjectsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutManagedProjectsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutManagedProjectsInput, Prisma.UserUncheckedUpdateWithoutManagedProjectsInput>;
};
export type UserUpdateWithoutManagedProjectsInput = {
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    assignedTasks?: Prisma.TaskUpdateManyWithoutAssigneesNestedInput;
    createdTasks?: Prisma.TaskUpdateManyWithoutAuthorNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutAuthorNestedInput;
    docs?: Prisma.DocUpdateManyWithoutAuthorNestedInput;
    organizedMeetings?: Prisma.MeetingUpdateManyWithoutOrganizerNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutParticipantsNestedInput;
    favorites?: Prisma.FavoriteUpdateManyWithoutUserNestedInput;
    projectMemberships?: Prisma.ProjectMemberUpdateManyWithoutUserNestedInput;
    teamspaces?: Prisma.TeamspaceUpdateManyWithoutUsersNestedInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutManagedProjectsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    assignedTasks?: Prisma.TaskUncheckedUpdateManyWithoutAssigneesNestedInput;
    createdTasks?: Prisma.TaskUncheckedUpdateManyWithoutAuthorNestedInput;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutAuthorNestedInput;
    docs?: Prisma.DocUncheckedUpdateManyWithoutAuthorNestedInput;
    organizedMeetings?: Prisma.MeetingUncheckedUpdateManyWithoutOrganizerNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutParticipantsNestedInput;
    favorites?: Prisma.FavoriteUncheckedUpdateManyWithoutUserNestedInput;
    projectMemberships?: Prisma.ProjectMemberUncheckedUpdateManyWithoutUserNestedInput;
    teamspaces?: Prisma.TeamspaceUncheckedUpdateManyWithoutUsersNestedInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutProjectMembershipsInput = {
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    managedProjects?: Prisma.ProjectCreateNestedManyWithoutManagerInput;
    assignedTasks?: Prisma.TaskCreateNestedManyWithoutAssigneesInput;
    createdTasks?: Prisma.TaskCreateNestedManyWithoutAuthorInput;
    comments?: Prisma.CommentCreateNestedManyWithoutAuthorInput;
    docs?: Prisma.DocCreateNestedManyWithoutAuthorInput;
    organizedMeetings?: Prisma.MeetingCreateNestedManyWithoutOrganizerInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutParticipantsInput;
    favorites?: Prisma.FavoriteCreateNestedManyWithoutUserInput;
    teamspaces?: Prisma.TeamspaceCreateNestedManyWithoutUsersInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutProjectMembershipsInput = {
    id?: number;
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    managedProjects?: Prisma.ProjectUncheckedCreateNestedManyWithoutManagerInput;
    assignedTasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssigneesInput;
    createdTasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAuthorInput;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutAuthorInput;
    docs?: Prisma.DocUncheckedCreateNestedManyWithoutAuthorInput;
    organizedMeetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutOrganizerInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutParticipantsInput;
    favorites?: Prisma.FavoriteUncheckedCreateNestedManyWithoutUserInput;
    teamspaces?: Prisma.TeamspaceUncheckedCreateNestedManyWithoutUsersInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutProjectMembershipsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutProjectMembershipsInput, Prisma.UserUncheckedCreateWithoutProjectMembershipsInput>;
};
export type UserUpsertWithoutProjectMembershipsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutProjectMembershipsInput, Prisma.UserUncheckedUpdateWithoutProjectMembershipsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutProjectMembershipsInput, Prisma.UserUncheckedCreateWithoutProjectMembershipsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutProjectMembershipsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutProjectMembershipsInput, Prisma.UserUncheckedUpdateWithoutProjectMembershipsInput>;
};
export type UserUpdateWithoutProjectMembershipsInput = {
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    managedProjects?: Prisma.ProjectUpdateManyWithoutManagerNestedInput;
    assignedTasks?: Prisma.TaskUpdateManyWithoutAssigneesNestedInput;
    createdTasks?: Prisma.TaskUpdateManyWithoutAuthorNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutAuthorNestedInput;
    docs?: Prisma.DocUpdateManyWithoutAuthorNestedInput;
    organizedMeetings?: Prisma.MeetingUpdateManyWithoutOrganizerNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutParticipantsNestedInput;
    favorites?: Prisma.FavoriteUpdateManyWithoutUserNestedInput;
    teamspaces?: Prisma.TeamspaceUpdateManyWithoutUsersNestedInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutProjectMembershipsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    managedProjects?: Prisma.ProjectUncheckedUpdateManyWithoutManagerNestedInput;
    assignedTasks?: Prisma.TaskUncheckedUpdateManyWithoutAssigneesNestedInput;
    createdTasks?: Prisma.TaskUncheckedUpdateManyWithoutAuthorNestedInput;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutAuthorNestedInput;
    docs?: Prisma.DocUncheckedUpdateManyWithoutAuthorNestedInput;
    organizedMeetings?: Prisma.MeetingUncheckedUpdateManyWithoutOrganizerNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutParticipantsNestedInput;
    favorites?: Prisma.FavoriteUncheckedUpdateManyWithoutUserNestedInput;
    teamspaces?: Prisma.TeamspaceUncheckedUpdateManyWithoutUsersNestedInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutCreatedTasksInput = {
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    managedProjects?: Prisma.ProjectCreateNestedManyWithoutManagerInput;
    assignedTasks?: Prisma.TaskCreateNestedManyWithoutAssigneesInput;
    comments?: Prisma.CommentCreateNestedManyWithoutAuthorInput;
    docs?: Prisma.DocCreateNestedManyWithoutAuthorInput;
    organizedMeetings?: Prisma.MeetingCreateNestedManyWithoutOrganizerInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutParticipantsInput;
    favorites?: Prisma.FavoriteCreateNestedManyWithoutUserInput;
    projectMemberships?: Prisma.ProjectMemberCreateNestedManyWithoutUserInput;
    teamspaces?: Prisma.TeamspaceCreateNestedManyWithoutUsersInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutCreatedTasksInput = {
    id?: number;
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    managedProjects?: Prisma.ProjectUncheckedCreateNestedManyWithoutManagerInput;
    assignedTasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssigneesInput;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutAuthorInput;
    docs?: Prisma.DocUncheckedCreateNestedManyWithoutAuthorInput;
    organizedMeetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutOrganizerInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutParticipantsInput;
    favorites?: Prisma.FavoriteUncheckedCreateNestedManyWithoutUserInput;
    projectMemberships?: Prisma.ProjectMemberUncheckedCreateNestedManyWithoutUserInput;
    teamspaces?: Prisma.TeamspaceUncheckedCreateNestedManyWithoutUsersInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutCreatedTasksInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutCreatedTasksInput, Prisma.UserUncheckedCreateWithoutCreatedTasksInput>;
};
export type UserCreateWithoutAssignedTasksInput = {
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    managedProjects?: Prisma.ProjectCreateNestedManyWithoutManagerInput;
    createdTasks?: Prisma.TaskCreateNestedManyWithoutAuthorInput;
    comments?: Prisma.CommentCreateNestedManyWithoutAuthorInput;
    docs?: Prisma.DocCreateNestedManyWithoutAuthorInput;
    organizedMeetings?: Prisma.MeetingCreateNestedManyWithoutOrganizerInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutParticipantsInput;
    favorites?: Prisma.FavoriteCreateNestedManyWithoutUserInput;
    projectMemberships?: Prisma.ProjectMemberCreateNestedManyWithoutUserInput;
    teamspaces?: Prisma.TeamspaceCreateNestedManyWithoutUsersInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutAssignedTasksInput = {
    id?: number;
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    managedProjects?: Prisma.ProjectUncheckedCreateNestedManyWithoutManagerInput;
    createdTasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAuthorInput;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutAuthorInput;
    docs?: Prisma.DocUncheckedCreateNestedManyWithoutAuthorInput;
    organizedMeetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutOrganizerInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutParticipantsInput;
    favorites?: Prisma.FavoriteUncheckedCreateNestedManyWithoutUserInput;
    projectMemberships?: Prisma.ProjectMemberUncheckedCreateNestedManyWithoutUserInput;
    teamspaces?: Prisma.TeamspaceUncheckedCreateNestedManyWithoutUsersInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutAssignedTasksInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutAssignedTasksInput, Prisma.UserUncheckedCreateWithoutAssignedTasksInput>;
};
export type UserUpsertWithoutCreatedTasksInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutCreatedTasksInput, Prisma.UserUncheckedUpdateWithoutCreatedTasksInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutCreatedTasksInput, Prisma.UserUncheckedCreateWithoutCreatedTasksInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutCreatedTasksInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutCreatedTasksInput, Prisma.UserUncheckedUpdateWithoutCreatedTasksInput>;
};
export type UserUpdateWithoutCreatedTasksInput = {
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    managedProjects?: Prisma.ProjectUpdateManyWithoutManagerNestedInput;
    assignedTasks?: Prisma.TaskUpdateManyWithoutAssigneesNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutAuthorNestedInput;
    docs?: Prisma.DocUpdateManyWithoutAuthorNestedInput;
    organizedMeetings?: Prisma.MeetingUpdateManyWithoutOrganizerNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutParticipantsNestedInput;
    favorites?: Prisma.FavoriteUpdateManyWithoutUserNestedInput;
    projectMemberships?: Prisma.ProjectMemberUpdateManyWithoutUserNestedInput;
    teamspaces?: Prisma.TeamspaceUpdateManyWithoutUsersNestedInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutCreatedTasksInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    managedProjects?: Prisma.ProjectUncheckedUpdateManyWithoutManagerNestedInput;
    assignedTasks?: Prisma.TaskUncheckedUpdateManyWithoutAssigneesNestedInput;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutAuthorNestedInput;
    docs?: Prisma.DocUncheckedUpdateManyWithoutAuthorNestedInput;
    organizedMeetings?: Prisma.MeetingUncheckedUpdateManyWithoutOrganizerNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutParticipantsNestedInput;
    favorites?: Prisma.FavoriteUncheckedUpdateManyWithoutUserNestedInput;
    projectMemberships?: Prisma.ProjectMemberUncheckedUpdateManyWithoutUserNestedInput;
    teamspaces?: Prisma.TeamspaceUncheckedUpdateManyWithoutUsersNestedInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserUpsertWithWhereUniqueWithoutAssignedTasksInput = {
    where: Prisma.UserWhereUniqueInput;
    update: Prisma.XOR<Prisma.UserUpdateWithoutAssignedTasksInput, Prisma.UserUncheckedUpdateWithoutAssignedTasksInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutAssignedTasksInput, Prisma.UserUncheckedCreateWithoutAssignedTasksInput>;
};
export type UserUpdateWithWhereUniqueWithoutAssignedTasksInput = {
    where: Prisma.UserWhereUniqueInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutAssignedTasksInput, Prisma.UserUncheckedUpdateWithoutAssignedTasksInput>;
};
export type UserUpdateManyWithWhereWithoutAssignedTasksInput = {
    where: Prisma.UserScalarWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyWithoutAssignedTasksInput>;
};
export type UserCreateWithoutCommentsInput = {
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    managedProjects?: Prisma.ProjectCreateNestedManyWithoutManagerInput;
    assignedTasks?: Prisma.TaskCreateNestedManyWithoutAssigneesInput;
    createdTasks?: Prisma.TaskCreateNestedManyWithoutAuthorInput;
    docs?: Prisma.DocCreateNestedManyWithoutAuthorInput;
    organizedMeetings?: Prisma.MeetingCreateNestedManyWithoutOrganizerInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutParticipantsInput;
    favorites?: Prisma.FavoriteCreateNestedManyWithoutUserInput;
    projectMemberships?: Prisma.ProjectMemberCreateNestedManyWithoutUserInput;
    teamspaces?: Prisma.TeamspaceCreateNestedManyWithoutUsersInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutCommentsInput = {
    id?: number;
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    managedProjects?: Prisma.ProjectUncheckedCreateNestedManyWithoutManagerInput;
    assignedTasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssigneesInput;
    createdTasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAuthorInput;
    docs?: Prisma.DocUncheckedCreateNestedManyWithoutAuthorInput;
    organizedMeetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutOrganizerInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutParticipantsInput;
    favorites?: Prisma.FavoriteUncheckedCreateNestedManyWithoutUserInput;
    projectMemberships?: Prisma.ProjectMemberUncheckedCreateNestedManyWithoutUserInput;
    teamspaces?: Prisma.TeamspaceUncheckedCreateNestedManyWithoutUsersInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutCommentsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutCommentsInput, Prisma.UserUncheckedCreateWithoutCommentsInput>;
};
export type UserUpsertWithoutCommentsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutCommentsInput, Prisma.UserUncheckedUpdateWithoutCommentsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutCommentsInput, Prisma.UserUncheckedCreateWithoutCommentsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutCommentsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutCommentsInput, Prisma.UserUncheckedUpdateWithoutCommentsInput>;
};
export type UserUpdateWithoutCommentsInput = {
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    managedProjects?: Prisma.ProjectUpdateManyWithoutManagerNestedInput;
    assignedTasks?: Prisma.TaskUpdateManyWithoutAssigneesNestedInput;
    createdTasks?: Prisma.TaskUpdateManyWithoutAuthorNestedInput;
    docs?: Prisma.DocUpdateManyWithoutAuthorNestedInput;
    organizedMeetings?: Prisma.MeetingUpdateManyWithoutOrganizerNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutParticipantsNestedInput;
    favorites?: Prisma.FavoriteUpdateManyWithoutUserNestedInput;
    projectMemberships?: Prisma.ProjectMemberUpdateManyWithoutUserNestedInput;
    teamspaces?: Prisma.TeamspaceUpdateManyWithoutUsersNestedInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutCommentsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    managedProjects?: Prisma.ProjectUncheckedUpdateManyWithoutManagerNestedInput;
    assignedTasks?: Prisma.TaskUncheckedUpdateManyWithoutAssigneesNestedInput;
    createdTasks?: Prisma.TaskUncheckedUpdateManyWithoutAuthorNestedInput;
    docs?: Prisma.DocUncheckedUpdateManyWithoutAuthorNestedInput;
    organizedMeetings?: Prisma.MeetingUncheckedUpdateManyWithoutOrganizerNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutParticipantsNestedInput;
    favorites?: Prisma.FavoriteUncheckedUpdateManyWithoutUserNestedInput;
    projectMemberships?: Prisma.ProjectMemberUncheckedUpdateManyWithoutUserNestedInput;
    teamspaces?: Prisma.TeamspaceUncheckedUpdateManyWithoutUsersNestedInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutDocsInput = {
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    managedProjects?: Prisma.ProjectCreateNestedManyWithoutManagerInput;
    assignedTasks?: Prisma.TaskCreateNestedManyWithoutAssigneesInput;
    createdTasks?: Prisma.TaskCreateNestedManyWithoutAuthorInput;
    comments?: Prisma.CommentCreateNestedManyWithoutAuthorInput;
    organizedMeetings?: Prisma.MeetingCreateNestedManyWithoutOrganizerInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutParticipantsInput;
    favorites?: Prisma.FavoriteCreateNestedManyWithoutUserInput;
    projectMemberships?: Prisma.ProjectMemberCreateNestedManyWithoutUserInput;
    teamspaces?: Prisma.TeamspaceCreateNestedManyWithoutUsersInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutDocsInput = {
    id?: number;
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    managedProjects?: Prisma.ProjectUncheckedCreateNestedManyWithoutManagerInput;
    assignedTasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssigneesInput;
    createdTasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAuthorInput;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutAuthorInput;
    organizedMeetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutOrganizerInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutParticipantsInput;
    favorites?: Prisma.FavoriteUncheckedCreateNestedManyWithoutUserInput;
    projectMemberships?: Prisma.ProjectMemberUncheckedCreateNestedManyWithoutUserInput;
    teamspaces?: Prisma.TeamspaceUncheckedCreateNestedManyWithoutUsersInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutDocsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutDocsInput, Prisma.UserUncheckedCreateWithoutDocsInput>;
};
export type UserUpsertWithoutDocsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutDocsInput, Prisma.UserUncheckedUpdateWithoutDocsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutDocsInput, Prisma.UserUncheckedCreateWithoutDocsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutDocsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutDocsInput, Prisma.UserUncheckedUpdateWithoutDocsInput>;
};
export type UserUpdateWithoutDocsInput = {
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    managedProjects?: Prisma.ProjectUpdateManyWithoutManagerNestedInput;
    assignedTasks?: Prisma.TaskUpdateManyWithoutAssigneesNestedInput;
    createdTasks?: Prisma.TaskUpdateManyWithoutAuthorNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutAuthorNestedInput;
    organizedMeetings?: Prisma.MeetingUpdateManyWithoutOrganizerNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutParticipantsNestedInput;
    favorites?: Prisma.FavoriteUpdateManyWithoutUserNestedInput;
    projectMemberships?: Prisma.ProjectMemberUpdateManyWithoutUserNestedInput;
    teamspaces?: Prisma.TeamspaceUpdateManyWithoutUsersNestedInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutDocsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    managedProjects?: Prisma.ProjectUncheckedUpdateManyWithoutManagerNestedInput;
    assignedTasks?: Prisma.TaskUncheckedUpdateManyWithoutAssigneesNestedInput;
    createdTasks?: Prisma.TaskUncheckedUpdateManyWithoutAuthorNestedInput;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutAuthorNestedInput;
    organizedMeetings?: Prisma.MeetingUncheckedUpdateManyWithoutOrganizerNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutParticipantsNestedInput;
    favorites?: Prisma.FavoriteUncheckedUpdateManyWithoutUserNestedInput;
    projectMemberships?: Prisma.ProjectMemberUncheckedUpdateManyWithoutUserNestedInput;
    teamspaces?: Prisma.TeamspaceUncheckedUpdateManyWithoutUsersNestedInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutOrganizedMeetingsInput = {
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    managedProjects?: Prisma.ProjectCreateNestedManyWithoutManagerInput;
    assignedTasks?: Prisma.TaskCreateNestedManyWithoutAssigneesInput;
    createdTasks?: Prisma.TaskCreateNestedManyWithoutAuthorInput;
    comments?: Prisma.CommentCreateNestedManyWithoutAuthorInput;
    docs?: Prisma.DocCreateNestedManyWithoutAuthorInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutParticipantsInput;
    favorites?: Prisma.FavoriteCreateNestedManyWithoutUserInput;
    projectMemberships?: Prisma.ProjectMemberCreateNestedManyWithoutUserInput;
    teamspaces?: Prisma.TeamspaceCreateNestedManyWithoutUsersInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutOrganizedMeetingsInput = {
    id?: number;
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    managedProjects?: Prisma.ProjectUncheckedCreateNestedManyWithoutManagerInput;
    assignedTasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssigneesInput;
    createdTasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAuthorInput;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutAuthorInput;
    docs?: Prisma.DocUncheckedCreateNestedManyWithoutAuthorInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutParticipantsInput;
    favorites?: Prisma.FavoriteUncheckedCreateNestedManyWithoutUserInput;
    projectMemberships?: Prisma.ProjectMemberUncheckedCreateNestedManyWithoutUserInput;
    teamspaces?: Prisma.TeamspaceUncheckedCreateNestedManyWithoutUsersInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutOrganizedMeetingsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutOrganizedMeetingsInput, Prisma.UserUncheckedCreateWithoutOrganizedMeetingsInput>;
};
export type UserCreateWithoutMeetingsInput = {
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    managedProjects?: Prisma.ProjectCreateNestedManyWithoutManagerInput;
    assignedTasks?: Prisma.TaskCreateNestedManyWithoutAssigneesInput;
    createdTasks?: Prisma.TaskCreateNestedManyWithoutAuthorInput;
    comments?: Prisma.CommentCreateNestedManyWithoutAuthorInput;
    docs?: Prisma.DocCreateNestedManyWithoutAuthorInput;
    organizedMeetings?: Prisma.MeetingCreateNestedManyWithoutOrganizerInput;
    favorites?: Prisma.FavoriteCreateNestedManyWithoutUserInput;
    projectMemberships?: Prisma.ProjectMemberCreateNestedManyWithoutUserInput;
    teamspaces?: Prisma.TeamspaceCreateNestedManyWithoutUsersInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutMeetingsInput = {
    id?: number;
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    managedProjects?: Prisma.ProjectUncheckedCreateNestedManyWithoutManagerInput;
    assignedTasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssigneesInput;
    createdTasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAuthorInput;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutAuthorInput;
    docs?: Prisma.DocUncheckedCreateNestedManyWithoutAuthorInput;
    organizedMeetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutOrganizerInput;
    favorites?: Prisma.FavoriteUncheckedCreateNestedManyWithoutUserInput;
    projectMemberships?: Prisma.ProjectMemberUncheckedCreateNestedManyWithoutUserInput;
    teamspaces?: Prisma.TeamspaceUncheckedCreateNestedManyWithoutUsersInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutMeetingsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutMeetingsInput, Prisma.UserUncheckedCreateWithoutMeetingsInput>;
};
export type UserUpsertWithoutOrganizedMeetingsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutOrganizedMeetingsInput, Prisma.UserUncheckedUpdateWithoutOrganizedMeetingsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutOrganizedMeetingsInput, Prisma.UserUncheckedCreateWithoutOrganizedMeetingsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutOrganizedMeetingsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutOrganizedMeetingsInput, Prisma.UserUncheckedUpdateWithoutOrganizedMeetingsInput>;
};
export type UserUpdateWithoutOrganizedMeetingsInput = {
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    managedProjects?: Prisma.ProjectUpdateManyWithoutManagerNestedInput;
    assignedTasks?: Prisma.TaskUpdateManyWithoutAssigneesNestedInput;
    createdTasks?: Prisma.TaskUpdateManyWithoutAuthorNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutAuthorNestedInput;
    docs?: Prisma.DocUpdateManyWithoutAuthorNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutParticipantsNestedInput;
    favorites?: Prisma.FavoriteUpdateManyWithoutUserNestedInput;
    projectMemberships?: Prisma.ProjectMemberUpdateManyWithoutUserNestedInput;
    teamspaces?: Prisma.TeamspaceUpdateManyWithoutUsersNestedInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutOrganizedMeetingsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    managedProjects?: Prisma.ProjectUncheckedUpdateManyWithoutManagerNestedInput;
    assignedTasks?: Prisma.TaskUncheckedUpdateManyWithoutAssigneesNestedInput;
    createdTasks?: Prisma.TaskUncheckedUpdateManyWithoutAuthorNestedInput;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutAuthorNestedInput;
    docs?: Prisma.DocUncheckedUpdateManyWithoutAuthorNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutParticipantsNestedInput;
    favorites?: Prisma.FavoriteUncheckedUpdateManyWithoutUserNestedInput;
    projectMemberships?: Prisma.ProjectMemberUncheckedUpdateManyWithoutUserNestedInput;
    teamspaces?: Prisma.TeamspaceUncheckedUpdateManyWithoutUsersNestedInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserUpsertWithWhereUniqueWithoutMeetingsInput = {
    where: Prisma.UserWhereUniqueInput;
    update: Prisma.XOR<Prisma.UserUpdateWithoutMeetingsInput, Prisma.UserUncheckedUpdateWithoutMeetingsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutMeetingsInput, Prisma.UserUncheckedCreateWithoutMeetingsInput>;
};
export type UserUpdateWithWhereUniqueWithoutMeetingsInput = {
    where: Prisma.UserWhereUniqueInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutMeetingsInput, Prisma.UserUncheckedUpdateWithoutMeetingsInput>;
};
export type UserUpdateManyWithWhereWithoutMeetingsInput = {
    where: Prisma.UserScalarWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyWithoutMeetingsInput>;
};
export type UserCreateWithoutFavoritesInput = {
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    managedProjects?: Prisma.ProjectCreateNestedManyWithoutManagerInput;
    assignedTasks?: Prisma.TaskCreateNestedManyWithoutAssigneesInput;
    createdTasks?: Prisma.TaskCreateNestedManyWithoutAuthorInput;
    comments?: Prisma.CommentCreateNestedManyWithoutAuthorInput;
    docs?: Prisma.DocCreateNestedManyWithoutAuthorInput;
    organizedMeetings?: Prisma.MeetingCreateNestedManyWithoutOrganizerInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutParticipantsInput;
    projectMemberships?: Prisma.ProjectMemberCreateNestedManyWithoutUserInput;
    teamspaces?: Prisma.TeamspaceCreateNestedManyWithoutUsersInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutFavoritesInput = {
    id?: number;
    email: string;
    username: string;
    avatar?: string | null;
    bio?: string | null;
    passwordHash: string;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    lastLoginAt?: Date | string | null;
    deletedAt?: Date | string | null;
    refreshToken?: string | null;
    tokenExpiresAt?: Date | string | null;
    managedProjects?: Prisma.ProjectUncheckedCreateNestedManyWithoutManagerInput;
    assignedTasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssigneesInput;
    createdTasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAuthorInput;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutAuthorInput;
    docs?: Prisma.DocUncheckedCreateNestedManyWithoutAuthorInput;
    organizedMeetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutOrganizerInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutParticipantsInput;
    projectMemberships?: Prisma.ProjectMemberUncheckedCreateNestedManyWithoutUserInput;
    teamspaces?: Prisma.TeamspaceUncheckedCreateNestedManyWithoutUsersInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutFavoritesInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutFavoritesInput, Prisma.UserUncheckedCreateWithoutFavoritesInput>;
};
export type UserUpsertWithoutFavoritesInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutFavoritesInput, Prisma.UserUncheckedUpdateWithoutFavoritesInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutFavoritesInput, Prisma.UserUncheckedCreateWithoutFavoritesInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutFavoritesInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutFavoritesInput, Prisma.UserUncheckedUpdateWithoutFavoritesInput>;
};
export type UserUpdateWithoutFavoritesInput = {
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    managedProjects?: Prisma.ProjectUpdateManyWithoutManagerNestedInput;
    assignedTasks?: Prisma.TaskUpdateManyWithoutAssigneesNestedInput;
    createdTasks?: Prisma.TaskUpdateManyWithoutAuthorNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutAuthorNestedInput;
    docs?: Prisma.DocUpdateManyWithoutAuthorNestedInput;
    organizedMeetings?: Prisma.MeetingUpdateManyWithoutOrganizerNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutParticipantsNestedInput;
    projectMemberships?: Prisma.ProjectMemberUpdateManyWithoutUserNestedInput;
    teamspaces?: Prisma.TeamspaceUpdateManyWithoutUsersNestedInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutFavoritesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    managedProjects?: Prisma.ProjectUncheckedUpdateManyWithoutManagerNestedInput;
    assignedTasks?: Prisma.TaskUncheckedUpdateManyWithoutAssigneesNestedInput;
    createdTasks?: Prisma.TaskUncheckedUpdateManyWithoutAuthorNestedInput;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutAuthorNestedInput;
    docs?: Prisma.DocUncheckedUpdateManyWithoutAuthorNestedInput;
    organizedMeetings?: Prisma.MeetingUncheckedUpdateManyWithoutOrganizerNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutParticipantsNestedInput;
    projectMemberships?: Prisma.ProjectMemberUncheckedUpdateManyWithoutUserNestedInput;
    teamspaces?: Prisma.TeamspaceUncheckedUpdateManyWithoutUsersNestedInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserUpdateWithoutTeamspacesInput = {
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    managedProjects?: Prisma.ProjectUpdateManyWithoutManagerNestedInput;
    assignedTasks?: Prisma.TaskUpdateManyWithoutAssigneesNestedInput;
    createdTasks?: Prisma.TaskUpdateManyWithoutAuthorNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutAuthorNestedInput;
    docs?: Prisma.DocUpdateManyWithoutAuthorNestedInput;
    organizedMeetings?: Prisma.MeetingUpdateManyWithoutOrganizerNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutParticipantsNestedInput;
    favorites?: Prisma.FavoriteUpdateManyWithoutUserNestedInput;
    projectMemberships?: Prisma.ProjectMemberUpdateManyWithoutUserNestedInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutTeamspacesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    managedProjects?: Prisma.ProjectUncheckedUpdateManyWithoutManagerNestedInput;
    assignedTasks?: Prisma.TaskUncheckedUpdateManyWithoutAssigneesNestedInput;
    createdTasks?: Prisma.TaskUncheckedUpdateManyWithoutAuthorNestedInput;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutAuthorNestedInput;
    docs?: Prisma.DocUncheckedUpdateManyWithoutAuthorNestedInput;
    organizedMeetings?: Prisma.MeetingUncheckedUpdateManyWithoutOrganizerNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutParticipantsNestedInput;
    favorites?: Prisma.FavoriteUncheckedUpdateManyWithoutUserNestedInput;
    projectMemberships?: Prisma.ProjectMemberUncheckedUpdateManyWithoutUserNestedInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateManyWithoutTeamspacesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type UserUpdateWithoutAssignedTasksInput = {
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    managedProjects?: Prisma.ProjectUpdateManyWithoutManagerNestedInput;
    createdTasks?: Prisma.TaskUpdateManyWithoutAuthorNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutAuthorNestedInput;
    docs?: Prisma.DocUpdateManyWithoutAuthorNestedInput;
    organizedMeetings?: Prisma.MeetingUpdateManyWithoutOrganizerNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutParticipantsNestedInput;
    favorites?: Prisma.FavoriteUpdateManyWithoutUserNestedInput;
    projectMemberships?: Prisma.ProjectMemberUpdateManyWithoutUserNestedInput;
    teamspaces?: Prisma.TeamspaceUpdateManyWithoutUsersNestedInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutAssignedTasksInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    managedProjects?: Prisma.ProjectUncheckedUpdateManyWithoutManagerNestedInput;
    createdTasks?: Prisma.TaskUncheckedUpdateManyWithoutAuthorNestedInput;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutAuthorNestedInput;
    docs?: Prisma.DocUncheckedUpdateManyWithoutAuthorNestedInput;
    organizedMeetings?: Prisma.MeetingUncheckedUpdateManyWithoutOrganizerNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutParticipantsNestedInput;
    favorites?: Prisma.FavoriteUncheckedUpdateManyWithoutUserNestedInput;
    projectMemberships?: Prisma.ProjectMemberUncheckedUpdateManyWithoutUserNestedInput;
    teamspaces?: Prisma.TeamspaceUncheckedUpdateManyWithoutUsersNestedInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateManyWithoutAssignedTasksInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type UserUpdateWithoutMeetingsInput = {
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    managedProjects?: Prisma.ProjectUpdateManyWithoutManagerNestedInput;
    assignedTasks?: Prisma.TaskUpdateManyWithoutAssigneesNestedInput;
    createdTasks?: Prisma.TaskUpdateManyWithoutAuthorNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutAuthorNestedInput;
    docs?: Prisma.DocUpdateManyWithoutAuthorNestedInput;
    organizedMeetings?: Prisma.MeetingUpdateManyWithoutOrganizerNestedInput;
    favorites?: Prisma.FavoriteUpdateManyWithoutUserNestedInput;
    projectMemberships?: Prisma.ProjectMemberUpdateManyWithoutUserNestedInput;
    teamspaces?: Prisma.TeamspaceUpdateManyWithoutUsersNestedInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutMeetingsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    managedProjects?: Prisma.ProjectUncheckedUpdateManyWithoutManagerNestedInput;
    assignedTasks?: Prisma.TaskUncheckedUpdateManyWithoutAssigneesNestedInput;
    createdTasks?: Prisma.TaskUncheckedUpdateManyWithoutAuthorNestedInput;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutAuthorNestedInput;
    docs?: Prisma.DocUncheckedUpdateManyWithoutAuthorNestedInput;
    organizedMeetings?: Prisma.MeetingUncheckedUpdateManyWithoutOrganizerNestedInput;
    favorites?: Prisma.FavoriteUncheckedUpdateManyWithoutUserNestedInput;
    projectMemberships?: Prisma.ProjectMemberUncheckedUpdateManyWithoutUserNestedInput;
    teamspaces?: Prisma.TeamspaceUncheckedUpdateManyWithoutUsersNestedInput;
    teamspaceRoles?: Prisma.TeamspaceUsersRoleUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateManyWithoutMeetingsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    avatar?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    emailVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    settings?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    refreshToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
/**
 * Count Type UserCountOutputType
 */
export type UserCountOutputType = {
    managedProjects: number;
    assignedTasks: number;
    createdTasks: number;
    comments: number;
    docs: number;
    organizedMeetings: number;
    meetings: number;
    favorites: number;
    projectMemberships: number;
    teamspaces: number;
    teamspaceRoles: number;
};
export type UserCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    managedProjects?: boolean | UserCountOutputTypeCountManagedProjectsArgs;
    assignedTasks?: boolean | UserCountOutputTypeCountAssignedTasksArgs;
    createdTasks?: boolean | UserCountOutputTypeCountCreatedTasksArgs;
    comments?: boolean | UserCountOutputTypeCountCommentsArgs;
    docs?: boolean | UserCountOutputTypeCountDocsArgs;
    organizedMeetings?: boolean | UserCountOutputTypeCountOrganizedMeetingsArgs;
    meetings?: boolean | UserCountOutputTypeCountMeetingsArgs;
    favorites?: boolean | UserCountOutputTypeCountFavoritesArgs;
    projectMemberships?: boolean | UserCountOutputTypeCountProjectMembershipsArgs;
    teamspaces?: boolean | UserCountOutputTypeCountTeamspacesArgs;
    teamspaceRoles?: boolean | UserCountOutputTypeCountTeamspaceRolesArgs;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: Prisma.UserCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountManagedProjectsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProjectWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountAssignedTasksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TaskWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountCreatedTasksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TaskWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountCommentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CommentWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountDocsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DocWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountOrganizedMeetingsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MeetingWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountMeetingsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MeetingWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountFavoritesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FavoriteWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountProjectMembershipsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProjectMemberWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountTeamspacesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TeamspaceWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountTeamspaceRolesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TeamspaceUsersRoleWhereInput;
};
export type UserSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    email?: boolean;
    username?: boolean;
    avatar?: boolean;
    bio?: boolean;
    passwordHash?: boolean;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    lastLoginAt?: boolean;
    deletedAt?: boolean;
    refreshToken?: boolean;
    tokenExpiresAt?: boolean;
    managedProjects?: boolean | Prisma.User$managedProjectsArgs<ExtArgs>;
    assignedTasks?: boolean | Prisma.User$assignedTasksArgs<ExtArgs>;
    createdTasks?: boolean | Prisma.User$createdTasksArgs<ExtArgs>;
    comments?: boolean | Prisma.User$commentsArgs<ExtArgs>;
    docs?: boolean | Prisma.User$docsArgs<ExtArgs>;
    organizedMeetings?: boolean | Prisma.User$organizedMeetingsArgs<ExtArgs>;
    meetings?: boolean | Prisma.User$meetingsArgs<ExtArgs>;
    favorites?: boolean | Prisma.User$favoritesArgs<ExtArgs>;
    projectMemberships?: boolean | Prisma.User$projectMembershipsArgs<ExtArgs>;
    teamspaces?: boolean | Prisma.User$teamspacesArgs<ExtArgs>;
    teamspaceRoles?: boolean | Prisma.User$teamspaceRolesArgs<ExtArgs>;
    _count?: boolean | Prisma.UserCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["user"]>;
export type UserSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    email?: boolean;
    username?: boolean;
    avatar?: boolean;
    bio?: boolean;
    passwordHash?: boolean;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    lastLoginAt?: boolean;
    deletedAt?: boolean;
    refreshToken?: boolean;
    tokenExpiresAt?: boolean;
}, ExtArgs["result"]["user"]>;
export type UserSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    email?: boolean;
    username?: boolean;
    avatar?: boolean;
    bio?: boolean;
    passwordHash?: boolean;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    lastLoginAt?: boolean;
    deletedAt?: boolean;
    refreshToken?: boolean;
    tokenExpiresAt?: boolean;
}, ExtArgs["result"]["user"]>;
export type UserSelectScalar = {
    id?: boolean;
    email?: boolean;
    username?: boolean;
    avatar?: boolean;
    bio?: boolean;
    passwordHash?: boolean;
    isActive?: boolean;
    emailVerified?: boolean;
    settings?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    lastLoginAt?: boolean;
    deletedAt?: boolean;
    refreshToken?: boolean;
    tokenExpiresAt?: boolean;
};
export type UserOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "email" | "username" | "avatar" | "bio" | "passwordHash" | "isActive" | "emailVerified" | "settings" | "createdAt" | "updatedAt" | "lastLoginAt" | "deletedAt" | "refreshToken" | "tokenExpiresAt", ExtArgs["result"]["user"]>;
export type UserInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    managedProjects?: boolean | Prisma.User$managedProjectsArgs<ExtArgs>;
    assignedTasks?: boolean | Prisma.User$assignedTasksArgs<ExtArgs>;
    createdTasks?: boolean | Prisma.User$createdTasksArgs<ExtArgs>;
    comments?: boolean | Prisma.User$commentsArgs<ExtArgs>;
    docs?: boolean | Prisma.User$docsArgs<ExtArgs>;
    organizedMeetings?: boolean | Prisma.User$organizedMeetingsArgs<ExtArgs>;
    meetings?: boolean | Prisma.User$meetingsArgs<ExtArgs>;
    favorites?: boolean | Prisma.User$favoritesArgs<ExtArgs>;
    projectMemberships?: boolean | Prisma.User$projectMembershipsArgs<ExtArgs>;
    teamspaces?: boolean | Prisma.User$teamspacesArgs<ExtArgs>;
    teamspaceRoles?: boolean | Prisma.User$teamspaceRolesArgs<ExtArgs>;
    _count?: boolean | Prisma.UserCountOutputTypeDefaultArgs<ExtArgs>;
};
export type UserIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type UserIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $UserPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "User";
    objects: {
        managedProjects: Prisma.$ProjectPayload<ExtArgs>[];
        assignedTasks: Prisma.$TaskPayload<ExtArgs>[];
        createdTasks: Prisma.$TaskPayload<ExtArgs>[];
        comments: Prisma.$CommentPayload<ExtArgs>[];
        docs: Prisma.$DocPayload<ExtArgs>[];
        organizedMeetings: Prisma.$MeetingPayload<ExtArgs>[];
        meetings: Prisma.$MeetingPayload<ExtArgs>[];
        favorites: Prisma.$FavoritePayload<ExtArgs>[];
        projectMemberships: Prisma.$ProjectMemberPayload<ExtArgs>[];
        teamspaces: Prisma.$TeamspacePayload<ExtArgs>[];
        teamspaceRoles: Prisma.$TeamspaceUsersRolePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        email: string;
        username: string;
        avatar: string | null;
        bio: string | null;
        passwordHash: string;
        isActive: boolean;
        emailVerified: boolean;
        settings: runtime.JsonValue;
        createdAt: Date;
        updatedAt: Date;
        lastLoginAt: Date | null;
        deletedAt: Date | null;
        refreshToken: string | null;
        tokenExpiresAt: Date | null;
    }, ExtArgs["result"]["user"]>;
    composites: {};
};
export type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$UserPayload, S>;
export type UserCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: UserCountAggregateInputType | true;
};
export interface UserDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['User'];
        meta: {
            name: 'User';
        };
    };
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: Prisma.SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: Prisma.SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     *
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     *
     */
    findMany<T extends UserFindManyArgs>(args?: Prisma.SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     *
     */
    create<T extends UserCreateArgs>(args: Prisma.SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends UserCreateManyArgs>(args?: Prisma.SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     *
     */
    delete<T extends UserDeleteArgs>(args: Prisma.SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends UserUpdateArgs>(args: Prisma.SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: Prisma.SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends UserUpdateManyArgs>(args: Prisma.SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: Prisma.SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(args?: Prisma.Subset<T, UserCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], UserCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Prisma.Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>;
    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends UserGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: UserGroupByArgs['orderBy'];
    } : {
        orderBy?: UserGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the User model
     */
    readonly fields: UserFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for User.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__UserClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    managedProjects<T extends Prisma.User$managedProjectsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$managedProjectsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    assignedTasks<T extends Prisma.User$assignedTasksArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$assignedTasksArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    createdTasks<T extends Prisma.User$createdTasksArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$createdTasksArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    comments<T extends Prisma.User$commentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$commentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CommentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    docs<T extends Prisma.User$docsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$docsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DocPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    organizedMeetings<T extends Prisma.User$organizedMeetingsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$organizedMeetingsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MeetingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    meetings<T extends Prisma.User$meetingsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$meetingsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MeetingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    favorites<T extends Prisma.User$favoritesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$favoritesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FavoritePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    projectMemberships<T extends Prisma.User$projectMembershipsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$projectMembershipsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProjectMemberPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    teamspaces<T extends Prisma.User$teamspacesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$teamspacesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeamspacePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    teamspaceRoles<T extends Prisma.User$teamspaceRolesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$teamspaceRolesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeamspaceUsersRolePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the User model
 */
export interface UserFieldRefs {
    readonly id: Prisma.FieldRef<"User", 'Int'>;
    readonly email: Prisma.FieldRef<"User", 'String'>;
    readonly username: Prisma.FieldRef<"User", 'String'>;
    readonly avatar: Prisma.FieldRef<"User", 'String'>;
    readonly bio: Prisma.FieldRef<"User", 'String'>;
    readonly passwordHash: Prisma.FieldRef<"User", 'String'>;
    readonly isActive: Prisma.FieldRef<"User", 'Boolean'>;
    readonly emailVerified: Prisma.FieldRef<"User", 'Boolean'>;
    readonly settings: Prisma.FieldRef<"User", 'Json'>;
    readonly createdAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly lastLoginAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly refreshToken: Prisma.FieldRef<"User", 'String'>;
    readonly tokenExpiresAt: Prisma.FieldRef<"User", 'DateTime'>;
}
/**
 * User findUnique
 */
export type UserFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter, which User to fetch.
     */
    where: Prisma.UserWhereUniqueInput;
};
/**
 * User findUniqueOrThrow
 */
export type UserFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter, which User to fetch.
     */
    where: Prisma.UserWhereUniqueInput;
};
/**
 * User findFirst
 */
export type UserFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter, which User to fetch.
     */
    where?: Prisma.UserWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Users to fetch.
     */
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Users.
     */
    cursor?: Prisma.UserWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Users from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Users.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Users.
     */
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
/**
 * User findFirstOrThrow
 */
export type UserFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter, which User to fetch.
     */
    where?: Prisma.UserWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Users to fetch.
     */
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Users.
     */
    cursor?: Prisma.UserWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Users from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Users.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Users.
     */
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
/**
 * User findMany
 */
export type UserFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter, which Users to fetch.
     */
    where?: Prisma.UserWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Users to fetch.
     */
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Users.
     */
    cursor?: Prisma.UserWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Users from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Users.
     */
    skip?: number;
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
/**
 * User create
 */
export type UserCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * The data needed to create a User.
     */
    data: Prisma.XOR<Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>;
};
/**
 * User createMany
 */
export type UserCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: Prisma.UserCreateManyInput | Prisma.UserCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * User createManyAndReturn
 */
export type UserCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * The data used to create many Users.
     */
    data: Prisma.UserCreateManyInput | Prisma.UserCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * User update
 */
export type UserUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * The data needed to update a User.
     */
    data: Prisma.XOR<Prisma.UserUpdateInput, Prisma.UserUncheckedUpdateInput>;
    /**
     * Choose, which User to update.
     */
    where: Prisma.UserWhereUniqueInput;
};
/**
 * User updateMany
 */
export type UserUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyInput>;
    /**
     * Filter which Users to update
     */
    where?: Prisma.UserWhereInput;
    /**
     * Limit how many Users to update.
     */
    limit?: number;
};
/**
 * User updateManyAndReturn
 */
export type UserUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * The data used to update Users.
     */
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyInput>;
    /**
     * Filter which Users to update
     */
    where?: Prisma.UserWhereInput;
    /**
     * Limit how many Users to update.
     */
    limit?: number;
};
/**
 * User upsert
 */
export type UserUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: Prisma.UserWhereUniqueInput;
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: Prisma.XOR<Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>;
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.UserUpdateInput, Prisma.UserUncheckedUpdateInput>;
};
/**
 * User delete
 */
export type UserDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter which User to delete.
     */
    where: Prisma.UserWhereUniqueInput;
};
/**
 * User deleteMany
 */
export type UserDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: Prisma.UserWhereInput;
    /**
     * Limit how many Users to delete.
     */
    limit?: number;
};
/**
 * User.managedProjects
 */
export type User$managedProjectsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: Prisma.ProjectSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Project
     */
    omit?: Prisma.ProjectOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ProjectInclude<ExtArgs> | null;
    where?: Prisma.ProjectWhereInput;
    orderBy?: Prisma.ProjectOrderByWithRelationInput | Prisma.ProjectOrderByWithRelationInput[];
    cursor?: Prisma.ProjectWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProjectScalarFieldEnum | Prisma.ProjectScalarFieldEnum[];
};
/**
 * User.assignedTasks
 */
export type User$assignedTasksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: Prisma.TaskSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Task
     */
    omit?: Prisma.TaskOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TaskInclude<ExtArgs> | null;
    where?: Prisma.TaskWhereInput;
    orderBy?: Prisma.TaskOrderByWithRelationInput | Prisma.TaskOrderByWithRelationInput[];
    cursor?: Prisma.TaskWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TaskScalarFieldEnum | Prisma.TaskScalarFieldEnum[];
};
/**
 * User.createdTasks
 */
export type User$createdTasksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: Prisma.TaskSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Task
     */
    omit?: Prisma.TaskOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TaskInclude<ExtArgs> | null;
    where?: Prisma.TaskWhereInput;
    orderBy?: Prisma.TaskOrderByWithRelationInput | Prisma.TaskOrderByWithRelationInput[];
    cursor?: Prisma.TaskWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TaskScalarFieldEnum | Prisma.TaskScalarFieldEnum[];
};
/**
 * User.comments
 */
export type User$commentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Comment
     */
    select?: Prisma.CommentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Comment
     */
    omit?: Prisma.CommentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CommentInclude<ExtArgs> | null;
    where?: Prisma.CommentWhereInput;
    orderBy?: Prisma.CommentOrderByWithRelationInput | Prisma.CommentOrderByWithRelationInput[];
    cursor?: Prisma.CommentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CommentScalarFieldEnum | Prisma.CommentScalarFieldEnum[];
};
/**
 * User.docs
 */
export type User$docsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Doc
     */
    select?: Prisma.DocSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Doc
     */
    omit?: Prisma.DocOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DocInclude<ExtArgs> | null;
    where?: Prisma.DocWhereInput;
    orderBy?: Prisma.DocOrderByWithRelationInput | Prisma.DocOrderByWithRelationInput[];
    cursor?: Prisma.DocWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DocScalarFieldEnum | Prisma.DocScalarFieldEnum[];
};
/**
 * User.organizedMeetings
 */
export type User$organizedMeetingsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Meeting
     */
    select?: Prisma.MeetingSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Meeting
     */
    omit?: Prisma.MeetingOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MeetingInclude<ExtArgs> | null;
    where?: Prisma.MeetingWhereInput;
    orderBy?: Prisma.MeetingOrderByWithRelationInput | Prisma.MeetingOrderByWithRelationInput[];
    cursor?: Prisma.MeetingWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MeetingScalarFieldEnum | Prisma.MeetingScalarFieldEnum[];
};
/**
 * User.meetings
 */
export type User$meetingsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Meeting
     */
    select?: Prisma.MeetingSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Meeting
     */
    omit?: Prisma.MeetingOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MeetingInclude<ExtArgs> | null;
    where?: Prisma.MeetingWhereInput;
    orderBy?: Prisma.MeetingOrderByWithRelationInput | Prisma.MeetingOrderByWithRelationInput[];
    cursor?: Prisma.MeetingWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MeetingScalarFieldEnum | Prisma.MeetingScalarFieldEnum[];
};
/**
 * User.favorites
 */
export type User$favoritesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Favorite
     */
    select?: Prisma.FavoriteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Favorite
     */
    omit?: Prisma.FavoriteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.FavoriteInclude<ExtArgs> | null;
    where?: Prisma.FavoriteWhereInput;
    orderBy?: Prisma.FavoriteOrderByWithRelationInput | Prisma.FavoriteOrderByWithRelationInput[];
    cursor?: Prisma.FavoriteWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FavoriteScalarFieldEnum | Prisma.FavoriteScalarFieldEnum[];
};
/**
 * User.projectMemberships
 */
export type User$projectMembershipsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectMember
     */
    select?: Prisma.ProjectMemberSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ProjectMember
     */
    omit?: Prisma.ProjectMemberOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ProjectMemberInclude<ExtArgs> | null;
    where?: Prisma.ProjectMemberWhereInput;
    orderBy?: Prisma.ProjectMemberOrderByWithRelationInput | Prisma.ProjectMemberOrderByWithRelationInput[];
    cursor?: Prisma.ProjectMemberWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProjectMemberScalarFieldEnum | Prisma.ProjectMemberScalarFieldEnum[];
};
/**
 * User.teamspaces
 */
export type User$teamspacesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Teamspace
     */
    select?: Prisma.TeamspaceSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Teamspace
     */
    omit?: Prisma.TeamspaceOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TeamspaceInclude<ExtArgs> | null;
    where?: Prisma.TeamspaceWhereInput;
    orderBy?: Prisma.TeamspaceOrderByWithRelationInput | Prisma.TeamspaceOrderByWithRelationInput[];
    cursor?: Prisma.TeamspaceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TeamspaceScalarFieldEnum | Prisma.TeamspaceScalarFieldEnum[];
};
/**
 * User.teamspaceRoles
 */
export type User$teamspaceRolesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamspaceUsersRole
     */
    select?: Prisma.TeamspaceUsersRoleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TeamspaceUsersRole
     */
    omit?: Prisma.TeamspaceUsersRoleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TeamspaceUsersRoleInclude<ExtArgs> | null;
    where?: Prisma.TeamspaceUsersRoleWhereInput;
    orderBy?: Prisma.TeamspaceUsersRoleOrderByWithRelationInput | Prisma.TeamspaceUsersRoleOrderByWithRelationInput[];
    cursor?: Prisma.TeamspaceUsersRoleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TeamspaceUsersRoleScalarFieldEnum | Prisma.TeamspaceUsersRoleScalarFieldEnum[];
};
/**
 * User without action
 */
export type UserDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=User.d.ts.map