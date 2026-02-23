import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model Task
 *
 */
export type TaskModel = runtime.Types.Result.DefaultSelection<Prisma.$TaskPayload>;
export type AggregateTask = {
    _count: TaskCountAggregateOutputType | null;
    _avg: TaskAvgAggregateOutputType | null;
    _sum: TaskSumAggregateOutputType | null;
    _min: TaskMinAggregateOutputType | null;
    _max: TaskMaxAggregateOutputType | null;
};
export type TaskAvgAggregateOutputType = {
    id: number | null;
    estimatedTime: number | null;
    actualTime: number | null;
    authorId: number | null;
    projectId: number | null;
    parentTaskId: number | null;
};
export type TaskSumAggregateOutputType = {
    id: number | null;
    estimatedTime: number | null;
    actualTime: number | null;
    authorId: number | null;
    projectId: number | null;
    parentTaskId: number | null;
};
export type TaskMinAggregateOutputType = {
    id: number | null;
    name: string | null;
    description: string | null;
    status: $Enums.Status | null;
    priority: $Enums.Priority | null;
    summary: string | null;
    dueDate: Date | null;
    estimatedTime: number | null;
    actualTime: number | null;
    completedAt: Date | null;
    authorId: number | null;
    projectId: number | null;
    parentTaskId: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type TaskMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
    description: string | null;
    status: $Enums.Status | null;
    priority: $Enums.Priority | null;
    summary: string | null;
    dueDate: Date | null;
    estimatedTime: number | null;
    actualTime: number | null;
    completedAt: Date | null;
    authorId: number | null;
    projectId: number | null;
    parentTaskId: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type TaskCountAggregateOutputType = {
    id: number;
    name: number;
    description: number;
    status: number;
    priority: number;
    summary: number;
    dueDate: number;
    estimatedTime: number;
    actualTime: number;
    completedAt: number;
    authorId: number;
    projectId: number;
    parentTaskId: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type TaskAvgAggregateInputType = {
    id?: true;
    estimatedTime?: true;
    actualTime?: true;
    authorId?: true;
    projectId?: true;
    parentTaskId?: true;
};
export type TaskSumAggregateInputType = {
    id?: true;
    estimatedTime?: true;
    actualTime?: true;
    authorId?: true;
    projectId?: true;
    parentTaskId?: true;
};
export type TaskMinAggregateInputType = {
    id?: true;
    name?: true;
    description?: true;
    status?: true;
    priority?: true;
    summary?: true;
    dueDate?: true;
    estimatedTime?: true;
    actualTime?: true;
    completedAt?: true;
    authorId?: true;
    projectId?: true;
    parentTaskId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type TaskMaxAggregateInputType = {
    id?: true;
    name?: true;
    description?: true;
    status?: true;
    priority?: true;
    summary?: true;
    dueDate?: true;
    estimatedTime?: true;
    actualTime?: true;
    completedAt?: true;
    authorId?: true;
    projectId?: true;
    parentTaskId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type TaskCountAggregateInputType = {
    id?: true;
    name?: true;
    description?: true;
    status?: true;
    priority?: true;
    summary?: true;
    dueDate?: true;
    estimatedTime?: true;
    actualTime?: true;
    completedAt?: true;
    authorId?: true;
    projectId?: true;
    parentTaskId?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type TaskAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Task to aggregate.
     */
    where?: Prisma.TaskWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Tasks to fetch.
     */
    orderBy?: Prisma.TaskOrderByWithRelationInput | Prisma.TaskOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.TaskWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Tasks from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Tasks.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Tasks
    **/
    _count?: true | TaskCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: TaskAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: TaskSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: TaskMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: TaskMaxAggregateInputType;
};
export type GetTaskAggregateType<T extends TaskAggregateArgs> = {
    [P in keyof T & keyof AggregateTask]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTask[P]> : Prisma.GetScalarType<T[P], AggregateTask[P]>;
};
export type TaskGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TaskWhereInput;
    orderBy?: Prisma.TaskOrderByWithAggregationInput | Prisma.TaskOrderByWithAggregationInput[];
    by: Prisma.TaskScalarFieldEnum[] | Prisma.TaskScalarFieldEnum;
    having?: Prisma.TaskScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: TaskCountAggregateInputType | true;
    _avg?: TaskAvgAggregateInputType;
    _sum?: TaskSumAggregateInputType;
    _min?: TaskMinAggregateInputType;
    _max?: TaskMaxAggregateInputType;
};
export type TaskGroupByOutputType = {
    id: number;
    name: string;
    description: string | null;
    status: $Enums.Status;
    priority: $Enums.Priority;
    summary: string | null;
    dueDate: Date | null;
    estimatedTime: number | null;
    actualTime: number | null;
    completedAt: Date | null;
    authorId: number;
    projectId: number;
    parentTaskId: number | null;
    createdAt: Date;
    updatedAt: Date;
    _count: TaskCountAggregateOutputType | null;
    _avg: TaskAvgAggregateOutputType | null;
    _sum: TaskSumAggregateOutputType | null;
    _min: TaskMinAggregateOutputType | null;
    _max: TaskMaxAggregateOutputType | null;
};
type GetTaskGroupByPayload<T extends TaskGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<TaskGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof TaskGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], TaskGroupByOutputType[P]> : Prisma.GetScalarType<T[P], TaskGroupByOutputType[P]>;
}>>;
export type TaskWhereInput = {
    AND?: Prisma.TaskWhereInput | Prisma.TaskWhereInput[];
    OR?: Prisma.TaskWhereInput[];
    NOT?: Prisma.TaskWhereInput | Prisma.TaskWhereInput[];
    id?: Prisma.IntFilter<"Task"> | number;
    name?: Prisma.StringFilter<"Task"> | string;
    description?: Prisma.StringNullableFilter<"Task"> | string | null;
    status?: Prisma.EnumStatusFilter<"Task"> | $Enums.Status;
    priority?: Prisma.EnumPriorityFilter<"Task"> | $Enums.Priority;
    summary?: Prisma.StringNullableFilter<"Task"> | string | null;
    dueDate?: Prisma.DateTimeNullableFilter<"Task"> | Date | string | null;
    estimatedTime?: Prisma.IntNullableFilter<"Task"> | number | null;
    actualTime?: Prisma.IntNullableFilter<"Task"> | number | null;
    completedAt?: Prisma.DateTimeNullableFilter<"Task"> | Date | string | null;
    authorId?: Prisma.IntFilter<"Task"> | number;
    projectId?: Prisma.IntFilter<"Task"> | number;
    parentTaskId?: Prisma.IntNullableFilter<"Task"> | number | null;
    createdAt?: Prisma.DateTimeFilter<"Task"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Task"> | Date | string;
    author?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    assignees?: Prisma.UserListRelationFilter;
    project?: Prisma.XOR<Prisma.ProjectScalarRelationFilter, Prisma.ProjectWhereInput>;
    parentTask?: Prisma.XOR<Prisma.TaskNullableScalarRelationFilter, Prisma.TaskWhereInput> | null;
    subtasks?: Prisma.TaskListRelationFilter;
    dependencies?: Prisma.TaskDependencyListRelationFilter;
    dependents?: Prisma.TaskDependencyListRelationFilter;
    comments?: Prisma.CommentListRelationFilter;
    attachments?: Prisma.AttachmentListRelationFilter;
    tags?: Prisma.TagOnEntityListRelationFilter;
};
export type TaskOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    summary?: Prisma.SortOrderInput | Prisma.SortOrder;
    dueDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    estimatedTime?: Prisma.SortOrderInput | Prisma.SortOrder;
    actualTime?: Prisma.SortOrderInput | Prisma.SortOrder;
    completedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    authorId?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    parentTaskId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    author?: Prisma.UserOrderByWithRelationInput;
    assignees?: Prisma.UserOrderByRelationAggregateInput;
    project?: Prisma.ProjectOrderByWithRelationInput;
    parentTask?: Prisma.TaskOrderByWithRelationInput;
    subtasks?: Prisma.TaskOrderByRelationAggregateInput;
    dependencies?: Prisma.TaskDependencyOrderByRelationAggregateInput;
    dependents?: Prisma.TaskDependencyOrderByRelationAggregateInput;
    comments?: Prisma.CommentOrderByRelationAggregateInput;
    attachments?: Prisma.AttachmentOrderByRelationAggregateInput;
    tags?: Prisma.TagOnEntityOrderByRelationAggregateInput;
};
export type TaskWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.TaskWhereInput | Prisma.TaskWhereInput[];
    OR?: Prisma.TaskWhereInput[];
    NOT?: Prisma.TaskWhereInput | Prisma.TaskWhereInput[];
    name?: Prisma.StringFilter<"Task"> | string;
    description?: Prisma.StringNullableFilter<"Task"> | string | null;
    status?: Prisma.EnumStatusFilter<"Task"> | $Enums.Status;
    priority?: Prisma.EnumPriorityFilter<"Task"> | $Enums.Priority;
    summary?: Prisma.StringNullableFilter<"Task"> | string | null;
    dueDate?: Prisma.DateTimeNullableFilter<"Task"> | Date | string | null;
    estimatedTime?: Prisma.IntNullableFilter<"Task"> | number | null;
    actualTime?: Prisma.IntNullableFilter<"Task"> | number | null;
    completedAt?: Prisma.DateTimeNullableFilter<"Task"> | Date | string | null;
    authorId?: Prisma.IntFilter<"Task"> | number;
    projectId?: Prisma.IntFilter<"Task"> | number;
    parentTaskId?: Prisma.IntNullableFilter<"Task"> | number | null;
    createdAt?: Prisma.DateTimeFilter<"Task"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Task"> | Date | string;
    author?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    assignees?: Prisma.UserListRelationFilter;
    project?: Prisma.XOR<Prisma.ProjectScalarRelationFilter, Prisma.ProjectWhereInput>;
    parentTask?: Prisma.XOR<Prisma.TaskNullableScalarRelationFilter, Prisma.TaskWhereInput> | null;
    subtasks?: Prisma.TaskListRelationFilter;
    dependencies?: Prisma.TaskDependencyListRelationFilter;
    dependents?: Prisma.TaskDependencyListRelationFilter;
    comments?: Prisma.CommentListRelationFilter;
    attachments?: Prisma.AttachmentListRelationFilter;
    tags?: Prisma.TagOnEntityListRelationFilter;
}, "id">;
export type TaskOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    summary?: Prisma.SortOrderInput | Prisma.SortOrder;
    dueDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    estimatedTime?: Prisma.SortOrderInput | Prisma.SortOrder;
    actualTime?: Prisma.SortOrderInput | Prisma.SortOrder;
    completedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    authorId?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    parentTaskId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.TaskCountOrderByAggregateInput;
    _avg?: Prisma.TaskAvgOrderByAggregateInput;
    _max?: Prisma.TaskMaxOrderByAggregateInput;
    _min?: Prisma.TaskMinOrderByAggregateInput;
    _sum?: Prisma.TaskSumOrderByAggregateInput;
};
export type TaskScalarWhereWithAggregatesInput = {
    AND?: Prisma.TaskScalarWhereWithAggregatesInput | Prisma.TaskScalarWhereWithAggregatesInput[];
    OR?: Prisma.TaskScalarWhereWithAggregatesInput[];
    NOT?: Prisma.TaskScalarWhereWithAggregatesInput | Prisma.TaskScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Task"> | number;
    name?: Prisma.StringWithAggregatesFilter<"Task"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"Task"> | string | null;
    status?: Prisma.EnumStatusWithAggregatesFilter<"Task"> | $Enums.Status;
    priority?: Prisma.EnumPriorityWithAggregatesFilter<"Task"> | $Enums.Priority;
    summary?: Prisma.StringNullableWithAggregatesFilter<"Task"> | string | null;
    dueDate?: Prisma.DateTimeNullableWithAggregatesFilter<"Task"> | Date | string | null;
    estimatedTime?: Prisma.IntNullableWithAggregatesFilter<"Task"> | number | null;
    actualTime?: Prisma.IntNullableWithAggregatesFilter<"Task"> | number | null;
    completedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Task"> | Date | string | null;
    authorId?: Prisma.IntWithAggregatesFilter<"Task"> | number;
    projectId?: Prisma.IntWithAggregatesFilter<"Task"> | number;
    parentTaskId?: Prisma.IntNullableWithAggregatesFilter<"Task"> | number | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Task"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Task"> | Date | string;
};
export type TaskCreateInput = {
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    author: Prisma.UserCreateNestedOneWithoutCreatedTasksInput;
    assignees?: Prisma.UserCreateNestedManyWithoutAssignedTasksInput;
    project: Prisma.ProjectCreateNestedOneWithoutTasksInput;
    parentTask?: Prisma.TaskCreateNestedOneWithoutSubtasksInput;
    subtasks?: Prisma.TaskCreateNestedManyWithoutParentTaskInput;
    dependencies?: Prisma.TaskDependencyCreateNestedManyWithoutFromInput;
    dependents?: Prisma.TaskDependencyCreateNestedManyWithoutToInput;
    comments?: Prisma.CommentCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.AttachmentCreateNestedManyWithoutTaskInput;
    tags?: Prisma.TagOnEntityCreateNestedManyWithoutTaskInput;
};
export type TaskUncheckedCreateInput = {
    id?: number;
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    authorId: number;
    projectId: number;
    parentTaskId?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assignees?: Prisma.UserUncheckedCreateNestedManyWithoutAssignedTasksInput;
    subtasks?: Prisma.TaskUncheckedCreateNestedManyWithoutParentTaskInput;
    dependencies?: Prisma.TaskDependencyUncheckedCreateNestedManyWithoutFromInput;
    dependents?: Prisma.TaskDependencyUncheckedCreateNestedManyWithoutToInput;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.AttachmentUncheckedCreateNestedManyWithoutTaskInput;
    tags?: Prisma.TagOnEntityUncheckedCreateNestedManyWithoutTaskInput;
};
export type TaskUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    author?: Prisma.UserUpdateOneRequiredWithoutCreatedTasksNestedInput;
    assignees?: Prisma.UserUpdateManyWithoutAssignedTasksNestedInput;
    project?: Prisma.ProjectUpdateOneRequiredWithoutTasksNestedInput;
    parentTask?: Prisma.TaskUpdateOneWithoutSubtasksNestedInput;
    subtasks?: Prisma.TaskUpdateManyWithoutParentTaskNestedInput;
    dependencies?: Prisma.TaskDependencyUpdateManyWithoutFromNestedInput;
    dependents?: Prisma.TaskDependencyUpdateManyWithoutToNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.AttachmentUpdateManyWithoutTaskNestedInput;
    tags?: Prisma.TagOnEntityUpdateManyWithoutTaskNestedInput;
};
export type TaskUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    authorId?: Prisma.IntFieldUpdateOperationsInput | number;
    projectId?: Prisma.IntFieldUpdateOperationsInput | number;
    parentTaskId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assignees?: Prisma.UserUncheckedUpdateManyWithoutAssignedTasksNestedInput;
    subtasks?: Prisma.TaskUncheckedUpdateManyWithoutParentTaskNestedInput;
    dependencies?: Prisma.TaskDependencyUncheckedUpdateManyWithoutFromNestedInput;
    dependents?: Prisma.TaskDependencyUncheckedUpdateManyWithoutToNestedInput;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.AttachmentUncheckedUpdateManyWithoutTaskNestedInput;
    tags?: Prisma.TagOnEntityUncheckedUpdateManyWithoutTaskNestedInput;
};
export type TaskCreateManyInput = {
    id?: number;
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    authorId: number;
    projectId: number;
    parentTaskId?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TaskUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TaskUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    authorId?: Prisma.IntFieldUpdateOperationsInput | number;
    projectId?: Prisma.IntFieldUpdateOperationsInput | number;
    parentTaskId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TaskListRelationFilter = {
    every?: Prisma.TaskWhereInput;
    some?: Prisma.TaskWhereInput;
    none?: Prisma.TaskWhereInput;
};
export type TaskOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type TaskNullableScalarRelationFilter = {
    is?: Prisma.TaskWhereInput | null;
    isNot?: Prisma.TaskWhereInput | null;
};
export type TaskCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    summary?: Prisma.SortOrder;
    dueDate?: Prisma.SortOrder;
    estimatedTime?: Prisma.SortOrder;
    actualTime?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
    authorId?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    parentTaskId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type TaskAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    estimatedTime?: Prisma.SortOrder;
    actualTime?: Prisma.SortOrder;
    authorId?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    parentTaskId?: Prisma.SortOrder;
};
export type TaskMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    summary?: Prisma.SortOrder;
    dueDate?: Prisma.SortOrder;
    estimatedTime?: Prisma.SortOrder;
    actualTime?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
    authorId?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    parentTaskId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type TaskMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    summary?: Prisma.SortOrder;
    dueDate?: Prisma.SortOrder;
    estimatedTime?: Prisma.SortOrder;
    actualTime?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
    authorId?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    parentTaskId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type TaskSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    estimatedTime?: Prisma.SortOrder;
    actualTime?: Prisma.SortOrder;
    authorId?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    parentTaskId?: Prisma.SortOrder;
};
export type TaskScalarRelationFilter = {
    is?: Prisma.TaskWhereInput;
    isNot?: Prisma.TaskWhereInput;
};
export type TaskCreateNestedManyWithoutAssigneesInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutAssigneesInput, Prisma.TaskUncheckedCreateWithoutAssigneesInput> | Prisma.TaskCreateWithoutAssigneesInput[] | Prisma.TaskUncheckedCreateWithoutAssigneesInput[];
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutAssigneesInput | Prisma.TaskCreateOrConnectWithoutAssigneesInput[];
    connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
};
export type TaskCreateNestedManyWithoutAuthorInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutAuthorInput, Prisma.TaskUncheckedCreateWithoutAuthorInput> | Prisma.TaskCreateWithoutAuthorInput[] | Prisma.TaskUncheckedCreateWithoutAuthorInput[];
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutAuthorInput | Prisma.TaskCreateOrConnectWithoutAuthorInput[];
    createMany?: Prisma.TaskCreateManyAuthorInputEnvelope;
    connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
};
export type TaskUncheckedCreateNestedManyWithoutAssigneesInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutAssigneesInput, Prisma.TaskUncheckedCreateWithoutAssigneesInput> | Prisma.TaskCreateWithoutAssigneesInput[] | Prisma.TaskUncheckedCreateWithoutAssigneesInput[];
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutAssigneesInput | Prisma.TaskCreateOrConnectWithoutAssigneesInput[];
    connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
};
export type TaskUncheckedCreateNestedManyWithoutAuthorInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutAuthorInput, Prisma.TaskUncheckedCreateWithoutAuthorInput> | Prisma.TaskCreateWithoutAuthorInput[] | Prisma.TaskUncheckedCreateWithoutAuthorInput[];
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutAuthorInput | Prisma.TaskCreateOrConnectWithoutAuthorInput[];
    createMany?: Prisma.TaskCreateManyAuthorInputEnvelope;
    connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
};
export type TaskUpdateManyWithoutAssigneesNestedInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutAssigneesInput, Prisma.TaskUncheckedCreateWithoutAssigneesInput> | Prisma.TaskCreateWithoutAssigneesInput[] | Prisma.TaskUncheckedCreateWithoutAssigneesInput[];
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutAssigneesInput | Prisma.TaskCreateOrConnectWithoutAssigneesInput[];
    upsert?: Prisma.TaskUpsertWithWhereUniqueWithoutAssigneesInput | Prisma.TaskUpsertWithWhereUniqueWithoutAssigneesInput[];
    set?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    disconnect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    delete?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    update?: Prisma.TaskUpdateWithWhereUniqueWithoutAssigneesInput | Prisma.TaskUpdateWithWhereUniqueWithoutAssigneesInput[];
    updateMany?: Prisma.TaskUpdateManyWithWhereWithoutAssigneesInput | Prisma.TaskUpdateManyWithWhereWithoutAssigneesInput[];
    deleteMany?: Prisma.TaskScalarWhereInput | Prisma.TaskScalarWhereInput[];
};
export type TaskUpdateManyWithoutAuthorNestedInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutAuthorInput, Prisma.TaskUncheckedCreateWithoutAuthorInput> | Prisma.TaskCreateWithoutAuthorInput[] | Prisma.TaskUncheckedCreateWithoutAuthorInput[];
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutAuthorInput | Prisma.TaskCreateOrConnectWithoutAuthorInput[];
    upsert?: Prisma.TaskUpsertWithWhereUniqueWithoutAuthorInput | Prisma.TaskUpsertWithWhereUniqueWithoutAuthorInput[];
    createMany?: Prisma.TaskCreateManyAuthorInputEnvelope;
    set?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    disconnect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    delete?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    update?: Prisma.TaskUpdateWithWhereUniqueWithoutAuthorInput | Prisma.TaskUpdateWithWhereUniqueWithoutAuthorInput[];
    updateMany?: Prisma.TaskUpdateManyWithWhereWithoutAuthorInput | Prisma.TaskUpdateManyWithWhereWithoutAuthorInput[];
    deleteMany?: Prisma.TaskScalarWhereInput | Prisma.TaskScalarWhereInput[];
};
export type TaskUncheckedUpdateManyWithoutAssigneesNestedInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutAssigneesInput, Prisma.TaskUncheckedCreateWithoutAssigneesInput> | Prisma.TaskCreateWithoutAssigneesInput[] | Prisma.TaskUncheckedCreateWithoutAssigneesInput[];
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutAssigneesInput | Prisma.TaskCreateOrConnectWithoutAssigneesInput[];
    upsert?: Prisma.TaskUpsertWithWhereUniqueWithoutAssigneesInput | Prisma.TaskUpsertWithWhereUniqueWithoutAssigneesInput[];
    set?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    disconnect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    delete?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    update?: Prisma.TaskUpdateWithWhereUniqueWithoutAssigneesInput | Prisma.TaskUpdateWithWhereUniqueWithoutAssigneesInput[];
    updateMany?: Prisma.TaskUpdateManyWithWhereWithoutAssigneesInput | Prisma.TaskUpdateManyWithWhereWithoutAssigneesInput[];
    deleteMany?: Prisma.TaskScalarWhereInput | Prisma.TaskScalarWhereInput[];
};
export type TaskUncheckedUpdateManyWithoutAuthorNestedInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutAuthorInput, Prisma.TaskUncheckedCreateWithoutAuthorInput> | Prisma.TaskCreateWithoutAuthorInput[] | Prisma.TaskUncheckedCreateWithoutAuthorInput[];
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutAuthorInput | Prisma.TaskCreateOrConnectWithoutAuthorInput[];
    upsert?: Prisma.TaskUpsertWithWhereUniqueWithoutAuthorInput | Prisma.TaskUpsertWithWhereUniqueWithoutAuthorInput[];
    createMany?: Prisma.TaskCreateManyAuthorInputEnvelope;
    set?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    disconnect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    delete?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    update?: Prisma.TaskUpdateWithWhereUniqueWithoutAuthorInput | Prisma.TaskUpdateWithWhereUniqueWithoutAuthorInput[];
    updateMany?: Prisma.TaskUpdateManyWithWhereWithoutAuthorInput | Prisma.TaskUpdateManyWithWhereWithoutAuthorInput[];
    deleteMany?: Prisma.TaskScalarWhereInput | Prisma.TaskScalarWhereInput[];
};
export type TaskCreateNestedManyWithoutProjectInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutProjectInput, Prisma.TaskUncheckedCreateWithoutProjectInput> | Prisma.TaskCreateWithoutProjectInput[] | Prisma.TaskUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutProjectInput | Prisma.TaskCreateOrConnectWithoutProjectInput[];
    createMany?: Prisma.TaskCreateManyProjectInputEnvelope;
    connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
};
export type TaskUncheckedCreateNestedManyWithoutProjectInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutProjectInput, Prisma.TaskUncheckedCreateWithoutProjectInput> | Prisma.TaskCreateWithoutProjectInput[] | Prisma.TaskUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutProjectInput | Prisma.TaskCreateOrConnectWithoutProjectInput[];
    createMany?: Prisma.TaskCreateManyProjectInputEnvelope;
    connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
};
export type TaskUpdateManyWithoutProjectNestedInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutProjectInput, Prisma.TaskUncheckedCreateWithoutProjectInput> | Prisma.TaskCreateWithoutProjectInput[] | Prisma.TaskUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutProjectInput | Prisma.TaskCreateOrConnectWithoutProjectInput[];
    upsert?: Prisma.TaskUpsertWithWhereUniqueWithoutProjectInput | Prisma.TaskUpsertWithWhereUniqueWithoutProjectInput[];
    createMany?: Prisma.TaskCreateManyProjectInputEnvelope;
    set?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    disconnect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    delete?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    update?: Prisma.TaskUpdateWithWhereUniqueWithoutProjectInput | Prisma.TaskUpdateWithWhereUniqueWithoutProjectInput[];
    updateMany?: Prisma.TaskUpdateManyWithWhereWithoutProjectInput | Prisma.TaskUpdateManyWithWhereWithoutProjectInput[];
    deleteMany?: Prisma.TaskScalarWhereInput | Prisma.TaskScalarWhereInput[];
};
export type TaskUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutProjectInput, Prisma.TaskUncheckedCreateWithoutProjectInput> | Prisma.TaskCreateWithoutProjectInput[] | Prisma.TaskUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutProjectInput | Prisma.TaskCreateOrConnectWithoutProjectInput[];
    upsert?: Prisma.TaskUpsertWithWhereUniqueWithoutProjectInput | Prisma.TaskUpsertWithWhereUniqueWithoutProjectInput[];
    createMany?: Prisma.TaskCreateManyProjectInputEnvelope;
    set?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    disconnect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    delete?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    update?: Prisma.TaskUpdateWithWhereUniqueWithoutProjectInput | Prisma.TaskUpdateWithWhereUniqueWithoutProjectInput[];
    updateMany?: Prisma.TaskUpdateManyWithWhereWithoutProjectInput | Prisma.TaskUpdateManyWithWhereWithoutProjectInput[];
    deleteMany?: Prisma.TaskScalarWhereInput | Prisma.TaskScalarWhereInput[];
};
export type TaskCreateNestedOneWithoutSubtasksInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutSubtasksInput, Prisma.TaskUncheckedCreateWithoutSubtasksInput>;
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutSubtasksInput;
    connect?: Prisma.TaskWhereUniqueInput;
};
export type TaskCreateNestedManyWithoutParentTaskInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutParentTaskInput, Prisma.TaskUncheckedCreateWithoutParentTaskInput> | Prisma.TaskCreateWithoutParentTaskInput[] | Prisma.TaskUncheckedCreateWithoutParentTaskInput[];
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutParentTaskInput | Prisma.TaskCreateOrConnectWithoutParentTaskInput[];
    createMany?: Prisma.TaskCreateManyParentTaskInputEnvelope;
    connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
};
export type TaskUncheckedCreateNestedManyWithoutParentTaskInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutParentTaskInput, Prisma.TaskUncheckedCreateWithoutParentTaskInput> | Prisma.TaskCreateWithoutParentTaskInput[] | Prisma.TaskUncheckedCreateWithoutParentTaskInput[];
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutParentTaskInput | Prisma.TaskCreateOrConnectWithoutParentTaskInput[];
    createMany?: Prisma.TaskCreateManyParentTaskInputEnvelope;
    connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
};
export type TaskUpdateOneWithoutSubtasksNestedInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutSubtasksInput, Prisma.TaskUncheckedCreateWithoutSubtasksInput>;
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutSubtasksInput;
    upsert?: Prisma.TaskUpsertWithoutSubtasksInput;
    disconnect?: Prisma.TaskWhereInput | boolean;
    delete?: Prisma.TaskWhereInput | boolean;
    connect?: Prisma.TaskWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TaskUpdateToOneWithWhereWithoutSubtasksInput, Prisma.TaskUpdateWithoutSubtasksInput>, Prisma.TaskUncheckedUpdateWithoutSubtasksInput>;
};
export type TaskUpdateManyWithoutParentTaskNestedInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutParentTaskInput, Prisma.TaskUncheckedCreateWithoutParentTaskInput> | Prisma.TaskCreateWithoutParentTaskInput[] | Prisma.TaskUncheckedCreateWithoutParentTaskInput[];
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutParentTaskInput | Prisma.TaskCreateOrConnectWithoutParentTaskInput[];
    upsert?: Prisma.TaskUpsertWithWhereUniqueWithoutParentTaskInput | Prisma.TaskUpsertWithWhereUniqueWithoutParentTaskInput[];
    createMany?: Prisma.TaskCreateManyParentTaskInputEnvelope;
    set?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    disconnect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    delete?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    update?: Prisma.TaskUpdateWithWhereUniqueWithoutParentTaskInput | Prisma.TaskUpdateWithWhereUniqueWithoutParentTaskInput[];
    updateMany?: Prisma.TaskUpdateManyWithWhereWithoutParentTaskInput | Prisma.TaskUpdateManyWithWhereWithoutParentTaskInput[];
    deleteMany?: Prisma.TaskScalarWhereInput | Prisma.TaskScalarWhereInput[];
};
export type TaskUncheckedUpdateManyWithoutParentTaskNestedInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutParentTaskInput, Prisma.TaskUncheckedCreateWithoutParentTaskInput> | Prisma.TaskCreateWithoutParentTaskInput[] | Prisma.TaskUncheckedCreateWithoutParentTaskInput[];
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutParentTaskInput | Prisma.TaskCreateOrConnectWithoutParentTaskInput[];
    upsert?: Prisma.TaskUpsertWithWhereUniqueWithoutParentTaskInput | Prisma.TaskUpsertWithWhereUniqueWithoutParentTaskInput[];
    createMany?: Prisma.TaskCreateManyParentTaskInputEnvelope;
    set?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    disconnect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    delete?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    update?: Prisma.TaskUpdateWithWhereUniqueWithoutParentTaskInput | Prisma.TaskUpdateWithWhereUniqueWithoutParentTaskInput[];
    updateMany?: Prisma.TaskUpdateManyWithWhereWithoutParentTaskInput | Prisma.TaskUpdateManyWithWhereWithoutParentTaskInput[];
    deleteMany?: Prisma.TaskScalarWhereInput | Prisma.TaskScalarWhereInput[];
};
export type TaskCreateNestedOneWithoutDependenciesInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutDependenciesInput, Prisma.TaskUncheckedCreateWithoutDependenciesInput>;
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutDependenciesInput;
    connect?: Prisma.TaskWhereUniqueInput;
};
export type TaskCreateNestedOneWithoutDependentsInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutDependentsInput, Prisma.TaskUncheckedCreateWithoutDependentsInput>;
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutDependentsInput;
    connect?: Prisma.TaskWhereUniqueInput;
};
export type TaskUpdateOneRequiredWithoutDependenciesNestedInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutDependenciesInput, Prisma.TaskUncheckedCreateWithoutDependenciesInput>;
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutDependenciesInput;
    upsert?: Prisma.TaskUpsertWithoutDependenciesInput;
    connect?: Prisma.TaskWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TaskUpdateToOneWithWhereWithoutDependenciesInput, Prisma.TaskUpdateWithoutDependenciesInput>, Prisma.TaskUncheckedUpdateWithoutDependenciesInput>;
};
export type TaskUpdateOneRequiredWithoutDependentsNestedInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutDependentsInput, Prisma.TaskUncheckedCreateWithoutDependentsInput>;
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutDependentsInput;
    upsert?: Prisma.TaskUpsertWithoutDependentsInput;
    connect?: Prisma.TaskWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TaskUpdateToOneWithWhereWithoutDependentsInput, Prisma.TaskUpdateWithoutDependentsInput>, Prisma.TaskUncheckedUpdateWithoutDependentsInput>;
};
export type TaskCreateNestedOneWithoutCommentsInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutCommentsInput, Prisma.TaskUncheckedCreateWithoutCommentsInput>;
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutCommentsInput;
    connect?: Prisma.TaskWhereUniqueInput;
};
export type TaskUpdateOneWithoutCommentsNestedInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutCommentsInput, Prisma.TaskUncheckedCreateWithoutCommentsInput>;
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutCommentsInput;
    upsert?: Prisma.TaskUpsertWithoutCommentsInput;
    disconnect?: Prisma.TaskWhereInput | boolean;
    delete?: Prisma.TaskWhereInput | boolean;
    connect?: Prisma.TaskWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TaskUpdateToOneWithWhereWithoutCommentsInput, Prisma.TaskUpdateWithoutCommentsInput>, Prisma.TaskUncheckedUpdateWithoutCommentsInput>;
};
export type TaskCreateNestedOneWithoutAttachmentsInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutAttachmentsInput, Prisma.TaskUncheckedCreateWithoutAttachmentsInput>;
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutAttachmentsInput;
    connect?: Prisma.TaskWhereUniqueInput;
};
export type TaskUpdateOneWithoutAttachmentsNestedInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutAttachmentsInput, Prisma.TaskUncheckedCreateWithoutAttachmentsInput>;
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutAttachmentsInput;
    upsert?: Prisma.TaskUpsertWithoutAttachmentsInput;
    disconnect?: Prisma.TaskWhereInput | boolean;
    delete?: Prisma.TaskWhereInput | boolean;
    connect?: Prisma.TaskWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TaskUpdateToOneWithWhereWithoutAttachmentsInput, Prisma.TaskUpdateWithoutAttachmentsInput>, Prisma.TaskUncheckedUpdateWithoutAttachmentsInput>;
};
export type TaskCreateNestedOneWithoutTagsInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutTagsInput, Prisma.TaskUncheckedCreateWithoutTagsInput>;
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutTagsInput;
    connect?: Prisma.TaskWhereUniqueInput;
};
export type TaskUpdateOneWithoutTagsNestedInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutTagsInput, Prisma.TaskUncheckedCreateWithoutTagsInput>;
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutTagsInput;
    upsert?: Prisma.TaskUpsertWithoutTagsInput;
    disconnect?: Prisma.TaskWhereInput | boolean;
    delete?: Prisma.TaskWhereInput | boolean;
    connect?: Prisma.TaskWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TaskUpdateToOneWithWhereWithoutTagsInput, Prisma.TaskUpdateWithoutTagsInput>, Prisma.TaskUncheckedUpdateWithoutTagsInput>;
};
export type TaskCreateWithoutAssigneesInput = {
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    author: Prisma.UserCreateNestedOneWithoutCreatedTasksInput;
    project: Prisma.ProjectCreateNestedOneWithoutTasksInput;
    parentTask?: Prisma.TaskCreateNestedOneWithoutSubtasksInput;
    subtasks?: Prisma.TaskCreateNestedManyWithoutParentTaskInput;
    dependencies?: Prisma.TaskDependencyCreateNestedManyWithoutFromInput;
    dependents?: Prisma.TaskDependencyCreateNestedManyWithoutToInput;
    comments?: Prisma.CommentCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.AttachmentCreateNestedManyWithoutTaskInput;
    tags?: Prisma.TagOnEntityCreateNestedManyWithoutTaskInput;
};
export type TaskUncheckedCreateWithoutAssigneesInput = {
    id?: number;
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    authorId: number;
    projectId: number;
    parentTaskId?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    subtasks?: Prisma.TaskUncheckedCreateNestedManyWithoutParentTaskInput;
    dependencies?: Prisma.TaskDependencyUncheckedCreateNestedManyWithoutFromInput;
    dependents?: Prisma.TaskDependencyUncheckedCreateNestedManyWithoutToInput;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.AttachmentUncheckedCreateNestedManyWithoutTaskInput;
    tags?: Prisma.TagOnEntityUncheckedCreateNestedManyWithoutTaskInput;
};
export type TaskCreateOrConnectWithoutAssigneesInput = {
    where: Prisma.TaskWhereUniqueInput;
    create: Prisma.XOR<Prisma.TaskCreateWithoutAssigneesInput, Prisma.TaskUncheckedCreateWithoutAssigneesInput>;
};
export type TaskCreateWithoutAuthorInput = {
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assignees?: Prisma.UserCreateNestedManyWithoutAssignedTasksInput;
    project: Prisma.ProjectCreateNestedOneWithoutTasksInput;
    parentTask?: Prisma.TaskCreateNestedOneWithoutSubtasksInput;
    subtasks?: Prisma.TaskCreateNestedManyWithoutParentTaskInput;
    dependencies?: Prisma.TaskDependencyCreateNestedManyWithoutFromInput;
    dependents?: Prisma.TaskDependencyCreateNestedManyWithoutToInput;
    comments?: Prisma.CommentCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.AttachmentCreateNestedManyWithoutTaskInput;
    tags?: Prisma.TagOnEntityCreateNestedManyWithoutTaskInput;
};
export type TaskUncheckedCreateWithoutAuthorInput = {
    id?: number;
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    projectId: number;
    parentTaskId?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assignees?: Prisma.UserUncheckedCreateNestedManyWithoutAssignedTasksInput;
    subtasks?: Prisma.TaskUncheckedCreateNestedManyWithoutParentTaskInput;
    dependencies?: Prisma.TaskDependencyUncheckedCreateNestedManyWithoutFromInput;
    dependents?: Prisma.TaskDependencyUncheckedCreateNestedManyWithoutToInput;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.AttachmentUncheckedCreateNestedManyWithoutTaskInput;
    tags?: Prisma.TagOnEntityUncheckedCreateNestedManyWithoutTaskInput;
};
export type TaskCreateOrConnectWithoutAuthorInput = {
    where: Prisma.TaskWhereUniqueInput;
    create: Prisma.XOR<Prisma.TaskCreateWithoutAuthorInput, Prisma.TaskUncheckedCreateWithoutAuthorInput>;
};
export type TaskCreateManyAuthorInputEnvelope = {
    data: Prisma.TaskCreateManyAuthorInput | Prisma.TaskCreateManyAuthorInput[];
    skipDuplicates?: boolean;
};
export type TaskUpsertWithWhereUniqueWithoutAssigneesInput = {
    where: Prisma.TaskWhereUniqueInput;
    update: Prisma.XOR<Prisma.TaskUpdateWithoutAssigneesInput, Prisma.TaskUncheckedUpdateWithoutAssigneesInput>;
    create: Prisma.XOR<Prisma.TaskCreateWithoutAssigneesInput, Prisma.TaskUncheckedCreateWithoutAssigneesInput>;
};
export type TaskUpdateWithWhereUniqueWithoutAssigneesInput = {
    where: Prisma.TaskWhereUniqueInput;
    data: Prisma.XOR<Prisma.TaskUpdateWithoutAssigneesInput, Prisma.TaskUncheckedUpdateWithoutAssigneesInput>;
};
export type TaskUpdateManyWithWhereWithoutAssigneesInput = {
    where: Prisma.TaskScalarWhereInput;
    data: Prisma.XOR<Prisma.TaskUpdateManyMutationInput, Prisma.TaskUncheckedUpdateManyWithoutAssigneesInput>;
};
export type TaskScalarWhereInput = {
    AND?: Prisma.TaskScalarWhereInput | Prisma.TaskScalarWhereInput[];
    OR?: Prisma.TaskScalarWhereInput[];
    NOT?: Prisma.TaskScalarWhereInput | Prisma.TaskScalarWhereInput[];
    id?: Prisma.IntFilter<"Task"> | number;
    name?: Prisma.StringFilter<"Task"> | string;
    description?: Prisma.StringNullableFilter<"Task"> | string | null;
    status?: Prisma.EnumStatusFilter<"Task"> | $Enums.Status;
    priority?: Prisma.EnumPriorityFilter<"Task"> | $Enums.Priority;
    summary?: Prisma.StringNullableFilter<"Task"> | string | null;
    dueDate?: Prisma.DateTimeNullableFilter<"Task"> | Date | string | null;
    estimatedTime?: Prisma.IntNullableFilter<"Task"> | number | null;
    actualTime?: Prisma.IntNullableFilter<"Task"> | number | null;
    completedAt?: Prisma.DateTimeNullableFilter<"Task"> | Date | string | null;
    authorId?: Prisma.IntFilter<"Task"> | number;
    projectId?: Prisma.IntFilter<"Task"> | number;
    parentTaskId?: Prisma.IntNullableFilter<"Task"> | number | null;
    createdAt?: Prisma.DateTimeFilter<"Task"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Task"> | Date | string;
};
export type TaskUpsertWithWhereUniqueWithoutAuthorInput = {
    where: Prisma.TaskWhereUniqueInput;
    update: Prisma.XOR<Prisma.TaskUpdateWithoutAuthorInput, Prisma.TaskUncheckedUpdateWithoutAuthorInput>;
    create: Prisma.XOR<Prisma.TaskCreateWithoutAuthorInput, Prisma.TaskUncheckedCreateWithoutAuthorInput>;
};
export type TaskUpdateWithWhereUniqueWithoutAuthorInput = {
    where: Prisma.TaskWhereUniqueInput;
    data: Prisma.XOR<Prisma.TaskUpdateWithoutAuthorInput, Prisma.TaskUncheckedUpdateWithoutAuthorInput>;
};
export type TaskUpdateManyWithWhereWithoutAuthorInput = {
    where: Prisma.TaskScalarWhereInput;
    data: Prisma.XOR<Prisma.TaskUpdateManyMutationInput, Prisma.TaskUncheckedUpdateManyWithoutAuthorInput>;
};
export type TaskCreateWithoutProjectInput = {
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    author: Prisma.UserCreateNestedOneWithoutCreatedTasksInput;
    assignees?: Prisma.UserCreateNestedManyWithoutAssignedTasksInput;
    parentTask?: Prisma.TaskCreateNestedOneWithoutSubtasksInput;
    subtasks?: Prisma.TaskCreateNestedManyWithoutParentTaskInput;
    dependencies?: Prisma.TaskDependencyCreateNestedManyWithoutFromInput;
    dependents?: Prisma.TaskDependencyCreateNestedManyWithoutToInput;
    comments?: Prisma.CommentCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.AttachmentCreateNestedManyWithoutTaskInput;
    tags?: Prisma.TagOnEntityCreateNestedManyWithoutTaskInput;
};
export type TaskUncheckedCreateWithoutProjectInput = {
    id?: number;
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    authorId: number;
    parentTaskId?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assignees?: Prisma.UserUncheckedCreateNestedManyWithoutAssignedTasksInput;
    subtasks?: Prisma.TaskUncheckedCreateNestedManyWithoutParentTaskInput;
    dependencies?: Prisma.TaskDependencyUncheckedCreateNestedManyWithoutFromInput;
    dependents?: Prisma.TaskDependencyUncheckedCreateNestedManyWithoutToInput;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.AttachmentUncheckedCreateNestedManyWithoutTaskInput;
    tags?: Prisma.TagOnEntityUncheckedCreateNestedManyWithoutTaskInput;
};
export type TaskCreateOrConnectWithoutProjectInput = {
    where: Prisma.TaskWhereUniqueInput;
    create: Prisma.XOR<Prisma.TaskCreateWithoutProjectInput, Prisma.TaskUncheckedCreateWithoutProjectInput>;
};
export type TaskCreateManyProjectInputEnvelope = {
    data: Prisma.TaskCreateManyProjectInput | Prisma.TaskCreateManyProjectInput[];
    skipDuplicates?: boolean;
};
export type TaskUpsertWithWhereUniqueWithoutProjectInput = {
    where: Prisma.TaskWhereUniqueInput;
    update: Prisma.XOR<Prisma.TaskUpdateWithoutProjectInput, Prisma.TaskUncheckedUpdateWithoutProjectInput>;
    create: Prisma.XOR<Prisma.TaskCreateWithoutProjectInput, Prisma.TaskUncheckedCreateWithoutProjectInput>;
};
export type TaskUpdateWithWhereUniqueWithoutProjectInput = {
    where: Prisma.TaskWhereUniqueInput;
    data: Prisma.XOR<Prisma.TaskUpdateWithoutProjectInput, Prisma.TaskUncheckedUpdateWithoutProjectInput>;
};
export type TaskUpdateManyWithWhereWithoutProjectInput = {
    where: Prisma.TaskScalarWhereInput;
    data: Prisma.XOR<Prisma.TaskUpdateManyMutationInput, Prisma.TaskUncheckedUpdateManyWithoutProjectInput>;
};
export type TaskCreateWithoutSubtasksInput = {
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    author: Prisma.UserCreateNestedOneWithoutCreatedTasksInput;
    assignees?: Prisma.UserCreateNestedManyWithoutAssignedTasksInput;
    project: Prisma.ProjectCreateNestedOneWithoutTasksInput;
    parentTask?: Prisma.TaskCreateNestedOneWithoutSubtasksInput;
    dependencies?: Prisma.TaskDependencyCreateNestedManyWithoutFromInput;
    dependents?: Prisma.TaskDependencyCreateNestedManyWithoutToInput;
    comments?: Prisma.CommentCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.AttachmentCreateNestedManyWithoutTaskInput;
    tags?: Prisma.TagOnEntityCreateNestedManyWithoutTaskInput;
};
export type TaskUncheckedCreateWithoutSubtasksInput = {
    id?: number;
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    authorId: number;
    projectId: number;
    parentTaskId?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assignees?: Prisma.UserUncheckedCreateNestedManyWithoutAssignedTasksInput;
    dependencies?: Prisma.TaskDependencyUncheckedCreateNestedManyWithoutFromInput;
    dependents?: Prisma.TaskDependencyUncheckedCreateNestedManyWithoutToInput;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.AttachmentUncheckedCreateNestedManyWithoutTaskInput;
    tags?: Prisma.TagOnEntityUncheckedCreateNestedManyWithoutTaskInput;
};
export type TaskCreateOrConnectWithoutSubtasksInput = {
    where: Prisma.TaskWhereUniqueInput;
    create: Prisma.XOR<Prisma.TaskCreateWithoutSubtasksInput, Prisma.TaskUncheckedCreateWithoutSubtasksInput>;
};
export type TaskCreateWithoutParentTaskInput = {
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    author: Prisma.UserCreateNestedOneWithoutCreatedTasksInput;
    assignees?: Prisma.UserCreateNestedManyWithoutAssignedTasksInput;
    project: Prisma.ProjectCreateNestedOneWithoutTasksInput;
    subtasks?: Prisma.TaskCreateNestedManyWithoutParentTaskInput;
    dependencies?: Prisma.TaskDependencyCreateNestedManyWithoutFromInput;
    dependents?: Prisma.TaskDependencyCreateNestedManyWithoutToInput;
    comments?: Prisma.CommentCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.AttachmentCreateNestedManyWithoutTaskInput;
    tags?: Prisma.TagOnEntityCreateNestedManyWithoutTaskInput;
};
export type TaskUncheckedCreateWithoutParentTaskInput = {
    id?: number;
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    authorId: number;
    projectId: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assignees?: Prisma.UserUncheckedCreateNestedManyWithoutAssignedTasksInput;
    subtasks?: Prisma.TaskUncheckedCreateNestedManyWithoutParentTaskInput;
    dependencies?: Prisma.TaskDependencyUncheckedCreateNestedManyWithoutFromInput;
    dependents?: Prisma.TaskDependencyUncheckedCreateNestedManyWithoutToInput;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.AttachmentUncheckedCreateNestedManyWithoutTaskInput;
    tags?: Prisma.TagOnEntityUncheckedCreateNestedManyWithoutTaskInput;
};
export type TaskCreateOrConnectWithoutParentTaskInput = {
    where: Prisma.TaskWhereUniqueInput;
    create: Prisma.XOR<Prisma.TaskCreateWithoutParentTaskInput, Prisma.TaskUncheckedCreateWithoutParentTaskInput>;
};
export type TaskCreateManyParentTaskInputEnvelope = {
    data: Prisma.TaskCreateManyParentTaskInput | Prisma.TaskCreateManyParentTaskInput[];
    skipDuplicates?: boolean;
};
export type TaskUpsertWithoutSubtasksInput = {
    update: Prisma.XOR<Prisma.TaskUpdateWithoutSubtasksInput, Prisma.TaskUncheckedUpdateWithoutSubtasksInput>;
    create: Prisma.XOR<Prisma.TaskCreateWithoutSubtasksInput, Prisma.TaskUncheckedCreateWithoutSubtasksInput>;
    where?: Prisma.TaskWhereInput;
};
export type TaskUpdateToOneWithWhereWithoutSubtasksInput = {
    where?: Prisma.TaskWhereInput;
    data: Prisma.XOR<Prisma.TaskUpdateWithoutSubtasksInput, Prisma.TaskUncheckedUpdateWithoutSubtasksInput>;
};
export type TaskUpdateWithoutSubtasksInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    author?: Prisma.UserUpdateOneRequiredWithoutCreatedTasksNestedInput;
    assignees?: Prisma.UserUpdateManyWithoutAssignedTasksNestedInput;
    project?: Prisma.ProjectUpdateOneRequiredWithoutTasksNestedInput;
    parentTask?: Prisma.TaskUpdateOneWithoutSubtasksNestedInput;
    dependencies?: Prisma.TaskDependencyUpdateManyWithoutFromNestedInput;
    dependents?: Prisma.TaskDependencyUpdateManyWithoutToNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.AttachmentUpdateManyWithoutTaskNestedInput;
    tags?: Prisma.TagOnEntityUpdateManyWithoutTaskNestedInput;
};
export type TaskUncheckedUpdateWithoutSubtasksInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    authorId?: Prisma.IntFieldUpdateOperationsInput | number;
    projectId?: Prisma.IntFieldUpdateOperationsInput | number;
    parentTaskId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assignees?: Prisma.UserUncheckedUpdateManyWithoutAssignedTasksNestedInput;
    dependencies?: Prisma.TaskDependencyUncheckedUpdateManyWithoutFromNestedInput;
    dependents?: Prisma.TaskDependencyUncheckedUpdateManyWithoutToNestedInput;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.AttachmentUncheckedUpdateManyWithoutTaskNestedInput;
    tags?: Prisma.TagOnEntityUncheckedUpdateManyWithoutTaskNestedInput;
};
export type TaskUpsertWithWhereUniqueWithoutParentTaskInput = {
    where: Prisma.TaskWhereUniqueInput;
    update: Prisma.XOR<Prisma.TaskUpdateWithoutParentTaskInput, Prisma.TaskUncheckedUpdateWithoutParentTaskInput>;
    create: Prisma.XOR<Prisma.TaskCreateWithoutParentTaskInput, Prisma.TaskUncheckedCreateWithoutParentTaskInput>;
};
export type TaskUpdateWithWhereUniqueWithoutParentTaskInput = {
    where: Prisma.TaskWhereUniqueInput;
    data: Prisma.XOR<Prisma.TaskUpdateWithoutParentTaskInput, Prisma.TaskUncheckedUpdateWithoutParentTaskInput>;
};
export type TaskUpdateManyWithWhereWithoutParentTaskInput = {
    where: Prisma.TaskScalarWhereInput;
    data: Prisma.XOR<Prisma.TaskUpdateManyMutationInput, Prisma.TaskUncheckedUpdateManyWithoutParentTaskInput>;
};
export type TaskCreateWithoutDependenciesInput = {
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    author: Prisma.UserCreateNestedOneWithoutCreatedTasksInput;
    assignees?: Prisma.UserCreateNestedManyWithoutAssignedTasksInput;
    project: Prisma.ProjectCreateNestedOneWithoutTasksInput;
    parentTask?: Prisma.TaskCreateNestedOneWithoutSubtasksInput;
    subtasks?: Prisma.TaskCreateNestedManyWithoutParentTaskInput;
    dependents?: Prisma.TaskDependencyCreateNestedManyWithoutToInput;
    comments?: Prisma.CommentCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.AttachmentCreateNestedManyWithoutTaskInput;
    tags?: Prisma.TagOnEntityCreateNestedManyWithoutTaskInput;
};
export type TaskUncheckedCreateWithoutDependenciesInput = {
    id?: number;
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    authorId: number;
    projectId: number;
    parentTaskId?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assignees?: Prisma.UserUncheckedCreateNestedManyWithoutAssignedTasksInput;
    subtasks?: Prisma.TaskUncheckedCreateNestedManyWithoutParentTaskInput;
    dependents?: Prisma.TaskDependencyUncheckedCreateNestedManyWithoutToInput;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.AttachmentUncheckedCreateNestedManyWithoutTaskInput;
    tags?: Prisma.TagOnEntityUncheckedCreateNestedManyWithoutTaskInput;
};
export type TaskCreateOrConnectWithoutDependenciesInput = {
    where: Prisma.TaskWhereUniqueInput;
    create: Prisma.XOR<Prisma.TaskCreateWithoutDependenciesInput, Prisma.TaskUncheckedCreateWithoutDependenciesInput>;
};
export type TaskCreateWithoutDependentsInput = {
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    author: Prisma.UserCreateNestedOneWithoutCreatedTasksInput;
    assignees?: Prisma.UserCreateNestedManyWithoutAssignedTasksInput;
    project: Prisma.ProjectCreateNestedOneWithoutTasksInput;
    parentTask?: Prisma.TaskCreateNestedOneWithoutSubtasksInput;
    subtasks?: Prisma.TaskCreateNestedManyWithoutParentTaskInput;
    dependencies?: Prisma.TaskDependencyCreateNestedManyWithoutFromInput;
    comments?: Prisma.CommentCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.AttachmentCreateNestedManyWithoutTaskInput;
    tags?: Prisma.TagOnEntityCreateNestedManyWithoutTaskInput;
};
export type TaskUncheckedCreateWithoutDependentsInput = {
    id?: number;
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    authorId: number;
    projectId: number;
    parentTaskId?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assignees?: Prisma.UserUncheckedCreateNestedManyWithoutAssignedTasksInput;
    subtasks?: Prisma.TaskUncheckedCreateNestedManyWithoutParentTaskInput;
    dependencies?: Prisma.TaskDependencyUncheckedCreateNestedManyWithoutFromInput;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.AttachmentUncheckedCreateNestedManyWithoutTaskInput;
    tags?: Prisma.TagOnEntityUncheckedCreateNestedManyWithoutTaskInput;
};
export type TaskCreateOrConnectWithoutDependentsInput = {
    where: Prisma.TaskWhereUniqueInput;
    create: Prisma.XOR<Prisma.TaskCreateWithoutDependentsInput, Prisma.TaskUncheckedCreateWithoutDependentsInput>;
};
export type TaskUpsertWithoutDependenciesInput = {
    update: Prisma.XOR<Prisma.TaskUpdateWithoutDependenciesInput, Prisma.TaskUncheckedUpdateWithoutDependenciesInput>;
    create: Prisma.XOR<Prisma.TaskCreateWithoutDependenciesInput, Prisma.TaskUncheckedCreateWithoutDependenciesInput>;
    where?: Prisma.TaskWhereInput;
};
export type TaskUpdateToOneWithWhereWithoutDependenciesInput = {
    where?: Prisma.TaskWhereInput;
    data: Prisma.XOR<Prisma.TaskUpdateWithoutDependenciesInput, Prisma.TaskUncheckedUpdateWithoutDependenciesInput>;
};
export type TaskUpdateWithoutDependenciesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    author?: Prisma.UserUpdateOneRequiredWithoutCreatedTasksNestedInput;
    assignees?: Prisma.UserUpdateManyWithoutAssignedTasksNestedInput;
    project?: Prisma.ProjectUpdateOneRequiredWithoutTasksNestedInput;
    parentTask?: Prisma.TaskUpdateOneWithoutSubtasksNestedInput;
    subtasks?: Prisma.TaskUpdateManyWithoutParentTaskNestedInput;
    dependents?: Prisma.TaskDependencyUpdateManyWithoutToNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.AttachmentUpdateManyWithoutTaskNestedInput;
    tags?: Prisma.TagOnEntityUpdateManyWithoutTaskNestedInput;
};
export type TaskUncheckedUpdateWithoutDependenciesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    authorId?: Prisma.IntFieldUpdateOperationsInput | number;
    projectId?: Prisma.IntFieldUpdateOperationsInput | number;
    parentTaskId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assignees?: Prisma.UserUncheckedUpdateManyWithoutAssignedTasksNestedInput;
    subtasks?: Prisma.TaskUncheckedUpdateManyWithoutParentTaskNestedInput;
    dependents?: Prisma.TaskDependencyUncheckedUpdateManyWithoutToNestedInput;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.AttachmentUncheckedUpdateManyWithoutTaskNestedInput;
    tags?: Prisma.TagOnEntityUncheckedUpdateManyWithoutTaskNestedInput;
};
export type TaskUpsertWithoutDependentsInput = {
    update: Prisma.XOR<Prisma.TaskUpdateWithoutDependentsInput, Prisma.TaskUncheckedUpdateWithoutDependentsInput>;
    create: Prisma.XOR<Prisma.TaskCreateWithoutDependentsInput, Prisma.TaskUncheckedCreateWithoutDependentsInput>;
    where?: Prisma.TaskWhereInput;
};
export type TaskUpdateToOneWithWhereWithoutDependentsInput = {
    where?: Prisma.TaskWhereInput;
    data: Prisma.XOR<Prisma.TaskUpdateWithoutDependentsInput, Prisma.TaskUncheckedUpdateWithoutDependentsInput>;
};
export type TaskUpdateWithoutDependentsInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    author?: Prisma.UserUpdateOneRequiredWithoutCreatedTasksNestedInput;
    assignees?: Prisma.UserUpdateManyWithoutAssignedTasksNestedInput;
    project?: Prisma.ProjectUpdateOneRequiredWithoutTasksNestedInput;
    parentTask?: Prisma.TaskUpdateOneWithoutSubtasksNestedInput;
    subtasks?: Prisma.TaskUpdateManyWithoutParentTaskNestedInput;
    dependencies?: Prisma.TaskDependencyUpdateManyWithoutFromNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.AttachmentUpdateManyWithoutTaskNestedInput;
    tags?: Prisma.TagOnEntityUpdateManyWithoutTaskNestedInput;
};
export type TaskUncheckedUpdateWithoutDependentsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    authorId?: Prisma.IntFieldUpdateOperationsInput | number;
    projectId?: Prisma.IntFieldUpdateOperationsInput | number;
    parentTaskId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assignees?: Prisma.UserUncheckedUpdateManyWithoutAssignedTasksNestedInput;
    subtasks?: Prisma.TaskUncheckedUpdateManyWithoutParentTaskNestedInput;
    dependencies?: Prisma.TaskDependencyUncheckedUpdateManyWithoutFromNestedInput;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.AttachmentUncheckedUpdateManyWithoutTaskNestedInput;
    tags?: Prisma.TagOnEntityUncheckedUpdateManyWithoutTaskNestedInput;
};
export type TaskCreateWithoutCommentsInput = {
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    author: Prisma.UserCreateNestedOneWithoutCreatedTasksInput;
    assignees?: Prisma.UserCreateNestedManyWithoutAssignedTasksInput;
    project: Prisma.ProjectCreateNestedOneWithoutTasksInput;
    parentTask?: Prisma.TaskCreateNestedOneWithoutSubtasksInput;
    subtasks?: Prisma.TaskCreateNestedManyWithoutParentTaskInput;
    dependencies?: Prisma.TaskDependencyCreateNestedManyWithoutFromInput;
    dependents?: Prisma.TaskDependencyCreateNestedManyWithoutToInput;
    attachments?: Prisma.AttachmentCreateNestedManyWithoutTaskInput;
    tags?: Prisma.TagOnEntityCreateNestedManyWithoutTaskInput;
};
export type TaskUncheckedCreateWithoutCommentsInput = {
    id?: number;
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    authorId: number;
    projectId: number;
    parentTaskId?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assignees?: Prisma.UserUncheckedCreateNestedManyWithoutAssignedTasksInput;
    subtasks?: Prisma.TaskUncheckedCreateNestedManyWithoutParentTaskInput;
    dependencies?: Prisma.TaskDependencyUncheckedCreateNestedManyWithoutFromInput;
    dependents?: Prisma.TaskDependencyUncheckedCreateNestedManyWithoutToInput;
    attachments?: Prisma.AttachmentUncheckedCreateNestedManyWithoutTaskInput;
    tags?: Prisma.TagOnEntityUncheckedCreateNestedManyWithoutTaskInput;
};
export type TaskCreateOrConnectWithoutCommentsInput = {
    where: Prisma.TaskWhereUniqueInput;
    create: Prisma.XOR<Prisma.TaskCreateWithoutCommentsInput, Prisma.TaskUncheckedCreateWithoutCommentsInput>;
};
export type TaskUpsertWithoutCommentsInput = {
    update: Prisma.XOR<Prisma.TaskUpdateWithoutCommentsInput, Prisma.TaskUncheckedUpdateWithoutCommentsInput>;
    create: Prisma.XOR<Prisma.TaskCreateWithoutCommentsInput, Prisma.TaskUncheckedCreateWithoutCommentsInput>;
    where?: Prisma.TaskWhereInput;
};
export type TaskUpdateToOneWithWhereWithoutCommentsInput = {
    where?: Prisma.TaskWhereInput;
    data: Prisma.XOR<Prisma.TaskUpdateWithoutCommentsInput, Prisma.TaskUncheckedUpdateWithoutCommentsInput>;
};
export type TaskUpdateWithoutCommentsInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    author?: Prisma.UserUpdateOneRequiredWithoutCreatedTasksNestedInput;
    assignees?: Prisma.UserUpdateManyWithoutAssignedTasksNestedInput;
    project?: Prisma.ProjectUpdateOneRequiredWithoutTasksNestedInput;
    parentTask?: Prisma.TaskUpdateOneWithoutSubtasksNestedInput;
    subtasks?: Prisma.TaskUpdateManyWithoutParentTaskNestedInput;
    dependencies?: Prisma.TaskDependencyUpdateManyWithoutFromNestedInput;
    dependents?: Prisma.TaskDependencyUpdateManyWithoutToNestedInput;
    attachments?: Prisma.AttachmentUpdateManyWithoutTaskNestedInput;
    tags?: Prisma.TagOnEntityUpdateManyWithoutTaskNestedInput;
};
export type TaskUncheckedUpdateWithoutCommentsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    authorId?: Prisma.IntFieldUpdateOperationsInput | number;
    projectId?: Prisma.IntFieldUpdateOperationsInput | number;
    parentTaskId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assignees?: Prisma.UserUncheckedUpdateManyWithoutAssignedTasksNestedInput;
    subtasks?: Prisma.TaskUncheckedUpdateManyWithoutParentTaskNestedInput;
    dependencies?: Prisma.TaskDependencyUncheckedUpdateManyWithoutFromNestedInput;
    dependents?: Prisma.TaskDependencyUncheckedUpdateManyWithoutToNestedInput;
    attachments?: Prisma.AttachmentUncheckedUpdateManyWithoutTaskNestedInput;
    tags?: Prisma.TagOnEntityUncheckedUpdateManyWithoutTaskNestedInput;
};
export type TaskCreateWithoutAttachmentsInput = {
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    author: Prisma.UserCreateNestedOneWithoutCreatedTasksInput;
    assignees?: Prisma.UserCreateNestedManyWithoutAssignedTasksInput;
    project: Prisma.ProjectCreateNestedOneWithoutTasksInput;
    parentTask?: Prisma.TaskCreateNestedOneWithoutSubtasksInput;
    subtasks?: Prisma.TaskCreateNestedManyWithoutParentTaskInput;
    dependencies?: Prisma.TaskDependencyCreateNestedManyWithoutFromInput;
    dependents?: Prisma.TaskDependencyCreateNestedManyWithoutToInput;
    comments?: Prisma.CommentCreateNestedManyWithoutTaskInput;
    tags?: Prisma.TagOnEntityCreateNestedManyWithoutTaskInput;
};
export type TaskUncheckedCreateWithoutAttachmentsInput = {
    id?: number;
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    authorId: number;
    projectId: number;
    parentTaskId?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assignees?: Prisma.UserUncheckedCreateNestedManyWithoutAssignedTasksInput;
    subtasks?: Prisma.TaskUncheckedCreateNestedManyWithoutParentTaskInput;
    dependencies?: Prisma.TaskDependencyUncheckedCreateNestedManyWithoutFromInput;
    dependents?: Prisma.TaskDependencyUncheckedCreateNestedManyWithoutToInput;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutTaskInput;
    tags?: Prisma.TagOnEntityUncheckedCreateNestedManyWithoutTaskInput;
};
export type TaskCreateOrConnectWithoutAttachmentsInput = {
    where: Prisma.TaskWhereUniqueInput;
    create: Prisma.XOR<Prisma.TaskCreateWithoutAttachmentsInput, Prisma.TaskUncheckedCreateWithoutAttachmentsInput>;
};
export type TaskUpsertWithoutAttachmentsInput = {
    update: Prisma.XOR<Prisma.TaskUpdateWithoutAttachmentsInput, Prisma.TaskUncheckedUpdateWithoutAttachmentsInput>;
    create: Prisma.XOR<Prisma.TaskCreateWithoutAttachmentsInput, Prisma.TaskUncheckedCreateWithoutAttachmentsInput>;
    where?: Prisma.TaskWhereInput;
};
export type TaskUpdateToOneWithWhereWithoutAttachmentsInput = {
    where?: Prisma.TaskWhereInput;
    data: Prisma.XOR<Prisma.TaskUpdateWithoutAttachmentsInput, Prisma.TaskUncheckedUpdateWithoutAttachmentsInput>;
};
export type TaskUpdateWithoutAttachmentsInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    author?: Prisma.UserUpdateOneRequiredWithoutCreatedTasksNestedInput;
    assignees?: Prisma.UserUpdateManyWithoutAssignedTasksNestedInput;
    project?: Prisma.ProjectUpdateOneRequiredWithoutTasksNestedInput;
    parentTask?: Prisma.TaskUpdateOneWithoutSubtasksNestedInput;
    subtasks?: Prisma.TaskUpdateManyWithoutParentTaskNestedInput;
    dependencies?: Prisma.TaskDependencyUpdateManyWithoutFromNestedInput;
    dependents?: Prisma.TaskDependencyUpdateManyWithoutToNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutTaskNestedInput;
    tags?: Prisma.TagOnEntityUpdateManyWithoutTaskNestedInput;
};
export type TaskUncheckedUpdateWithoutAttachmentsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    authorId?: Prisma.IntFieldUpdateOperationsInput | number;
    projectId?: Prisma.IntFieldUpdateOperationsInput | number;
    parentTaskId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assignees?: Prisma.UserUncheckedUpdateManyWithoutAssignedTasksNestedInput;
    subtasks?: Prisma.TaskUncheckedUpdateManyWithoutParentTaskNestedInput;
    dependencies?: Prisma.TaskDependencyUncheckedUpdateManyWithoutFromNestedInput;
    dependents?: Prisma.TaskDependencyUncheckedUpdateManyWithoutToNestedInput;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutTaskNestedInput;
    tags?: Prisma.TagOnEntityUncheckedUpdateManyWithoutTaskNestedInput;
};
export type TaskCreateWithoutTagsInput = {
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    author: Prisma.UserCreateNestedOneWithoutCreatedTasksInput;
    assignees?: Prisma.UserCreateNestedManyWithoutAssignedTasksInput;
    project: Prisma.ProjectCreateNestedOneWithoutTasksInput;
    parentTask?: Prisma.TaskCreateNestedOneWithoutSubtasksInput;
    subtasks?: Prisma.TaskCreateNestedManyWithoutParentTaskInput;
    dependencies?: Prisma.TaskDependencyCreateNestedManyWithoutFromInput;
    dependents?: Prisma.TaskDependencyCreateNestedManyWithoutToInput;
    comments?: Prisma.CommentCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.AttachmentCreateNestedManyWithoutTaskInput;
};
export type TaskUncheckedCreateWithoutTagsInput = {
    id?: number;
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    authorId: number;
    projectId: number;
    parentTaskId?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assignees?: Prisma.UserUncheckedCreateNestedManyWithoutAssignedTasksInput;
    subtasks?: Prisma.TaskUncheckedCreateNestedManyWithoutParentTaskInput;
    dependencies?: Prisma.TaskDependencyUncheckedCreateNestedManyWithoutFromInput;
    dependents?: Prisma.TaskDependencyUncheckedCreateNestedManyWithoutToInput;
    comments?: Prisma.CommentUncheckedCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.AttachmentUncheckedCreateNestedManyWithoutTaskInput;
};
export type TaskCreateOrConnectWithoutTagsInput = {
    where: Prisma.TaskWhereUniqueInput;
    create: Prisma.XOR<Prisma.TaskCreateWithoutTagsInput, Prisma.TaskUncheckedCreateWithoutTagsInput>;
};
export type TaskUpsertWithoutTagsInput = {
    update: Prisma.XOR<Prisma.TaskUpdateWithoutTagsInput, Prisma.TaskUncheckedUpdateWithoutTagsInput>;
    create: Prisma.XOR<Prisma.TaskCreateWithoutTagsInput, Prisma.TaskUncheckedCreateWithoutTagsInput>;
    where?: Prisma.TaskWhereInput;
};
export type TaskUpdateToOneWithWhereWithoutTagsInput = {
    where?: Prisma.TaskWhereInput;
    data: Prisma.XOR<Prisma.TaskUpdateWithoutTagsInput, Prisma.TaskUncheckedUpdateWithoutTagsInput>;
};
export type TaskUpdateWithoutTagsInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    author?: Prisma.UserUpdateOneRequiredWithoutCreatedTasksNestedInput;
    assignees?: Prisma.UserUpdateManyWithoutAssignedTasksNestedInput;
    project?: Prisma.ProjectUpdateOneRequiredWithoutTasksNestedInput;
    parentTask?: Prisma.TaskUpdateOneWithoutSubtasksNestedInput;
    subtasks?: Prisma.TaskUpdateManyWithoutParentTaskNestedInput;
    dependencies?: Prisma.TaskDependencyUpdateManyWithoutFromNestedInput;
    dependents?: Prisma.TaskDependencyUpdateManyWithoutToNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.AttachmentUpdateManyWithoutTaskNestedInput;
};
export type TaskUncheckedUpdateWithoutTagsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    authorId?: Prisma.IntFieldUpdateOperationsInput | number;
    projectId?: Prisma.IntFieldUpdateOperationsInput | number;
    parentTaskId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assignees?: Prisma.UserUncheckedUpdateManyWithoutAssignedTasksNestedInput;
    subtasks?: Prisma.TaskUncheckedUpdateManyWithoutParentTaskNestedInput;
    dependencies?: Prisma.TaskDependencyUncheckedUpdateManyWithoutFromNestedInput;
    dependents?: Prisma.TaskDependencyUncheckedUpdateManyWithoutToNestedInput;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.AttachmentUncheckedUpdateManyWithoutTaskNestedInput;
};
export type TaskCreateManyAuthorInput = {
    id?: number;
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    projectId: number;
    parentTaskId?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TaskUpdateWithoutAssigneesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    author?: Prisma.UserUpdateOneRequiredWithoutCreatedTasksNestedInput;
    project?: Prisma.ProjectUpdateOneRequiredWithoutTasksNestedInput;
    parentTask?: Prisma.TaskUpdateOneWithoutSubtasksNestedInput;
    subtasks?: Prisma.TaskUpdateManyWithoutParentTaskNestedInput;
    dependencies?: Prisma.TaskDependencyUpdateManyWithoutFromNestedInput;
    dependents?: Prisma.TaskDependencyUpdateManyWithoutToNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.AttachmentUpdateManyWithoutTaskNestedInput;
    tags?: Prisma.TagOnEntityUpdateManyWithoutTaskNestedInput;
};
export type TaskUncheckedUpdateWithoutAssigneesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    authorId?: Prisma.IntFieldUpdateOperationsInput | number;
    projectId?: Prisma.IntFieldUpdateOperationsInput | number;
    parentTaskId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    subtasks?: Prisma.TaskUncheckedUpdateManyWithoutParentTaskNestedInput;
    dependencies?: Prisma.TaskDependencyUncheckedUpdateManyWithoutFromNestedInput;
    dependents?: Prisma.TaskDependencyUncheckedUpdateManyWithoutToNestedInput;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.AttachmentUncheckedUpdateManyWithoutTaskNestedInput;
    tags?: Prisma.TagOnEntityUncheckedUpdateManyWithoutTaskNestedInput;
};
export type TaskUncheckedUpdateManyWithoutAssigneesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    authorId?: Prisma.IntFieldUpdateOperationsInput | number;
    projectId?: Prisma.IntFieldUpdateOperationsInput | number;
    parentTaskId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TaskUpdateWithoutAuthorInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assignees?: Prisma.UserUpdateManyWithoutAssignedTasksNestedInput;
    project?: Prisma.ProjectUpdateOneRequiredWithoutTasksNestedInput;
    parentTask?: Prisma.TaskUpdateOneWithoutSubtasksNestedInput;
    subtasks?: Prisma.TaskUpdateManyWithoutParentTaskNestedInput;
    dependencies?: Prisma.TaskDependencyUpdateManyWithoutFromNestedInput;
    dependents?: Prisma.TaskDependencyUpdateManyWithoutToNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.AttachmentUpdateManyWithoutTaskNestedInput;
    tags?: Prisma.TagOnEntityUpdateManyWithoutTaskNestedInput;
};
export type TaskUncheckedUpdateWithoutAuthorInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    projectId?: Prisma.IntFieldUpdateOperationsInput | number;
    parentTaskId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assignees?: Prisma.UserUncheckedUpdateManyWithoutAssignedTasksNestedInput;
    subtasks?: Prisma.TaskUncheckedUpdateManyWithoutParentTaskNestedInput;
    dependencies?: Prisma.TaskDependencyUncheckedUpdateManyWithoutFromNestedInput;
    dependents?: Prisma.TaskDependencyUncheckedUpdateManyWithoutToNestedInput;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.AttachmentUncheckedUpdateManyWithoutTaskNestedInput;
    tags?: Prisma.TagOnEntityUncheckedUpdateManyWithoutTaskNestedInput;
};
export type TaskUncheckedUpdateManyWithoutAuthorInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    projectId?: Prisma.IntFieldUpdateOperationsInput | number;
    parentTaskId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TaskCreateManyProjectInput = {
    id?: number;
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    authorId: number;
    parentTaskId?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TaskUpdateWithoutProjectInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    author?: Prisma.UserUpdateOneRequiredWithoutCreatedTasksNestedInput;
    assignees?: Prisma.UserUpdateManyWithoutAssignedTasksNestedInput;
    parentTask?: Prisma.TaskUpdateOneWithoutSubtasksNestedInput;
    subtasks?: Prisma.TaskUpdateManyWithoutParentTaskNestedInput;
    dependencies?: Prisma.TaskDependencyUpdateManyWithoutFromNestedInput;
    dependents?: Prisma.TaskDependencyUpdateManyWithoutToNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.AttachmentUpdateManyWithoutTaskNestedInput;
    tags?: Prisma.TagOnEntityUpdateManyWithoutTaskNestedInput;
};
export type TaskUncheckedUpdateWithoutProjectInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    authorId?: Prisma.IntFieldUpdateOperationsInput | number;
    parentTaskId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assignees?: Prisma.UserUncheckedUpdateManyWithoutAssignedTasksNestedInput;
    subtasks?: Prisma.TaskUncheckedUpdateManyWithoutParentTaskNestedInput;
    dependencies?: Prisma.TaskDependencyUncheckedUpdateManyWithoutFromNestedInput;
    dependents?: Prisma.TaskDependencyUncheckedUpdateManyWithoutToNestedInput;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.AttachmentUncheckedUpdateManyWithoutTaskNestedInput;
    tags?: Prisma.TagOnEntityUncheckedUpdateManyWithoutTaskNestedInput;
};
export type TaskUncheckedUpdateManyWithoutProjectInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    authorId?: Prisma.IntFieldUpdateOperationsInput | number;
    parentTaskId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TaskCreateManyParentTaskInput = {
    id?: number;
    name: string;
    description?: string | null;
    status?: $Enums.Status;
    priority?: $Enums.Priority;
    summary?: string | null;
    dueDate?: Date | string | null;
    estimatedTime?: number | null;
    actualTime?: number | null;
    completedAt?: Date | string | null;
    authorId: number;
    projectId: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TaskUpdateWithoutParentTaskInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    author?: Prisma.UserUpdateOneRequiredWithoutCreatedTasksNestedInput;
    assignees?: Prisma.UserUpdateManyWithoutAssignedTasksNestedInput;
    project?: Prisma.ProjectUpdateOneRequiredWithoutTasksNestedInput;
    subtasks?: Prisma.TaskUpdateManyWithoutParentTaskNestedInput;
    dependencies?: Prisma.TaskDependencyUpdateManyWithoutFromNestedInput;
    dependents?: Prisma.TaskDependencyUpdateManyWithoutToNestedInput;
    comments?: Prisma.CommentUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.AttachmentUpdateManyWithoutTaskNestedInput;
    tags?: Prisma.TagOnEntityUpdateManyWithoutTaskNestedInput;
};
export type TaskUncheckedUpdateWithoutParentTaskInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    authorId?: Prisma.IntFieldUpdateOperationsInput | number;
    projectId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assignees?: Prisma.UserUncheckedUpdateManyWithoutAssignedTasksNestedInput;
    subtasks?: Prisma.TaskUncheckedUpdateManyWithoutParentTaskNestedInput;
    dependencies?: Prisma.TaskDependencyUncheckedUpdateManyWithoutFromNestedInput;
    dependents?: Prisma.TaskDependencyUncheckedUpdateManyWithoutToNestedInput;
    comments?: Prisma.CommentUncheckedUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.AttachmentUncheckedUpdateManyWithoutTaskNestedInput;
    tags?: Prisma.TagOnEntityUncheckedUpdateManyWithoutTaskNestedInput;
};
export type TaskUncheckedUpdateManyWithoutParentTaskInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStatusFieldUpdateOperationsInput | $Enums.Status;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    summary?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estimatedTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    actualTime?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    authorId?: Prisma.IntFieldUpdateOperationsInput | number;
    projectId?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
/**
 * Count Type TaskCountOutputType
 */
export type TaskCountOutputType = {
    assignees: number;
    subtasks: number;
    dependencies: number;
    dependents: number;
    comments: number;
    attachments: number;
    tags: number;
};
export type TaskCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    assignees?: boolean | TaskCountOutputTypeCountAssigneesArgs;
    subtasks?: boolean | TaskCountOutputTypeCountSubtasksArgs;
    dependencies?: boolean | TaskCountOutputTypeCountDependenciesArgs;
    dependents?: boolean | TaskCountOutputTypeCountDependentsArgs;
    comments?: boolean | TaskCountOutputTypeCountCommentsArgs;
    attachments?: boolean | TaskCountOutputTypeCountAttachmentsArgs;
    tags?: boolean | TaskCountOutputTypeCountTagsArgs;
};
/**
 * TaskCountOutputType without action
 */
export type TaskCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaskCountOutputType
     */
    select?: Prisma.TaskCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * TaskCountOutputType without action
 */
export type TaskCountOutputTypeCountAssigneesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
};
/**
 * TaskCountOutputType without action
 */
export type TaskCountOutputTypeCountSubtasksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TaskWhereInput;
};
/**
 * TaskCountOutputType without action
 */
export type TaskCountOutputTypeCountDependenciesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TaskDependencyWhereInput;
};
/**
 * TaskCountOutputType without action
 */
export type TaskCountOutputTypeCountDependentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TaskDependencyWhereInput;
};
/**
 * TaskCountOutputType without action
 */
export type TaskCountOutputTypeCountCommentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CommentWhereInput;
};
/**
 * TaskCountOutputType without action
 */
export type TaskCountOutputTypeCountAttachmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttachmentWhereInput;
};
/**
 * TaskCountOutputType without action
 */
export type TaskCountOutputTypeCountTagsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TagOnEntityWhereInput;
};
export type TaskSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    description?: boolean;
    status?: boolean;
    priority?: boolean;
    summary?: boolean;
    dueDate?: boolean;
    estimatedTime?: boolean;
    actualTime?: boolean;
    completedAt?: boolean;
    authorId?: boolean;
    projectId?: boolean;
    parentTaskId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    author?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    assignees?: boolean | Prisma.Task$assigneesArgs<ExtArgs>;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
    parentTask?: boolean | Prisma.Task$parentTaskArgs<ExtArgs>;
    subtasks?: boolean | Prisma.Task$subtasksArgs<ExtArgs>;
    dependencies?: boolean | Prisma.Task$dependenciesArgs<ExtArgs>;
    dependents?: boolean | Prisma.Task$dependentsArgs<ExtArgs>;
    comments?: boolean | Prisma.Task$commentsArgs<ExtArgs>;
    attachments?: boolean | Prisma.Task$attachmentsArgs<ExtArgs>;
    tags?: boolean | Prisma.Task$tagsArgs<ExtArgs>;
    _count?: boolean | Prisma.TaskCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["task"]>;
export type TaskSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    description?: boolean;
    status?: boolean;
    priority?: boolean;
    summary?: boolean;
    dueDate?: boolean;
    estimatedTime?: boolean;
    actualTime?: boolean;
    completedAt?: boolean;
    authorId?: boolean;
    projectId?: boolean;
    parentTaskId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    author?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
    parentTask?: boolean | Prisma.Task$parentTaskArgs<ExtArgs>;
}, ExtArgs["result"]["task"]>;
export type TaskSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    description?: boolean;
    status?: boolean;
    priority?: boolean;
    summary?: boolean;
    dueDate?: boolean;
    estimatedTime?: boolean;
    actualTime?: boolean;
    completedAt?: boolean;
    authorId?: boolean;
    projectId?: boolean;
    parentTaskId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    author?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
    parentTask?: boolean | Prisma.Task$parentTaskArgs<ExtArgs>;
}, ExtArgs["result"]["task"]>;
export type TaskSelectScalar = {
    id?: boolean;
    name?: boolean;
    description?: boolean;
    status?: boolean;
    priority?: boolean;
    summary?: boolean;
    dueDate?: boolean;
    estimatedTime?: boolean;
    actualTime?: boolean;
    completedAt?: boolean;
    authorId?: boolean;
    projectId?: boolean;
    parentTaskId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type TaskOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "description" | "status" | "priority" | "summary" | "dueDate" | "estimatedTime" | "actualTime" | "completedAt" | "authorId" | "projectId" | "parentTaskId" | "createdAt" | "updatedAt", ExtArgs["result"]["task"]>;
export type TaskInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    author?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    assignees?: boolean | Prisma.Task$assigneesArgs<ExtArgs>;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
    parentTask?: boolean | Prisma.Task$parentTaskArgs<ExtArgs>;
    subtasks?: boolean | Prisma.Task$subtasksArgs<ExtArgs>;
    dependencies?: boolean | Prisma.Task$dependenciesArgs<ExtArgs>;
    dependents?: boolean | Prisma.Task$dependentsArgs<ExtArgs>;
    comments?: boolean | Prisma.Task$commentsArgs<ExtArgs>;
    attachments?: boolean | Prisma.Task$attachmentsArgs<ExtArgs>;
    tags?: boolean | Prisma.Task$tagsArgs<ExtArgs>;
    _count?: boolean | Prisma.TaskCountOutputTypeDefaultArgs<ExtArgs>;
};
export type TaskIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    author?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
    parentTask?: boolean | Prisma.Task$parentTaskArgs<ExtArgs>;
};
export type TaskIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    author?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
    parentTask?: boolean | Prisma.Task$parentTaskArgs<ExtArgs>;
};
export type $TaskPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Task";
    objects: {
        author: Prisma.$UserPayload<ExtArgs>;
        assignees: Prisma.$UserPayload<ExtArgs>[];
        project: Prisma.$ProjectPayload<ExtArgs>;
        parentTask: Prisma.$TaskPayload<ExtArgs> | null;
        subtasks: Prisma.$TaskPayload<ExtArgs>[];
        dependencies: Prisma.$TaskDependencyPayload<ExtArgs>[];
        dependents: Prisma.$TaskDependencyPayload<ExtArgs>[];
        comments: Prisma.$CommentPayload<ExtArgs>[];
        attachments: Prisma.$AttachmentPayload<ExtArgs>[];
        tags: Prisma.$TagOnEntityPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
        description: string | null;
        status: $Enums.Status;
        priority: $Enums.Priority;
        summary: string | null;
        dueDate: Date | null;
        estimatedTime: number | null;
        actualTime: number | null;
        completedAt: Date | null;
        authorId: number;
        projectId: number;
        parentTaskId: number | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["task"]>;
    composites: {};
};
export type TaskGetPayload<S extends boolean | null | undefined | TaskDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$TaskPayload, S>;
export type TaskCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<TaskFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: TaskCountAggregateInputType | true;
};
export interface TaskDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Task'];
        meta: {
            name: 'Task';
        };
    };
    /**
     * Find zero or one Task that matches the filter.
     * @param {TaskFindUniqueArgs} args - Arguments to find a Task
     * @example
     * // Get one Task
     * const task = await prisma.task.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TaskFindUniqueArgs>(args: Prisma.SelectSubset<T, TaskFindUniqueArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Task that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TaskFindUniqueOrThrowArgs} args - Arguments to find a Task
     * @example
     * // Get one Task
     * const task = await prisma.task.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TaskFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, TaskFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Task that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaskFindFirstArgs} args - Arguments to find a Task
     * @example
     * // Get one Task
     * const task = await prisma.task.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TaskFindFirstArgs>(args?: Prisma.SelectSubset<T, TaskFindFirstArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Task that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaskFindFirstOrThrowArgs} args - Arguments to find a Task
     * @example
     * // Get one Task
     * const task = await prisma.task.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TaskFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, TaskFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Tasks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaskFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Tasks
     * const tasks = await prisma.task.findMany()
     *
     * // Get first 10 Tasks
     * const tasks = await prisma.task.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const taskWithIdOnly = await prisma.task.findMany({ select: { id: true } })
     *
     */
    findMany<T extends TaskFindManyArgs>(args?: Prisma.SelectSubset<T, TaskFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Task.
     * @param {TaskCreateArgs} args - Arguments to create a Task.
     * @example
     * // Create one Task
     * const Task = await prisma.task.create({
     *   data: {
     *     // ... data to create a Task
     *   }
     * })
     *
     */
    create<T extends TaskCreateArgs>(args: Prisma.SelectSubset<T, TaskCreateArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Tasks.
     * @param {TaskCreateManyArgs} args - Arguments to create many Tasks.
     * @example
     * // Create many Tasks
     * const task = await prisma.task.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends TaskCreateManyArgs>(args?: Prisma.SelectSubset<T, TaskCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Tasks and returns the data saved in the database.
     * @param {TaskCreateManyAndReturnArgs} args - Arguments to create many Tasks.
     * @example
     * // Create many Tasks
     * const task = await prisma.task.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Tasks and only return the `id`
     * const taskWithIdOnly = await prisma.task.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends TaskCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, TaskCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Task.
     * @param {TaskDeleteArgs} args - Arguments to delete one Task.
     * @example
     * // Delete one Task
     * const Task = await prisma.task.delete({
     *   where: {
     *     // ... filter to delete one Task
     *   }
     * })
     *
     */
    delete<T extends TaskDeleteArgs>(args: Prisma.SelectSubset<T, TaskDeleteArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Task.
     * @param {TaskUpdateArgs} args - Arguments to update one Task.
     * @example
     * // Update one Task
     * const task = await prisma.task.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends TaskUpdateArgs>(args: Prisma.SelectSubset<T, TaskUpdateArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Tasks.
     * @param {TaskDeleteManyArgs} args - Arguments to filter Tasks to delete.
     * @example
     * // Delete a few Tasks
     * const { count } = await prisma.task.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends TaskDeleteManyArgs>(args?: Prisma.SelectSubset<T, TaskDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Tasks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaskUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Tasks
     * const task = await prisma.task.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends TaskUpdateManyArgs>(args: Prisma.SelectSubset<T, TaskUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Tasks and returns the data updated in the database.
     * @param {TaskUpdateManyAndReturnArgs} args - Arguments to update many Tasks.
     * @example
     * // Update many Tasks
     * const task = await prisma.task.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Tasks and only return the `id`
     * const taskWithIdOnly = await prisma.task.updateManyAndReturn({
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
    updateManyAndReturn<T extends TaskUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, TaskUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Task.
     * @param {TaskUpsertArgs} args - Arguments to update or create a Task.
     * @example
     * // Update or create a Task
     * const task = await prisma.task.upsert({
     *   create: {
     *     // ... data to create a Task
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Task we want to update
     *   }
     * })
     */
    upsert<T extends TaskUpsertArgs>(args: Prisma.SelectSubset<T, TaskUpsertArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Tasks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaskCountArgs} args - Arguments to filter Tasks to count.
     * @example
     * // Count the number of Tasks
     * const count = await prisma.task.count({
     *   where: {
     *     // ... the filter for the Tasks we want to count
     *   }
     * })
    **/
    count<T extends TaskCountArgs>(args?: Prisma.Subset<T, TaskCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], TaskCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Task.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaskAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TaskAggregateArgs>(args: Prisma.Subset<T, TaskAggregateArgs>): Prisma.PrismaPromise<GetTaskAggregateType<T>>;
    /**
     * Group by Task.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaskGroupByArgs} args - Group by arguments.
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
    groupBy<T extends TaskGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: TaskGroupByArgs['orderBy'];
    } : {
        orderBy?: TaskGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, TaskGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTaskGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Task model
     */
    readonly fields: TaskFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Task.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__TaskClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    author<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    assignees<T extends Prisma.Task$assigneesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Task$assigneesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    project<T extends Prisma.ProjectDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ProjectDefaultArgs<ExtArgs>>): Prisma.Prisma__ProjectClient<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    parentTask<T extends Prisma.Task$parentTaskArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Task$parentTaskArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    subtasks<T extends Prisma.Task$subtasksArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Task$subtasksArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    dependencies<T extends Prisma.Task$dependenciesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Task$dependenciesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TaskDependencyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    dependents<T extends Prisma.Task$dependentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Task$dependentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TaskDependencyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    comments<T extends Prisma.Task$commentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Task$commentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CommentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    attachments<T extends Prisma.Task$attachmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Task$attachmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttachmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    tags<T extends Prisma.Task$tagsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Task$tagsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TagOnEntityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the Task model
 */
export interface TaskFieldRefs {
    readonly id: Prisma.FieldRef<"Task", 'Int'>;
    readonly name: Prisma.FieldRef<"Task", 'String'>;
    readonly description: Prisma.FieldRef<"Task", 'String'>;
    readonly status: Prisma.FieldRef<"Task", 'Status'>;
    readonly priority: Prisma.FieldRef<"Task", 'Priority'>;
    readonly summary: Prisma.FieldRef<"Task", 'String'>;
    readonly dueDate: Prisma.FieldRef<"Task", 'DateTime'>;
    readonly estimatedTime: Prisma.FieldRef<"Task", 'Int'>;
    readonly actualTime: Prisma.FieldRef<"Task", 'Int'>;
    readonly completedAt: Prisma.FieldRef<"Task", 'DateTime'>;
    readonly authorId: Prisma.FieldRef<"Task", 'Int'>;
    readonly projectId: Prisma.FieldRef<"Task", 'Int'>;
    readonly parentTaskId: Prisma.FieldRef<"Task", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"Task", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Task", 'DateTime'>;
}
/**
 * Task findUnique
 */
export type TaskFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Task to fetch.
     */
    where: Prisma.TaskWhereUniqueInput;
};
/**
 * Task findUniqueOrThrow
 */
export type TaskFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Task to fetch.
     */
    where: Prisma.TaskWhereUniqueInput;
};
/**
 * Task findFirst
 */
export type TaskFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Task to fetch.
     */
    where?: Prisma.TaskWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Tasks to fetch.
     */
    orderBy?: Prisma.TaskOrderByWithRelationInput | Prisma.TaskOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Tasks.
     */
    cursor?: Prisma.TaskWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Tasks from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Tasks.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Tasks.
     */
    distinct?: Prisma.TaskScalarFieldEnum | Prisma.TaskScalarFieldEnum[];
};
/**
 * Task findFirstOrThrow
 */
export type TaskFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Task to fetch.
     */
    where?: Prisma.TaskWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Tasks to fetch.
     */
    orderBy?: Prisma.TaskOrderByWithRelationInput | Prisma.TaskOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Tasks.
     */
    cursor?: Prisma.TaskWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Tasks from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Tasks.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Tasks.
     */
    distinct?: Prisma.TaskScalarFieldEnum | Prisma.TaskScalarFieldEnum[];
};
/**
 * Task findMany
 */
export type TaskFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Tasks to fetch.
     */
    where?: Prisma.TaskWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Tasks to fetch.
     */
    orderBy?: Prisma.TaskOrderByWithRelationInput | Prisma.TaskOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Tasks.
     */
    cursor?: Prisma.TaskWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Tasks from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Tasks.
     */
    skip?: number;
    distinct?: Prisma.TaskScalarFieldEnum | Prisma.TaskScalarFieldEnum[];
};
/**
 * Task create
 */
export type TaskCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a Task.
     */
    data: Prisma.XOR<Prisma.TaskCreateInput, Prisma.TaskUncheckedCreateInput>;
};
/**
 * Task createMany
 */
export type TaskCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Tasks.
     */
    data: Prisma.TaskCreateManyInput | Prisma.TaskCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Task createManyAndReturn
 */
export type TaskCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: Prisma.TaskSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Task
     */
    omit?: Prisma.TaskOmit<ExtArgs> | null;
    /**
     * The data used to create many Tasks.
     */
    data: Prisma.TaskCreateManyInput | Prisma.TaskCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TaskIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * Task update
 */
export type TaskUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a Task.
     */
    data: Prisma.XOR<Prisma.TaskUpdateInput, Prisma.TaskUncheckedUpdateInput>;
    /**
     * Choose, which Task to update.
     */
    where: Prisma.TaskWhereUniqueInput;
};
/**
 * Task updateMany
 */
export type TaskUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Tasks.
     */
    data: Prisma.XOR<Prisma.TaskUpdateManyMutationInput, Prisma.TaskUncheckedUpdateManyInput>;
    /**
     * Filter which Tasks to update
     */
    where?: Prisma.TaskWhereInput;
    /**
     * Limit how many Tasks to update.
     */
    limit?: number;
};
/**
 * Task updateManyAndReturn
 */
export type TaskUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: Prisma.TaskSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Task
     */
    omit?: Prisma.TaskOmit<ExtArgs> | null;
    /**
     * The data used to update Tasks.
     */
    data: Prisma.XOR<Prisma.TaskUpdateManyMutationInput, Prisma.TaskUncheckedUpdateManyInput>;
    /**
     * Filter which Tasks to update
     */
    where?: Prisma.TaskWhereInput;
    /**
     * Limit how many Tasks to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TaskIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * Task upsert
 */
export type TaskUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the Task to update in case it exists.
     */
    where: Prisma.TaskWhereUniqueInput;
    /**
     * In case the Task found by the `where` argument doesn't exist, create a new Task with this data.
     */
    create: Prisma.XOR<Prisma.TaskCreateInput, Prisma.TaskUncheckedCreateInput>;
    /**
     * In case the Task was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.TaskUpdateInput, Prisma.TaskUncheckedUpdateInput>;
};
/**
 * Task delete
 */
export type TaskDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which Task to delete.
     */
    where: Prisma.TaskWhereUniqueInput;
};
/**
 * Task deleteMany
 */
export type TaskDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Tasks to delete
     */
    where?: Prisma.TaskWhereInput;
    /**
     * Limit how many Tasks to delete.
     */
    limit?: number;
};
/**
 * Task.assignees
 */
export type Task$assigneesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Task.parentTask
 */
export type Task$parentTaskArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Task.subtasks
 */
export type Task$subtasksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Task.dependencies
 */
export type Task$dependenciesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaskDependency
     */
    select?: Prisma.TaskDependencySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TaskDependency
     */
    omit?: Prisma.TaskDependencyOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TaskDependencyInclude<ExtArgs> | null;
    where?: Prisma.TaskDependencyWhereInput;
    orderBy?: Prisma.TaskDependencyOrderByWithRelationInput | Prisma.TaskDependencyOrderByWithRelationInput[];
    cursor?: Prisma.TaskDependencyWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TaskDependencyScalarFieldEnum | Prisma.TaskDependencyScalarFieldEnum[];
};
/**
 * Task.dependents
 */
export type Task$dependentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaskDependency
     */
    select?: Prisma.TaskDependencySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TaskDependency
     */
    omit?: Prisma.TaskDependencyOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TaskDependencyInclude<ExtArgs> | null;
    where?: Prisma.TaskDependencyWhereInput;
    orderBy?: Prisma.TaskDependencyOrderByWithRelationInput | Prisma.TaskDependencyOrderByWithRelationInput[];
    cursor?: Prisma.TaskDependencyWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TaskDependencyScalarFieldEnum | Prisma.TaskDependencyScalarFieldEnum[];
};
/**
 * Task.comments
 */
export type Task$commentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Task.attachments
 */
export type Task$attachmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Task.tags
 */
export type Task$tagsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Task without action
 */
export type TaskDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=Task.d.ts.map