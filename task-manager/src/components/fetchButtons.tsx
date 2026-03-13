import { useEffect, useState } from "react"
import { useDocsStore } from "src/stores/docsStore"
import { useMeetingsStore } from "src/stores/meetingsStore"
import { useProjectsStore } from "src/stores/projectsStore"
import { useTasksStore } from "src/stores/tasksStore"
import { useTeamspacesStore } from "src/stores/teamspacesStore"

export const FetchButtons = () => {
  const [type, setType] = useState('project')

  const { projects, fetchProjects } = useProjectsStore()
  const { tasks, fetchTasks } = useTasksStore()
  const { docs, fetchDocs } = useDocsStore()
  const { meetings, fetchMeetings } = useMeetingsStore()

  const { currentTeamspaceId } = useTeamspacesStore()

  useEffect(() => {
    if (!currentTeamspaceId) return

    switch (type) {
      case 'project':
        void fetchProjects(currentTeamspaceId)
        break
      case 'task':
        void fetchTasks(currentTeamspaceId, 1)
        break
      case 'doc':
        void fetchDocs(currentTeamspaceId)
        break
      case 'meetings':
        void fetchMeetings(currentTeamspaceId)
        break
      default:
        break
    }
  }, [type])

  useEffect(() => { console.log(projects) }, [projects])
  useEffect(() => { console.log(tasks) }, [tasks])
  useEffect(() => { console.log(docs) }, [docs])
  useEffect(() => { console.log(meetings) }, [meetings])

  return (
    <>
      <select onChange={(e) => setType(e.target.value)}>
        <option value="project">project</option>
        <option value="task">task</option>
        <option value="doc">doc</option>
        <option value="meetings">meetings</option>
      </select>
    </>
  )
}
