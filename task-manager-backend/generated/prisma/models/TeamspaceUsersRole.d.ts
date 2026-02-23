import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model TeamspaceUsersRole
 *
 */
export type TeamspaceUsersRoleModel = runtime.Types.Result.DefaultSelection<Prisma.$TeamspaceUsersRolePayload>;
export type AggregateTeamspaceUsersRole = {
    _count: TeamspaceUsersRoleCountAggregateOutputType | null;
    _avg: TeamspaceUsersRoleAvgAggregateOutputType | null;
    _sum: TeamspaceUsersRoleSumAggregateOutputType | null;
    _min: TeamspaceUsersRoleMinAggregateOutputType | null;
    _max: TeamspaceUsersRoleMaxAggregateOutputType | null;
};
export type TeamspaceUsersRoleAvgAggregateOutputType = {
    id: number | null;
    teamspaceId: number | null;
    userId: number | null;
};
export type TeamspaceUsersRoleSumAggregateOutputType = {
    id: number | null;
    teamspaceId: number | null;
    userId: number | null;
};
export type TeamspaceUsersRoleMinAggregateOutputType = {
    id: number | null;
    teamspaceId: number | null;
    userId: number | null;
    role: $Enums.UserRole | null;
};
export type TeamspaceUsersRoleMaxAggregateOutputType = {
    id: number | null;
    teamspaceId: number | null;
    userId: number | null;
    role: $Enums.UserRole | null;
};
export type TeamspaceUsersRoleCountAggregateOutputType = {
    id: number;
    teamspaceId: number;
    userId: number;
    role: number;
    _all: number;
};
export type TeamspaceUsersRoleAvgAggregateInputType = {
    id?: true;
    teamspaceId?: true;
    userId?: true;
};
export type TeamspaceUsersRoleSumAggregateInputType = {
    id?: true;
    teamspaceId?: true;
    userId?: true;
};
export type TeamspaceUsersRoleMinAggregateInputType = {
    id?: true;
    teamspaceId?: true;
    userId?: true;
    role?: true;
};
export type TeamspaceUsersRoleMaxAggregateInputType = {
    id?: true;
    teamspaceId?: true;
    userId?: true;
    role?: true;
};
export type TeamspaceUsersRoleCountAggregateInputType = {
    id?: true;
    teamspaceId?: true;
    userId?: true;
    role?: true;
    _all?: true;
};
export type TeamspaceUsersRoleAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which TeamspaceUsersRole to aggregate.
     */
    where?: Prisma.TeamspaceUsersRoleWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TeamspaceUsersRoles to fetch.
     */
    orderBy?: Prisma.TeamspaceUsersRoleOrderByWithRelationInput | Prisma.TeamspaceUsersRoleOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.TeamspaceUsersRoleWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TeamspaceUsersRoles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TeamspaceUsersRoles.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned TeamspaceUsersRoles
    **/
    _count?: true | TeamspaceUsersRoleCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: TeamspaceUsersRoleAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: TeamspaceUsersRoleSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: TeamspaceUsersRoleMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: TeamspaceUsersRoleMaxAggregateInputType;
};
export type GetTeamspaceUsersRoleAggregateType<T extends TeamspaceUsersRoleAggregateArgs> = {
    [P in keyof T & keyof AggregateTeamspaceUsersRole]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTeamspaceUsersRole[P]> : Prisma.GetScalarType<T[P], AggregateTeamspaceUsersRole[P]>;
};
export type TeamspaceUsersRoleGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TeamspaceUsersRoleWhereInput;
    orderBy?: Prisma.TeamspaceUsersRoleOrderByWithAggregationInput | Prisma.TeamspaceUsersRoleOrderByWithAggregationInput[];
    by: Prisma.TeamspaceUsersRoleScalarFieldEnum[] | Prisma.TeamspaceUsersRoleScalarFieldEnum;
    having?: Prisma.TeamspaceUsersRoleScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: TeamspaceUsersRoleCountAggregateInputType | true;
    _avg?: TeamspaceUsersRoleAvgAggregateInputType;
    _sum?: TeamspaceUsersRoleSumAggregateInputType;
    _min?: TeamspaceUsersRoleMinAggregateInputType;
    _max?: TeamspaceUsersRoleMaxAggregateInputType;
};
export type TeamspaceUsersRoleGroupByOutputType = {
    id: number;
    teamspaceId: number | null;
    userId: number | null;
    role: $Enums.UserRole;
    _count: TeamspaceUsersRoleCountAggregateOutputType | null;
    _avg: TeamspaceUsersRoleAvgAggregateOutputType | null;
    _sum: TeamspaceUsersRoleSumAggregateOutputType | null;
    _min: TeamspaceUsersRoleMinAggregateOutputType | null;
    _max: TeamspaceUsersRoleMaxAggregateOutputType | null;
};
type GetTeamspaceUsersRoleGroupByPayload<T extends TeamspaceUsersRoleGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<TeamspaceUsersRoleGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof TeamspaceUsersRoleGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], TeamspaceUsersRoleGroupByOutputType[P]> : Prisma.GetScalarType<T[P], TeamspaceUsersRoleGroupByOutputType[P]>;
}>>;
export type TeamspaceUsersRoleWhereInput = {
    AND?: Prisma.TeamspaceUsersRoleWhereInput | Prisma.TeamspaceUsersRoleWhereInput[];
    OR?: Prisma.TeamspaceUsersRoleWhereInput[];
    NOT?: Prisma.TeamspaceUsersRoleWhereInput | Prisma.TeamspaceUsersRoleWhereInput[];
    id?: Prisma.IntFilter<"TeamspaceUsersRole"> | number;
    teamspaceId?: Prisma.IntNullableFilter<"TeamspaceUsersRole"> | number | null;
    userId?: Prisma.IntNullableFilter<"TeamspaceUsersRole"> | number | null;
    role?: Prisma.EnumUserRoleFilter<"TeamspaceUsersRole"> | $Enums.UserRole;
    teamspace?: Prisma.XOR<Prisma.TeamspaceNullableScalarRelationFilter, Prisma.TeamspaceWhereInput> | null;
    user?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
};
export type TeamspaceUsersRoleOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    teamspaceId?: Prisma.SortOrderInput | Prisma.SortOrder;
    userId?: Prisma.SortOrderInput | Prisma.SortOrder;
    role?: Prisma.SortOrder;
    teamspace?: Prisma.TeamspaceOrderByWithRelationInput;
    user?: Prisma.UserOrderByWithRelationInput;
};
export type TeamspaceUsersRoleWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    teamspaceId_userId?: Prisma.TeamspaceUsersRoleTeamspaceIdUserIdCompoundUniqueInput;
    AND?: Prisma.TeamspaceUsersRoleWhereInput | Prisma.TeamspaceUsersRoleWhereInput[];
    OR?: Prisma.TeamspaceUsersRoleWhereInput[];
    NOT?: Prisma.TeamspaceUsersRoleWhereInput | Prisma.TeamspaceUsersRoleWhereInput[];
    teamspaceId?: Prisma.IntNullableFilter<"TeamspaceUsersRole"> | number | null;
    userId?: Prisma.IntNullableFilter<"TeamspaceUsersRole"> | number | null;
    role?: Prisma.EnumUserRoleFilter<"TeamspaceUsersRole"> | $Enums.UserRole;
    teamspace?: Prisma.XOR<Prisma.TeamspaceNullableScalarRelationFilter, Prisma.TeamspaceWhereInput> | null;
    user?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
}, "id" | "teamspaceId_userId">;
export type TeamspaceUsersRoleOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    teamspaceId?: Prisma.SortOrderInput | Prisma.SortOrder;
    userId?: Prisma.SortOrderInput | Prisma.SortOrder;
    role?: Prisma.SortOrder;
    _count?: Prisma.TeamspaceUsersRoleCountOrderByAggregateInput;
    _avg?: Prisma.TeamspaceUsersRoleAvgOrderByAggregateInput;
    _max?: Prisma.TeamspaceUsersRoleMaxOrderByAggregateInput;
    _min?: Prisma.TeamspaceUsersRoleMinOrderByAggregateInput;
    _sum?: Prisma.TeamspaceUsersRoleSumOrderByAggregateInput;
};
export type TeamspaceUsersRoleScalarWhereWithAggregatesInput = {
    AND?: Prisma.TeamspaceUsersRoleScalarWhereWithAggregatesInput | Prisma.TeamspaceUsersRoleScalarWhereWithAggregatesInput[];
    OR?: Prisma.TeamspaceUsersRoleScalarWhereWithAggregatesInput[];
    NOT?: Prisma.TeamspaceUsersRoleScalarWhereWithAggregatesInput | Prisma.TeamspaceUsersRoleScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"TeamspaceUsersRole"> | number;
    teamspaceId?: Prisma.IntNullableWithAggregatesFilter<"TeamspaceUsersRole"> | number | null;
    userId?: Prisma.IntNullableWithAggregatesFilter<"TeamspaceUsersRole"> | number | null;
    role?: Prisma.EnumUserRoleWithAggregatesFilter<"TeamspaceUsersRole"> | $Enums.UserRole;
};
export type TeamspaceUsersRoleCreateInput = {
    role: $Enums.UserRole;
    teamspace?: Prisma.TeamspaceCreateNestedOneWithoutUserRolesInput;
    user?: Prisma.UserCreateNestedOneWithoutTeamspaceRolesInput;
};
export type TeamspaceUsersRoleUncheckedCreateInput = {
    id?: number;
    teamspaceId?: number | null;
    userId?: number | null;
    role: $Enums.UserRole;
};
export type TeamspaceUsersRoleUpdateInput = {
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    teamspace?: Prisma.TeamspaceUpdateOneWithoutUserRolesNestedInput;
    user?: Prisma.UserUpdateOneWithoutTeamspaceRolesNestedInput;
};
export type TeamspaceUsersRoleUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    teamspaceId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    userId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
};
export type TeamspaceUsersRoleCreateManyInput = {
    id?: number;
    teamspaceId?: number | null;
    userId?: number | null;
    role: $Enums.UserRole;
};
export type TeamspaceUsersRoleUpdateManyMutationInput = {
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
};
export type TeamspaceUsersRoleUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    teamspaceId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    userId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
};
export type TeamspaceUsersRoleListRelationFilter = {
    every?: Prisma.TeamspaceUsersRoleWhereInput;
    some?: Prisma.TeamspaceUsersRoleWhereInput;
    none?: Prisma.TeamspaceUsersRoleWhereInput;
};
export type TeamspaceUsersRoleOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type TeamspaceUsersRoleTeamspaceIdUserIdCompoundUniqueInput = {
    teamspaceId: number;
    userId: number;
};
export type TeamspaceUsersRoleCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    teamspaceId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
};
export type TeamspaceUsersRoleAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    teamspaceId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
};
export type TeamspaceUsersRoleMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    teamspaceId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
};
export type TeamspaceUsersRoleMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    teamspaceId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
};
export type TeamspaceUsersRoleSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    teamspaceId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
};
export type TeamspaceUsersRoleCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.TeamspaceUsersRoleCreateWithoutUserInput, Prisma.TeamspaceUsersRoleUncheckedCreateWithoutUserInput> | Prisma.TeamspaceUsersRoleCreateWithoutUserInput[] | Prisma.TeamspaceUsersRoleUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.TeamspaceUsersRoleCreateOrConnectWithoutUserInput | Prisma.TeamspaceUsersRoleCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.TeamspaceUsersRoleCreateManyUserInputEnvelope;
    connect?: Prisma.TeamspaceUsersRoleWhereUniqueInput | Prisma.TeamspaceUsersRoleWhereUniqueInput[];
};
export type TeamspaceUsersRoleUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.TeamspaceUsersRoleCreateWithoutUserInput, Prisma.TeamspaceUsersRoleUncheckedCreateWithoutUserInput> | Prisma.TeamspaceUsersRoleCreateWithoutUserInput[] | Prisma.TeamspaceUsersRoleUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.TeamspaceUsersRoleCreateOrConnectWithoutUserInput | Prisma.TeamspaceUsersRoleCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.TeamspaceUsersRoleCreateManyUserInputEnvelope;
    connect?: Prisma.TeamspaceUsersRoleWhereUniqueInput | Prisma.TeamspaceUsersRoleWhereUniqueInput[];
};
export type TeamspaceUsersRoleUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.TeamspaceUsersRoleCreateWithoutUserInput, Prisma.TeamspaceUsersRoleUncheckedCreateWithoutUserInput> | Prisma.TeamspaceUsersRoleCreateWithoutUserInput[] | Prisma.TeamspaceUsersRoleUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.TeamspaceUsersRoleCreateOrConnectWithoutUserInput | Prisma.TeamspaceUsersRoleCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.TeamspaceUsersRoleUpsertWithWhereUniqueWithoutUserInput | Prisma.TeamspaceUsersRoleUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.TeamspaceUsersRoleCreateManyUserInputEnvelope;
    set?: Prisma.TeamspaceUsersRoleWhereUniqueInput | Prisma.TeamspaceUsersRoleWhereUniqueInput[];
    disconnect?: Prisma.TeamspaceUsersRoleWhereUniqueInput | Prisma.TeamspaceUsersRoleWhereUniqueInput[];
    delete?: Prisma.TeamspaceUsersRoleWhereUniqueInput | Prisma.TeamspaceUsersRoleWhereUniqueInput[];
    connect?: Prisma.TeamspaceUsersRoleWhereUniqueInput | Prisma.TeamspaceUsersRoleWhereUniqueInput[];
    update?: Prisma.TeamspaceUsersRoleUpdateWithWhereUniqueWithoutUserInput | Prisma.TeamspaceUsersRoleUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.TeamspaceUsersRoleUpdateManyWithWhereWithoutUserInput | Prisma.TeamspaceUsersRoleUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.TeamspaceUsersRoleScalarWhereInput | Prisma.TeamspaceUsersRoleScalarWhereInput[];
};
export type TeamspaceUsersRoleUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.TeamspaceUsersRoleCreateWithoutUserInput, Prisma.TeamspaceUsersRoleUncheckedCreateWithoutUserInput> | Prisma.TeamspaceUsersRoleCreateWithoutUserInput[] | Prisma.TeamspaceUsersRoleUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.TeamspaceUsersRoleCreateOrConnectWithoutUserInput | Prisma.TeamspaceUsersRoleCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.TeamspaceUsersRoleUpsertWithWhereUniqueWithoutUserInput | Prisma.TeamspaceUsersRoleUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.TeamspaceUsersRoleCreateManyUserInputEnvelope;
    set?: Prisma.TeamspaceUsersRoleWhereUniqueInput | Prisma.TeamspaceUsersRoleWhereUniqueInput[];
    disconnect?: Prisma.TeamspaceUsersRoleWhereUniqueInput | Prisma.TeamspaceUsersRoleWhereUniqueInput[];
    delete?: Prisma.TeamspaceUsersRoleWhereUniqueInput | Prisma.TeamspaceUsersRoleWhereUniqueInput[];
    connect?: Prisma.TeamspaceUsersRoleWhereUniqueInput | Prisma.TeamspaceUsersRoleWhereUniqueInput[];
    update?: Prisma.TeamspaceUsersRoleUpdateWithWhereUniqueWithoutUserInput | Prisma.TeamspaceUsersRoleUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.TeamspaceUsersRoleUpdateManyWithWhereWithoutUserInput | Prisma.TeamspaceUsersRoleUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.TeamspaceUsersRoleScalarWhereInput | Prisma.TeamspaceUsersRoleScalarWhereInput[];
};
export type TeamspaceUsersRoleCreateNestedManyWithoutTeamspaceInput = {
    create?: Prisma.XOR<Prisma.TeamspaceUsersRoleCreateWithoutTeamspaceInput, Prisma.TeamspaceUsersRoleUncheckedCreateWithoutTeamspaceInput> | Prisma.TeamspaceUsersRoleCreateWithoutTeamspaceInput[] | Prisma.TeamspaceUsersRoleUncheckedCreateWithoutTeamspaceInput[];
    connectOrCreate?: Prisma.TeamspaceUsersRoleCreateOrConnectWithoutTeamspaceInput | Prisma.TeamspaceUsersRoleCreateOrConnectWithoutTeamspaceInput[];
    createMany?: Prisma.TeamspaceUsersRoleCreateManyTeamspaceInputEnvelope;
    connect?: Prisma.TeamspaceUsersRoleWhereUniqueInput | Prisma.TeamspaceUsersRoleWhereUniqueInput[];
};
export type TeamspaceUsersRoleUncheckedCreateNestedManyWithoutTeamspaceInput = {
    create?: Prisma.XOR<Prisma.TeamspaceUsersRoleCreateWithoutTeamspaceInput, Prisma.TeamspaceUsersRoleUncheckedCreateWithoutTeamspaceInput> | Prisma.TeamspaceUsersRoleCreateWithoutTeamspaceInput[] | Prisma.TeamspaceUsersRoleUncheckedCreateWithoutTeamspaceInput[];
    connectOrCreate?: Prisma.TeamspaceUsersRoleCreateOrConnectWithoutTeamspaceInput | Prisma.TeamspaceUsersRoleCreateOrConnectWithoutTeamspaceInput[];
    createMany?: Prisma.TeamspaceUsersRoleCreateManyTeamspaceInputEnvelope;
    connect?: Prisma.TeamspaceUsersRoleWhereUniqueInput | Prisma.TeamspaceUsersRoleWhereUniqueInput[];
};
export type TeamspaceUsersRoleUpdateManyWithoutTeamspaceNestedInput = {
    create?: Prisma.XOR<Prisma.TeamspaceUsersRoleCreateWithoutTeamspaceInput, Prisma.TeamspaceUsersRoleUncheckedCreateWithoutTeamspaceInput> | Prisma.TeamspaceUsersRoleCreateWithoutTeamspaceInput[] | Prisma.TeamspaceUsersRoleUncheckedCreateWithoutTeamspaceInput[];
    connectOrCreate?: Prisma.TeamspaceUsersRoleCreateOrConnectWithoutTeamspaceInput | Prisma.TeamspaceUsersRoleCreateOrConnectWithoutTeamspaceInput[];
    upsert?: Prisma.TeamspaceUsersRoleUpsertWithWhereUniqueWithoutTeamspaceInput | Prisma.TeamspaceUsersRoleUpsertWithWhereUniqueWithoutTeamspaceInput[];
    createMany?: Prisma.TeamspaceUsersRoleCreateManyTeamspaceInputEnvelope;
    set?: Prisma.TeamspaceUsersRoleWhereUniqueInput | Prisma.TeamspaceUsersRoleWhereUniqueInput[];
    disconnect?: Prisma.TeamspaceUsersRoleWhereUniqueInput | Prisma.TeamspaceUsersRoleWhereUniqueInput[];
    delete?: Prisma.TeamspaceUsersRoleWhereUniqueInput | Prisma.TeamspaceUsersRoleWhereUniqueInput[];
    connect?: Prisma.TeamspaceUsersRoleWhereUniqueInput | Prisma.TeamspaceUsersRoleWhereUniqueInput[];
    update?: Prisma.TeamspaceUsersRoleUpdateWithWhereUniqueWithoutTeamspaceInput | Prisma.TeamspaceUsersRoleUpdateWithWhereUniqueWithoutTeamspaceInput[];
    updateMany?: Prisma.TeamspaceUsersRoleUpdateManyWithWhereWithoutTeamspaceInput | Prisma.TeamspaceUsersRoleUpdateManyWithWhereWithoutTeamspaceInput[];
    deleteMany?: Prisma.TeamspaceUsersRoleScalarWhereInput | Prisma.TeamspaceUsersRoleScalarWhereInput[];
};
export type TeamspaceUsersRoleUncheckedUpdateManyWithoutTeamspaceNestedInput = {
    create?: Prisma.XOR<Prisma.TeamspaceUsersRoleCreateWithoutTeamspaceInput, Prisma.TeamspaceUsersRoleUncheckedCreateWithoutTeamspaceInput> | Prisma.TeamspaceUsersRoleCreateWithoutTeamspaceInput[] | Prisma.TeamspaceUsersRoleUncheckedCreateWithoutTeamspaceInput[];
    connectOrCreate?: Prisma.TeamspaceUsersRoleCreateOrConnectWithoutTeamspaceInput | Prisma.TeamspaceUsersRoleCreateOrConnectWithoutTeamspaceInput[];
    upsert?: Prisma.TeamspaceUsersRoleUpsertWithWhereUniqueWithoutTeamspaceInput | Prisma.TeamspaceUsersRoleUpsertWithWhereUniqueWithoutTeamspaceInput[];
    createMany?: Prisma.TeamspaceUsersRoleCreateManyTeamspaceInputEnvelope;
    set?: Prisma.TeamspaceUsersRoleWhereUniqueInput | Prisma.TeamspaceUsersRoleWhereUniqueInput[];
    disconnect?: Prisma.TeamspaceUsersRoleWhereUniqueInput | Prisma.TeamspaceUsersRoleWhereUniqueInput[];
    delete?: Prisma.TeamspaceUsersRoleWhereUniqueInput | Prisma.TeamspaceUsersRoleWhereUniqueInput[];
    connect?: Prisma.TeamspaceUsersRoleWhereUniqueInput | Prisma.TeamspaceUsersRoleWhereUniqueInput[];
    update?: Prisma.TeamspaceUsersRoleUpdateWithWhereUniqueWithoutTeamspaceInput | Prisma.TeamspaceUsersRoleUpdateWithWhereUniqueWithoutTeamspaceInput[];
    updateMany?: Prisma.TeamspaceUsersRoleUpdateManyWithWhereWithoutTeamspaceInput | Prisma.TeamspaceUsersRoleUpdateManyWithWhereWithoutTeamspaceInput[];
    deleteMany?: Prisma.TeamspaceUsersRoleScalarWhereInput | Prisma.TeamspaceUsersRoleScalarWhereInput[];
};
export type EnumUserRoleFieldUpdateOperationsInput = {
    set?: $Enums.UserRole;
};
export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type TeamspaceUsersRoleCreateWithoutUserInput = {
    role: $Enums.UserRole;
    teamspace?: Prisma.TeamspaceCreateNestedOneWithoutUserRolesInput;
};
export type TeamspaceUsersRoleUncheckedCreateWithoutUserInput = {
    id?: number;
    teamspaceId?: number | null;
    role: $Enums.UserRole;
};
export type TeamspaceUsersRoleCreateOrConnectWithoutUserInput = {
    where: Prisma.TeamspaceUsersRoleWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeamspaceUsersRoleCreateWithoutUserInput, Prisma.TeamspaceUsersRoleUncheckedCreateWithoutUserInput>;
};
export type TeamspaceUsersRoleCreateManyUserInputEnvelope = {
    data: Prisma.TeamspaceUsersRoleCreateManyUserInput | Prisma.TeamspaceUsersRoleCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type TeamspaceUsersRoleUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.TeamspaceUsersRoleWhereUniqueInput;
    update: Prisma.XOR<Prisma.TeamspaceUsersRoleUpdateWithoutUserInput, Prisma.TeamspaceUsersRoleUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.TeamspaceUsersRoleCreateWithoutUserInput, Prisma.TeamspaceUsersRoleUncheckedCreateWithoutUserInput>;
};
export type TeamspaceUsersRoleUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.TeamspaceUsersRoleWhereUniqueInput;
    data: Prisma.XOR<Prisma.TeamspaceUsersRoleUpdateWithoutUserInput, Prisma.TeamspaceUsersRoleUncheckedUpdateWithoutUserInput>;
};
export type TeamspaceUsersRoleUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.TeamspaceUsersRoleScalarWhereInput;
    data: Prisma.XOR<Prisma.TeamspaceUsersRoleUpdateManyMutationInput, Prisma.TeamspaceUsersRoleUncheckedUpdateManyWithoutUserInput>;
};
export type TeamspaceUsersRoleScalarWhereInput = {
    AND?: Prisma.TeamspaceUsersRoleScalarWhereInput | Prisma.TeamspaceUsersRoleScalarWhereInput[];
    OR?: Prisma.TeamspaceUsersRoleScalarWhereInput[];
    NOT?: Prisma.TeamspaceUsersRoleScalarWhereInput | Prisma.TeamspaceUsersRoleScalarWhereInput[];
    id?: Prisma.IntFilter<"TeamspaceUsersRole"> | number;
    teamspaceId?: Prisma.IntNullableFilter<"TeamspaceUsersRole"> | number | null;
    userId?: Prisma.IntNullableFilter<"TeamspaceUsersRole"> | number | null;
    role?: Prisma.EnumUserRoleFilter<"TeamspaceUsersRole"> | $Enums.UserRole;
};
export type TeamspaceUsersRoleCreateWithoutTeamspaceInput = {
    role: $Enums.UserRole;
    user?: Prisma.UserCreateNestedOneWithoutTeamspaceRolesInput;
};
export type TeamspaceUsersRoleUncheckedCreateWithoutTeamspaceInput = {
    id?: number;
    userId?: number | null;
    role: $Enums.UserRole;
};
export type TeamspaceUsersRoleCreateOrConnectWithoutTeamspaceInput = {
    where: Prisma.TeamspaceUsersRoleWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeamspaceUsersRoleCreateWithoutTeamspaceInput, Prisma.TeamspaceUsersRoleUncheckedCreateWithoutTeamspaceInput>;
};
export type TeamspaceUsersRoleCreateManyTeamspaceInputEnvelope = {
    data: Prisma.TeamspaceUsersRoleCreateManyTeamspaceInput | Prisma.TeamspaceUsersRoleCreateManyTeamspaceInput[];
    skipDuplicates?: boolean;
};
export type TeamspaceUsersRoleUpsertWithWhereUniqueWithoutTeamspaceInput = {
    where: Prisma.TeamspaceUsersRoleWhereUniqueInput;
    update: Prisma.XOR<Prisma.TeamspaceUsersRoleUpdateWithoutTeamspaceInput, Prisma.TeamspaceUsersRoleUncheckedUpdateWithoutTeamspaceInput>;
    create: Prisma.XOR<Prisma.TeamspaceUsersRoleCreateWithoutTeamspaceInput, Prisma.TeamspaceUsersRoleUncheckedCreateWithoutTeamspaceInput>;
};
export type TeamspaceUsersRoleUpdateWithWhereUniqueWithoutTeamspaceInput = {
    where: Prisma.TeamspaceUsersRoleWhereUniqueInput;
    data: Prisma.XOR<Prisma.TeamspaceUsersRoleUpdateWithoutTeamspaceInput, Prisma.TeamspaceUsersRoleUncheckedUpdateWithoutTeamspaceInput>;
};
export type TeamspaceUsersRoleUpdateManyWithWhereWithoutTeamspaceInput = {
    where: Prisma.TeamspaceUsersRoleScalarWhereInput;
    data: Prisma.XOR<Prisma.TeamspaceUsersRoleUpdateManyMutationInput, Prisma.TeamspaceUsersRoleUncheckedUpdateManyWithoutTeamspaceInput>;
};
export type TeamspaceUsersRoleCreateManyUserInput = {
    id?: number;
    teamspaceId?: number | null;
    role: $Enums.UserRole;
};
export type TeamspaceUsersRoleUpdateWithoutUserInput = {
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    teamspace?: Prisma.TeamspaceUpdateOneWithoutUserRolesNestedInput;
};
export type TeamspaceUsersRoleUncheckedUpdateWithoutUserInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    teamspaceId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
};
export type TeamspaceUsersRoleUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    teamspaceId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
};
export type TeamspaceUsersRoleCreateManyTeamspaceInput = {
    id?: number;
    userId?: number | null;
    role: $Enums.UserRole;
};
export type TeamspaceUsersRoleUpdateWithoutTeamspaceInput = {
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
    user?: Prisma.UserUpdateOneWithoutTeamspaceRolesNestedInput;
};
export type TeamspaceUsersRoleUncheckedUpdateWithoutTeamspaceInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    userId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
};
export type TeamspaceUsersRoleUncheckedUpdateManyWithoutTeamspaceInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    userId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    role?: Prisma.EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole;
};
export type TeamspaceUsersRoleSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    teamspaceId?: boolean;
    userId?: boolean;
    role?: boolean;
    teamspace?: boolean | Prisma.TeamspaceUsersRole$teamspaceArgs<ExtArgs>;
    user?: boolean | Prisma.TeamspaceUsersRole$userArgs<ExtArgs>;
}, ExtArgs["result"]["teamspaceUsersRole"]>;
export type TeamspaceUsersRoleSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    teamspaceId?: boolean;
    userId?: boolean;
    role?: boolean;
    teamspace?: boolean | Prisma.TeamspaceUsersRole$teamspaceArgs<ExtArgs>;
    user?: boolean | Prisma.TeamspaceUsersRole$userArgs<ExtArgs>;
}, ExtArgs["result"]["teamspaceUsersRole"]>;
export type TeamspaceUsersRoleSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    teamspaceId?: boolean;
    userId?: boolean;
    role?: boolean;
    teamspace?: boolean | Prisma.TeamspaceUsersRole$teamspaceArgs<ExtArgs>;
    user?: boolean | Prisma.TeamspaceUsersRole$userArgs<ExtArgs>;
}, ExtArgs["result"]["teamspaceUsersRole"]>;
export type TeamspaceUsersRoleSelectScalar = {
    id?: boolean;
    teamspaceId?: boolean;
    userId?: boolean;
    role?: boolean;
};
export type TeamspaceUsersRoleOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "teamspaceId" | "userId" | "role", ExtArgs["result"]["teamspaceUsersRole"]>;
export type TeamspaceUsersRoleInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    teamspace?: boolean | Prisma.TeamspaceUsersRole$teamspaceArgs<ExtArgs>;
    user?: boolean | Prisma.TeamspaceUsersRole$userArgs<ExtArgs>;
};
export type TeamspaceUsersRoleIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    teamspace?: boolean | Prisma.TeamspaceUsersRole$teamspaceArgs<ExtArgs>;
    user?: boolean | Prisma.TeamspaceUsersRole$userArgs<ExtArgs>;
};
export type TeamspaceUsersRoleIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    teamspace?: boolean | Prisma.TeamspaceUsersRole$teamspaceArgs<ExtArgs>;
    user?: boolean | Prisma.TeamspaceUsersRole$userArgs<ExtArgs>;
};
export type $TeamspaceUsersRolePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "TeamspaceUsersRole";
    objects: {
        teamspace: Prisma.$TeamspacePayload<ExtArgs> | null;
        user: Prisma.$UserPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        teamspaceId: number | null;
        userId: number | null;
        role: $Enums.UserRole;
    }, ExtArgs["result"]["teamspaceUsersRole"]>;
    composites: {};
};
export type TeamspaceUsersRoleGetPayload<S extends boolean | null | undefined | TeamspaceUsersRoleDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$TeamspaceUsersRolePayload, S>;
export type TeamspaceUsersRoleCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<TeamspaceUsersRoleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: TeamspaceUsersRoleCountAggregateInputType | true;
};
export interface TeamspaceUsersRoleDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['TeamspaceUsersRole'];
        meta: {
            name: 'TeamspaceUsersRole';
        };
    };
    /**
     * Find zero or one TeamspaceUsersRole that matches the filter.
     * @param {TeamspaceUsersRoleFindUniqueArgs} args - Arguments to find a TeamspaceUsersRole
     * @example
     * // Get one TeamspaceUsersRole
     * const teamspaceUsersRole = await prisma.teamspaceUsersRole.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TeamspaceUsersRoleFindUniqueArgs>(args: Prisma.SelectSubset<T, TeamspaceUsersRoleFindUniqueArgs<ExtArgs>>): Prisma.Prisma__TeamspaceUsersRoleClient<runtime.Types.Result.GetResult<Prisma.$TeamspaceUsersRolePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one TeamspaceUsersRole that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TeamspaceUsersRoleFindUniqueOrThrowArgs} args - Arguments to find a TeamspaceUsersRole
     * @example
     * // Get one TeamspaceUsersRole
     * const teamspaceUsersRole = await prisma.teamspaceUsersRole.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TeamspaceUsersRoleFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, TeamspaceUsersRoleFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__TeamspaceUsersRoleClient<runtime.Types.Result.GetResult<Prisma.$TeamspaceUsersRolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first TeamspaceUsersRole that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamspaceUsersRoleFindFirstArgs} args - Arguments to find a TeamspaceUsersRole
     * @example
     * // Get one TeamspaceUsersRole
     * const teamspaceUsersRole = await prisma.teamspaceUsersRole.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TeamspaceUsersRoleFindFirstArgs>(args?: Prisma.SelectSubset<T, TeamspaceUsersRoleFindFirstArgs<ExtArgs>>): Prisma.Prisma__TeamspaceUsersRoleClient<runtime.Types.Result.GetResult<Prisma.$TeamspaceUsersRolePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first TeamspaceUsersRole that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamspaceUsersRoleFindFirstOrThrowArgs} args - Arguments to find a TeamspaceUsersRole
     * @example
     * // Get one TeamspaceUsersRole
     * const teamspaceUsersRole = await prisma.teamspaceUsersRole.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TeamspaceUsersRoleFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, TeamspaceUsersRoleFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__TeamspaceUsersRoleClient<runtime.Types.Result.GetResult<Prisma.$TeamspaceUsersRolePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more TeamspaceUsersRoles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamspaceUsersRoleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TeamspaceUsersRoles
     * const teamspaceUsersRoles = await prisma.teamspaceUsersRole.findMany()
     *
     * // Get first 10 TeamspaceUsersRoles
     * const teamspaceUsersRoles = await prisma.teamspaceUsersRole.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const teamspaceUsersRoleWithIdOnly = await prisma.teamspaceUsersRole.findMany({ select: { id: true } })
     *
     */
    findMany<T extends TeamspaceUsersRoleFindManyArgs>(args?: Prisma.SelectSubset<T, TeamspaceUsersRoleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeamspaceUsersRolePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a TeamspaceUsersRole.
     * @param {TeamspaceUsersRoleCreateArgs} args - Arguments to create a TeamspaceUsersRole.
     * @example
     * // Create one TeamspaceUsersRole
     * const TeamspaceUsersRole = await prisma.teamspaceUsersRole.create({
     *   data: {
     *     // ... data to create a TeamspaceUsersRole
     *   }
     * })
     *
     */
    create<T extends TeamspaceUsersRoleCreateArgs>(args: Prisma.SelectSubset<T, TeamspaceUsersRoleCreateArgs<ExtArgs>>): Prisma.Prisma__TeamspaceUsersRoleClient<runtime.Types.Result.GetResult<Prisma.$TeamspaceUsersRolePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many TeamspaceUsersRoles.
     * @param {TeamspaceUsersRoleCreateManyArgs} args - Arguments to create many TeamspaceUsersRoles.
     * @example
     * // Create many TeamspaceUsersRoles
     * const teamspaceUsersRole = await prisma.teamspaceUsersRole.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends TeamspaceUsersRoleCreateManyArgs>(args?: Prisma.SelectSubset<T, TeamspaceUsersRoleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many TeamspaceUsersRoles and returns the data saved in the database.
     * @param {TeamspaceUsersRoleCreateManyAndReturnArgs} args - Arguments to create many TeamspaceUsersRoles.
     * @example
     * // Create many TeamspaceUsersRoles
     * const teamspaceUsersRole = await prisma.teamspaceUsersRole.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many TeamspaceUsersRoles and only return the `id`
     * const teamspaceUsersRoleWithIdOnly = await prisma.teamspaceUsersRole.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends TeamspaceUsersRoleCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, TeamspaceUsersRoleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeamspaceUsersRolePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a TeamspaceUsersRole.
     * @param {TeamspaceUsersRoleDeleteArgs} args - Arguments to delete one TeamspaceUsersRole.
     * @example
     * // Delete one TeamspaceUsersRole
     * const TeamspaceUsersRole = await prisma.teamspaceUsersRole.delete({
     *   where: {
     *     // ... filter to delete one TeamspaceUsersRole
     *   }
     * })
     *
     */
    delete<T extends TeamspaceUsersRoleDeleteArgs>(args: Prisma.SelectSubset<T, TeamspaceUsersRoleDeleteArgs<ExtArgs>>): Prisma.Prisma__TeamspaceUsersRoleClient<runtime.Types.Result.GetResult<Prisma.$TeamspaceUsersRolePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one TeamspaceUsersRole.
     * @param {TeamspaceUsersRoleUpdateArgs} args - Arguments to update one TeamspaceUsersRole.
     * @example
     * // Update one TeamspaceUsersRole
     * const teamspaceUsersRole = await prisma.teamspaceUsersRole.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends TeamspaceUsersRoleUpdateArgs>(args: Prisma.SelectSubset<T, TeamspaceUsersRoleUpdateArgs<ExtArgs>>): Prisma.Prisma__TeamspaceUsersRoleClient<runtime.Types.Result.GetResult<Prisma.$TeamspaceUsersRolePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more TeamspaceUsersRoles.
     * @param {TeamspaceUsersRoleDeleteManyArgs} args - Arguments to filter TeamspaceUsersRoles to delete.
     * @example
     * // Delete a few TeamspaceUsersRoles
     * const { count } = await prisma.teamspaceUsersRole.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends TeamspaceUsersRoleDeleteManyArgs>(args?: Prisma.SelectSubset<T, TeamspaceUsersRoleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more TeamspaceUsersRoles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamspaceUsersRoleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TeamspaceUsersRoles
     * const teamspaceUsersRole = await prisma.teamspaceUsersRole.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends TeamspaceUsersRoleUpdateManyArgs>(args: Prisma.SelectSubset<T, TeamspaceUsersRoleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more TeamspaceUsersRoles and returns the data updated in the database.
     * @param {TeamspaceUsersRoleUpdateManyAndReturnArgs} args - Arguments to update many TeamspaceUsersRoles.
     * @example
     * // Update many TeamspaceUsersRoles
     * const teamspaceUsersRole = await prisma.teamspaceUsersRole.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more TeamspaceUsersRoles and only return the `id`
     * const teamspaceUsersRoleWithIdOnly = await prisma.teamspaceUsersRole.updateManyAndReturn({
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
    updateManyAndReturn<T extends TeamspaceUsersRoleUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, TeamspaceUsersRoleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeamspaceUsersRolePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one TeamspaceUsersRole.
     * @param {TeamspaceUsersRoleUpsertArgs} args - Arguments to update or create a TeamspaceUsersRole.
     * @example
     * // Update or create a TeamspaceUsersRole
     * const teamspaceUsersRole = await prisma.teamspaceUsersRole.upsert({
     *   create: {
     *     // ... data to create a TeamspaceUsersRole
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TeamspaceUsersRole we want to update
     *   }
     * })
     */
    upsert<T extends TeamspaceUsersRoleUpsertArgs>(args: Prisma.SelectSubset<T, TeamspaceUsersRoleUpsertArgs<ExtArgs>>): Prisma.Prisma__TeamspaceUsersRoleClient<runtime.Types.Result.GetResult<Prisma.$TeamspaceUsersRolePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of TeamspaceUsersRoles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamspaceUsersRoleCountArgs} args - Arguments to filter TeamspaceUsersRoles to count.
     * @example
     * // Count the number of TeamspaceUsersRoles
     * const count = await prisma.teamspaceUsersRole.count({
     *   where: {
     *     // ... the filter for the TeamspaceUsersRoles we want to count
     *   }
     * })
    **/
    count<T extends TeamspaceUsersRoleCountArgs>(args?: Prisma.Subset<T, TeamspaceUsersRoleCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], TeamspaceUsersRoleCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a TeamspaceUsersRole.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamspaceUsersRoleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TeamspaceUsersRoleAggregateArgs>(args: Prisma.Subset<T, TeamspaceUsersRoleAggregateArgs>): Prisma.PrismaPromise<GetTeamspaceUsersRoleAggregateType<T>>;
    /**
     * Group by TeamspaceUsersRole.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamspaceUsersRoleGroupByArgs} args - Group by arguments.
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
    groupBy<T extends TeamspaceUsersRoleGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: TeamspaceUsersRoleGroupByArgs['orderBy'];
    } : {
        orderBy?: TeamspaceUsersRoleGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, TeamspaceUsersRoleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTeamspaceUsersRoleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the TeamspaceUsersRole model
     */
    readonly fields: TeamspaceUsersRoleFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for TeamspaceUsersRole.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__TeamspaceUsersRoleClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    teamspace<T extends Prisma.TeamspaceUsersRole$teamspaceArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TeamspaceUsersRole$teamspaceArgs<ExtArgs>>): Prisma.Prisma__TeamspaceClient<runtime.Types.Result.GetResult<Prisma.$TeamspacePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    user<T extends Prisma.TeamspaceUsersRole$userArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TeamspaceUsersRole$userArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the TeamspaceUsersRole model
 */
export interface TeamspaceUsersRoleFieldRefs {
    readonly id: Prisma.FieldRef<"TeamspaceUsersRole", 'Int'>;
    readonly teamspaceId: Prisma.FieldRef<"TeamspaceUsersRole", 'Int'>;
    readonly userId: Prisma.FieldRef<"TeamspaceUsersRole", 'Int'>;
    readonly role: Prisma.FieldRef<"TeamspaceUsersRole", 'UserRole'>;
}
/**
 * TeamspaceUsersRole findUnique
 */
export type TeamspaceUsersRoleFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which TeamspaceUsersRole to fetch.
     */
    where: Prisma.TeamspaceUsersRoleWhereUniqueInput;
};
/**
 * TeamspaceUsersRole findUniqueOrThrow
 */
export type TeamspaceUsersRoleFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which TeamspaceUsersRole to fetch.
     */
    where: Prisma.TeamspaceUsersRoleWhereUniqueInput;
};
/**
 * TeamspaceUsersRole findFirst
 */
export type TeamspaceUsersRoleFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which TeamspaceUsersRole to fetch.
     */
    where?: Prisma.TeamspaceUsersRoleWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TeamspaceUsersRoles to fetch.
     */
    orderBy?: Prisma.TeamspaceUsersRoleOrderByWithRelationInput | Prisma.TeamspaceUsersRoleOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for TeamspaceUsersRoles.
     */
    cursor?: Prisma.TeamspaceUsersRoleWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TeamspaceUsersRoles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TeamspaceUsersRoles.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of TeamspaceUsersRoles.
     */
    distinct?: Prisma.TeamspaceUsersRoleScalarFieldEnum | Prisma.TeamspaceUsersRoleScalarFieldEnum[];
};
/**
 * TeamspaceUsersRole findFirstOrThrow
 */
export type TeamspaceUsersRoleFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which TeamspaceUsersRole to fetch.
     */
    where?: Prisma.TeamspaceUsersRoleWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TeamspaceUsersRoles to fetch.
     */
    orderBy?: Prisma.TeamspaceUsersRoleOrderByWithRelationInput | Prisma.TeamspaceUsersRoleOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for TeamspaceUsersRoles.
     */
    cursor?: Prisma.TeamspaceUsersRoleWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TeamspaceUsersRoles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TeamspaceUsersRoles.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of TeamspaceUsersRoles.
     */
    distinct?: Prisma.TeamspaceUsersRoleScalarFieldEnum | Prisma.TeamspaceUsersRoleScalarFieldEnum[];
};
/**
 * TeamspaceUsersRole findMany
 */
export type TeamspaceUsersRoleFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which TeamspaceUsersRoles to fetch.
     */
    where?: Prisma.TeamspaceUsersRoleWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TeamspaceUsersRoles to fetch.
     */
    orderBy?: Prisma.TeamspaceUsersRoleOrderByWithRelationInput | Prisma.TeamspaceUsersRoleOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing TeamspaceUsersRoles.
     */
    cursor?: Prisma.TeamspaceUsersRoleWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TeamspaceUsersRoles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TeamspaceUsersRoles.
     */
    skip?: number;
    distinct?: Prisma.TeamspaceUsersRoleScalarFieldEnum | Prisma.TeamspaceUsersRoleScalarFieldEnum[];
};
/**
 * TeamspaceUsersRole create
 */
export type TeamspaceUsersRoleCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a TeamspaceUsersRole.
     */
    data: Prisma.XOR<Prisma.TeamspaceUsersRoleCreateInput, Prisma.TeamspaceUsersRoleUncheckedCreateInput>;
};
/**
 * TeamspaceUsersRole createMany
 */
export type TeamspaceUsersRoleCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many TeamspaceUsersRoles.
     */
    data: Prisma.TeamspaceUsersRoleCreateManyInput | Prisma.TeamspaceUsersRoleCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * TeamspaceUsersRole createManyAndReturn
 */
export type TeamspaceUsersRoleCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamspaceUsersRole
     */
    select?: Prisma.TeamspaceUsersRoleSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the TeamspaceUsersRole
     */
    omit?: Prisma.TeamspaceUsersRoleOmit<ExtArgs> | null;
    /**
     * The data used to create many TeamspaceUsersRoles.
     */
    data: Prisma.TeamspaceUsersRoleCreateManyInput | Prisma.TeamspaceUsersRoleCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TeamspaceUsersRoleIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * TeamspaceUsersRole update
 */
export type TeamspaceUsersRoleUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a TeamspaceUsersRole.
     */
    data: Prisma.XOR<Prisma.TeamspaceUsersRoleUpdateInput, Prisma.TeamspaceUsersRoleUncheckedUpdateInput>;
    /**
     * Choose, which TeamspaceUsersRole to update.
     */
    where: Prisma.TeamspaceUsersRoleWhereUniqueInput;
};
/**
 * TeamspaceUsersRole updateMany
 */
export type TeamspaceUsersRoleUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update TeamspaceUsersRoles.
     */
    data: Prisma.XOR<Prisma.TeamspaceUsersRoleUpdateManyMutationInput, Prisma.TeamspaceUsersRoleUncheckedUpdateManyInput>;
    /**
     * Filter which TeamspaceUsersRoles to update
     */
    where?: Prisma.TeamspaceUsersRoleWhereInput;
    /**
     * Limit how many TeamspaceUsersRoles to update.
     */
    limit?: number;
};
/**
 * TeamspaceUsersRole updateManyAndReturn
 */
export type TeamspaceUsersRoleUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamspaceUsersRole
     */
    select?: Prisma.TeamspaceUsersRoleSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the TeamspaceUsersRole
     */
    omit?: Prisma.TeamspaceUsersRoleOmit<ExtArgs> | null;
    /**
     * The data used to update TeamspaceUsersRoles.
     */
    data: Prisma.XOR<Prisma.TeamspaceUsersRoleUpdateManyMutationInput, Prisma.TeamspaceUsersRoleUncheckedUpdateManyInput>;
    /**
     * Filter which TeamspaceUsersRoles to update
     */
    where?: Prisma.TeamspaceUsersRoleWhereInput;
    /**
     * Limit how many TeamspaceUsersRoles to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TeamspaceUsersRoleIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * TeamspaceUsersRole upsert
 */
export type TeamspaceUsersRoleUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the TeamspaceUsersRole to update in case it exists.
     */
    where: Prisma.TeamspaceUsersRoleWhereUniqueInput;
    /**
     * In case the TeamspaceUsersRole found by the `where` argument doesn't exist, create a new TeamspaceUsersRole with this data.
     */
    create: Prisma.XOR<Prisma.TeamspaceUsersRoleCreateInput, Prisma.TeamspaceUsersRoleUncheckedCreateInput>;
    /**
     * In case the TeamspaceUsersRole was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.TeamspaceUsersRoleUpdateInput, Prisma.TeamspaceUsersRoleUncheckedUpdateInput>;
};
/**
 * TeamspaceUsersRole delete
 */
export type TeamspaceUsersRoleDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which TeamspaceUsersRole to delete.
     */
    where: Prisma.TeamspaceUsersRoleWhereUniqueInput;
};
/**
 * TeamspaceUsersRole deleteMany
 */
export type TeamspaceUsersRoleDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which TeamspaceUsersRoles to delete
     */
    where?: Prisma.TeamspaceUsersRoleWhereInput;
    /**
     * Limit how many TeamspaceUsersRoles to delete.
     */
    limit?: number;
};
/**
 * TeamspaceUsersRole.teamspace
 */
export type TeamspaceUsersRole$teamspaceArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * TeamspaceUsersRole.user
 */
export type TeamspaceUsersRole$userArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * TeamspaceUsersRole without action
 */
export type TeamspaceUsersRoleDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=TeamspaceUsersRole.d.ts.map