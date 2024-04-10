import { api } from '~/trpc/react'
import React from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { PlusIcon } from '@heroicons/react/16/solid'
import {
  type TaskDefinitionOption,
  type TaskDefinition,
  type TaskType,
} from '@prisma/client'
import { Text } from '../catalyst/text'
import { Button } from '../catalyst/button'
import { Icon } from '../elements/Icon'
import TaskCard from './TaskCard'

interface TaskListProps {
  transformationId: string
  tasks: (TaskDefinition & {
    taskDefinitionOptions: TaskDefinitionOption[]
  })[]
  title: string
  taskType: TaskType
}

const TaskBlock: React.FC<TaskListProps> = ({
  transformationId,
  tasks,
  title,
  taskType,
}) => {
  const router = useRouter()
  const apiUtils = api.useUtils()

  const createTaskMutation = api.task.create.useMutation({
    onSuccess: async () => {
      void apiUtils.transformation.getSingle.invalidate({
        id: transformationId,
      })
      router.refresh()
    },
    onError: (error) => {
      toast(error.message, {
        type: 'error',
      })
    },
  })

  const handleAddTask = async () => {
    void createTaskMutation.mutateAsync({
      transformationDefinitionId: transformationId,
      title: '',
      taskType: taskType,
    })
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between">
        <Text className="text-sm">{title}</Text>
        <Button outline className="size-6" onClick={() => handleAddTask()}>
          <Icon size="md">
            <PlusIcon />
          </Icon>
        </Button>
      </div>

      {tasks.length === 0 ? (
        <Text className="text-sm text-content-secondary dark:text-content-secondary">
          No tasks
        </Text>
      ) : (
        <div className="flex flex-col gap-3">
          {tasks
            .filter((task) => task.type === taskType)
            .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())
            .map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                transformationId={transformationId}
              />
            ))}
        </div>
      )}
    </div>
  )
}

export default TaskBlock
