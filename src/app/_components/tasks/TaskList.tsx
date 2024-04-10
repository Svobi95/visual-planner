import { type TaskDefinitionOption, type TaskDefinition } from '@prisma/client'
import { Text } from '../catalyst/text'
import TaskBlock from './TaskBlock'

interface TaskListProps {
  transformationId: string
  tasks: (TaskDefinition & {
    taskDefinitionOptions: TaskDefinitionOption[]
  })[]
}

const TaskList: React.FC<TaskListProps> = ({ transformationId, tasks }) => {
  return (
    <>
      <Text className="font-medium text-core-purple-dark dark:text-core-purple-default">
        Tasks
      </Text>
      <TaskBlock
        taskType="BeforeStart"
        tasks={tasks.filter((task) => task.type === 'BeforeStart')}
        title="Before start"
        transformationId={transformationId}
      />
      <TaskBlock
        taskType="EachCycle"
        tasks={tasks.filter((task) => task.type === 'EachCycle')}
        title="During"
        transformationId={transformationId}
      />
      <TaskBlock
        taskType="AfterEnd"
        tasks={tasks.filter((task) => task.type === 'AfterEnd')}
        title="After end"
        transformationId={transformationId}
      />
    </>
  )
}

export default TaskList
