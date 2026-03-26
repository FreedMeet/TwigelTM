import { useEffect, type FC } from "react";
import { useTasksStore } from "src/stores/tasksStore";
import { useTeamspacesStore } from "src/stores/teamspacesStore";
import { TaskDetail } from "./TaskDetail";

type Props = {
  taskId: number;
  projectId: number;
}

export const AsideTaskDetail: FC<Props> = ({ taskId, projectId }) => {
  const currentTeamspaceId = useTeamspacesStore(s => s.getCurrentTeamspaceId())
  const task = useTasksStore(s => s.tasksMap[taskId])
  const fetchTaskById = useTasksStore(s => s.fetchTaskById)

  useEffect(() => {
    void fetchTaskById(currentTeamspaceId, projectId, taskId)
  }, [taskId, projectId, currentTeamspaceId])

  if (!task) return <div className="twg-loading">Loading...</div>

  return <TaskDetail task={task} />
}
