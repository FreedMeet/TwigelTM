import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model Doc
 *
 */
export type DocModel = runtime.Types.Result.DefaultSelection<Prisma.$DocPayload>;
export type AggregateDoc = {
    _count: DocCountAggregateOutputType | null;
    _avg: DocAvgAggregateOutputType | null;
    _sum: DocSumAggregateOutputType | null;
    _min: DocMinAggregateOutputType | null;
    _max: DocMaxAggregateOutputType | null;
};
export type DocAvgAggregateOutputType = {
    id: number | null;
    wordCount: number | null;
    readTime: number | null;
    authorId: number | null;
    teamspaceId: number | null;
};
export type DocSumAggregateOutputType = {
    id: number | null;
    wordCount: number | null;
    readTime: number | null;
    authorId: number | null;
    teamspaceId: number | null;
};
export type DocMinAggregateOutputType = {
    id: number | null;
    title: string | null;
    content: string | null;
    type: $Enums.DocType | null;
    status: $Enums.DocStatus | null;
    category: string | null;
    wordCount: number | null;
    readTime: number | null;
    authorId: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    teamspaceId: number | null;
};
export type DocMaxAggregateOutputType = {
    id: number | null;
    title: string | null;
    content: string | null;
    type: $Enums.DocType | null;
    status: $Enums.DocStatus | null;
    category: string | null;
    wordCount: number | null;
    readTime: number | null;
    authorId: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    teamspaceId: number | null;
};
export type DocCountAggregateOutputType = {
    id: number;
    title: number;
    content: number;
    type: number;
    status: number;
    category: number;
    wordCount: number;
    readTime: number;
    authorId: number;
    createdAt: number;
    updatedAt: number;
    teamspaceId: number;
    _all: number;
};
export type DocAvgAggregateInputType = {
    id?: true;
    wordCount?: true;
    readTime?: true;
    authorId?: true;
    teamspaceId?: true;
};
export type DocSumAggregateInputType = {
    id?: true;
    wordCount?: true;
    readTime?: true;
    authorId?: true;
    teamspaceId?: true;
};
export type DocMinAggregateInputType = {
    id?: true;
    title?: true;
    content?: true;
    type?: true;
    status?: true;
    category?: true;
    wordCount?: true;
    readTime?: true;
    authorId?: true;
    createdAt?: true;
    updatedAt?: true;
    teamspaceId?: true;
};
export type DocMaxAggregateInputType = {
    id?: true;
    title?: true;
    content?: true;
    type?: true;
    status?: true;
    category?: true;
    wordCount?: true;
    readTime?: true;
    authorId?: true;
    createdAt?: true;
    updatedAt?: true;
    teamspaceId?: true;
};
export type DocCountAggregateInputType = {
    id?: true;
    title?: true;
    content?: true;
    type?: true;
    status?: true;
    category?: true;
    wordCount?: true;
    readTime?: true;
    authorId?: true;
    createdAt?: true;
    updatedAt?: true;
    teamspaceId?: true;
    _all?: true;
};
export type DocAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Doc to aggregate.
     */
    where?: Prisma.DocWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Docs to fetch.
     */
    orderBy?: Prisma.DocOrderByWithRelationInput | Prisma.DocOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.DocWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Docs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Docs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Docs
    **/
    _count?: true | DocCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: DocAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: DocSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: DocMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: DocMaxAggregateInputType;
};
export type GetDocAggregateType<T extends DocAggregateArgs> = {
    [P in keyof T & keyof AggregateDoc]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateDoc[P]> : Prisma.GetScalarType<T[P], AggregateDoc[P]>;
};
export type DocGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DocWhereInput;
    orderBy?: Prisma.DocOrderByWithAggregationInput | Prisma.DocOrderByWithAggregationInput[];
    by: Prisma.DocScalarFieldEnum[] | Prisma.DocScalarFieldEnum;
    having?: Prisma.DocScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: DocCountAggregateInputType | true;
    _avg?: DocAvgAggregateInputType;
    _sum?: DocSumAggregateInputType;
    _min?: DocMinAggregateInputType;
    _max?: DocMaxAggregateInputType;
};
export type DocGroupByOutputType = {
    id: number;
    title: string;
    content: string;
    type: $Enums.DocType;
    status: $Enums.DocStatus;
    category: string | null;
    wordCount: number;
    readTime: number;
    authorId: number;
    createdAt: Date;
    updatedAt: Date;
    teamspaceId: number;
    _count: DocCountAggregateOutputType | null;
    _avg: DocAvgAggregateOutputType | null;
    _sum: DocSumAggregateOutputType | null;
    _min: DocMinAggregateOutputType | null;
    _max: DocMaxAggregateOutputType | null;
};
type GetDocGroupByPayload<T extends DocGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<DocGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof DocGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], DocGroupByOutputType[P]> : Prisma.GetScalarType<T[P], DocGroupByOutputType[P]>;
}>>;
export type DocWhereInput = {
    AND?: Prisma.DocWhereInput | Prisma.DocWhereInput[];
    OR?: Prisma.DocWhereInput[];
    NOT?: Prisma.DocWhereInput | Prisma.DocWhereInput[];
    id?: Prisma.IntFilter<"Doc"> | number;
    title?: Prisma.StringFilter<"Doc"> | string;
    content?: Prisma.StringFilter<"Doc"> | string;
    type?: Prisma.EnumDocTypeFilter<"Doc"> | $Enums.DocType;
    status?: Prisma.EnumDocStatusFilter<"Doc"> | $Enums.DocStatus;
    category?: Prisma.StringNullableFilter<"Doc"> | string | null;
    wordCount?: Prisma.IntFilter<"Doc"> | number;
    readTime?: Prisma.IntFilter<"Doc"> | number;
    authorId?: Prisma.IntFilter<"Doc"> | number;
    createdAt?: Prisma.DateTimeFilter<"Doc"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Doc"> | Date | string;
    teamspaceId?: Prisma.IntFilter<"Doc"> | number;
    author?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    comments?: Prisma.CommentListRelationFilter;
    attachments?: Prisma.AttachmentListRelationFilter;
    tags?: Prisma.TagOnEntityListRelationFilter;
    teamspace?: Prisma.XOR<Prisma.TeamspaceScalarRelationFilter, Prisma.TeamspaceWhereInput>;
};
export type DocOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    category?: Prisma.SortOrderInput | Prisma.SortOrder;
    wordCount?: Prisma.SortOrder;
    readTime?: Prisma.SortOrder;
    authorId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    teamspaceId?: Prisma.SortOrder;
    author?: Prisma.UserOrderByWithRelationInput;
    comments?: Prisma.CommentOrderByRelationAggregateInput;
    attachments?: Prisma.AttachmentOrderByRelationAggregateInput;
    tags?: Prisma.TagOnEntityOrderByRelationAggregateInput;
    teamspace?: Prisma.TeamspaceOrderByWithRelationInput;
};
export type DocWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.DocWhereInput | Prisma.DocWhereInput[];
    OR?: Prisma.DocWhereInput[];
    NOT?: Prisma.DocWhereInput | Prisma.DocWhereInput[];
    title?: Prisma.StringFilter<"Doc"> | string;
    content?: Prisma.StringFilter<"Doc"> | string;
    type?: Prisma.EnumDocTypeFilter<"Doc"> | $Enums.DocType;
    status?: Prisma.EnumDocStatusFilter<"Doc"> | $Enums.DocStatus;
    category?: Prisma.StringNullableFilter<"Doc"> | string | null;
    wordCount?: Prisma.IntFilter<"Doc"> | number;
    readTime?: Prisma.IntFilter<"Doc"> | number;
    authorId?: Prisma.IntFilter<"Doc"> | number;
    createdAt?: Prisma.DateTimeFilter<"Doc"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Doc"> | Date | string;
    teamspaceId?: Prisma.IntFilter<"Doc"> | number;
    author?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    comments?: Prisma.CommentListRelationFilter;
    attachments?: Prisma.AttachmentListRelationFilter;
    tags?: Prisma.TagOnEntityListRelationFilter;
    teamspace?: Prisma.XOR<Prisma.TeamspaceScalarRelationFilter, Prisma.TeamspaceWhereInput>;
}, "id">;
export type DocOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    category?: Prisma.SortOrderInput | Prisma.SortOrder;
    wordCount?: Prisma.SortOrder;
    readTime?: Prisma.SortOrder;
    authorId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    teamspaceId?: Prisma.SortOrder;
    _count?: Prisma.DocCountOrderByAggregateInput;
    _avg?: Prisma.DocAvgOrderByAggregateInput;
    _max?: Prisma.DocMaxOrderByAggregateInput;
    _min?: Prisma.DocMinOrderByAggregateInput;
    _sum?: Prisma.DocSumOrderByAggregateInput;
};
export type DocScalarWhereWithAggregatesInput = {
    AND?: Prisma.DocScalarWhereWithAggregatesInput | Prisma.DocScalarWhereWithAggregatesInput[];
    OR?: Prisma.DocScalarWhereWithAggregatesInput[];
    NOT?: Prisma.DocScalarWhereWithAggregatesInput | Prisma.DocScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Doc"> | number;
    title?: Prisma.StringWithAggregatesFilter<"Doc"> | string;
    content?: Prisma.StringWithAggregatesFilter<"Doc"> | string;
    type?: Prisma.EnumDocTypeWithAggregatesFilter<"Doc"> | $Enums.DocType;
    status?: Prisma.EnumDocStatusWithAggregatesFilter<"Doc"> | $Enums.DocStatus;
    category?: Prisma.StringNullableWithAggregatesFilter<"Doc"> | string | null;
    wordCount?: Prisma.IntWithAggregatesFilter<"Doc"> | number;
    readTime?: Prisma.IntWithAggregatesFilter<"Doc"> | number;
    authorId?: Prisma.IntWithAggregatesFilter<"Doc"> | number;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Doc"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Doc"> | Date | string;
    teamspaceId?: Prisma.IntWithAggregatesFilter<"Doc"> | number;
};
export type DocCreateInput = {
    title: string;
    content: string;
    type: $Enums.DocType;
    status?: $Enums.DocStatus;
    category?: string | null;
    wordCount?: number;
    readTime?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    author: Prisma.UserCreateNestedOneWithoutDocsInput;
    comments?: Prisma.CommentCreateNestedManyWithoutDocInput;
    attachments?: Prisma.AttachmentCreateNestedManyWithoutDocInput;
    tags?: Prisma.TagOnEntityCreateNestedManyWithoutDocInput;
    teamspace: Prisma.TeamspaceCreateNestedOneWithoutDocsInput;
};
export type DocUncheckedCreateInput = {
    id?: number;
    title: string;
    content: string;
    type: $Enums.DocType;
    status?: $Enums.DocStatus;
    category?: string | null;
    wordCount?: number;
    readTime?: number;
    authorId: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    teamspaceId: number;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutDocInput;
    attachments?: Prisma.AttachmentUncheckedCreateNestedManyWithoutDocInput;
    tags?: Prisma.TagOnEntityUncheckedCreateNestedManyWithoutDocInput;
};
export type DocUpdateInput = {
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumDocTypeFieldUpdateOperationsInput | $Enums.DocType;
    status?: Prisma.EnumDocStatusFieldUpdateOperationsInput | $Enums.DocStatus;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    wordCount?: Prisma.IntFieldUpdateOperationsInput | number;
    readTime?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    author?: Prisma.UserUpdateOneRequiredWithoutDocsNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutDocNestedInput;
    attachments?: Prisma.AttachmentUpdateManyWithoutDocNestedInput;
    tags?: Prisma.TagOnEntityUpdateManyWithoutDocNestedInput;
    teamspace?: Prisma.TeamspaceUpdateOneRequiredWithoutDocsNestedInput;
};
export type DocUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumDocTypeFieldUpdateOperationsInput | $Enums.DocType;
    status?: Prisma.EnumDocStatusFieldUpdateOperationsInput | $Enums.DocStatus;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    wordCount?: Prisma.IntFieldUpdateOperationsInput | number;
    readTime?: Prisma.IntFieldUpdateOperationsInput | number;
    authorId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    teamspaceId?: Prisma.IntFieldUpdateOperationsInput | number;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutDocNestedInput;
    attachments?: Prisma.AttachmentUncheckedUpdateManyWithoutDocNestedInput;
    tags?: Prisma.TagOnEntityUncheckedUpdateManyWithoutDocNestedInput;
};
export type DocCreateManyInput = {
    id?: number;
    title: string;
    content: string;
    type: $Enums.DocType;
    status?: $Enums.DocStatus;
    category?: string | null;
    wordCount?: number;
    readTime?: number;
    authorId: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    teamspaceId: number;
};
export type DocUpdateManyMutationInput = {
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumDocTypeFieldUpdateOperationsInput | $Enums.DocType;
    status?: Prisma.EnumDocStatusFieldUpdateOperationsInput | $Enums.DocStatus;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    wordCount?: Prisma.IntFieldUpdateOperationsInput | number;
    readTime?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DocUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumDocTypeFieldUpdateOperationsInput | $Enums.DocType;
    status?: Prisma.EnumDocStatusFieldUpdateOperationsInput | $Enums.DocStatus;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    wordCount?: Prisma.IntFieldUpdateOperationsInput | number;
    readTime?: Prisma.IntFieldUpdateOperationsInput | number;
    authorId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    teamspaceId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type DocListRelationFilter = {
    every?: Prisma.DocWhereInput;
    some?: Prisma.DocWhereInput;
    none?: Prisma.DocWhereInput;
};
export type DocOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type DocNullableScalarRelationFilter = {
    is?: Prisma.DocWhereInput | null;
    isNot?: Prisma.DocWhereInput | null;
};
export type DocCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    wordCount?: Prisma.SortOrder;
    readTime?: Prisma.SortOrder;
    authorId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    teamspaceId?: Prisma.SortOrder;
};
export type DocAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    wordCount?: Prisma.SortOrder;
    readTime?: Prisma.SortOrder;
    authorId?: Prisma.SortOrder;
    teamspaceId?: Prisma.SortOrder;
};
export type DocMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    wordCount?: Prisma.SortOrder;
    readTime?: Prisma.SortOrder;
    authorId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    teamspaceId?: Prisma.SortOrder;
};
export type DocMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    wordCount?: Prisma.SortOrder;
    readTime?: Prisma.SortOrder;
    authorId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    teamspaceId?: Prisma.SortOrder;
};
export type DocSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    wordCount?: Prisma.SortOrder;
    readTime?: Prisma.SortOrder;
    authorId?: Prisma.SortOrder;
    teamspaceId?: Prisma.SortOrder;
};
export type DocCreateNestedManyWithoutAuthorInput = {
    create?: Prisma.XOR<Prisma.DocCreateWithoutAuthorInput, Prisma.DocUncheckedCreateWithoutAuthorInput> | Prisma.DocCreateWithoutAuthorInput[] | Prisma.DocUncheckedCreateWithoutAuthorInput[];
    connectOrCreate?: Prisma.DocCreateOrConnectWithoutAuthorInput | Prisma.DocCreateOrConnectWithoutAuthorInput[];
    createMany?: Prisma.DocCreateManyAuthorInputEnvelope;
    connect?: Prisma.DocWhereUniqueInput | Prisma.DocWhereUniqueInput[];
};
export type DocUncheckedCreateNestedManyWithoutAuthorInput = {
    create?: Prisma.XOR<Prisma.DocCreateWithoutAuthorInput, Prisma.DocUncheckedCreateWithoutAuthorInput> | Prisma.DocCreateWithoutAuthorInput[] | Prisma.DocUncheckedCreateWithoutAuthorInput[];
    connectOrCreate?: Prisma.DocCreateOrConnectWithoutAuthorInput | Prisma.DocCreateOrConnectWithoutAuthorInput[];
    createMany?: Prisma.DocCreateManyAuthorInputEnvelope;
    connect?: Prisma.DocWhereUniqueInput | Prisma.DocWhereUniqueInput[];
};
export type DocUpdateManyWithoutAuthorNestedInput = {
    create?: Prisma.XOR<Prisma.DocCreateWithoutAuthorInput, Prisma.DocUncheckedCreateWithoutAuthorInput> | Prisma.DocCreateWithoutAuthorInput[] | Prisma.DocUncheckedCreateWithoutAuthorInput[];
    connectOrCreate?: Prisma.DocCreateOrConnectWithoutAuthorInput | Prisma.DocCreateOrConnectWithoutAuthorInput[];
    upsert?: Prisma.DocUpsertWithWhereUniqueWithoutAuthorInput | Prisma.DocUpsertWithWhereUniqueWithoutAuthorInput[];
    createMany?: Prisma.DocCreateManyAuthorInputEnvelope;
    set?: Prisma.DocWhereUniqueInput | Prisma.DocWhereUniqueInput[];
    disconnect?: Prisma.DocWhereUniqueInput | Prisma.DocWhereUniqueInput[];
    delete?: Prisma.DocWhereUniqueInput | Prisma.DocWhereUniqueInput[];
    connect?: Prisma.DocWhereUniqueInput | Prisma.DocWhereUniqueInput[];
    update?: Prisma.DocUpdateWithWhereUniqueWithoutAuthorInput | Prisma.DocUpdateWithWhereUniqueWithoutAuthorInput[];
    updateMany?: Prisma.DocUpdateManyWithWhereWithoutAuthorInput | Prisma.DocUpdateManyWithWhereWithoutAuthorInput[];
    deleteMany?: Prisma.DocScalarWhereInput | Prisma.DocScalarWhereInput[];
};
export type DocUncheckedUpdateManyWithoutAuthorNestedInput = {
    create?: Prisma.XOR<Prisma.DocCreateWithoutAuthorInput, Prisma.DocUncheckedCreateWithoutAuthorInput> | Prisma.DocCreateWithoutAuthorInput[] | Prisma.DocUncheckedCreateWithoutAuthorInput[];
    connectOrCreate?: Prisma.DocCreateOrConnectWithoutAuthorInput | Prisma.DocCreateOrConnectWithoutAuthorInput[];
    upsert?: Prisma.DocUpsertWithWhereUniqueWithoutAuthorInput | Prisma.DocUpsertWithWhereUniqueWithoutAuthorInput[];
    createMany?: Prisma.DocCreateManyAuthorInputEnvelope;
    set?: Prisma.DocWhereUniqueInput | Prisma.DocWhereUniqueInput[];
    disconnect?: Prisma.DocWhereUniqueInput | Prisma.DocWhereUniqueInput[];
    delete?: Prisma.DocWhereUniqueInput | Prisma.DocWhereUniqueInput[];
    connect?: Prisma.DocWhereUniqueInput | Prisma.DocWhereUniqueInput[];
    update?: Prisma.DocUpdateWithWhereUniqueWithoutAuthorInput | Prisma.DocUpdateWithWhereUniqueWithoutAuthorInput[];
    updateMany?: Prisma.DocUpdateManyWithWhereWithoutAuthorInput | Prisma.DocUpdateManyWithWhereWithoutAuthorInput[];
    deleteMany?: Prisma.DocScalarWhereInput | Prisma.DocScalarWhereInput[];
};
export type DocCreateNestedManyWithoutTeamspaceInput = {
    create?: Prisma.XOR<Prisma.DocCreateWithoutTeamspaceInput, Prisma.DocUncheckedCreateWithoutTeamspaceInput> | Prisma.DocCreateWithoutTeamspaceInput[] | Prisma.DocUncheckedCreateWithoutTeamspaceInput[];
    connectOrCreate?: Prisma.DocCreateOrConnectWithoutTeamspaceInput | Prisma.DocCreateOrConnectWithoutTeamspaceInput[];
    createMany?: Prisma.DocCreateManyTeamspaceInputEnvelope;
    connect?: Prisma.DocWhereUniqueInput | Prisma.DocWhereUniqueInput[];
};
export type DocUncheckedCreateNestedManyWithoutTeamspaceInput = {
    create?: Prisma.XOR<Prisma.DocCreateWithoutTeamspaceInput, Prisma.DocUncheckedCreateWithoutTeamspaceInput> | Prisma.DocCreateWithoutTeamspaceInput[] | Prisma.DocUncheckedCreateWithoutTeamspaceInput[];
    connectOrCreate?: Prisma.DocCreateOrConnectWithoutTeamspaceInput | Prisma.DocCreateOrConnectWithoutTeamspaceInput[];
    createMany?: Prisma.DocCreateManyTeamspaceInputEnvelope;
    connect?: Prisma.DocWhereUniqueInput | Prisma.DocWhereUniqueInput[];
};
export type DocUpdateManyWithoutTeamspaceNestedInput = {
    create?: Prisma.XOR<Prisma.DocCreateWithoutTeamspaceInput, Prisma.DocUncheckedCreateWithoutTeamspaceInput> | Prisma.DocCreateWithoutTeamspaceInput[] | Prisma.DocUncheckedCreateWithoutTeamspaceInput[];
    connectOrCreate?: Prisma.DocCreateOrConnectWithoutTeamspaceInput | Prisma.DocCreateOrConnectWithoutTeamspaceInput[];
    upsert?: Prisma.DocUpsertWithWhereUniqueWithoutTeamspaceInput | Prisma.DocUpsertWithWhereUniqueWithoutTeamspaceInput[];
    createMany?: Prisma.DocCreateManyTeamspaceInputEnvelope;
    set?: Prisma.DocWhereUniqueInput | Prisma.DocWhereUniqueInput[];
    disconnect?: Prisma.DocWhereUniqueInput | Prisma.DocWhereUniqueInput[];
    delete?: Prisma.DocWhereUniqueInput | Prisma.DocWhereUniqueInput[];
    connect?: Prisma.DocWhereUniqueInput | Prisma.DocWhereUniqueInput[];
    update?: Prisma.DocUpdateWithWhereUniqueWithoutTeamspaceInput | Prisma.DocUpdateWithWhereUniqueWithoutTeamspaceInput[];
    updateMany?: Prisma.DocUpdateManyWithWhereWithoutTeamspaceInput | Prisma.DocUpdateManyWithWhereWithoutTeamspaceInput[];
    deleteMany?: Prisma.DocScalarWhereInput | Prisma.DocScalarWhereInput[];
};
export type DocUncheckedUpdateManyWithoutTeamspaceNestedInput = {
    create?: Prisma.XOR<Prisma.DocCreateWithoutTeamspaceInput, Prisma.DocUncheckedCreateWithoutTeamspaceInput> | Prisma.DocCreateWithoutTeamspaceInput[] | Prisma.DocUncheckedCreateWithoutTeamspaceInput[];
    connectOrCreate?: Prisma.DocCreateOrConnectWithoutTeamspaceInput | Prisma.DocCreateOrConnectWithoutTeamspaceInput[];
    upsert?: Prisma.DocUpsertWithWhereUniqueWithoutTeamspaceInput | Prisma.DocUpsertWithWhereUniqueWithoutTeamspaceInput[];
    createMany?: Prisma.DocCreateManyTeamspaceInputEnvelope;
    set?: Prisma.DocWhereUniqueInput | Prisma.DocWhereUniqueInput[];
    disconnect?: Prisma.DocWhereUniqueInput | Prisma.DocWhereUniqueInput[];
    delete?: Prisma.DocWhereUniqueInput | Prisma.DocWhereUniqueInput[];
    connect?: Prisma.DocWhereUniqueInput | Prisma.DocWhereUniqueInput[];
    update?: Prisma.DocUpdateWithWhereUniqueWithoutTeamspaceInput | Prisma.DocUpdateWithWhereUniqueWithoutTeamspaceInput[];
    updateMany?: Prisma.DocUpdateManyWithWhereWithoutTeamspaceInput | Prisma.DocUpdateManyWithWhereWithoutTeamspaceInput[];
    deleteMany?: Prisma.DocScalarWhereInput | Prisma.DocScalarWhereInput[];
};
export type DocCreateNestedOneWithoutCommentsInput = {
    create?: Prisma.XOR<Prisma.DocCreateWithoutCommentsInput, Prisma.DocUncheckedCreateWithoutCommentsInput>;
    connectOrCreate?: Prisma.DocCreateOrConnectWithoutCommentsInput;
    connect?: Prisma.DocWhereUniqueInput;
};
export type DocUpdateOneWithoutCommentsNestedInput = {
    create?: Prisma.XOR<Prisma.DocCreateWithoutCommentsInput, Prisma.DocUncheckedCreateWithoutCommentsInput>;
    connectOrCreate?: Prisma.DocCreateOrConnectWithoutCommentsInput;
    upsert?: Prisma.DocUpsertWithoutCommentsInput;
    disconnect?: Prisma.DocWhereInput | boolean;
    delete?: Prisma.DocWhereInput | boolean;
    connect?: Prisma.DocWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.DocUpdateToOneWithWhereWithoutCommentsInput, Prisma.DocUpdateWithoutCommentsInput>, Prisma.DocUncheckedUpdateWithoutCommentsInput>;
};
export type DocCreateNestedOneWithoutAttachmentsInput = {
    create?: Prisma.XOR<Prisma.DocCreateWithoutAttachmentsInput, Prisma.DocUncheckedCreateWithoutAttachmentsInput>;
    connectOrCreate?: Prisma.DocCreateOrConnectWithoutAttachmentsInput;
    connect?: Prisma.DocWhereUniqueInput;
};
export type DocUpdateOneWithoutAttachmentsNestedInput = {
    create?: Prisma.XOR<Prisma.DocCreateWithoutAttachmentsInput, Prisma.DocUncheckedCreateWithoutAttachmentsInput>;
    connectOrCreate?: Prisma.DocCreateOrConnectWithoutAttachmentsInput;
    upsert?: Prisma.DocUpsertWithoutAttachmentsInput;
    disconnect?: Prisma.DocWhereInput | boolean;
    delete?: Prisma.DocWhereInput | boolean;
    connect?: Prisma.DocWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.DocUpdateToOneWithWhereWithoutAttachmentsInput, Prisma.DocUpdateWithoutAttachmentsInput>, Prisma.DocUncheckedUpdateWithoutAttachmentsInput>;
};
export type EnumDocTypeFieldUpdateOperationsInput = {
    set?: $Enums.DocType;
};
export type EnumDocStatusFieldUpdateOperationsInput = {
    set?: $Enums.DocStatus;
};
export type DocCreateNestedOneWithoutTagsInput = {
    create?: Prisma.XOR<Prisma.DocCreateWithoutTagsInput, Prisma.DocUncheckedCreateWithoutTagsInput>;
    connectOrCreate?: Prisma.DocCreateOrConnectWithoutTagsInput;
    connect?: Prisma.DocWhereUniqueInput;
};
export type DocUpdateOneWithoutTagsNestedInput = {
    create?: Prisma.XOR<Prisma.DocCreateWithoutTagsInput, Prisma.DocUncheckedCreateWithoutTagsInput>;
    connectOrCreate?: Prisma.DocCreateOrConnectWithoutTagsInput;
    upsert?: Prisma.DocUpsertWithoutTagsInput;
    disconnect?: Prisma.DocWhereInput | boolean;
    delete?: Prisma.DocWhereInput | boolean;
    connect?: Prisma.DocWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.DocUpdateToOneWithWhereWithoutTagsInput, Prisma.DocUpdateWithoutTagsInput>, Prisma.DocUncheckedUpdateWithoutTagsInput>;
};
export type DocCreateWithoutAuthorInput = {
    title: string;
    content: string;
    type: $Enums.DocType;
    status?: $Enums.DocStatus;
    category?: string | null;
    wordCount?: number;
    readTime?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    comments?: Prisma.CommentCreateNestedManyWithoutDocInput;
    attachments?: Prisma.AttachmentCreateNestedManyWithoutDocInput;
    tags?: Prisma.TagOnEntityCreateNestedManyWithoutDocInput;
    teamspace: Prisma.TeamspaceCreateNestedOneWithoutDocsInput;
};
export type DocUncheckedCreateWithoutAuthorInput = {
    id?: number;
    title: string;
    content: string;
    type: $Enums.DocType;
    status?: $Enums.DocStatus;
    category?: string | null;
    wordCount?: number;
    readTime?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    teamspaceId: number;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutDocInput;
    attachments?: Prisma.AttachmentUncheckedCreateNestedManyWithoutDocInput;
    tags?: Prisma.TagOnEntityUncheckedCreateNestedManyWithoutDocInput;
};
export type DocCreateOrConnectWithoutAuthorInput = {
    where: Prisma.DocWhereUniqueInput;
    create: Prisma.XOR<Prisma.DocCreateWithoutAuthorInput, Prisma.DocUncheckedCreateWithoutAuthorInput>;
};
export type DocCreateManyAuthorInputEnvelope = {
    data: Prisma.DocCreateManyAuthorInput | Prisma.DocCreateManyAuthorInput[];
    skipDuplicates?: boolean;
};
export type DocUpsertWithWhereUniqueWithoutAuthorInput = {
    where: Prisma.DocWhereUniqueInput;
    update: Prisma.XOR<Prisma.DocUpdateWithoutAuthorInput, Prisma.DocUncheckedUpdateWithoutAuthorInput>;
    create: Prisma.XOR<Prisma.DocCreateWithoutAuthorInput, Prisma.DocUncheckedCreateWithoutAuthorInput>;
};
export type DocUpdateWithWhereUniqueWithoutAuthorInput = {
    where: Prisma.DocWhereUniqueInput;
    data: Prisma.XOR<Prisma.DocUpdateWithoutAuthorInput, Prisma.DocUncheckedUpdateWithoutAuthorInput>;
};
export type DocUpdateManyWithWhereWithoutAuthorInput = {
    where: Prisma.DocScalarWhereInput;
    data: Prisma.XOR<Prisma.DocUpdateManyMutationInput, Prisma.DocUncheckedUpdateManyWithoutAuthorInput>;
};
export type DocScalarWhereInput = {
    AND?: Prisma.DocScalarWhereInput | Prisma.DocScalarWhereInput[];
    OR?: Prisma.DocScalarWhereInput[];
    NOT?: Prisma.DocScalarWhereInput | Prisma.DocScalarWhereInput[];
    id?: Prisma.IntFilter<"Doc"> | number;
    title?: Prisma.StringFilter<"Doc"> | string;
    content?: Prisma.StringFilter<"Doc"> | string;
    type?: Prisma.EnumDocTypeFilter<"Doc"> | $Enums.DocType;
    status?: Prisma.EnumDocStatusFilter<"Doc"> | $Enums.DocStatus;
    category?: Prisma.StringNullableFilter<"Doc"> | string | null;
    wordCount?: Prisma.IntFilter<"Doc"> | number;
    readTime?: Prisma.IntFilter<"Doc"> | number;
    authorId?: Prisma.IntFilter<"Doc"> | number;
    createdAt?: Prisma.DateTimeFilter<"Doc"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Doc"> | Date | string;
    teamspaceId?: Prisma.IntFilter<"Doc"> | number;
};
export type DocCreateWithoutTeamspaceInput = {
    title: string;
    content: string;
    type: $Enums.DocType;
    status?: $Enums.DocStatus;
    category?: string | null;
    wordCount?: number;
    readTime?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    author: Prisma.UserCreateNestedOneWithoutDocsInput;
    comments?: Prisma.CommentCreateNestedManyWithoutDocInput;
    attachments?: Prisma.AttachmentCreateNestedManyWithoutDocInput;
    tags?: Prisma.TagOnEntityCreateNestedManyWithoutDocInput;
};
export type DocUncheckedCreateWithoutTeamspaceInput = {
    id?: number;
    title: string;
    content: string;
    type: $Enums.DocType;
    status?: $Enums.DocStatus;
    category?: string | null;
    wordCount?: number;
    readTime?: number;
    authorId: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutDocInput;
    attachments?: Prisma.AttachmentUncheckedCreateNestedManyWithoutDocInput;
    tags?: Prisma.TagOnEntityUncheckedCreateNestedManyWithoutDocInput;
};
export type DocCreateOrConnectWithoutTeamspaceInput = {
    where: Prisma.DocWhereUniqueInput;
    create: Prisma.XOR<Prisma.DocCreateWithoutTeamspaceInput, Prisma.DocUncheckedCreateWithoutTeamspaceInput>;
};
export type DocCreateManyTeamspaceInputEnvelope = {
    data: Prisma.DocCreateManyTeamspaceInput | Prisma.DocCreateManyTeamspaceInput[];
    skipDuplicates?: boolean;
};
export type DocUpsertWithWhereUniqueWithoutTeamspaceInput = {
    where: Prisma.DocWhereUniqueInput;
    update: Prisma.XOR<Prisma.DocUpdateWithoutTeamspaceInput, Prisma.DocUncheckedUpdateWithoutTeamspaceInput>;
    create: Prisma.XOR<Prisma.DocCreateWithoutTeamspaceInput, Prisma.DocUncheckedCreateWithoutTeamspaceInput>;
};
export type DocUpdateWithWhereUniqueWithoutTeamspaceInput = {
    where: Prisma.DocWhereUniqueInput;
    data: Prisma.XOR<Prisma.DocUpdateWithoutTeamspaceInput, Prisma.DocUncheckedUpdateWithoutTeamspaceInput>;
};
export type DocUpdateManyWithWhereWithoutTeamspaceInput = {
    where: Prisma.DocScalarWhereInput;
    data: Prisma.XOR<Prisma.DocUpdateManyMutationInput, Prisma.DocUncheckedUpdateManyWithoutTeamspaceInput>;
};
export type DocCreateWithoutCommentsInput = {
    title: string;
    content: string;
    type: $Enums.DocType;
    status?: $Enums.DocStatus;
    category?: string | null;
    wordCount?: number;
    readTime?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    author: Prisma.UserCreateNestedOneWithoutDocsInput;
    attachments?: Prisma.AttachmentCreateNestedManyWithoutDocInput;
    tags?: Prisma.TagOnEntityCreateNestedManyWithoutDocInput;
    teamspace: Prisma.TeamspaceCreateNestedOneWithoutDocsInput;
};
export type DocUncheckedCreateWithoutCommentsInput = {
    id?: number;
    title: string;
    content: string;
    type: $Enums.DocType;
    status?: $Enums.DocStatus;
    category?: string | null;
    wordCount?: number;
    readTime?: number;
    authorId: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    teamspaceId: number;
    attachments?: Prisma.AttachmentUncheckedCreateNestedManyWithoutDocInput;
    tags?: Prisma.TagOnEntityUncheckedCreateNestedManyWithoutDocInput;
};
export type DocCreateOrConnectWithoutCommentsInput = {
    where: Prisma.DocWhereUniqueInput;
    create: Prisma.XOR<Prisma.DocCreateWithoutCommentsInput, Prisma.DocUncheckedCreateWithoutCommentsInput>;
};
export type DocUpsertWithoutCommentsInput = {
    update: Prisma.XOR<Prisma.DocUpdateWithoutCommentsInput, Prisma.DocUncheckedUpdateWithoutCommentsInput>;
    create: Prisma.XOR<Prisma.DocCreateWithoutCommentsInput, Prisma.DocUncheckedCreateWithoutCommentsInput>;
    where?: Prisma.DocWhereInput;
};
export type DocUpdateToOneWithWhereWithoutCommentsInput = {
    where?: Prisma.DocWhereInput;
    data: Prisma.XOR<Prisma.DocUpdateWithoutCommentsInput, Prisma.DocUncheckedUpdateWithoutCommentsInput>;
};
export type DocUpdateWithoutCommentsInput = {
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumDocTypeFieldUpdateOperationsInput | $Enums.DocType;
    status?: Prisma.EnumDocStatusFieldUpdateOperationsInput | $Enums.DocStatus;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    wordCount?: Prisma.IntFieldUpdateOperationsInput | number;
    readTime?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    author?: Prisma.UserUpdateOneRequiredWithoutDocsNestedInput;
    attachments?: Prisma.AttachmentUpdateManyWithoutDocNestedInput;
    tags?: Prisma.TagOnEntityUpdateManyWithoutDocNestedInput;
    teamspace?: Prisma.TeamspaceUpdateOneRequiredWithoutDocsNestedInput;
};
export type DocUncheckedUpdateWithoutCommentsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumDocTypeFieldUpdateOperationsInput | $Enums.DocType;
    status?: Prisma.EnumDocStatusFieldUpdateOperationsInput | $Enums.DocStatus;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    wordCount?: Prisma.IntFieldUpdateOperationsInput | number;
    readTime?: Prisma.IntFieldUpdateOperationsInput | number;
    authorId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    teamspaceId?: Prisma.IntFieldUpdateOperationsInput | number;
    attachments?: Prisma.AttachmentUncheckedUpdateManyWithoutDocNestedInput;
    tags?: Prisma.TagOnEntityUncheckedUpdateManyWithoutDocNestedInput;
};
export type DocCreateWithoutAttachmentsInput = {
    title: string;
    content: string;
    type: $Enums.DocType;
    status?: $Enums.DocStatus;
    category?: string | null;
    wordCount?: number;
    readTime?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    author: Prisma.UserCreateNestedOneWithoutDocsInput;
    comments?: Prisma.CommentCreateNestedManyWithoutDocInput;
    tags?: Prisma.TagOnEntityCreateNestedManyWithoutDocInput;
    teamspace: Prisma.TeamspaceCreateNestedOneWithoutDocsInput;
};
export type DocUncheckedCreateWithoutAttachmentsInput = {
    id?: number;
    title: string;
    content: string;
    type: $Enums.DocType;
    status?: $Enums.DocStatus;
    category?: string | null;
    wordCount?: number;
    readTime?: number;
    authorId: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    teamspaceId: number;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutDocInput;
    tags?: Prisma.TagOnEntityUncheckedCreateNestedManyWithoutDocInput;
};
export type DocCreateOrConnectWithoutAttachmentsInput = {
    where: Prisma.DocWhereUniqueInput;
    create: Prisma.XOR<Prisma.DocCreateWithoutAttachmentsInput, Prisma.DocUncheckedCreateWithoutAttachmentsInput>;
};
export type DocUpsertWithoutAttachmentsInput = {
    update: Prisma.XOR<Prisma.DocUpdateWithoutAttachmentsInput, Prisma.DocUncheckedUpdateWithoutAttachmentsInput>;
    create: Prisma.XOR<Prisma.DocCreateWithoutAttachmentsInput, Prisma.DocUncheckedCreateWithoutAttachmentsInput>;
    where?: Prisma.DocWhereInput;
};
export type DocUpdateToOneWithWhereWithoutAttachmentsInput = {
    where?: Prisma.DocWhereInput;
    data: Prisma.XOR<Prisma.DocUpdateWithoutAttachmentsInput, Prisma.DocUncheckedUpdateWithoutAttachmentsInput>;
};
export type DocUpdateWithoutAttachmentsInput = {
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumDocTypeFieldUpdateOperationsInput | $Enums.DocType;
    status?: Prisma.EnumDocStatusFieldUpdateOperationsInput | $Enums.DocStatus;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    wordCount?: Prisma.IntFieldUpdateOperationsInput | number;
    readTime?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    author?: Prisma.UserUpdateOneRequiredWithoutDocsNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutDocNestedInput;
    tags?: Prisma.TagOnEntityUpdateManyWithoutDocNestedInput;
    teamspace?: Prisma.TeamspaceUpdateOneRequiredWithoutDocsNestedInput;
};
export type DocUncheckedUpdateWithoutAttachmentsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumDocTypeFieldUpdateOperationsInput | $Enums.DocType;
    status?: Prisma.EnumDocStatusFieldUpdateOperationsInput | $Enums.DocStatus;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    wordCount?: Prisma.IntFieldUpdateOperationsInput | number;
    readTime?: Prisma.IntFieldUpdateOperationsInput | number;
    authorId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    teamspaceId?: Prisma.IntFieldUpdateOperationsInput | number;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutDocNestedInput;
    tags?: Prisma.TagOnEntityUncheckedUpdateManyWithoutDocNestedInput;
};
export type DocCreateWithoutTagsInput = {
    title: string;
    content: string;
    type: $Enums.DocType;
    status?: $Enums.DocStatus;
    category?: string | null;
    wordCount?: number;
    readTime?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    author: Prisma.UserCreateNestedOneWithoutDocsInput;
    comments?: Prisma.CommentCreateNestedManyWithoutDocInput;
    attachments?: Prisma.AttachmentCreateNestedManyWithoutDocInput;
    teamspace: Prisma.TeamspaceCreateNestedOneWithoutDocsInput;
};
export type DocUncheckedCreateWithoutTagsInput = {
    id?: number;
    title: string;
    content: string;
    type: $Enums.DocType;
    status?: $Enums.DocStatus;
    category?: string | null;
    wordCount?: number;
    readTime?: number;
    authorId: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    teamspaceId: number;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutDocInput;
    attachments?: Prisma.AttachmentUncheckedCreateNestedManyWithoutDocInput;
};
export type DocCreateOrConnectWithoutTagsInput = {
    where: Prisma.DocWhereUniqueInput;
    create: Prisma.XOR<Prisma.DocCreateWithoutTagsInput, Prisma.DocUncheckedCreateWithoutTagsInput>;
};
export type DocUpsertWithoutTagsInput = {
    update: Prisma.XOR<Prisma.DocUpdateWithoutTagsInput, Prisma.DocUncheckedUpdateWithoutTagsInput>;
    create: Prisma.XOR<Prisma.DocCreateWithoutTagsInput, Prisma.DocUncheckedCreateWithoutTagsInput>;
    where?: Prisma.DocWhereInput;
};
export type DocUpdateToOneWithWhereWithoutTagsInput = {
    where?: Prisma.DocWhereInput;
    data: Prisma.XOR<Prisma.DocUpdateWithoutTagsInput, Prisma.DocUncheckedUpdateWithoutTagsInput>;
};
export type DocUpdateWithoutTagsInput = {
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumDocTypeFieldUpdateOperationsInput | $Enums.DocType;
    status?: Prisma.EnumDocStatusFieldUpdateOperationsInput | $Enums.DocStatus;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    wordCount?: Prisma.IntFieldUpdateOperationsInput | number;
    readTime?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    author?: Prisma.UserUpdateOneRequiredWithoutDocsNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutDocNestedInput;
    attachments?: Prisma.AttachmentUpdateManyWithoutDocNestedInput;
    teamspace?: Prisma.TeamspaceUpdateOneRequiredWithoutDocsNestedInput;
};
export type DocUncheckedUpdateWithoutTagsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumDocTypeFieldUpdateOperationsInput | $Enums.DocType;
    status?: Prisma.EnumDocStatusFieldUpdateOperationsInput | $Enums.DocStatus;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    wordCount?: Prisma.IntFieldUpdateOperationsInput | number;
    readTime?: Prisma.IntFieldUpdateOperationsInput | number;
    authorId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    teamspaceId?: Prisma.IntFieldUpdateOperationsInput | number;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutDocNestedInput;
    attachments?: Prisma.AttachmentUncheckedUpdateManyWithoutDocNestedInput;
};
export type DocCreateManyAuthorInput = {
    id?: number;
    title: string;
    content: string;
    type: $Enums.DocType;
    status?: $Enums.DocStatus;
    category?: string | null;
    wordCount?: number;
    readTime?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    teamspaceId: number;
};
export type DocUpdateWithoutAuthorInput = {
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumDocTypeFieldUpdateOperationsInput | $Enums.DocType;
    status?: Prisma.EnumDocStatusFieldUpdateOperationsInput | $Enums.DocStatus;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    wordCount?: Prisma.IntFieldUpdateOperationsInput | number;
    readTime?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    comments?: Prisma.CommentUpdateManyWithoutDocNestedInput;
    attachments?: Prisma.AttachmentUpdateManyWithoutDocNestedInput;
    tags?: Prisma.TagOnEntityUpdateManyWithoutDocNestedInput;
    teamspace?: Prisma.TeamspaceUpdateOneRequiredWithoutDocsNestedInput;
};
export type DocUncheckedUpdateWithoutAuthorInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumDocTypeFieldUpdateOperationsInput | $Enums.DocType;
    status?: Prisma.EnumDocStatusFieldUpdateOperationsInput | $Enums.DocStatus;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    wordCount?: Prisma.IntFieldUpdateOperationsInput | number;
    readTime?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    teamspaceId?: Prisma.IntFieldUpdateOperationsInput | number;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutDocNestedInput;
    attachments?: Prisma.AttachmentUncheckedUpdateManyWithoutDocNestedInput;
    tags?: Prisma.TagOnEntityUncheckedUpdateManyWithoutDocNestedInput;
};
export type DocUncheckedUpdateManyWithoutAuthorInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumDocTypeFieldUpdateOperationsInput | $Enums.DocType;
    status?: Prisma.EnumDocStatusFieldUpdateOperationsInput | $Enums.DocStatus;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    wordCount?: Prisma.IntFieldUpdateOperationsInput | number;
    readTime?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    teamspaceId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type DocCreateManyTeamspaceInput = {
    id?: number;
    title: string;
    content: string;
    type: $Enums.DocType;
    status?: $Enums.DocStatus;
    category?: string | null;
    wordCount?: number;
    readTime?: number;
    authorId: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type DocUpdateWithoutTeamspaceInput = {
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumDocTypeFieldUpdateOperationsInput | $Enums.DocType;
    status?: Prisma.EnumDocStatusFieldUpdateOperationsInput | $Enums.DocStatus;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    wordCount?: Prisma.IntFieldUpdateOperationsInput | number;
    readTime?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    author?: Prisma.UserUpdateOneRequiredWithoutDocsNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutDocNestedInput;
    attachments?: Prisma.AttachmentUpdateManyWithoutDocNestedInput;
    tags?: Prisma.TagOnEntityUpdateManyWithoutDocNestedInput;
};
export type DocUncheckedUpdateWithoutTeamspaceInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumDocTypeFieldUpdateOperationsInput | $Enums.DocType;
    status?: Prisma.EnumDocStatusFieldUpdateOperationsInput | $Enums.DocStatus;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    wordCount?: Prisma.IntFieldUpdateOperationsInput | number;
    readTime?: Prisma.IntFieldUpdateOperationsInput | number;
    authorId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutDocNestedInput;
    attachments?: Prisma.AttachmentUncheckedUpdateManyWithoutDocNestedInput;
    tags?: Prisma.TagOnEntityUncheckedUpdateManyWithoutDocNestedInput;
};
export type DocUncheckedUpdateManyWithoutTeamspaceInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumDocTypeFieldUpdateOperationsInput | $Enums.DocType;
    status?: Prisma.EnumDocStatusFieldUpdateOperationsInput | $Enums.DocStatus;
    category?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    wordCount?: Prisma.IntFieldUpdateOperationsInput | number;
    readTime?: Prisma.IntFieldUpdateOperationsInput | number;
    authorId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
/**
 * Count Type DocCountOutputType
 */
export type DocCountOutputType = {
    comments: number;
    attachments: number;
    tags: number;
};
export type DocCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    comments?: boolean | DocCountOutputTypeCountCommentsArgs;
    attachments?: boolean | DocCountOutputTypeCountAttachmentsArgs;
    tags?: boolean | DocCountOutputTypeCountTagsArgs;
};
/**
 * DocCountOutputType without action
 */
export type DocCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocCountOutputType
     */
    select?: Prisma.DocCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * DocCountOutputType without action
 */
export type DocCountOutputTypeCountCommentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CommentWhereInput;
};
/**
 * DocCountOutputType without action
 */
export type DocCountOutputTypeCountAttachmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttachmentWhereInput;
};
/**
 * DocCountOutputType without action
 */
export type DocCountOutputTypeCountTagsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TagOnEntityWhereInput;
};
export type DocSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    title?: boolean;
    content?: boolean;
    type?: boolean;
    status?: boolean;
    category?: boolean;
    wordCount?: boolean;
    readTime?: boolean;
    authorId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    teamspaceId?: boolean;
    author?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    comments?: boolean | Prisma.Doc$commentsArgs<ExtArgs>;
    attachments?: boolean | Prisma.Doc$attachmentsArgs<ExtArgs>;
    tags?: boolean | Prisma.Doc$tagsArgs<ExtArgs>;
    teamspace?: boolean | Prisma.TeamspaceDefaultArgs<ExtArgs>;
    _count?: boolean | Prisma.DocCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["doc"]>;
export type DocSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    title?: boolean;
    content?: boolean;
    type?: boolean;
    status?: boolean;
    category?: boolean;
    wordCount?: boolean;
    readTime?: boolean;
    authorId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    teamspaceId?: boolean;
    author?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    teamspace?: boolean | Prisma.TeamspaceDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["doc"]>;
export type DocSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    title?: boolean;
    content?: boolean;
    type?: boolean;
    status?: boolean;
    category?: boolean;
    wordCount?: boolean;
    readTime?: boolean;
    authorId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    teamspaceId?: boolean;
    author?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    teamspace?: boolean | Prisma.TeamspaceDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["doc"]>;
export type DocSelectScalar = {
    id?: boolean;
    title?: boolean;
    content?: boolean;
    type?: boolean;
    status?: boolean;
    category?: boolean;
    wordCount?: boolean;
    readTime?: boolean;
    authorId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    teamspaceId?: boolean;
};
export type DocOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "title" | "content" | "type" | "status" | "category" | "wordCount" | "readTime" | "authorId" | "createdAt" | "updatedAt" | "teamspaceId", ExtArgs["result"]["doc"]>;
export type DocInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    author?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    comments?: boolean | Prisma.Doc$commentsArgs<ExtArgs>;
    attachments?: boolean | Prisma.Doc$attachmentsArgs<ExtArgs>;
    tags?: boolean | Prisma.Doc$tagsArgs<ExtArgs>;
    teamspace?: boolean | Prisma.TeamspaceDefaultArgs<ExtArgs>;
    _count?: boolean | Prisma.DocCountOutputTypeDefaultArgs<ExtArgs>;
};
export type DocIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    author?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    teamspace?: boolean | Prisma.TeamspaceDefaultArgs<ExtArgs>;
};
export type DocIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    author?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    teamspace?: boolean | Prisma.TeamspaceDefaultArgs<ExtArgs>;
};
export type $DocPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Doc";
    objects: {
        author: Prisma.$UserPayload<ExtArgs>;
        comments: Prisma.$CommentPayload<ExtArgs>[];
        attachments: Prisma.$AttachmentPayload<ExtArgs>[];
        tags: Prisma.$TagOnEntityPayload<ExtArgs>[];
        teamspace: Prisma.$TeamspacePayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        title: string;
        content: string;
        type: $Enums.DocType;
        status: $Enums.DocStatus;
        category: string | null;
        wordCount: number;
        readTime: number;
        authorId: number;
        createdAt: Date;
        updatedAt: Date;
        teamspaceId: number;
    }, ExtArgs["result"]["doc"]>;
    composites: {};
};
export type DocGetPayload<S extends boolean | null | undefined | DocDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$DocPayload, S>;
export type DocCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<DocFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: DocCountAggregateInputType | true;
};
export interface DocDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Doc'];
        meta: {
            name: 'Doc';
        };
    };
    /**
     * Find zero or one Doc that matches the filter.
     * @param {DocFindUniqueArgs} args - Arguments to find a Doc
     * @example
     * // Get one Doc
     * const doc = await prisma.doc.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DocFindUniqueArgs>(args: Prisma.SelectSubset<T, DocFindUniqueArgs<ExtArgs>>): Prisma.Prisma__DocClient<runtime.Types.Result.GetResult<Prisma.$DocPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Doc that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DocFindUniqueOrThrowArgs} args - Arguments to find a Doc
     * @example
     * // Get one Doc
     * const doc = await prisma.doc.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DocFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, DocFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__DocClient<runtime.Types.Result.GetResult<Prisma.$DocPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Doc that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocFindFirstArgs} args - Arguments to find a Doc
     * @example
     * // Get one Doc
     * const doc = await prisma.doc.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DocFindFirstArgs>(args?: Prisma.SelectSubset<T, DocFindFirstArgs<ExtArgs>>): Prisma.Prisma__DocClient<runtime.Types.Result.GetResult<Prisma.$DocPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Doc that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocFindFirstOrThrowArgs} args - Arguments to find a Doc
     * @example
     * // Get one Doc
     * const doc = await prisma.doc.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DocFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, DocFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__DocClient<runtime.Types.Result.GetResult<Prisma.$DocPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Docs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Docs
     * const docs = await prisma.doc.findMany()
     *
     * // Get first 10 Docs
     * const docs = await prisma.doc.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const docWithIdOnly = await prisma.doc.findMany({ select: { id: true } })
     *
     */
    findMany<T extends DocFindManyArgs>(args?: Prisma.SelectSubset<T, DocFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DocPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Doc.
     * @param {DocCreateArgs} args - Arguments to create a Doc.
     * @example
     * // Create one Doc
     * const Doc = await prisma.doc.create({
     *   data: {
     *     // ... data to create a Doc
     *   }
     * })
     *
     */
    create<T extends DocCreateArgs>(args: Prisma.SelectSubset<T, DocCreateArgs<ExtArgs>>): Prisma.Prisma__DocClient<runtime.Types.Result.GetResult<Prisma.$DocPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Docs.
     * @param {DocCreateManyArgs} args - Arguments to create many Docs.
     * @example
     * // Create many Docs
     * const doc = await prisma.doc.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends DocCreateManyArgs>(args?: Prisma.SelectSubset<T, DocCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Docs and returns the data saved in the database.
     * @param {DocCreateManyAndReturnArgs} args - Arguments to create many Docs.
     * @example
     * // Create many Docs
     * const doc = await prisma.doc.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Docs and only return the `id`
     * const docWithIdOnly = await prisma.doc.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends DocCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, DocCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DocPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Doc.
     * @param {DocDeleteArgs} args - Arguments to delete one Doc.
     * @example
     * // Delete one Doc
     * const Doc = await prisma.doc.delete({
     *   where: {
     *     // ... filter to delete one Doc
     *   }
     * })
     *
     */
    delete<T extends DocDeleteArgs>(args: Prisma.SelectSubset<T, DocDeleteArgs<ExtArgs>>): Prisma.Prisma__DocClient<runtime.Types.Result.GetResult<Prisma.$DocPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Doc.
     * @param {DocUpdateArgs} args - Arguments to update one Doc.
     * @example
     * // Update one Doc
     * const doc = await prisma.doc.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends DocUpdateArgs>(args: Prisma.SelectSubset<T, DocUpdateArgs<ExtArgs>>): Prisma.Prisma__DocClient<runtime.Types.Result.GetResult<Prisma.$DocPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Docs.
     * @param {DocDeleteManyArgs} args - Arguments to filter Docs to delete.
     * @example
     * // Delete a few Docs
     * const { count } = await prisma.doc.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends DocDeleteManyArgs>(args?: Prisma.SelectSubset<T, DocDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Docs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Docs
     * const doc = await prisma.doc.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends DocUpdateManyArgs>(args: Prisma.SelectSubset<T, DocUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Docs and returns the data updated in the database.
     * @param {DocUpdateManyAndReturnArgs} args - Arguments to update many Docs.
     * @example
     * // Update many Docs
     * const doc = await prisma.doc.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Docs and only return the `id`
     * const docWithIdOnly = await prisma.doc.updateManyAndReturn({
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
    updateManyAndReturn<T extends DocUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, DocUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DocPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Doc.
     * @param {DocUpsertArgs} args - Arguments to update or create a Doc.
     * @example
     * // Update or create a Doc
     * const doc = await prisma.doc.upsert({
     *   create: {
     *     // ... data to create a Doc
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Doc we want to update
     *   }
     * })
     */
    upsert<T extends DocUpsertArgs>(args: Prisma.SelectSubset<T, DocUpsertArgs<ExtArgs>>): Prisma.Prisma__DocClient<runtime.Types.Result.GetResult<Prisma.$DocPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Docs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocCountArgs} args - Arguments to filter Docs to count.
     * @example
     * // Count the number of Docs
     * const count = await prisma.doc.count({
     *   where: {
     *     // ... the filter for the Docs we want to count
     *   }
     * })
    **/
    count<T extends DocCountArgs>(args?: Prisma.Subset<T, DocCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], DocCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Doc.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends DocAggregateArgs>(args: Prisma.Subset<T, DocAggregateArgs>): Prisma.PrismaPromise<GetDocAggregateType<T>>;
    /**
     * Group by Doc.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocGroupByArgs} args - Group by arguments.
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
    groupBy<T extends DocGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: DocGroupByArgs['orderBy'];
    } : {
        orderBy?: DocGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, DocGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDocGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Doc model
     */
    readonly fields: DocFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Doc.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__DocClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    author<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    comments<T extends Prisma.Doc$commentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Doc$commentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CommentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    attachments<T extends Prisma.Doc$attachmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Doc$attachmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttachmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    tags<T extends Prisma.Doc$tagsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Doc$tagsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TagOnEntityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    teamspace<T extends Prisma.TeamspaceDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TeamspaceDefaultArgs<ExtArgs>>): Prisma.Prisma__TeamspaceClient<runtime.Types.Result.GetResult<Prisma.$TeamspacePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the Doc model
 */
export interface DocFieldRefs {
    readonly id: Prisma.FieldRef<"Doc", 'Int'>;
    readonly title: Prisma.FieldRef<"Doc", 'String'>;
    readonly content: Prisma.FieldRef<"Doc", 'String'>;
    readonly type: Prisma.FieldRef<"Doc", 'DocType'>;
    readonly status: Prisma.FieldRef<"Doc", 'DocStatus'>;
    readonly category: Prisma.FieldRef<"Doc", 'String'>;
    readonly wordCount: Prisma.FieldRef<"Doc", 'Int'>;
    readonly readTime: Prisma.FieldRef<"Doc", 'Int'>;
    readonly authorId: Prisma.FieldRef<"Doc", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"Doc", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Doc", 'DateTime'>;
    readonly teamspaceId: Prisma.FieldRef<"Doc", 'Int'>;
}
/**
 * Doc findUnique
 */
export type DocFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Doc to fetch.
     */
    where: Prisma.DocWhereUniqueInput;
};
/**
 * Doc findUniqueOrThrow
 */
export type DocFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Doc to fetch.
     */
    where: Prisma.DocWhereUniqueInput;
};
/**
 * Doc findFirst
 */
export type DocFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Doc to fetch.
     */
    where?: Prisma.DocWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Docs to fetch.
     */
    orderBy?: Prisma.DocOrderByWithRelationInput | Prisma.DocOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Docs.
     */
    cursor?: Prisma.DocWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Docs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Docs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Docs.
     */
    distinct?: Prisma.DocScalarFieldEnum | Prisma.DocScalarFieldEnum[];
};
/**
 * Doc findFirstOrThrow
 */
export type DocFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Doc to fetch.
     */
    where?: Prisma.DocWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Docs to fetch.
     */
    orderBy?: Prisma.DocOrderByWithRelationInput | Prisma.DocOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Docs.
     */
    cursor?: Prisma.DocWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Docs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Docs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Docs.
     */
    distinct?: Prisma.DocScalarFieldEnum | Prisma.DocScalarFieldEnum[];
};
/**
 * Doc findMany
 */
export type DocFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Docs to fetch.
     */
    where?: Prisma.DocWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Docs to fetch.
     */
    orderBy?: Prisma.DocOrderByWithRelationInput | Prisma.DocOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Docs.
     */
    cursor?: Prisma.DocWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Docs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Docs.
     */
    skip?: number;
    distinct?: Prisma.DocScalarFieldEnum | Prisma.DocScalarFieldEnum[];
};
/**
 * Doc create
 */
export type DocCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a Doc.
     */
    data: Prisma.XOR<Prisma.DocCreateInput, Prisma.DocUncheckedCreateInput>;
};
/**
 * Doc createMany
 */
export type DocCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Docs.
     */
    data: Prisma.DocCreateManyInput | Prisma.DocCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Doc createManyAndReturn
 */
export type DocCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Doc
     */
    select?: Prisma.DocSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Doc
     */
    omit?: Prisma.DocOmit<ExtArgs> | null;
    /**
     * The data used to create many Docs.
     */
    data: Prisma.DocCreateManyInput | Prisma.DocCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DocIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * Doc update
 */
export type DocUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a Doc.
     */
    data: Prisma.XOR<Prisma.DocUpdateInput, Prisma.DocUncheckedUpdateInput>;
    /**
     * Choose, which Doc to update.
     */
    where: Prisma.DocWhereUniqueInput;
};
/**
 * Doc updateMany
 */
export type DocUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Docs.
     */
    data: Prisma.XOR<Prisma.DocUpdateManyMutationInput, Prisma.DocUncheckedUpdateManyInput>;
    /**
     * Filter which Docs to update
     */
    where?: Prisma.DocWhereInput;
    /**
     * Limit how many Docs to update.
     */
    limit?: number;
};
/**
 * Doc updateManyAndReturn
 */
export type DocUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Doc
     */
    select?: Prisma.DocSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Doc
     */
    omit?: Prisma.DocOmit<ExtArgs> | null;
    /**
     * The data used to update Docs.
     */
    data: Prisma.XOR<Prisma.DocUpdateManyMutationInput, Prisma.DocUncheckedUpdateManyInput>;
    /**
     * Filter which Docs to update
     */
    where?: Prisma.DocWhereInput;
    /**
     * Limit how many Docs to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.DocIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * Doc upsert
 */
export type DocUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the Doc to update in case it exists.
     */
    where: Prisma.DocWhereUniqueInput;
    /**
     * In case the Doc found by the `where` argument doesn't exist, create a new Doc with this data.
     */
    create: Prisma.XOR<Prisma.DocCreateInput, Prisma.DocUncheckedCreateInput>;
    /**
     * In case the Doc was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.DocUpdateInput, Prisma.DocUncheckedUpdateInput>;
};
/**
 * Doc delete
 */
export type DocDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which Doc to delete.
     */
    where: Prisma.DocWhereUniqueInput;
};
/**
 * Doc deleteMany
 */
export type DocDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Docs to delete
     */
    where?: Prisma.DocWhereInput;
    /**
     * Limit how many Docs to delete.
     */
    limit?: number;
};
/**
 * Doc.comments
 */
export type Doc$commentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Doc.attachments
 */
export type Doc$attachmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attachment
     */
    select?: Prisma.AttachmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Attachment
     */
    omit?: Prisma.AttachmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AttachmentInclude<ExtArgs> | null;
    where?: Prisma.AttachmentWhereInput;
    orderBy?: Prisma.AttachmentOrderByWithRelationInput | Prisma.AttachmentOrderByWithRelationInput[];
    cursor?: Prisma.AttachmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AttachmentScalarFieldEnum | Prisma.AttachmentScalarFieldEnum[];
};
/**
 * Doc.tags
 */
export type Doc$tagsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.TagOnEntityWhereInput;
    orderBy?: Prisma.TagOnEntityOrderByWithRelationInput | Prisma.TagOnEntityOrderByWithRelationInput[];
    cursor?: Prisma.TagOnEntityWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TagOnEntityScalarFieldEnum | Prisma.TagOnEntityScalarFieldEnum[];
};
/**
 * Doc without action
 */
export type DocDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=Doc.d.ts.map