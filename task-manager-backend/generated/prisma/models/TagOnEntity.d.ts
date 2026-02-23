import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model TagOnEntity
 *
 */
export type TagOnEntityModel = runtime.Types.Result.DefaultSelection<Prisma.$TagOnEntityPayload>;
export type AggregateTagOnEntity = {
    _count: TagOnEntityCountAggregateOutputType | null;
    _avg: TagOnEntityAvgAggregateOutputType | null;
    _sum: TagOnEntitySumAggregateOutputType | null;
    _min: TagOnEntityMinAggregateOutputType | null;
    _max: TagOnEntityMaxAggregateOutputType | null;
};
export type TagOnEntityAvgAggregateOutputType = {
    id: number | null;
    tagId: number | null;
    entityId: number | null;
    projectId: number | null;
    taskId: number | null;
    docId: number | null;
};
export type TagOnEntitySumAggregateOutputType = {
    id: number | null;
    tagId: number | null;
    entityId: number | null;
    projectId: number | null;
    taskId: number | null;
    docId: number | null;
};
export type TagOnEntityMinAggregateOutputType = {
    id: number | null;
    tagId: number | null;
    entityId: number | null;
    entityType: $Enums.EntityType | null;
    projectId: number | null;
    taskId: number | null;
    docId: number | null;
};
export type TagOnEntityMaxAggregateOutputType = {
    id: number | null;
    tagId: number | null;
    entityId: number | null;
    entityType: $Enums.EntityType | null;
    projectId: number | null;
    taskId: number | null;
    docId: number | null;
};
export type TagOnEntityCountAggregateOutputType = {
    id: number;
    tagId: number;
    entityId: number;
    entityType: number;
    projectId: number;
    taskId: number;
    docId: number;
    _all: number;
};
export type TagOnEntityAvgAggregateInputType = {
    id?: true;
    tagId?: true;
    entityId?: true;
    projectId?: true;
    taskId?: true;
    docId?: true;
};
export type TagOnEntitySumAggregateInputType = {
    id?: true;
    tagId?: true;
    entityId?: true;
    projectId?: true;
    taskId?: true;
    docId?: true;
};
export type TagOnEntityMinAggregateInputType = {
    id?: true;
    tagId?: true;
    entityId?: true;
    entityType?: true;
    projectId?: true;
    taskId?: true;
    docId?: true;
};
export type TagOnEntityMaxAggregateInputType = {
    id?: true;
    tagId?: true;
    entityId?: true;
    entityType?: true;
    projectId?: true;
    taskId?: true;
    docId?: true;
};
export type TagOnEntityCountAggregateInputType = {
    id?: true;
    tagId?: true;
    entityId?: true;
    entityType?: true;
    projectId?: true;
    taskId?: true;
    docId?: true;
    _all?: true;
};
export type TagOnEntityAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which TagOnEntity to aggregate.
     */
    where?: Prisma.TagOnEntityWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TagOnEntities to fetch.
     */
    orderBy?: Prisma.TagOnEntityOrderByWithRelationInput | Prisma.TagOnEntityOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.TagOnEntityWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TagOnEntities from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TagOnEntities.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned TagOnEntities
    **/
    _count?: true | TagOnEntityCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: TagOnEntityAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: TagOnEntitySumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: TagOnEntityMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: TagOnEntityMaxAggregateInputType;
};
export type GetTagOnEntityAggregateType<T extends TagOnEntityAggregateArgs> = {
    [P in keyof T & keyof AggregateTagOnEntity]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTagOnEntity[P]> : Prisma.GetScalarType<T[P], AggregateTagOnEntity[P]>;
};
export type TagOnEntityGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TagOnEntityWhereInput;
    orderBy?: Prisma.TagOnEntityOrderByWithAggregationInput | Prisma.TagOnEntityOrderByWithAggregationInput[];
    by: Prisma.TagOnEntityScalarFieldEnum[] | Prisma.TagOnEntityScalarFieldEnum;
    having?: Prisma.TagOnEntityScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: TagOnEntityCountAggregateInputType | true;
    _avg?: TagOnEntityAvgAggregateInputType;
    _sum?: TagOnEntitySumAggregateInputType;
    _min?: TagOnEntityMinAggregateInputType;
    _max?: TagOnEntityMaxAggregateInputType;
};
export type TagOnEntityGroupByOutputType = {
    id: number;
    tagId: number;
    entityId: number;
    entityType: $Enums.EntityType;
    projectId: number | null;
    taskId: number | null;
    docId: number | null;
    _count: TagOnEntityCountAggregateOutputType | null;
    _avg: TagOnEntityAvgAggregateOutputType | null;
    _sum: TagOnEntitySumAggregateOutputType | null;
    _min: TagOnEntityMinAggregateOutputType | null;
    _max: TagOnEntityMaxAggregateOutputType | null;
};
type GetTagOnEntityGroupByPayload<T extends TagOnEntityGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<TagOnEntityGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof TagOnEntityGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], TagOnEntityGroupByOutputType[P]> : Prisma.GetScalarType<T[P], TagOnEntityGroupByOutputType[P]>;
}>>;
export type TagOnEntityWhereInput = {
    AND?: Prisma.TagOnEntityWhereInput | Prisma.TagOnEntityWhereInput[];
    OR?: Prisma.TagOnEntityWhereInput[];
    NOT?: Prisma.TagOnEntityWhereInput | Prisma.TagOnEntityWhereInput[];
    id?: Prisma.IntFilter<"TagOnEntity"> | number;
    tagId?: Prisma.IntFilter<"TagOnEntity"> | number;
    entityId?: Prisma.IntFilter<"TagOnEntity"> | number;
    entityType?: Prisma.EnumEntityTypeFilter<"TagOnEntity"> | $Enums.EntityType;
    projectId?: Prisma.IntNullableFilter<"TagOnEntity"> | number | null;
    taskId?: Prisma.IntNullableFilter<"TagOnEntity"> | number | null;
    docId?: Prisma.IntNullableFilter<"TagOnEntity"> | number | null;
    tag?: Prisma.XOR<Prisma.TagScalarRelationFilter, Prisma.TagWhereInput>;
    project?: Prisma.XOR<Prisma.ProjectNullableScalarRelationFilter, Prisma.ProjectWhereInput> | null;
    task?: Prisma.XOR<Prisma.TaskNullableScalarRelationFilter, Prisma.TaskWhereInput> | null;
    doc?: Prisma.XOR<Prisma.DocNullableScalarRelationFilter, Prisma.DocWhereInput> | null;
};
export type TagOnEntityOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tagId?: Prisma.SortOrder;
    entityId?: Prisma.SortOrder;
    entityType?: Prisma.SortOrder;
    projectId?: Prisma.SortOrderInput | Prisma.SortOrder;
    taskId?: Prisma.SortOrderInput | Prisma.SortOrder;
    docId?: Prisma.SortOrderInput | Prisma.SortOrder;
    tag?: Prisma.TagOrderByWithRelationInput;
    project?: Prisma.ProjectOrderByWithRelationInput;
    task?: Prisma.TaskOrderByWithRelationInput;
    doc?: Prisma.DocOrderByWithRelationInput;
};
export type TagOnEntityWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    tagId_entityId_entityType?: Prisma.TagOnEntityTagIdEntityIdEntityTypeCompoundUniqueInput;
    AND?: Prisma.TagOnEntityWhereInput | Prisma.TagOnEntityWhereInput[];
    OR?: Prisma.TagOnEntityWhereInput[];
    NOT?: Prisma.TagOnEntityWhereInput | Prisma.TagOnEntityWhereInput[];
    tagId?: Prisma.IntFilter<"TagOnEntity"> | number;
    entityId?: Prisma.IntFilter<"TagOnEntity"> | number;
    entityType?: Prisma.EnumEntityTypeFilter<"TagOnEntity"> | $Enums.EntityType;
    projectId?: Prisma.IntNullableFilter<"TagOnEntity"> | number | null;
    taskId?: Prisma.IntNullableFilter<"TagOnEntity"> | number | null;
    docId?: Prisma.IntNullableFilter<"TagOnEntity"> | number | null;
    tag?: Prisma.XOR<Prisma.TagScalarRelationFilter, Prisma.TagWhereInput>;
    project?: Prisma.XOR<Prisma.ProjectNullableScalarRelationFilter, Prisma.ProjectWhereInput> | null;
    task?: Prisma.XOR<Prisma.TaskNullableScalarRelationFilter, Prisma.TaskWhereInput> | null;
    doc?: Prisma.XOR<Prisma.DocNullableScalarRelationFilter, Prisma.DocWhereInput> | null;
}, "id" | "tagId_entityId_entityType">;
export type TagOnEntityOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tagId?: Prisma.SortOrder;
    entityId?: Prisma.SortOrder;
    entityType?: Prisma.SortOrder;
    projectId?: Prisma.SortOrderInput | Prisma.SortOrder;
    taskId?: Prisma.SortOrderInput | Prisma.SortOrder;
    docId?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.TagOnEntityCountOrderByAggregateInput;
    _avg?: Prisma.TagOnEntityAvgOrderByAggregateInput;
    _max?: Prisma.TagOnEntityMaxOrderByAggregateInput;
    _min?: Prisma.TagOnEntityMinOrderByAggregateInput;
    _sum?: Prisma.TagOnEntitySumOrderByAggregateInput;
};
export type TagOnEntityScalarWhereWithAggregatesInput = {
    AND?: Prisma.TagOnEntityScalarWhereWithAggregatesInput | Prisma.TagOnEntityScalarWhereWithAggregatesInput[];
    OR?: Prisma.TagOnEntityScalarWhereWithAggregatesInput[];
    NOT?: Prisma.TagOnEntityScalarWhereWithAggregatesInput | Prisma.TagOnEntityScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"TagOnEntity"> | number;
    tagId?: Prisma.IntWithAggregatesFilter<"TagOnEntity"> | number;
    entityId?: Prisma.IntWithAggregatesFilter<"TagOnEntity"> | number;
    entityType?: Prisma.EnumEntityTypeWithAggregatesFilter<"TagOnEntity"> | $Enums.EntityType;
    projectId?: Prisma.IntNullableWithAggregatesFilter<"TagOnEntity"> | number | null;
    taskId?: Prisma.IntNullableWithAggregatesFilter<"TagOnEntity"> | number | null;
    docId?: Prisma.IntNullableWithAggregatesFilter<"TagOnEntity"> | number | null;
};
export type TagOnEntityCreateInput = {
    entityId: number;
    entityType: $Enums.EntityType;
    tag: Prisma.TagCreateNestedOneWithoutEntitiesInput;
    project?: Prisma.ProjectCreateNestedOneWithoutTagsInput;
    task?: Prisma.TaskCreateNestedOneWithoutTagsInput;
    doc?: Prisma.DocCreateNestedOneWithoutTagsInput;
};
export type TagOnEntityUncheckedCreateInput = {
    id?: number;
    tagId: number;
    entityId: number;
    entityType: $Enums.EntityType;
    projectId?: number | null;
    taskId?: number | null;
    docId?: number | null;
};
export type TagOnEntityUpdateInput = {
    entityId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityType?: Prisma.EnumEntityTypeFieldUpdateOperationsInput | $Enums.EntityType;
    tag?: Prisma.TagUpdateOneRequiredWithoutEntitiesNestedInput;
    project?: Prisma.ProjectUpdateOneWithoutTagsNestedInput;
    task?: Prisma.TaskUpdateOneWithoutTagsNestedInput;
    doc?: Prisma.DocUpdateOneWithoutTagsNestedInput;
};
export type TagOnEntityUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    tagId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityType?: Prisma.EnumEntityTypeFieldUpdateOperationsInput | $Enums.EntityType;
    projectId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    taskId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    docId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type TagOnEntityCreateManyInput = {
    id?: number;
    tagId: number;
    entityId: number;
    entityType: $Enums.EntityType;
    projectId?: number | null;
    taskId?: number | null;
    docId?: number | null;
};
export type TagOnEntityUpdateManyMutationInput = {
    entityId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityType?: Prisma.EnumEntityTypeFieldUpdateOperationsInput | $Enums.EntityType;
};
export type TagOnEntityUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    tagId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityType?: Prisma.EnumEntityTypeFieldUpdateOperationsInput | $Enums.EntityType;
    projectId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    taskId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    docId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type TagOnEntityListRelationFilter = {
    every?: Prisma.TagOnEntityWhereInput;
    some?: Prisma.TagOnEntityWhereInput;
    none?: Prisma.TagOnEntityWhereInput;
};
export type TagOnEntityOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type TagOnEntityTagIdEntityIdEntityTypeCompoundUniqueInput = {
    tagId: number;
    entityId: number;
    entityType: $Enums.EntityType;
};
export type TagOnEntityCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tagId?: Prisma.SortOrder;
    entityId?: Prisma.SortOrder;
    entityType?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    taskId?: Prisma.SortOrder;
    docId?: Prisma.SortOrder;
};
export type TagOnEntityAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tagId?: Prisma.SortOrder;
    entityId?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    taskId?: Prisma.SortOrder;
    docId?: Prisma.SortOrder;
};
export type TagOnEntityMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tagId?: Prisma.SortOrder;
    entityId?: Prisma.SortOrder;
    entityType?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    taskId?: Prisma.SortOrder;
    docId?: Prisma.SortOrder;
};
export type TagOnEntityMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tagId?: Prisma.SortOrder;
    entityId?: Prisma.SortOrder;
    entityType?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    taskId?: Prisma.SortOrder;
    docId?: Prisma.SortOrder;
};
export type TagOnEntitySumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tagId?: Prisma.SortOrder;
    entityId?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    taskId?: Prisma.SortOrder;
    docId?: Prisma.SortOrder;
};
export type TagOnEntityCreateNestedManyWithoutProjectInput = {
    create?: Prisma.XOR<Prisma.TagOnEntityCreateWithoutProjectInput, Prisma.TagOnEntityUncheckedCreateWithoutProjectInput> | Prisma.TagOnEntityCreateWithoutProjectInput[] | Prisma.TagOnEntityUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.TagOnEntityCreateOrConnectWithoutProjectInput | Prisma.TagOnEntityCreateOrConnectWithoutProjectInput[];
    createMany?: Prisma.TagOnEntityCreateManyProjectInputEnvelope;
    connect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
};
export type TagOnEntityUncheckedCreateNestedManyWithoutProjectInput = {
    create?: Prisma.XOR<Prisma.TagOnEntityCreateWithoutProjectInput, Prisma.TagOnEntityUncheckedCreateWithoutProjectInput> | Prisma.TagOnEntityCreateWithoutProjectInput[] | Prisma.TagOnEntityUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.TagOnEntityCreateOrConnectWithoutProjectInput | Prisma.TagOnEntityCreateOrConnectWithoutProjectInput[];
    createMany?: Prisma.TagOnEntityCreateManyProjectInputEnvelope;
    connect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
};
export type TagOnEntityUpdateManyWithoutProjectNestedInput = {
    create?: Prisma.XOR<Prisma.TagOnEntityCreateWithoutProjectInput, Prisma.TagOnEntityUncheckedCreateWithoutProjectInput> | Prisma.TagOnEntityCreateWithoutProjectInput[] | Prisma.TagOnEntityUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.TagOnEntityCreateOrConnectWithoutProjectInput | Prisma.TagOnEntityCreateOrConnectWithoutProjectInput[];
    upsert?: Prisma.TagOnEntityUpsertWithWhereUniqueWithoutProjectInput | Prisma.TagOnEntityUpsertWithWhereUniqueWithoutProjectInput[];
    createMany?: Prisma.TagOnEntityCreateManyProjectInputEnvelope;
    set?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    disconnect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    delete?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    connect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    update?: Prisma.TagOnEntityUpdateWithWhereUniqueWithoutProjectInput | Prisma.TagOnEntityUpdateWithWhereUniqueWithoutProjectInput[];
    updateMany?: Prisma.TagOnEntityUpdateManyWithWhereWithoutProjectInput | Prisma.TagOnEntityUpdateManyWithWhereWithoutProjectInput[];
    deleteMany?: Prisma.TagOnEntityScalarWhereInput | Prisma.TagOnEntityScalarWhereInput[];
};
export type TagOnEntityUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: Prisma.XOR<Prisma.TagOnEntityCreateWithoutProjectInput, Prisma.TagOnEntityUncheckedCreateWithoutProjectInput> | Prisma.TagOnEntityCreateWithoutProjectInput[] | Prisma.TagOnEntityUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.TagOnEntityCreateOrConnectWithoutProjectInput | Prisma.TagOnEntityCreateOrConnectWithoutProjectInput[];
    upsert?: Prisma.TagOnEntityUpsertWithWhereUniqueWithoutProjectInput | Prisma.TagOnEntityUpsertWithWhereUniqueWithoutProjectInput[];
    createMany?: Prisma.TagOnEntityCreateManyProjectInputEnvelope;
    set?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    disconnect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    delete?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    connect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    update?: Prisma.TagOnEntityUpdateWithWhereUniqueWithoutProjectInput | Prisma.TagOnEntityUpdateWithWhereUniqueWithoutProjectInput[];
    updateMany?: Prisma.TagOnEntityUpdateManyWithWhereWithoutProjectInput | Prisma.TagOnEntityUpdateManyWithWhereWithoutProjectInput[];
    deleteMany?: Prisma.TagOnEntityScalarWhereInput | Prisma.TagOnEntityScalarWhereInput[];
};
export type TagOnEntityCreateNestedManyWithoutTaskInput = {
    create?: Prisma.XOR<Prisma.TagOnEntityCreateWithoutTaskInput, Prisma.TagOnEntityUncheckedCreateWithoutTaskInput> | Prisma.TagOnEntityCreateWithoutTaskInput[] | Prisma.TagOnEntityUncheckedCreateWithoutTaskInput[];
    connectOrCreate?: Prisma.TagOnEntityCreateOrConnectWithoutTaskInput | Prisma.TagOnEntityCreateOrConnectWithoutTaskInput[];
    createMany?: Prisma.TagOnEntityCreateManyTaskInputEnvelope;
    connect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
};
export type TagOnEntityUncheckedCreateNestedManyWithoutTaskInput = {
    create?: Prisma.XOR<Prisma.TagOnEntityCreateWithoutTaskInput, Prisma.TagOnEntityUncheckedCreateWithoutTaskInput> | Prisma.TagOnEntityCreateWithoutTaskInput[] | Prisma.TagOnEntityUncheckedCreateWithoutTaskInput[];
    connectOrCreate?: Prisma.TagOnEntityCreateOrConnectWithoutTaskInput | Prisma.TagOnEntityCreateOrConnectWithoutTaskInput[];
    createMany?: Prisma.TagOnEntityCreateManyTaskInputEnvelope;
    connect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
};
export type TagOnEntityUpdateManyWithoutTaskNestedInput = {
    create?: Prisma.XOR<Prisma.TagOnEntityCreateWithoutTaskInput, Prisma.TagOnEntityUncheckedCreateWithoutTaskInput> | Prisma.TagOnEntityCreateWithoutTaskInput[] | Prisma.TagOnEntityUncheckedCreateWithoutTaskInput[];
    connectOrCreate?: Prisma.TagOnEntityCreateOrConnectWithoutTaskInput | Prisma.TagOnEntityCreateOrConnectWithoutTaskInput[];
    upsert?: Prisma.TagOnEntityUpsertWithWhereUniqueWithoutTaskInput | Prisma.TagOnEntityUpsertWithWhereUniqueWithoutTaskInput[];
    createMany?: Prisma.TagOnEntityCreateManyTaskInputEnvelope;
    set?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    disconnect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    delete?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    connect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    update?: Prisma.TagOnEntityUpdateWithWhereUniqueWithoutTaskInput | Prisma.TagOnEntityUpdateWithWhereUniqueWithoutTaskInput[];
    updateMany?: Prisma.TagOnEntityUpdateManyWithWhereWithoutTaskInput | Prisma.TagOnEntityUpdateManyWithWhereWithoutTaskInput[];
    deleteMany?: Prisma.TagOnEntityScalarWhereInput | Prisma.TagOnEntityScalarWhereInput[];
};
export type TagOnEntityUncheckedUpdateManyWithoutTaskNestedInput = {
    create?: Prisma.XOR<Prisma.TagOnEntityCreateWithoutTaskInput, Prisma.TagOnEntityUncheckedCreateWithoutTaskInput> | Prisma.TagOnEntityCreateWithoutTaskInput[] | Prisma.TagOnEntityUncheckedCreateWithoutTaskInput[];
    connectOrCreate?: Prisma.TagOnEntityCreateOrConnectWithoutTaskInput | Prisma.TagOnEntityCreateOrConnectWithoutTaskInput[];
    upsert?: Prisma.TagOnEntityUpsertWithWhereUniqueWithoutTaskInput | Prisma.TagOnEntityUpsertWithWhereUniqueWithoutTaskInput[];
    createMany?: Prisma.TagOnEntityCreateManyTaskInputEnvelope;
    set?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    disconnect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    delete?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    connect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    update?: Prisma.TagOnEntityUpdateWithWhereUniqueWithoutTaskInput | Prisma.TagOnEntityUpdateWithWhereUniqueWithoutTaskInput[];
    updateMany?: Prisma.TagOnEntityUpdateManyWithWhereWithoutTaskInput | Prisma.TagOnEntityUpdateManyWithWhereWithoutTaskInput[];
    deleteMany?: Prisma.TagOnEntityScalarWhereInput | Prisma.TagOnEntityScalarWhereInput[];
};
export type TagOnEntityCreateNestedManyWithoutDocInput = {
    create?: Prisma.XOR<Prisma.TagOnEntityCreateWithoutDocInput, Prisma.TagOnEntityUncheckedCreateWithoutDocInput> | Prisma.TagOnEntityCreateWithoutDocInput[] | Prisma.TagOnEntityUncheckedCreateWithoutDocInput[];
    connectOrCreate?: Prisma.TagOnEntityCreateOrConnectWithoutDocInput | Prisma.TagOnEntityCreateOrConnectWithoutDocInput[];
    createMany?: Prisma.TagOnEntityCreateManyDocInputEnvelope;
    connect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
};
export type TagOnEntityUncheckedCreateNestedManyWithoutDocInput = {
    create?: Prisma.XOR<Prisma.TagOnEntityCreateWithoutDocInput, Prisma.TagOnEntityUncheckedCreateWithoutDocInput> | Prisma.TagOnEntityCreateWithoutDocInput[] | Prisma.TagOnEntityUncheckedCreateWithoutDocInput[];
    connectOrCreate?: Prisma.TagOnEntityCreateOrConnectWithoutDocInput | Prisma.TagOnEntityCreateOrConnectWithoutDocInput[];
    createMany?: Prisma.TagOnEntityCreateManyDocInputEnvelope;
    connect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
};
export type TagOnEntityUpdateManyWithoutDocNestedInput = {
    create?: Prisma.XOR<Prisma.TagOnEntityCreateWithoutDocInput, Prisma.TagOnEntityUncheckedCreateWithoutDocInput> | Prisma.TagOnEntityCreateWithoutDocInput[] | Prisma.TagOnEntityUncheckedCreateWithoutDocInput[];
    connectOrCreate?: Prisma.TagOnEntityCreateOrConnectWithoutDocInput | Prisma.TagOnEntityCreateOrConnectWithoutDocInput[];
    upsert?: Prisma.TagOnEntityUpsertWithWhereUniqueWithoutDocInput | Prisma.TagOnEntityUpsertWithWhereUniqueWithoutDocInput[];
    createMany?: Prisma.TagOnEntityCreateManyDocInputEnvelope;
    set?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    disconnect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    delete?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    connect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    update?: Prisma.TagOnEntityUpdateWithWhereUniqueWithoutDocInput | Prisma.TagOnEntityUpdateWithWhereUniqueWithoutDocInput[];
    updateMany?: Prisma.TagOnEntityUpdateManyWithWhereWithoutDocInput | Prisma.TagOnEntityUpdateManyWithWhereWithoutDocInput[];
    deleteMany?: Prisma.TagOnEntityScalarWhereInput | Prisma.TagOnEntityScalarWhereInput[];
};
export type TagOnEntityUncheckedUpdateManyWithoutDocNestedInput = {
    create?: Prisma.XOR<Prisma.TagOnEntityCreateWithoutDocInput, Prisma.TagOnEntityUncheckedCreateWithoutDocInput> | Prisma.TagOnEntityCreateWithoutDocInput[] | Prisma.TagOnEntityUncheckedCreateWithoutDocInput[];
    connectOrCreate?: Prisma.TagOnEntityCreateOrConnectWithoutDocInput | Prisma.TagOnEntityCreateOrConnectWithoutDocInput[];
    upsert?: Prisma.TagOnEntityUpsertWithWhereUniqueWithoutDocInput | Prisma.TagOnEntityUpsertWithWhereUniqueWithoutDocInput[];
    createMany?: Prisma.TagOnEntityCreateManyDocInputEnvelope;
    set?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    disconnect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    delete?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    connect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    update?: Prisma.TagOnEntityUpdateWithWhereUniqueWithoutDocInput | Prisma.TagOnEntityUpdateWithWhereUniqueWithoutDocInput[];
    updateMany?: Prisma.TagOnEntityUpdateManyWithWhereWithoutDocInput | Prisma.TagOnEntityUpdateManyWithWhereWithoutDocInput[];
    deleteMany?: Prisma.TagOnEntityScalarWhereInput | Prisma.TagOnEntityScalarWhereInput[];
};
export type TagOnEntityCreateNestedManyWithoutTagInput = {
    create?: Prisma.XOR<Prisma.TagOnEntityCreateWithoutTagInput, Prisma.TagOnEntityUncheckedCreateWithoutTagInput> | Prisma.TagOnEntityCreateWithoutTagInput[] | Prisma.TagOnEntityUncheckedCreateWithoutTagInput[];
    connectOrCreate?: Prisma.TagOnEntityCreateOrConnectWithoutTagInput | Prisma.TagOnEntityCreateOrConnectWithoutTagInput[];
    createMany?: Prisma.TagOnEntityCreateManyTagInputEnvelope;
    connect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
};
export type TagOnEntityUncheckedCreateNestedManyWithoutTagInput = {
    create?: Prisma.XOR<Prisma.TagOnEntityCreateWithoutTagInput, Prisma.TagOnEntityUncheckedCreateWithoutTagInput> | Prisma.TagOnEntityCreateWithoutTagInput[] | Prisma.TagOnEntityUncheckedCreateWithoutTagInput[];
    connectOrCreate?: Prisma.TagOnEntityCreateOrConnectWithoutTagInput | Prisma.TagOnEntityCreateOrConnectWithoutTagInput[];
    createMany?: Prisma.TagOnEntityCreateManyTagInputEnvelope;
    connect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
};
export type TagOnEntityUpdateManyWithoutTagNestedInput = {
    create?: Prisma.XOR<Prisma.TagOnEntityCreateWithoutTagInput, Prisma.TagOnEntityUncheckedCreateWithoutTagInput> | Prisma.TagOnEntityCreateWithoutTagInput[] | Prisma.TagOnEntityUncheckedCreateWithoutTagInput[];
    connectOrCreate?: Prisma.TagOnEntityCreateOrConnectWithoutTagInput | Prisma.TagOnEntityCreateOrConnectWithoutTagInput[];
    upsert?: Prisma.TagOnEntityUpsertWithWhereUniqueWithoutTagInput | Prisma.TagOnEntityUpsertWithWhereUniqueWithoutTagInput[];
    createMany?: Prisma.TagOnEntityCreateManyTagInputEnvelope;
    set?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    disconnect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    delete?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    connect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    update?: Prisma.TagOnEntityUpdateWithWhereUniqueWithoutTagInput | Prisma.TagOnEntityUpdateWithWhereUniqueWithoutTagInput[];
    updateMany?: Prisma.TagOnEntityUpdateManyWithWhereWithoutTagInput | Prisma.TagOnEntityUpdateManyWithWhereWithoutTagInput[];
    deleteMany?: Prisma.TagOnEntityScalarWhereInput | Prisma.TagOnEntityScalarWhereInput[];
};
export type TagOnEntityUncheckedUpdateManyWithoutTagNestedInput = {
    create?: Prisma.XOR<Prisma.TagOnEntityCreateWithoutTagInput, Prisma.TagOnEntityUncheckedCreateWithoutTagInput> | Prisma.TagOnEntityCreateWithoutTagInput[] | Prisma.TagOnEntityUncheckedCreateWithoutTagInput[];
    connectOrCreate?: Prisma.TagOnEntityCreateOrConnectWithoutTagInput | Prisma.TagOnEntityCreateOrConnectWithoutTagInput[];
    upsert?: Prisma.TagOnEntityUpsertWithWhereUniqueWithoutTagInput | Prisma.TagOnEntityUpsertWithWhereUniqueWithoutTagInput[];
    createMany?: Prisma.TagOnEntityCreateManyTagInputEnvelope;
    set?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    disconnect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    delete?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    connect?: Prisma.TagOnEntityWhereUniqueInput | Prisma.TagOnEntityWhereUniqueInput[];
    update?: Prisma.TagOnEntityUpdateWithWhereUniqueWithoutTagInput | Prisma.TagOnEntityUpdateWithWhereUniqueWithoutTagInput[];
    updateMany?: Prisma.TagOnEntityUpdateManyWithWhereWithoutTagInput | Prisma.TagOnEntityUpdateManyWithWhereWithoutTagInput[];
    deleteMany?: Prisma.TagOnEntityScalarWhereInput | Prisma.TagOnEntityScalarWhereInput[];
};
export type EnumEntityTypeFieldUpdateOperationsInput = {
    set?: $Enums.EntityType;
};
export type TagOnEntityCreateWithoutProjectInput = {
    entityId: number;
    entityType: $Enums.EntityType;
    tag: Prisma.TagCreateNestedOneWithoutEntitiesInput;
    task?: Prisma.TaskCreateNestedOneWithoutTagsInput;
    doc?: Prisma.DocCreateNestedOneWithoutTagsInput;
};
export type TagOnEntityUncheckedCreateWithoutProjectInput = {
    id?: number;
    tagId: number;
    entityId: number;
    entityType: $Enums.EntityType;
    taskId?: number | null;
    docId?: number | null;
};
export type TagOnEntityCreateOrConnectWithoutProjectInput = {
    where: Prisma.TagOnEntityWhereUniqueInput;
    create: Prisma.XOR<Prisma.TagOnEntityCreateWithoutProjectInput, Prisma.TagOnEntityUncheckedCreateWithoutProjectInput>;
};
export type TagOnEntityCreateManyProjectInputEnvelope = {
    data: Prisma.TagOnEntityCreateManyProjectInput | Prisma.TagOnEntityCreateManyProjectInput[];
    skipDuplicates?: boolean;
};
export type TagOnEntityUpsertWithWhereUniqueWithoutProjectInput = {
    where: Prisma.TagOnEntityWhereUniqueInput;
    update: Prisma.XOR<Prisma.TagOnEntityUpdateWithoutProjectInput, Prisma.TagOnEntityUncheckedUpdateWithoutProjectInput>;
    create: Prisma.XOR<Prisma.TagOnEntityCreateWithoutProjectInput, Prisma.TagOnEntityUncheckedCreateWithoutProjectInput>;
};
export type TagOnEntityUpdateWithWhereUniqueWithoutProjectInput = {
    where: Prisma.TagOnEntityWhereUniqueInput;
    data: Prisma.XOR<Prisma.TagOnEntityUpdateWithoutProjectInput, Prisma.TagOnEntityUncheckedUpdateWithoutProjectInput>;
};
export type TagOnEntityUpdateManyWithWhereWithoutProjectInput = {
    where: Prisma.TagOnEntityScalarWhereInput;
    data: Prisma.XOR<Prisma.TagOnEntityUpdateManyMutationInput, Prisma.TagOnEntityUncheckedUpdateManyWithoutProjectInput>;
};
export type TagOnEntityScalarWhereInput = {
    AND?: Prisma.TagOnEntityScalarWhereInput | Prisma.TagOnEntityScalarWhereInput[];
    OR?: Prisma.TagOnEntityScalarWhereInput[];
    NOT?: Prisma.TagOnEntityScalarWhereInput | Prisma.TagOnEntityScalarWhereInput[];
    id?: Prisma.IntFilter<"TagOnEntity"> | number;
    tagId?: Prisma.IntFilter<"TagOnEntity"> | number;
    entityId?: Prisma.IntFilter<"TagOnEntity"> | number;
    entityType?: Prisma.EnumEntityTypeFilter<"TagOnEntity"> | $Enums.EntityType;
    projectId?: Prisma.IntNullableFilter<"TagOnEntity"> | number | null;
    taskId?: Prisma.IntNullableFilter<"TagOnEntity"> | number | null;
    docId?: Prisma.IntNullableFilter<"TagOnEntity"> | number | null;
};
export type TagOnEntityCreateWithoutTaskInput = {
    entityId: number;
    entityType: $Enums.EntityType;
    tag: Prisma.TagCreateNestedOneWithoutEntitiesInput;
    project?: Prisma.ProjectCreateNestedOneWithoutTagsInput;
    doc?: Prisma.DocCreateNestedOneWithoutTagsInput;
};
export type TagOnEntityUncheckedCreateWithoutTaskInput = {
    id?: number;
    tagId: number;
    entityId: number;
    entityType: $Enums.EntityType;
    projectId?: number | null;
    docId?: number | null;
};
export type TagOnEntityCreateOrConnectWithoutTaskInput = {
    where: Prisma.TagOnEntityWhereUniqueInput;
    create: Prisma.XOR<Prisma.TagOnEntityCreateWithoutTaskInput, Prisma.TagOnEntityUncheckedCreateWithoutTaskInput>;
};
export type TagOnEntityCreateManyTaskInputEnvelope = {
    data: Prisma.TagOnEntityCreateManyTaskInput | Prisma.TagOnEntityCreateManyTaskInput[];
    skipDuplicates?: boolean;
};
export type TagOnEntityUpsertWithWhereUniqueWithoutTaskInput = {
    where: Prisma.TagOnEntityWhereUniqueInput;
    update: Prisma.XOR<Prisma.TagOnEntityUpdateWithoutTaskInput, Prisma.TagOnEntityUncheckedUpdateWithoutTaskInput>;
    create: Prisma.XOR<Prisma.TagOnEntityCreateWithoutTaskInput, Prisma.TagOnEntityUncheckedCreateWithoutTaskInput>;
};
export type TagOnEntityUpdateWithWhereUniqueWithoutTaskInput = {
    where: Prisma.TagOnEntityWhereUniqueInput;
    data: Prisma.XOR<Prisma.TagOnEntityUpdateWithoutTaskInput, Prisma.TagOnEntityUncheckedUpdateWithoutTaskInput>;
};
export type TagOnEntityUpdateManyWithWhereWithoutTaskInput = {
    where: Prisma.TagOnEntityScalarWhereInput;
    data: Prisma.XOR<Prisma.TagOnEntityUpdateManyMutationInput, Prisma.TagOnEntityUncheckedUpdateManyWithoutTaskInput>;
};
export type TagOnEntityCreateWithoutDocInput = {
    entityId: number;
    entityType: $Enums.EntityType;
    tag: Prisma.TagCreateNestedOneWithoutEntitiesInput;
    project?: Prisma.ProjectCreateNestedOneWithoutTagsInput;
    task?: Prisma.TaskCreateNestedOneWithoutTagsInput;
};
export type TagOnEntityUncheckedCreateWithoutDocInput = {
    id?: number;
    tagId: number;
    entityId: number;
    entityType: $Enums.EntityType;
    projectId?: number | null;
    taskId?: number | null;
};
export type TagOnEntityCreateOrConnectWithoutDocInput = {
    where: Prisma.TagOnEntityWhereUniqueInput;
    create: Prisma.XOR<Prisma.TagOnEntityCreateWithoutDocInput, Prisma.TagOnEntityUncheckedCreateWithoutDocInput>;
};
export type TagOnEntityCreateManyDocInputEnvelope = {
    data: Prisma.TagOnEntityCreateManyDocInput | Prisma.TagOnEntityCreateManyDocInput[];
    skipDuplicates?: boolean;
};
export type TagOnEntityUpsertWithWhereUniqueWithoutDocInput = {
    where: Prisma.TagOnEntityWhereUniqueInput;
    update: Prisma.XOR<Prisma.TagOnEntityUpdateWithoutDocInput, Prisma.TagOnEntityUncheckedUpdateWithoutDocInput>;
    create: Prisma.XOR<Prisma.TagOnEntityCreateWithoutDocInput, Prisma.TagOnEntityUncheckedCreateWithoutDocInput>;
};
export type TagOnEntityUpdateWithWhereUniqueWithoutDocInput = {
    where: Prisma.TagOnEntityWhereUniqueInput;
    data: Prisma.XOR<Prisma.TagOnEntityUpdateWithoutDocInput, Prisma.TagOnEntityUncheckedUpdateWithoutDocInput>;
};
export type TagOnEntityUpdateManyWithWhereWithoutDocInput = {
    where: Prisma.TagOnEntityScalarWhereInput;
    data: Prisma.XOR<Prisma.TagOnEntityUpdateManyMutationInput, Prisma.TagOnEntityUncheckedUpdateManyWithoutDocInput>;
};
export type TagOnEntityCreateWithoutTagInput = {
    entityId: number;
    entityType: $Enums.EntityType;
    project?: Prisma.ProjectCreateNestedOneWithoutTagsInput;
    task?: Prisma.TaskCreateNestedOneWithoutTagsInput;
    doc?: Prisma.DocCreateNestedOneWithoutTagsInput;
};
export type TagOnEntityUncheckedCreateWithoutTagInput = {
    id?: number;
    entityId: number;
    entityType: $Enums.EntityType;
    projectId?: number | null;
    taskId?: number | null;
    docId?: number | null;
};
export type TagOnEntityCreateOrConnectWithoutTagInput = {
    where: Prisma.TagOnEntityWhereUniqueInput;
    create: Prisma.XOR<Prisma.TagOnEntityCreateWithoutTagInput, Prisma.TagOnEntityUncheckedCreateWithoutTagInput>;
};
export type TagOnEntityCreateManyTagInputEnvelope = {
    data: Prisma.TagOnEntityCreateManyTagInput | Prisma.TagOnEntityCreateManyTagInput[];
    skipDuplicates?: boolean;
};
export type TagOnEntityUpsertWithWhereUniqueWithoutTagInput = {
    where: Prisma.TagOnEntityWhereUniqueInput;
    update: Prisma.XOR<Prisma.TagOnEntityUpdateWithoutTagInput, Prisma.TagOnEntityUncheckedUpdateWithoutTagInput>;
    create: Prisma.XOR<Prisma.TagOnEntityCreateWithoutTagInput, Prisma.TagOnEntityUncheckedCreateWithoutTagInput>;
};
export type TagOnEntityUpdateWithWhereUniqueWithoutTagInput = {
    where: Prisma.TagOnEntityWhereUniqueInput;
    data: Prisma.XOR<Prisma.TagOnEntityUpdateWithoutTagInput, Prisma.TagOnEntityUncheckedUpdateWithoutTagInput>;
};
export type TagOnEntityUpdateManyWithWhereWithoutTagInput = {
    where: Prisma.TagOnEntityScalarWhereInput;
    data: Prisma.XOR<Prisma.TagOnEntityUpdateManyMutationInput, Prisma.TagOnEntityUncheckedUpdateManyWithoutTagInput>;
};
export type TagOnEntityCreateManyProjectInput = {
    id?: number;
    tagId: number;
    entityId: number;
    entityType: $Enums.EntityType;
    taskId?: number | null;
    docId?: number | null;
};
export type TagOnEntityUpdateWithoutProjectInput = {
    entityId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityType?: Prisma.EnumEntityTypeFieldUpdateOperationsInput | $Enums.EntityType;
    tag?: Prisma.TagUpdateOneRequiredWithoutEntitiesNestedInput;
    task?: Prisma.TaskUpdateOneWithoutTagsNestedInput;
    doc?: Prisma.DocUpdateOneWithoutTagsNestedInput;
};
export type TagOnEntityUncheckedUpdateWithoutProjectInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    tagId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityType?: Prisma.EnumEntityTypeFieldUpdateOperationsInput | $Enums.EntityType;
    taskId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    docId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type TagOnEntityUncheckedUpdateManyWithoutProjectInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    tagId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityType?: Prisma.EnumEntityTypeFieldUpdateOperationsInput | $Enums.EntityType;
    taskId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    docId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type TagOnEntityCreateManyTaskInput = {
    id?: number;
    tagId: number;
    entityId: number;
    entityType: $Enums.EntityType;
    projectId?: number | null;
    docId?: number | null;
};
export type TagOnEntityUpdateWithoutTaskInput = {
    entityId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityType?: Prisma.EnumEntityTypeFieldUpdateOperationsInput | $Enums.EntityType;
    tag?: Prisma.TagUpdateOneRequiredWithoutEntitiesNestedInput;
    project?: Prisma.ProjectUpdateOneWithoutTagsNestedInput;
    doc?: Prisma.DocUpdateOneWithoutTagsNestedInput;
};
export type TagOnEntityUncheckedUpdateWithoutTaskInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    tagId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityType?: Prisma.EnumEntityTypeFieldUpdateOperationsInput | $Enums.EntityType;
    projectId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    docId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type TagOnEntityUncheckedUpdateManyWithoutTaskInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    tagId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityType?: Prisma.EnumEntityTypeFieldUpdateOperationsInput | $Enums.EntityType;
    projectId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    docId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type TagOnEntityCreateManyDocInput = {
    id?: number;
    tagId: number;
    entityId: number;
    entityType: $Enums.EntityType;
    projectId?: number | null;
    taskId?: number | null;
};
export type TagOnEntityUpdateWithoutDocInput = {
    entityId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityType?: Prisma.EnumEntityTypeFieldUpdateOperationsInput | $Enums.EntityType;
    tag?: Prisma.TagUpdateOneRequiredWithoutEntitiesNestedInput;
    project?: Prisma.ProjectUpdateOneWithoutTagsNestedInput;
    task?: Prisma.TaskUpdateOneWithoutTagsNestedInput;
};
export type TagOnEntityUncheckedUpdateWithoutDocInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    tagId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityType?: Prisma.EnumEntityTypeFieldUpdateOperationsInput | $Enums.EntityType;
    projectId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    taskId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type TagOnEntityUncheckedUpdateManyWithoutDocInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    tagId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityType?: Prisma.EnumEntityTypeFieldUpdateOperationsInput | $Enums.EntityType;
    projectId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    taskId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type TagOnEntityCreateManyTagInput = {
    id?: number;
    entityId: number;
    entityType: $Enums.EntityType;
    projectId?: number | null;
    taskId?: number | null;
    docId?: number | null;
};
export type TagOnEntityUpdateWithoutTagInput = {
    entityId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityType?: Prisma.EnumEntityTypeFieldUpdateOperationsInput | $Enums.EntityType;
    project?: Prisma.ProjectUpdateOneWithoutTagsNestedInput;
    task?: Prisma.TaskUpdateOneWithoutTagsNestedInput;
    doc?: Prisma.DocUpdateOneWithoutTagsNestedInput;
};
export type TagOnEntityUncheckedUpdateWithoutTagInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    entityId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityType?: Prisma.EnumEntityTypeFieldUpdateOperationsInput | $Enums.EntityType;
    projectId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    taskId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    docId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type TagOnEntityUncheckedUpdateManyWithoutTagInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    entityId?: Prisma.IntFieldUpdateOperationsInput | number;
    entityType?: Prisma.EnumEntityTypeFieldUpdateOperationsInput | $Enums.EntityType;
    projectId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    taskId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    docId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type TagOnEntitySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tagId?: boolean;
    entityId?: boolean;
    entityType?: boolean;
    projectId?: boolean;
    taskId?: boolean;
    docId?: boolean;
    tag?: boolean | Prisma.TagDefaultArgs<ExtArgs>;
    project?: boolean | Prisma.TagOnEntity$projectArgs<ExtArgs>;
    task?: boolean | Prisma.TagOnEntity$taskArgs<ExtArgs>;
    doc?: boolean | Prisma.TagOnEntity$docArgs<ExtArgs>;
}, ExtArgs["result"]["tagOnEntity"]>;
export type TagOnEntitySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tagId?: boolean;
    entityId?: boolean;
    entityType?: boolean;
    projectId?: boolean;
    taskId?: boolean;
    docId?: boolean;
    tag?: boolean | Prisma.TagDefaultArgs<ExtArgs>;
    project?: boolean | Prisma.TagOnEntity$projectArgs<ExtArgs>;
    task?: boolean | Prisma.TagOnEntity$taskArgs<ExtArgs>;
    doc?: boolean | Prisma.TagOnEntity$docArgs<ExtArgs>;
}, ExtArgs["result"]["tagOnEntity"]>;
export type TagOnEntitySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tagId?: boolean;
    entityId?: boolean;
    entityType?: boolean;
    projectId?: boolean;
    taskId?: boolean;
    docId?: boolean;
    tag?: boolean | Prisma.TagDefaultArgs<ExtArgs>;
    project?: boolean | Prisma.TagOnEntity$projectArgs<ExtArgs>;
    task?: boolean | Prisma.TagOnEntity$taskArgs<ExtArgs>;
    doc?: boolean | Prisma.TagOnEntity$docArgs<ExtArgs>;
}, ExtArgs["result"]["tagOnEntity"]>;
export type TagOnEntitySelectScalar = {
    id?: boolean;
    tagId?: boolean;
    entityId?: boolean;
    entityType?: boolean;
    projectId?: boolean;
    taskId?: boolean;
    docId?: boolean;
};
export type TagOnEntityOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tagId" | "entityId" | "entityType" | "projectId" | "taskId" | "docId", ExtArgs["result"]["tagOnEntity"]>;
export type TagOnEntityInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tag?: boolean | Prisma.TagDefaultArgs<ExtArgs>;
    project?: boolean | Prisma.TagOnEntity$projectArgs<ExtArgs>;
    task?: boolean | Prisma.TagOnEntity$taskArgs<ExtArgs>;
    doc?: boolean | Prisma.TagOnEntity$docArgs<ExtArgs>;
};
export type TagOnEntityIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tag?: boolean | Prisma.TagDefaultArgs<ExtArgs>;
    project?: boolean | Prisma.TagOnEntity$projectArgs<ExtArgs>;
    task?: boolean | Prisma.TagOnEntity$taskArgs<ExtArgs>;
    doc?: boolean | Prisma.TagOnEntity$docArgs<ExtArgs>;
};
export type TagOnEntityIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tag?: boolean | Prisma.TagDefaultArgs<ExtArgs>;
    project?: boolean | Prisma.TagOnEntity$projectArgs<ExtArgs>;
    task?: boolean | Prisma.TagOnEntity$taskArgs<ExtArgs>;
    doc?: boolean | Prisma.TagOnEntity$docArgs<ExtArgs>;
};
export type $TagOnEntityPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "TagOnEntity";
    objects: {
        tag: Prisma.$TagPayload<ExtArgs>;
        project: Prisma.$ProjectPayload<ExtArgs> | null;
        task: Prisma.$TaskPayload<ExtArgs> | null;
        doc: Prisma.$DocPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        tagId: number;
        entityId: number;
        entityType: $Enums.EntityType;
        projectId: number | null;
        taskId: number | null;
        docId: number | null;
    }, ExtArgs["result"]["tagOnEntity"]>;
    composites: {};
};
export type TagOnEntityGetPayload<S extends boolean | null | undefined | TagOnEntityDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$TagOnEntityPayload, S>;
export type TagOnEntityCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<TagOnEntityFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: TagOnEntityCountAggregateInputType | true;
};
export interface TagOnEntityDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['TagOnEntity'];
        meta: {
            name: 'TagOnEntity';
        };
    };
    /**
     * Find zero or one TagOnEntity that matches the filter.
     * @param {TagOnEntityFindUniqueArgs} args - Arguments to find a TagOnEntity
     * @example
     * // Get one TagOnEntity
     * const tagOnEntity = await prisma.tagOnEntity.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TagOnEntityFindUniqueArgs>(args: Prisma.SelectSubset<T, TagOnEntityFindUniqueArgs<ExtArgs>>): Prisma.Prisma__TagOnEntityClient<runtime.Types.Result.GetResult<Prisma.$TagOnEntityPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one TagOnEntity that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TagOnEntityFindUniqueOrThrowArgs} args - Arguments to find a TagOnEntity
     * @example
     * // Get one TagOnEntity
     * const tagOnEntity = await prisma.tagOnEntity.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TagOnEntityFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, TagOnEntityFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__TagOnEntityClient<runtime.Types.Result.GetResult<Prisma.$TagOnEntityPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first TagOnEntity that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TagOnEntityFindFirstArgs} args - Arguments to find a TagOnEntity
     * @example
     * // Get one TagOnEntity
     * const tagOnEntity = await prisma.tagOnEntity.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TagOnEntityFindFirstArgs>(args?: Prisma.SelectSubset<T, TagOnEntityFindFirstArgs<ExtArgs>>): Prisma.Prisma__TagOnEntityClient<runtime.Types.Result.GetResult<Prisma.$TagOnEntityPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first TagOnEntity that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TagOnEntityFindFirstOrThrowArgs} args - Arguments to find a TagOnEntity
     * @example
     * // Get one TagOnEntity
     * const tagOnEntity = await prisma.tagOnEntity.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TagOnEntityFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, TagOnEntityFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__TagOnEntityClient<runtime.Types.Result.GetResult<Prisma.$TagOnEntityPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more TagOnEntities that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TagOnEntityFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TagOnEntities
     * const tagOnEntities = await prisma.tagOnEntity.findMany()
     *
     * // Get first 10 TagOnEntities
     * const tagOnEntities = await prisma.tagOnEntity.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const tagOnEntityWithIdOnly = await prisma.tagOnEntity.findMany({ select: { id: true } })
     *
     */
    findMany<T extends TagOnEntityFindManyArgs>(args?: Prisma.SelectSubset<T, TagOnEntityFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TagOnEntityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a TagOnEntity.
     * @param {TagOnEntityCreateArgs} args - Arguments to create a TagOnEntity.
     * @example
     * // Create one TagOnEntity
     * const TagOnEntity = await prisma.tagOnEntity.create({
     *   data: {
     *     // ... data to create a TagOnEntity
     *   }
     * })
     *
     */
    create<T extends TagOnEntityCreateArgs>(args: Prisma.SelectSubset<T, TagOnEntityCreateArgs<ExtArgs>>): Prisma.Prisma__TagOnEntityClient<runtime.Types.Result.GetResult<Prisma.$TagOnEntityPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many TagOnEntities.
     * @param {TagOnEntityCreateManyArgs} args - Arguments to create many TagOnEntities.
     * @example
     * // Create many TagOnEntities
     * const tagOnEntity = await prisma.tagOnEntity.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends TagOnEntityCreateManyArgs>(args?: Prisma.SelectSubset<T, TagOnEntityCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many TagOnEntities and returns the data saved in the database.
     * @param {TagOnEntityCreateManyAndReturnArgs} args - Arguments to create many TagOnEntities.
     * @example
     * // Create many TagOnEntities
     * const tagOnEntity = await prisma.tagOnEntity.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many TagOnEntities and only return the `id`
     * const tagOnEntityWithIdOnly = await prisma.tagOnEntity.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends TagOnEntityCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, TagOnEntityCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TagOnEntityPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a TagOnEntity.
     * @param {TagOnEntityDeleteArgs} args - Arguments to delete one TagOnEntity.
     * @example
     * // Delete one TagOnEntity
     * const TagOnEntity = await prisma.tagOnEntity.delete({
     *   where: {
     *     // ... filter to delete one TagOnEntity
     *   }
     * })
     *
     */
    delete<T extends TagOnEntityDeleteArgs>(args: Prisma.SelectSubset<T, TagOnEntityDeleteArgs<ExtArgs>>): Prisma.Prisma__TagOnEntityClient<runtime.Types.Result.GetResult<Prisma.$TagOnEntityPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one TagOnEntity.
     * @param {TagOnEntityUpdateArgs} args - Arguments to update one TagOnEntity.
     * @example
     * // Update one TagOnEntity
     * const tagOnEntity = await prisma.tagOnEntity.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends TagOnEntityUpdateArgs>(args: Prisma.SelectSubset<T, TagOnEntityUpdateArgs<ExtArgs>>): Prisma.Prisma__TagOnEntityClient<runtime.Types.Result.GetResult<Prisma.$TagOnEntityPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more TagOnEntities.
     * @param {TagOnEntityDeleteManyArgs} args - Arguments to filter TagOnEntities to delete.
     * @example
     * // Delete a few TagOnEntities
     * const { count } = await prisma.tagOnEntity.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends TagOnEntityDeleteManyArgs>(args?: Prisma.SelectSubset<T, TagOnEntityDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more TagOnEntities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TagOnEntityUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TagOnEntities
     * const tagOnEntity = await prisma.tagOnEntity.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends TagOnEntityUpdateManyArgs>(args: Prisma.SelectSubset<T, TagOnEntityUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more TagOnEntities and returns the data updated in the database.
     * @param {TagOnEntityUpdateManyAndReturnArgs} args - Arguments to update many TagOnEntities.
     * @example
     * // Update many TagOnEntities
     * const tagOnEntity = await prisma.tagOnEntity.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more TagOnEntities and only return the `id`
     * const tagOnEntityWithIdOnly = await prisma.tagOnEntity.updateManyAndReturn({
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
    updateManyAndReturn<T extends TagOnEntityUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, TagOnEntityUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TagOnEntityPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one TagOnEntity.
     * @param {TagOnEntityUpsertArgs} args - Arguments to update or create a TagOnEntity.
     * @example
     * // Update or create a TagOnEntity
     * const tagOnEntity = await prisma.tagOnEntity.upsert({
     *   create: {
     *     // ... data to create a TagOnEntity
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TagOnEntity we want to update
     *   }
     * })
     */
    upsert<T extends TagOnEntityUpsertArgs>(args: Prisma.SelectSubset<T, TagOnEntityUpsertArgs<ExtArgs>>): Prisma.Prisma__TagOnEntityClient<runtime.Types.Result.GetResult<Prisma.$TagOnEntityPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of TagOnEntities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TagOnEntityCountArgs} args - Arguments to filter TagOnEntities to count.
     * @example
     * // Count the number of TagOnEntities
     * const count = await prisma.tagOnEntity.count({
     *   where: {
     *     // ... the filter for the TagOnEntities we want to count
     *   }
     * })
    **/
    count<T extends TagOnEntityCountArgs>(args?: Prisma.Subset<T, TagOnEntityCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], TagOnEntityCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a TagOnEntity.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TagOnEntityAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TagOnEntityAggregateArgs>(args: Prisma.Subset<T, TagOnEntityAggregateArgs>): Prisma.PrismaPromise<GetTagOnEntityAggregateType<T>>;
    /**
     * Group by TagOnEntity.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TagOnEntityGroupByArgs} args - Group by arguments.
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
    groupBy<T extends TagOnEntityGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: TagOnEntityGroupByArgs['orderBy'];
    } : {
        orderBy?: TagOnEntityGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, TagOnEntityGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTagOnEntityGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the TagOnEntity model
     */
    readonly fields: TagOnEntityFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for TagOnEntity.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__TagOnEntityClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    tag<T extends Prisma.TagDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TagDefaultArgs<ExtArgs>>): Prisma.Prisma__TagClient<runtime.Types.Result.GetResult<Prisma.$TagPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    project<T extends Prisma.TagOnEntity$projectArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TagOnEntity$projectArgs<ExtArgs>>): Prisma.Prisma__ProjectClient<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    task<T extends Prisma.TagOnEntity$taskArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TagOnEntity$taskArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    doc<T extends Prisma.TagOnEntity$docArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TagOnEntity$docArgs<ExtArgs>>): Prisma.Prisma__DocClient<runtime.Types.Result.GetResult<Prisma.$DocPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the TagOnEntity model
 */
export interface TagOnEntityFieldRefs {
    readonly id: Prisma.FieldRef<"TagOnEntity", 'Int'>;
    readonly tagId: Prisma.FieldRef<"TagOnEntity", 'Int'>;
    readonly entityId: Prisma.FieldRef<"TagOnEntity", 'Int'>;
    readonly entityType: Prisma.FieldRef<"TagOnEntity", 'EntityType'>;
    readonly projectId: Prisma.FieldRef<"TagOnEntity", 'Int'>;
    readonly taskId: Prisma.FieldRef<"TagOnEntity", 'Int'>;
    readonly docId: Prisma.FieldRef<"TagOnEntity", 'Int'>;
}
/**
 * TagOnEntity findUnique
 */
export type TagOnEntityFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TagOnEntity
     */
    select?: Prisma.TagOnEntitySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TagOnEntity
     */
    omit?: Prisma.TagOnEntityOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TagOnEntityInclude<ExtArgs> | null;
    /**
     * Filter, which TagOnEntity to fetch.
     */
    where: Prisma.TagOnEntityWhereUniqueInput;
};
/**
 * TagOnEntity findUniqueOrThrow
 */
export type TagOnEntityFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TagOnEntity
     */
    select?: Prisma.TagOnEntitySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TagOnEntity
     */
    omit?: Prisma.TagOnEntityOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TagOnEntityInclude<ExtArgs> | null;
    /**
     * Filter, which TagOnEntity to fetch.
     */
    where: Prisma.TagOnEntityWhereUniqueInput;
};
/**
 * TagOnEntity findFirst
 */
export type TagOnEntityFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TagOnEntity
     */
    select?: Prisma.TagOnEntitySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TagOnEntity
     */
    omit?: Prisma.TagOnEntityOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TagOnEntityInclude<ExtArgs> | null;
    /**
     * Filter, which TagOnEntity to fetch.
     */
    where?: Prisma.TagOnEntityWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TagOnEntities to fetch.
     */
    orderBy?: Prisma.TagOnEntityOrderByWithRelationInput | Prisma.TagOnEntityOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for TagOnEntities.
     */
    cursor?: Prisma.TagOnEntityWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TagOnEntities from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TagOnEntities.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of TagOnEntities.
     */
    distinct?: Prisma.TagOnEntityScalarFieldEnum | Prisma.TagOnEntityScalarFieldEnum[];
};
/**
 * TagOnEntity findFirstOrThrow
 */
export type TagOnEntityFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TagOnEntity
     */
    select?: Prisma.TagOnEntitySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TagOnEntity
     */
    omit?: Prisma.TagOnEntityOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TagOnEntityInclude<ExtArgs> | null;
    /**
     * Filter, which TagOnEntity to fetch.
     */
    where?: Prisma.TagOnEntityWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TagOnEntities to fetch.
     */
    orderBy?: Prisma.TagOnEntityOrderByWithRelationInput | Prisma.TagOnEntityOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for TagOnEntities.
     */
    cursor?: Prisma.TagOnEntityWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TagOnEntities from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TagOnEntities.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of TagOnEntities.
     */
    distinct?: Prisma.TagOnEntityScalarFieldEnum | Prisma.TagOnEntityScalarFieldEnum[];
};
/**
 * TagOnEntity findMany
 */
export type TagOnEntityFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TagOnEntity
     */
    select?: Prisma.TagOnEntitySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TagOnEntity
     */
    omit?: Prisma.TagOnEntityOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TagOnEntityInclude<ExtArgs> | null;
    /**
     * Filter, which TagOnEntities to fetch.
     */
    where?: Prisma.TagOnEntityWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TagOnEntities to fetch.
     */
    orderBy?: Prisma.TagOnEntityOrderByWithRelationInput | Prisma.TagOnEntityOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing TagOnEntities.
     */
    cursor?: Prisma.TagOnEntityWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TagOnEntities from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TagOnEntities.
     */
    skip?: number;
    distinct?: Prisma.TagOnEntityScalarFieldEnum | Prisma.TagOnEntityScalarFieldEnum[];
};
/**
 * TagOnEntity create
 */
export type TagOnEntityCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TagOnEntity
     */
    select?: Prisma.TagOnEntitySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TagOnEntity
     */
    omit?: Prisma.TagOnEntityOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TagOnEntityInclude<ExtArgs> | null;
    /**
     * The data needed to create a TagOnEntity.
     */
    data: Prisma.XOR<Prisma.TagOnEntityCreateInput, Prisma.TagOnEntityUncheckedCreateInput>;
};
/**
 * TagOnEntity createMany
 */
export type TagOnEntityCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many TagOnEntities.
     */
    data: Prisma.TagOnEntityCreateManyInput | Prisma.TagOnEntityCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * TagOnEntity createManyAndReturn
 */
export type TagOnEntityCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TagOnEntity
     */
    select?: Prisma.TagOnEntitySelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the TagOnEntity
     */
    omit?: Prisma.TagOnEntityOmit<ExtArgs> | null;
    /**
     * The data used to create many TagOnEntities.
     */
    data: Prisma.TagOnEntityCreateManyInput | Prisma.TagOnEntityCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TagOnEntityIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * TagOnEntity update
 */
export type TagOnEntityUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TagOnEntity
     */
    select?: Prisma.TagOnEntitySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TagOnEntity
     */
    omit?: Prisma.TagOnEntityOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TagOnEntityInclude<ExtArgs> | null;
    /**
     * The data needed to update a TagOnEntity.
     */
    data: Prisma.XOR<Prisma.TagOnEntityUpdateInput, Prisma.TagOnEntityUncheckedUpdateInput>;
    /**
     * Choose, which TagOnEntity to update.
     */
    where: Prisma.TagOnEntityWhereUniqueInput;
};
/**
 * TagOnEntity updateMany
 */
export type TagOnEntityUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update TagOnEntities.
     */
    data: Prisma.XOR<Prisma.TagOnEntityUpdateManyMutationInput, Prisma.TagOnEntityUncheckedUpdateManyInput>;
    /**
     * Filter which TagOnEntities to update
     */
    where?: Prisma.TagOnEntityWhereInput;
    /**
     * Limit how many TagOnEntities to update.
     */
    limit?: number;
};
/**
 * TagOnEntity updateManyAndReturn
 */
export type TagOnEntityUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TagOnEntity
     */
    select?: Prisma.TagOnEntitySelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the TagOnEntity
     */
    omit?: Prisma.TagOnEntityOmit<ExtArgs> | null;
    /**
     * The data used to update TagOnEntities.
     */
    data: Prisma.XOR<Prisma.TagOnEntityUpdateManyMutationInput, Prisma.TagOnEntityUncheckedUpdateManyInput>;
    /**
     * Filter which TagOnEntities to update
     */
    where?: Prisma.TagOnEntityWhereInput;
    /**
     * Limit how many TagOnEntities to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TagOnEntityIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * TagOnEntity upsert
 */
export type TagOnEntityUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TagOnEntity
     */
    select?: Prisma.TagOnEntitySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TagOnEntity
     */
    omit?: Prisma.TagOnEntityOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TagOnEntityInclude<ExtArgs> | null;
    /**
     * The filter to search for the TagOnEntity to update in case it exists.
     */
    where: Prisma.TagOnEntityWhereUniqueInput;
    /**
     * In case the TagOnEntity found by the `where` argument doesn't exist, create a new TagOnEntity with this data.
     */
    create: Prisma.XOR<Prisma.TagOnEntityCreateInput, Prisma.TagOnEntityUncheckedCreateInput>;
    /**
     * In case the TagOnEntity was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.TagOnEntityUpdateInput, Prisma.TagOnEntityUncheckedUpdateInput>;
};
/**
 * TagOnEntity delete
 */
export type TagOnEntityDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TagOnEntity
     */
    select?: Prisma.TagOnEntitySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TagOnEntity
     */
    omit?: Prisma.TagOnEntityOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TagOnEntityInclude<ExtArgs> | null;
    /**
     * Filter which TagOnEntity to delete.
     */
    where: Prisma.TagOnEntityWhereUniqueInput;
};
/**
 * TagOnEntity deleteMany
 */
export type TagOnEntityDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which TagOnEntities to delete
     */
    where?: Prisma.TagOnEntityWhereInput;
    /**
     * Limit how many TagOnEntities to delete.
     */
    limit?: number;
};
/**
 * TagOnEntity.project
 */
export type TagOnEntity$projectArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * TagOnEntity.task
 */
export type TagOnEntity$taskArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * TagOnEntity.doc
 */
export type TagOnEntity$docArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * TagOnEntity without action
 */
export type TagOnEntityDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TagOnEntity
     */
    select?: Prisma.TagOnEntitySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TagOnEntity
     */
    omit?: Prisma.TagOnEntityOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TagOnEntityInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=TagOnEntity.d.ts.map