import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model Teamspace
 *
 */
export type TeamspaceModel = runtime.Types.Result.DefaultSelection<Prisma.$TeamspacePayload>;
export type AggregateTeamspace = {
    _count: TeamspaceCountAggregateOutputType | null;
    _avg: TeamspaceAvgAggregateOutputType | null;
    _sum: TeamspaceSumAggregateOutputType | null;
    _min: TeamspaceMinAggregateOutputType | null;
    _max: TeamspaceMaxAggregateOutputType | null;
};
export type TeamspaceAvgAggregateOutputType = {
    id: number | null;
};
export type TeamspaceSumAggregateOutputType = {
    id: number | null;
};
export type TeamspaceMinAggregateOutputType = {
    id: number | null;
    name: string | null;
};
export type TeamspaceMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
};
export type TeamspaceCountAggregateOutputType = {
    id: number;
    name: number;
    _all: number;
};
export type TeamspaceAvgAggregateInputType = {
    id?: true;
};
export type TeamspaceSumAggregateInputType = {
    id?: true;
};
export type TeamspaceMinAggregateInputType = {
    id?: true;
    name?: true;
};
export type TeamspaceMaxAggregateInputType = {
    id?: true;
    name?: true;
};
export type TeamspaceCountAggregateInputType = {
    id?: true;
    name?: true;
    _all?: true;
};
export type TeamspaceAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Teamspace to aggregate.
     */
    where?: Prisma.TeamspaceWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Teamspaces to fetch.
     */
    orderBy?: Prisma.TeamspaceOrderByWithRelationInput | Prisma.TeamspaceOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.TeamspaceWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Teamspaces from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Teamspaces.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Teamspaces
    **/
    _count?: true | TeamspaceCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: TeamspaceAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: TeamspaceSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: TeamspaceMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: TeamspaceMaxAggregateInputType;
};
export type GetTeamspaceAggregateType<T extends TeamspaceAggregateArgs> = {
    [P in keyof T & keyof AggregateTeamspace]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTeamspace[P]> : Prisma.GetScalarType<T[P], AggregateTeamspace[P]>;
};
export type TeamspaceGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TeamspaceWhereInput;
    orderBy?: Prisma.TeamspaceOrderByWithAggregationInput | Prisma.TeamspaceOrderByWithAggregationInput[];
    by: Prisma.TeamspaceScalarFieldEnum[] | Prisma.TeamspaceScalarFieldEnum;
    having?: Prisma.TeamspaceScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: TeamspaceCountAggregateInputType | true;
    _avg?: TeamspaceAvgAggregateInputType;
    _sum?: TeamspaceSumAggregateInputType;
    _min?: TeamspaceMinAggregateInputType;
    _max?: TeamspaceMaxAggregateInputType;
};
export type TeamspaceGroupByOutputType = {
    id: number;
    name: string;
    _count: TeamspaceCountAggregateOutputType | null;
    _avg: TeamspaceAvgAggregateOutputType | null;
    _sum: TeamspaceSumAggregateOutputType | null;
    _min: TeamspaceMinAggregateOutputType | null;
    _max: TeamspaceMaxAggregateOutputType | null;
};
type GetTeamspaceGroupByPayload<T extends TeamspaceGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<TeamspaceGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof TeamspaceGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], TeamspaceGroupByOutputType[P]> : Prisma.GetScalarType<T[P], TeamspaceGroupByOutputType[P]>;
}>>;
export type TeamspaceWhereInput = {
    AND?: Prisma.TeamspaceWhereInput | Prisma.TeamspaceWhereInput[];
    OR?: Prisma.TeamspaceWhereInput[];
    NOT?: Prisma.TeamspaceWhereInput | Prisma.TeamspaceWhereInput[];
    id?: Prisma.IntFilter<"Teamspace"> | number;
    name?: Prisma.StringFilter<"Teamspace"> | string;
    users?: Prisma.UserListRelationFilter;
    userRoles?: Prisma.TeamspaceUsersRoleListRelationFilter;
    projects?: Prisma.ProjectListRelationFilter;
    docs?: Prisma.DocListRelationFilter;
    meetings?: Prisma.MeetingListRelationFilter;
};
export type TeamspaceOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    users?: Prisma.UserOrderByRelationAggregateInput;
    userRoles?: Prisma.TeamspaceUsersRoleOrderByRelationAggregateInput;
    projects?: Prisma.ProjectOrderByRelationAggregateInput;
    docs?: Prisma.DocOrderByRelationAggregateInput;
    meetings?: Prisma.MeetingOrderByRelationAggregateInput;
};
export type TeamspaceWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    name?: string;
    AND?: Prisma.TeamspaceWhereInput | Prisma.TeamspaceWhereInput[];
    OR?: Prisma.TeamspaceWhereInput[];
    NOT?: Prisma.TeamspaceWhereInput | Prisma.TeamspaceWhereInput[];
    users?: Prisma.UserListRelationFilter;
    userRoles?: Prisma.TeamspaceUsersRoleListRelationFilter;
    projects?: Prisma.ProjectListRelationFilter;
    docs?: Prisma.DocListRelationFilter;
    meetings?: Prisma.MeetingListRelationFilter;
}, "id" | "name">;
export type TeamspaceOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    _count?: Prisma.TeamspaceCountOrderByAggregateInput;
    _avg?: Prisma.TeamspaceAvgOrderByAggregateInput;
    _max?: Prisma.TeamspaceMaxOrderByAggregateInput;
    _min?: Prisma.TeamspaceMinOrderByAggregateInput;
    _sum?: Prisma.TeamspaceSumOrderByAggregateInput;
};
export type TeamspaceScalarWhereWithAggregatesInput = {
    AND?: Prisma.TeamspaceScalarWhereWithAggregatesInput | Prisma.TeamspaceScalarWhereWithAggregatesInput[];
    OR?: Prisma.TeamspaceScalarWhereWithAggregatesInput[];
    NOT?: Prisma.TeamspaceScalarWhereWithAggregatesInput | Prisma.TeamspaceScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Teamspace"> | number;
    name?: Prisma.StringWithAggregatesFilter<"Teamspace"> | string;
};
export type TeamspaceCreateInput = {
    name: string;
    users?: Prisma.UserCreateNestedManyWithoutTeamspacesInput;
    userRoles?: Prisma.TeamspaceUsersRoleCreateNestedManyWithoutTeamspaceInput;
    projects?: Prisma.ProjectCreateNestedManyWithoutTeamspaceInput;
    docs?: Prisma.DocCreateNestedManyWithoutTeamspaceInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutTeamspaceInput;
};
export type TeamspaceUncheckedCreateInput = {
    id?: number;
    name: string;
    users?: Prisma.UserUncheckedCreateNestedManyWithoutTeamspacesInput;
    userRoles?: Prisma.TeamspaceUsersRoleUncheckedCreateNestedManyWithoutTeamspaceInput;
    projects?: Prisma.ProjectUncheckedCreateNestedManyWithoutTeamspaceInput;
    docs?: Prisma.DocUncheckedCreateNestedManyWithoutTeamspaceInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutTeamspaceInput;
};
export type TeamspaceUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.UserUpdateManyWithoutTeamspacesNestedInput;
    userRoles?: Prisma.TeamspaceUsersRoleUpdateManyWithoutTeamspaceNestedInput;
    projects?: Prisma.ProjectUpdateManyWithoutTeamspaceNestedInput;
    docs?: Prisma.DocUpdateManyWithoutTeamspaceNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutTeamspaceNestedInput;
};
export type TeamspaceUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.UserUncheckedUpdateManyWithoutTeamspacesNestedInput;
    userRoles?: Prisma.TeamspaceUsersRoleUncheckedUpdateManyWithoutTeamspaceNestedInput;
    projects?: Prisma.ProjectUncheckedUpdateManyWithoutTeamspaceNestedInput;
    docs?: Prisma.DocUncheckedUpdateManyWithoutTeamspaceNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutTeamspaceNestedInput;
};
export type TeamspaceCreateManyInput = {
    id?: number;
    name: string;
};
export type TeamspaceUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type TeamspaceUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type TeamspaceListRelationFilter = {
    every?: Prisma.TeamspaceWhereInput;
    some?: Prisma.TeamspaceWhereInput;
    none?: Prisma.TeamspaceWhereInput;
};
export type TeamspaceOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type TeamspaceCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type TeamspaceAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type TeamspaceMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type TeamspaceMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type TeamspaceSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type TeamspaceNullableScalarRelationFilter = {
    is?: Prisma.TeamspaceWhereInput | null;
    isNot?: Prisma.TeamspaceWhereInput | null;
};
export type TeamspaceScalarRelationFilter = {
    is?: Prisma.TeamspaceWhereInput;
    isNot?: Prisma.TeamspaceWhereInput;
};
export type TeamspaceCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.TeamspaceCreateWithoutUsersInput, Prisma.TeamspaceUncheckedCreateWithoutUsersInput> | Prisma.TeamspaceCreateWithoutUsersInput[] | Prisma.TeamspaceUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.TeamspaceCreateOrConnectWithoutUsersInput | Prisma.TeamspaceCreateOrConnectWithoutUsersInput[];
    connect?: Prisma.TeamspaceWhereUniqueInput | Prisma.TeamspaceWhereUniqueInput[];
};
export type TeamspaceUncheckedCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.TeamspaceCreateWithoutUsersInput, Prisma.TeamspaceUncheckedCreateWithoutUsersInput> | Prisma.TeamspaceCreateWithoutUsersInput[] | Prisma.TeamspaceUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.TeamspaceCreateOrConnectWithoutUsersInput | Prisma.TeamspaceCreateOrConnectWithoutUsersInput[];
    connect?: Prisma.TeamspaceWhereUniqueInput | Prisma.TeamspaceWhereUniqueInput[];
};
export type TeamspaceUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.TeamspaceCreateWithoutUsersInput, Prisma.TeamspaceUncheckedCreateWithoutUsersInput> | Prisma.TeamspaceCreateWithoutUsersInput[] | Prisma.TeamspaceUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.TeamspaceCreateOrConnectWithoutUsersInput | Prisma.TeamspaceCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.TeamspaceUpsertWithWhereUniqueWithoutUsersInput | Prisma.TeamspaceUpsertWithWhereUniqueWithoutUsersInput[];
    set?: Prisma.TeamspaceWhereUniqueInput | Prisma.TeamspaceWhereUniqueInput[];
    disconnect?: Prisma.TeamspaceWhereUniqueInput | Prisma.TeamspaceWhereUniqueInput[];
    delete?: Prisma.TeamspaceWhereUniqueInput | Prisma.TeamspaceWhereUniqueInput[];
    connect?: Prisma.TeamspaceWhereUniqueInput | Prisma.TeamspaceWhereUniqueInput[];
    update?: Prisma.TeamspaceUpdateWithWhereUniqueWithoutUsersInput | Prisma.TeamspaceUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.TeamspaceUpdateManyWithWhereWithoutUsersInput | Prisma.TeamspaceUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.TeamspaceScalarWhereInput | Prisma.TeamspaceScalarWhereInput[];
};
export type TeamspaceUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.TeamspaceCreateWithoutUsersInput, Prisma.TeamspaceUncheckedCreateWithoutUsersInput> | Prisma.TeamspaceCreateWithoutUsersInput[] | Prisma.TeamspaceUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.TeamspaceCreateOrConnectWithoutUsersInput | Prisma.TeamspaceCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.TeamspaceUpsertWithWhereUniqueWithoutUsersInput | Prisma.TeamspaceUpsertWithWhereUniqueWithoutUsersInput[];
    set?: Prisma.TeamspaceWhereUniqueInput | Prisma.TeamspaceWhereUniqueInput[];
    disconnect?: Prisma.TeamspaceWhereUniqueInput | Prisma.TeamspaceWhereUniqueInput[];
    delete?: Prisma.TeamspaceWhereUniqueInput | Prisma.TeamspaceWhereUniqueInput[];
    connect?: Prisma.TeamspaceWhereUniqueInput | Prisma.TeamspaceWhereUniqueInput[];
    update?: Prisma.TeamspaceUpdateWithWhereUniqueWithoutUsersInput | Prisma.TeamspaceUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.TeamspaceUpdateManyWithWhereWithoutUsersInput | Prisma.TeamspaceUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.TeamspaceScalarWhereInput | Prisma.TeamspaceScalarWhereInput[];
};
export type TeamspaceCreateNestedOneWithoutUserRolesInput = {
    create?: Prisma.XOR<Prisma.TeamspaceCreateWithoutUserRolesInput, Prisma.TeamspaceUncheckedCreateWithoutUserRolesInput>;
    connectOrCreate?: Prisma.TeamspaceCreateOrConnectWithoutUserRolesInput;
    connect?: Prisma.TeamspaceWhereUniqueInput;
};
export type TeamspaceUpdateOneWithoutUserRolesNestedInput = {
    create?: Prisma.XOR<Prisma.TeamspaceCreateWithoutUserRolesInput, Prisma.TeamspaceUncheckedCreateWithoutUserRolesInput>;
    connectOrCreate?: Prisma.TeamspaceCreateOrConnectWithoutUserRolesInput;
    upsert?: Prisma.TeamspaceUpsertWithoutUserRolesInput;
    disconnect?: Prisma.TeamspaceWhereInput | boolean;
    delete?: Prisma.TeamspaceWhereInput | boolean;
    connect?: Prisma.TeamspaceWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TeamspaceUpdateToOneWithWhereWithoutUserRolesInput, Prisma.TeamspaceUpdateWithoutUserRolesInput>, Prisma.TeamspaceUncheckedUpdateWithoutUserRolesInput>;
};
export type TeamspaceCreateNestedOneWithoutProjectsInput = {
    create?: Prisma.XOR<Prisma.TeamspaceCreateWithoutProjectsInput, Prisma.TeamspaceUncheckedCreateWithoutProjectsInput>;
    connectOrCreate?: Prisma.TeamspaceCreateOrConnectWithoutProjectsInput;
    connect?: Prisma.TeamspaceWhereUniqueInput;
};
export type TeamspaceUpdateOneRequiredWithoutProjectsNestedInput = {
    create?: Prisma.XOR<Prisma.TeamspaceCreateWithoutProjectsInput, Prisma.TeamspaceUncheckedCreateWithoutProjectsInput>;
    connectOrCreate?: Prisma.TeamspaceCreateOrConnectWithoutProjectsInput;
    upsert?: Prisma.TeamspaceUpsertWithoutProjectsInput;
    connect?: Prisma.TeamspaceWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TeamspaceUpdateToOneWithWhereWithoutProjectsInput, Prisma.TeamspaceUpdateWithoutProjectsInput>, Prisma.TeamspaceUncheckedUpdateWithoutProjectsInput>;
};
export type TeamspaceCreateNestedOneWithoutDocsInput = {
    create?: Prisma.XOR<Prisma.TeamspaceCreateWithoutDocsInput, Prisma.TeamspaceUncheckedCreateWithoutDocsInput>;
    connectOrCreate?: Prisma.TeamspaceCreateOrConnectWithoutDocsInput;
    connect?: Prisma.TeamspaceWhereUniqueInput;
};
export type TeamspaceUpdateOneRequiredWithoutDocsNestedInput = {
    create?: Prisma.XOR<Prisma.TeamspaceCreateWithoutDocsInput, Prisma.TeamspaceUncheckedCreateWithoutDocsInput>;
    connectOrCreate?: Prisma.TeamspaceCreateOrConnectWithoutDocsInput;
    upsert?: Prisma.TeamspaceUpsertWithoutDocsInput;
    connect?: Prisma.TeamspaceWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TeamspaceUpdateToOneWithWhereWithoutDocsInput, Prisma.TeamspaceUpdateWithoutDocsInput>, Prisma.TeamspaceUncheckedUpdateWithoutDocsInput>;
};
export type TeamspaceCreateNestedOneWithoutMeetingsInput = {
    create?: Prisma.XOR<Prisma.TeamspaceCreateWithoutMeetingsInput, Prisma.TeamspaceUncheckedCreateWithoutMeetingsInput>;
    connectOrCreate?: Prisma.TeamspaceCreateOrConnectWithoutMeetingsInput;
    connect?: Prisma.TeamspaceWhereUniqueInput;
};
export type TeamspaceUpdateOneRequiredWithoutMeetingsNestedInput = {
    create?: Prisma.XOR<Prisma.TeamspaceCreateWithoutMeetingsInput, Prisma.TeamspaceUncheckedCreateWithoutMeetingsInput>;
    connectOrCreate?: Prisma.TeamspaceCreateOrConnectWithoutMeetingsInput;
    upsert?: Prisma.TeamspaceUpsertWithoutMeetingsInput;
    connect?: Prisma.TeamspaceWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TeamspaceUpdateToOneWithWhereWithoutMeetingsInput, Prisma.TeamspaceUpdateWithoutMeetingsInput>, Prisma.TeamspaceUncheckedUpdateWithoutMeetingsInput>;
};
export type TeamspaceCreateWithoutUsersInput = {
    name: string;
    userRoles?: Prisma.TeamspaceUsersRoleCreateNestedManyWithoutTeamspaceInput;
    projects?: Prisma.ProjectCreateNestedManyWithoutTeamspaceInput;
    docs?: Prisma.DocCreateNestedManyWithoutTeamspaceInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutTeamspaceInput;
};
export type TeamspaceUncheckedCreateWithoutUsersInput = {
    id?: number;
    name: string;
    userRoles?: Prisma.TeamspaceUsersRoleUncheckedCreateNestedManyWithoutTeamspaceInput;
    projects?: Prisma.ProjectUncheckedCreateNestedManyWithoutTeamspaceInput;
    docs?: Prisma.DocUncheckedCreateNestedManyWithoutTeamspaceInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutTeamspaceInput;
};
export type TeamspaceCreateOrConnectWithoutUsersInput = {
    where: Prisma.TeamspaceWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeamspaceCreateWithoutUsersInput, Prisma.TeamspaceUncheckedCreateWithoutUsersInput>;
};
export type TeamspaceUpsertWithWhereUniqueWithoutUsersInput = {
    where: Prisma.TeamspaceWhereUniqueInput;
    update: Prisma.XOR<Prisma.TeamspaceUpdateWithoutUsersInput, Prisma.TeamspaceUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.TeamspaceCreateWithoutUsersInput, Prisma.TeamspaceUncheckedCreateWithoutUsersInput>;
};
export type TeamspaceUpdateWithWhereUniqueWithoutUsersInput = {
    where: Prisma.TeamspaceWhereUniqueInput;
    data: Prisma.XOR<Prisma.TeamspaceUpdateWithoutUsersInput, Prisma.TeamspaceUncheckedUpdateWithoutUsersInput>;
};
export type TeamspaceUpdateManyWithWhereWithoutUsersInput = {
    where: Prisma.TeamspaceScalarWhereInput;
    data: Prisma.XOR<Prisma.TeamspaceUpdateManyMutationInput, Prisma.TeamspaceUncheckedUpdateManyWithoutUsersInput>;
};
export type TeamspaceScalarWhereInput = {
    AND?: Prisma.TeamspaceScalarWhereInput | Prisma.TeamspaceScalarWhereInput[];
    OR?: Prisma.TeamspaceScalarWhereInput[];
    NOT?: Prisma.TeamspaceScalarWhereInput | Prisma.TeamspaceScalarWhereInput[];
    id?: Prisma.IntFilter<"Teamspace"> | number;
    name?: Prisma.StringFilter<"Teamspace"> | string;
};
export type TeamspaceCreateWithoutUserRolesInput = {
    name: string;
    users?: Prisma.UserCreateNestedManyWithoutTeamspacesInput;
    projects?: Prisma.ProjectCreateNestedManyWithoutTeamspaceInput;
    docs?: Prisma.DocCreateNestedManyWithoutTeamspaceInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutTeamspaceInput;
};
export type TeamspaceUncheckedCreateWithoutUserRolesInput = {
    id?: number;
    name: string;
    users?: Prisma.UserUncheckedCreateNestedManyWithoutTeamspacesInput;
    projects?: Prisma.ProjectUncheckedCreateNestedManyWithoutTeamspaceInput;
    docs?: Prisma.DocUncheckedCreateNestedManyWithoutTeamspaceInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutTeamspaceInput;
};
export type TeamspaceCreateOrConnectWithoutUserRolesInput = {
    where: Prisma.TeamspaceWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeamspaceCreateWithoutUserRolesInput, Prisma.TeamspaceUncheckedCreateWithoutUserRolesInput>;
};
export type TeamspaceUpsertWithoutUserRolesInput = {
    update: Prisma.XOR<Prisma.TeamspaceUpdateWithoutUserRolesInput, Prisma.TeamspaceUncheckedUpdateWithoutUserRolesInput>;
    create: Prisma.XOR<Prisma.TeamspaceCreateWithoutUserRolesInput, Prisma.TeamspaceUncheckedCreateWithoutUserRolesInput>;
    where?: Prisma.TeamspaceWhereInput;
};
export type TeamspaceUpdateToOneWithWhereWithoutUserRolesInput = {
    where?: Prisma.TeamspaceWhereInput;
    data: Prisma.XOR<Prisma.TeamspaceUpdateWithoutUserRolesInput, Prisma.TeamspaceUncheckedUpdateWithoutUserRolesInput>;
};
export type TeamspaceUpdateWithoutUserRolesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.UserUpdateManyWithoutTeamspacesNestedInput;
    projects?: Prisma.ProjectUpdateManyWithoutTeamspaceNestedInput;
    docs?: Prisma.DocUpdateManyWithoutTeamspaceNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutTeamspaceNestedInput;
};
export type TeamspaceUncheckedUpdateWithoutUserRolesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.UserUncheckedUpdateManyWithoutTeamspacesNestedInput;
    projects?: Prisma.ProjectUncheckedUpdateManyWithoutTeamspaceNestedInput;
    docs?: Prisma.DocUncheckedUpdateManyWithoutTeamspaceNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutTeamspaceNestedInput;
};
export type TeamspaceCreateWithoutProjectsInput = {
    name: string;
    users?: Prisma.UserCreateNestedManyWithoutTeamspacesInput;
    userRoles?: Prisma.TeamspaceUsersRoleCreateNestedManyWithoutTeamspaceInput;
    docs?: Prisma.DocCreateNestedManyWithoutTeamspaceInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutTeamspaceInput;
};
export type TeamspaceUncheckedCreateWithoutProjectsInput = {
    id?: number;
    name: string;
    users?: Prisma.UserUncheckedCreateNestedManyWithoutTeamspacesInput;
    userRoles?: Prisma.TeamspaceUsersRoleUncheckedCreateNestedManyWithoutTeamspaceInput;
    docs?: Prisma.DocUncheckedCreateNestedManyWithoutTeamspaceInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutTeamspaceInput;
};
export type TeamspaceCreateOrConnectWithoutProjectsInput = {
    where: Prisma.TeamspaceWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeamspaceCreateWithoutProjectsInput, Prisma.TeamspaceUncheckedCreateWithoutProjectsInput>;
};
export type TeamspaceUpsertWithoutProjectsInput = {
    update: Prisma.XOR<Prisma.TeamspaceUpdateWithoutProjectsInput, Prisma.TeamspaceUncheckedUpdateWithoutProjectsInput>;
    create: Prisma.XOR<Prisma.TeamspaceCreateWithoutProjectsInput, Prisma.TeamspaceUncheckedCreateWithoutProjectsInput>;
    where?: Prisma.TeamspaceWhereInput;
};
export type TeamspaceUpdateToOneWithWhereWithoutProjectsInput = {
    where?: Prisma.TeamspaceWhereInput;
    data: Prisma.XOR<Prisma.TeamspaceUpdateWithoutProjectsInput, Prisma.TeamspaceUncheckedUpdateWithoutProjectsInput>;
};
export type TeamspaceUpdateWithoutProjectsInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.UserUpdateManyWithoutTeamspacesNestedInput;
    userRoles?: Prisma.TeamspaceUsersRoleUpdateManyWithoutTeamspaceNestedInput;
    docs?: Prisma.DocUpdateManyWithoutTeamspaceNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutTeamspaceNestedInput;
};
export type TeamspaceUncheckedUpdateWithoutProjectsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.UserUncheckedUpdateManyWithoutTeamspacesNestedInput;
    userRoles?: Prisma.TeamspaceUsersRoleUncheckedUpdateManyWithoutTeamspaceNestedInput;
    docs?: Prisma.DocUncheckedUpdateManyWithoutTeamspaceNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutTeamspaceNestedInput;
};
export type TeamspaceCreateWithoutDocsInput = {
    name: string;
    users?: Prisma.UserCreateNestedManyWithoutTeamspacesInput;
    userRoles?: Prisma.TeamspaceUsersRoleCreateNestedManyWithoutTeamspaceInput;
    projects?: Prisma.ProjectCreateNestedManyWithoutTeamspaceInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutTeamspaceInput;
};
export type TeamspaceUncheckedCreateWithoutDocsInput = {
    id?: number;
    name: string;
    users?: Prisma.UserUncheckedCreateNestedManyWithoutTeamspacesInput;
    userRoles?: Prisma.TeamspaceUsersRoleUncheckedCreateNestedManyWithoutTeamspaceInput;
    projects?: Prisma.ProjectUncheckedCreateNestedManyWithoutTeamspaceInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutTeamspaceInput;
};
export type TeamspaceCreateOrConnectWithoutDocsInput = {
    where: Prisma.TeamspaceWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeamspaceCreateWithoutDocsInput, Prisma.TeamspaceUncheckedCreateWithoutDocsInput>;
};
export type TeamspaceUpsertWithoutDocsInput = {
    update: Prisma.XOR<Prisma.TeamspaceUpdateWithoutDocsInput, Prisma.TeamspaceUncheckedUpdateWithoutDocsInput>;
    create: Prisma.XOR<Prisma.TeamspaceCreateWithoutDocsInput, Prisma.TeamspaceUncheckedCreateWithoutDocsInput>;
    where?: Prisma.TeamspaceWhereInput;
};
export type TeamspaceUpdateToOneWithWhereWithoutDocsInput = {
    where?: Prisma.TeamspaceWhereInput;
    data: Prisma.XOR<Prisma.TeamspaceUpdateWithoutDocsInput, Prisma.TeamspaceUncheckedUpdateWithoutDocsInput>;
};
export type TeamspaceUpdateWithoutDocsInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.UserUpdateManyWithoutTeamspacesNestedInput;
    userRoles?: Prisma.TeamspaceUsersRoleUpdateManyWithoutTeamspaceNestedInput;
    projects?: Prisma.ProjectUpdateManyWithoutTeamspaceNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutTeamspaceNestedInput;
};
export type TeamspaceUncheckedUpdateWithoutDocsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.UserUncheckedUpdateManyWithoutTeamspacesNestedInput;
    userRoles?: Prisma.TeamspaceUsersRoleUncheckedUpdateManyWithoutTeamspaceNestedInput;
    projects?: Prisma.ProjectUncheckedUpdateManyWithoutTeamspaceNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutTeamspaceNestedInput;
};
export type TeamspaceCreateWithoutMeetingsInput = {
    name: string;
    users?: Prisma.UserCreateNestedManyWithoutTeamspacesInput;
    userRoles?: Prisma.TeamspaceUsersRoleCreateNestedManyWithoutTeamspaceInput;
    projects?: Prisma.ProjectCreateNestedManyWithoutTeamspaceInput;
    docs?: Prisma.DocCreateNestedManyWithoutTeamspaceInput;
};
export type TeamspaceUncheckedCreateWithoutMeetingsInput = {
    id?: number;
    name: string;
    users?: Prisma.UserUncheckedCreateNestedManyWithoutTeamspacesInput;
    userRoles?: Prisma.TeamspaceUsersRoleUncheckedCreateNestedManyWithoutTeamspaceInput;
    projects?: Prisma.ProjectUncheckedCreateNestedManyWithoutTeamspaceInput;
    docs?: Prisma.DocUncheckedCreateNestedManyWithoutTeamspaceInput;
};
export type TeamspaceCreateOrConnectWithoutMeetingsInput = {
    where: Prisma.TeamspaceWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeamspaceCreateWithoutMeetingsInput, Prisma.TeamspaceUncheckedCreateWithoutMeetingsInput>;
};
export type TeamspaceUpsertWithoutMeetingsInput = {
    update: Prisma.XOR<Prisma.TeamspaceUpdateWithoutMeetingsInput, Prisma.TeamspaceUncheckedUpdateWithoutMeetingsInput>;
    create: Prisma.XOR<Prisma.TeamspaceCreateWithoutMeetingsInput, Prisma.TeamspaceUncheckedCreateWithoutMeetingsInput>;
    where?: Prisma.TeamspaceWhereInput;
};
export type TeamspaceUpdateToOneWithWhereWithoutMeetingsInput = {
    where?: Prisma.TeamspaceWhereInput;
    data: Prisma.XOR<Prisma.TeamspaceUpdateWithoutMeetingsInput, Prisma.TeamspaceUncheckedUpdateWithoutMeetingsInput>;
};
export type TeamspaceUpdateWithoutMeetingsInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.UserUpdateManyWithoutTeamspacesNestedInput;
    userRoles?: Prisma.TeamspaceUsersRoleUpdateManyWithoutTeamspaceNestedInput;
    projects?: Prisma.ProjectUpdateManyWithoutTeamspaceNestedInput;
    docs?: Prisma.DocUpdateManyWithoutTeamspaceNestedInput;
};
export type TeamspaceUncheckedUpdateWithoutMeetingsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.UserUncheckedUpdateManyWithoutTeamspacesNestedInput;
    userRoles?: Prisma.TeamspaceUsersRoleUncheckedUpdateManyWithoutTeamspaceNestedInput;
    projects?: Prisma.ProjectUncheckedUpdateManyWithoutTeamspaceNestedInput;
    docs?: Prisma.DocUncheckedUpdateManyWithoutTeamspaceNestedInput;
};
export type TeamspaceUpdateWithoutUsersInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    userRoles?: Prisma.TeamspaceUsersRoleUpdateManyWithoutTeamspaceNestedInput;
    projects?: Prisma.ProjectUpdateManyWithoutTeamspaceNestedInput;
    docs?: Prisma.DocUpdateManyWithoutTeamspaceNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutTeamspaceNestedInput;
};
export type TeamspaceUncheckedUpdateWithoutUsersInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    userRoles?: Prisma.TeamspaceUsersRoleUncheckedUpdateManyWithoutTeamspaceNestedInput;
    projects?: Prisma.ProjectUncheckedUpdateManyWithoutTeamspaceNestedInput;
    docs?: Prisma.DocUncheckedUpdateManyWithoutTeamspaceNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutTeamspaceNestedInput;
};
export type TeamspaceUncheckedUpdateManyWithoutUsersInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
/**
 * Count Type TeamspaceCountOutputType
 */
export type TeamspaceCountOutputType = {
    users: number;
    userRoles: number;
    projects: number;
    docs: number;
    meetings: number;
};
export type TeamspaceCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | TeamspaceCountOutputTypeCountUsersArgs;
    userRoles?: boolean | TeamspaceCountOutputTypeCountUserRolesArgs;
    projects?: boolean | TeamspaceCountOutputTypeCountProjectsArgs;
    docs?: boolean | TeamspaceCountOutputTypeCountDocsArgs;
    meetings?: boolean | TeamspaceCountOutputTypeCountMeetingsArgs;
};
/**
 * TeamspaceCountOutputType without action
 */
export type TeamspaceCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamspaceCountOutputType
     */
    select?: Prisma.TeamspaceCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * TeamspaceCountOutputType without action
 */
export type TeamspaceCountOutputTypeCountUsersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
};
/**
 * TeamspaceCountOutputType without action
 */
export type TeamspaceCountOutputTypeCountUserRolesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TeamspaceUsersRoleWhereInput;
};
/**
 * TeamspaceCountOutputType without action
 */
export type TeamspaceCountOutputTypeCountProjectsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProjectWhereInput;
};
/**
 * TeamspaceCountOutputType without action
 */
export type TeamspaceCountOutputTypeCountDocsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DocWhereInput;
};
/**
 * TeamspaceCountOutputType without action
 */
export type TeamspaceCountOutputTypeCountMeetingsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MeetingWhereInput;
};
export type TeamspaceSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    users?: boolean | Prisma.Teamspace$usersArgs<ExtArgs>;
    userRoles?: boolean | Prisma.Teamspace$userRolesArgs<ExtArgs>;
    projects?: boolean | Prisma.Teamspace$projectsArgs<ExtArgs>;
    docs?: boolean | Prisma.Teamspace$docsArgs<ExtArgs>;
    meetings?: boolean | Prisma.Teamspace$meetingsArgs<ExtArgs>;
    _count?: boolean | Prisma.TeamspaceCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["teamspace"]>;
export type TeamspaceSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
}, ExtArgs["result"]["teamspace"]>;
export type TeamspaceSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
}, ExtArgs["result"]["teamspace"]>;
export type TeamspaceSelectScalar = {
    id?: boolean;
    name?: boolean;
};
export type TeamspaceOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name", ExtArgs["result"]["teamspace"]>;
export type TeamspaceInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.Teamspace$usersArgs<ExtArgs>;
    userRoles?: boolean | Prisma.Teamspace$userRolesArgs<ExtArgs>;
    projects?: boolean | Prisma.Teamspace$projectsArgs<ExtArgs>;
    docs?: boolean | Prisma.Teamspace$docsArgs<ExtArgs>;
    meetings?: boolean | Prisma.Teamspace$meetingsArgs<ExtArgs>;
    _count?: boolean | Prisma.TeamspaceCountOutputTypeDefaultArgs<ExtArgs>;
};
export type TeamspaceIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type TeamspaceIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $TeamspacePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Teamspace";
    objects: {
        users: Prisma.$UserPayload<ExtArgs>[];
        userRoles: Prisma.$TeamspaceUsersRolePayload<ExtArgs>[];
        projects: Prisma.$ProjectPayload<ExtArgs>[];
        docs: Prisma.$DocPayload<ExtArgs>[];
        meetings: Prisma.$MeetingPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
    }, ExtArgs["result"]["teamspace"]>;
    composites: {};
};
export type TeamspaceGetPayload<S extends boolean | null | undefined | TeamspaceDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$TeamspacePayload, S>;
export type TeamspaceCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<TeamspaceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: TeamspaceCountAggregateInputType | true;
};
export interface TeamspaceDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Teamspace'];
        meta: {
            name: 'Teamspace';
        };
    };
    /**
     * Find zero or one Teamspace that matches the filter.
     * @param {TeamspaceFindUniqueArgs} args - Arguments to find a Teamspace
     * @example
     * // Get one Teamspace
     * const teamspace = await prisma.teamspace.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TeamspaceFindUniqueArgs>(args: Prisma.SelectSubset<T, TeamspaceFindUniqueArgs<ExtArgs>>): Prisma.Prisma__TeamspaceClient<runtime.Types.Result.GetResult<Prisma.$TeamspacePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Teamspace that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TeamspaceFindUniqueOrThrowArgs} args - Arguments to find a Teamspace
     * @example
     * // Get one Teamspace
     * const teamspace = await prisma.teamspace.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TeamspaceFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, TeamspaceFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__TeamspaceClient<runtime.Types.Result.GetResult<Prisma.$TeamspacePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Teamspace that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamspaceFindFirstArgs} args - Arguments to find a Teamspace
     * @example
     * // Get one Teamspace
     * const teamspace = await prisma.teamspace.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TeamspaceFindFirstArgs>(args?: Prisma.SelectSubset<T, TeamspaceFindFirstArgs<ExtArgs>>): Prisma.Prisma__TeamspaceClient<runtime.Types.Result.GetResult<Prisma.$TeamspacePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Teamspace that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamspaceFindFirstOrThrowArgs} args - Arguments to find a Teamspace
     * @example
     * // Get one Teamspace
     * const teamspace = await prisma.teamspace.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TeamspaceFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, TeamspaceFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__TeamspaceClient<runtime.Types.Result.GetResult<Prisma.$TeamspacePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Teamspaces that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamspaceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Teamspaces
     * const teamspaces = await prisma.teamspace.findMany()
     *
     * // Get first 10 Teamspaces
     * const teamspaces = await prisma.teamspace.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const teamspaceWithIdOnly = await prisma.teamspace.findMany({ select: { id: true } })
     *
     */
    findMany<T extends TeamspaceFindManyArgs>(args?: Prisma.SelectSubset<T, TeamspaceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeamspacePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Teamspace.
     * @param {TeamspaceCreateArgs} args - Arguments to create a Teamspace.
     * @example
     * // Create one Teamspace
     * const Teamspace = await prisma.teamspace.create({
     *   data: {
     *     // ... data to create a Teamspace
     *   }
     * })
     *
     */
    create<T extends TeamspaceCreateArgs>(args: Prisma.SelectSubset<T, TeamspaceCreateArgs<ExtArgs>>): Prisma.Prisma__TeamspaceClient<runtime.Types.Result.GetResult<Prisma.$TeamspacePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Teamspaces.
     * @param {TeamspaceCreateManyArgs} args - Arguments to create many Teamspaces.
     * @example
     * // Create many Teamspaces
     * const teamspace = await prisma.teamspace.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends TeamspaceCreateManyArgs>(args?: Prisma.SelectSubset<T, TeamspaceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Teamspaces and returns the data saved in the database.
     * @param {TeamspaceCreateManyAndReturnArgs} args - Arguments to create many Teamspaces.
     * @example
     * // Create many Teamspaces
     * const teamspace = await prisma.teamspace.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Teamspaces and only return the `id`
     * const teamspaceWithIdOnly = await prisma.teamspace.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends TeamspaceCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, TeamspaceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeamspacePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Teamspace.
     * @param {TeamspaceDeleteArgs} args - Arguments to delete one Teamspace.
     * @example
     * // Delete one Teamspace
     * const Teamspace = await prisma.teamspace.delete({
     *   where: {
     *     // ... filter to delete one Teamspace
     *   }
     * })
     *
     */
    delete<T extends TeamspaceDeleteArgs>(args: Prisma.SelectSubset<T, TeamspaceDeleteArgs<ExtArgs>>): Prisma.Prisma__TeamspaceClient<runtime.Types.Result.GetResult<Prisma.$TeamspacePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Teamspace.
     * @param {TeamspaceUpdateArgs} args - Arguments to update one Teamspace.
     * @example
     * // Update one Teamspace
     * const teamspace = await prisma.teamspace.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends TeamspaceUpdateArgs>(args: Prisma.SelectSubset<T, TeamspaceUpdateArgs<ExtArgs>>): Prisma.Prisma__TeamspaceClient<runtime.Types.Result.GetResult<Prisma.$TeamspacePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Teamspaces.
     * @param {TeamspaceDeleteManyArgs} args - Arguments to filter Teamspaces to delete.
     * @example
     * // Delete a few Teamspaces
     * const { count } = await prisma.teamspace.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends TeamspaceDeleteManyArgs>(args?: Prisma.SelectSubset<T, TeamspaceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Teamspaces.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamspaceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Teamspaces
     * const teamspace = await prisma.teamspace.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends TeamspaceUpdateManyArgs>(args: Prisma.SelectSubset<T, TeamspaceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Teamspaces and returns the data updated in the database.
     * @param {TeamspaceUpdateManyAndReturnArgs} args - Arguments to update many Teamspaces.
     * @example
     * // Update many Teamspaces
     * const teamspace = await prisma.teamspace.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Teamspaces and only return the `id`
     * const teamspaceWithIdOnly = await prisma.teamspace.updateManyAndReturn({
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
    updateManyAndReturn<T extends TeamspaceUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, TeamspaceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeamspacePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Teamspace.
     * @param {TeamspaceUpsertArgs} args - Arguments to update or create a Teamspace.
     * @example
     * // Update or create a Teamspace
     * const teamspace = await prisma.teamspace.upsert({
     *   create: {
     *     // ... data to create a Teamspace
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Teamspace we want to update
     *   }
     * })
     */
    upsert<T extends TeamspaceUpsertArgs>(args: Prisma.SelectSubset<T, TeamspaceUpsertArgs<ExtArgs>>): Prisma.Prisma__TeamspaceClient<runtime.Types.Result.GetResult<Prisma.$TeamspacePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Teamspaces.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamspaceCountArgs} args - Arguments to filter Teamspaces to count.
     * @example
     * // Count the number of Teamspaces
     * const count = await prisma.teamspace.count({
     *   where: {
     *     // ... the filter for the Teamspaces we want to count
     *   }
     * })
    **/
    count<T extends TeamspaceCountArgs>(args?: Prisma.Subset<T, TeamspaceCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], TeamspaceCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Teamspace.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamspaceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TeamspaceAggregateArgs>(args: Prisma.Subset<T, TeamspaceAggregateArgs>): Prisma.PrismaPromise<GetTeamspaceAggregateType<T>>;
    /**
     * Group by Teamspace.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamspaceGroupByArgs} args - Group by arguments.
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
    groupBy<T extends TeamspaceGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: TeamspaceGroupByArgs['orderBy'];
    } : {
        orderBy?: TeamspaceGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, TeamspaceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTeamspaceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Teamspace model
     */
    readonly fields: TeamspaceFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Teamspace.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__TeamspaceClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    users<T extends Prisma.Teamspace$usersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Teamspace$usersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    userRoles<T extends Prisma.Teamspace$userRolesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Teamspace$userRolesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeamspaceUsersRolePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    projects<T extends Prisma.Teamspace$projectsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Teamspace$projectsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    docs<T extends Prisma.Teamspace$docsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Teamspace$docsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DocPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    meetings<T extends Prisma.Teamspace$meetingsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Teamspace$meetingsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MeetingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the Teamspace model
 */
export interface TeamspaceFieldRefs {
    readonly id: Prisma.FieldRef<"Teamspace", 'Int'>;
    readonly name: Prisma.FieldRef<"Teamspace", 'String'>;
}
/**
 * Teamspace findUnique
 */
export type TeamspaceFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Teamspace to fetch.
     */
    where: Prisma.TeamspaceWhereUniqueInput;
};
/**
 * Teamspace findUniqueOrThrow
 */
export type TeamspaceFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Teamspace to fetch.
     */
    where: Prisma.TeamspaceWhereUniqueInput;
};
/**
 * Teamspace findFirst
 */
export type TeamspaceFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Teamspace to fetch.
     */
    where?: Prisma.TeamspaceWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Teamspaces to fetch.
     */
    orderBy?: Prisma.TeamspaceOrderByWithRelationInput | Prisma.TeamspaceOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Teamspaces.
     */
    cursor?: Prisma.TeamspaceWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Teamspaces from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Teamspaces.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Teamspaces.
     */
    distinct?: Prisma.TeamspaceScalarFieldEnum | Prisma.TeamspaceScalarFieldEnum[];
};
/**
 * Teamspace findFirstOrThrow
 */
export type TeamspaceFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Teamspace to fetch.
     */
    where?: Prisma.TeamspaceWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Teamspaces to fetch.
     */
    orderBy?: Prisma.TeamspaceOrderByWithRelationInput | Prisma.TeamspaceOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Teamspaces.
     */
    cursor?: Prisma.TeamspaceWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Teamspaces from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Teamspaces.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Teamspaces.
     */
    distinct?: Prisma.TeamspaceScalarFieldEnum | Prisma.TeamspaceScalarFieldEnum[];
};
/**
 * Teamspace findMany
 */
export type TeamspaceFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Teamspaces to fetch.
     */
    where?: Prisma.TeamspaceWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Teamspaces to fetch.
     */
    orderBy?: Prisma.TeamspaceOrderByWithRelationInput | Prisma.TeamspaceOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Teamspaces.
     */
    cursor?: Prisma.TeamspaceWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Teamspaces from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Teamspaces.
     */
    skip?: number;
    distinct?: Prisma.TeamspaceScalarFieldEnum | Prisma.TeamspaceScalarFieldEnum[];
};
/**
 * Teamspace create
 */
export type TeamspaceCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a Teamspace.
     */
    data: Prisma.XOR<Prisma.TeamspaceCreateInput, Prisma.TeamspaceUncheckedCreateInput>;
};
/**
 * Teamspace createMany
 */
export type TeamspaceCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Teamspaces.
     */
    data: Prisma.TeamspaceCreateManyInput | Prisma.TeamspaceCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Teamspace createManyAndReturn
 */
export type TeamspaceCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Teamspace
     */
    select?: Prisma.TeamspaceSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Teamspace
     */
    omit?: Prisma.TeamspaceOmit<ExtArgs> | null;
    /**
     * The data used to create many Teamspaces.
     */
    data: Prisma.TeamspaceCreateManyInput | Prisma.TeamspaceCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Teamspace update
 */
export type TeamspaceUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a Teamspace.
     */
    data: Prisma.XOR<Prisma.TeamspaceUpdateInput, Prisma.TeamspaceUncheckedUpdateInput>;
    /**
     * Choose, which Teamspace to update.
     */
    where: Prisma.TeamspaceWhereUniqueInput;
};
/**
 * Teamspace updateMany
 */
export type TeamspaceUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Teamspaces.
     */
    data: Prisma.XOR<Prisma.TeamspaceUpdateManyMutationInput, Prisma.TeamspaceUncheckedUpdateManyInput>;
    /**
     * Filter which Teamspaces to update
     */
    where?: Prisma.TeamspaceWhereInput;
    /**
     * Limit how many Teamspaces to update.
     */
    limit?: number;
};
/**
 * Teamspace updateManyAndReturn
 */
export type TeamspaceUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Teamspace
     */
    select?: Prisma.TeamspaceSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Teamspace
     */
    omit?: Prisma.TeamspaceOmit<ExtArgs> | null;
    /**
     * The data used to update Teamspaces.
     */
    data: Prisma.XOR<Prisma.TeamspaceUpdateManyMutationInput, Prisma.TeamspaceUncheckedUpdateManyInput>;
    /**
     * Filter which Teamspaces to update
     */
    where?: Prisma.TeamspaceWhereInput;
    /**
     * Limit how many Teamspaces to update.
     */
    limit?: number;
};
/**
 * Teamspace upsert
 */
export type TeamspaceUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the Teamspace to update in case it exists.
     */
    where: Prisma.TeamspaceWhereUniqueInput;
    /**
     * In case the Teamspace found by the `where` argument doesn't exist, create a new Teamspace with this data.
     */
    create: Prisma.XOR<Prisma.TeamspaceCreateInput, Prisma.TeamspaceUncheckedCreateInput>;
    /**
     * In case the Teamspace was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.TeamspaceUpdateInput, Prisma.TeamspaceUncheckedUpdateInput>;
};
/**
 * Teamspace delete
 */
export type TeamspaceDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which Teamspace to delete.
     */
    where: Prisma.TeamspaceWhereUniqueInput;
};
/**
 * Teamspace deleteMany
 */
export type TeamspaceDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Teamspaces to delete
     */
    where?: Prisma.TeamspaceWhereInput;
    /**
     * Limit how many Teamspaces to delete.
     */
    limit?: number;
};
/**
 * Teamspace.users
 */
export type Teamspace$usersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
/**
 * Teamspace.userRoles
 */
export type Teamspace$userRolesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Teamspace.projects
 */
export type Teamspace$projectsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Teamspace.docs
 */
export type Teamspace$docsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Teamspace.meetings
 */
export type Teamspace$meetingsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Teamspace without action
 */
export type TeamspaceDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=Teamspace.d.ts.map