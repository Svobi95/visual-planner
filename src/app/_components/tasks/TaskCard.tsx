import { type TaskDefinition, type TaskDefinitionOption } from '@prisma/client'
import { useState } from 'react'
import { api } from '~/trpc/react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { PlusIcon, TrashIcon } from '@heroicons/react/16/solid'
import { Button } from '../catalyst/button'
import { Icon } from '../elements/Icon'
import EditableOption from '../elements/EditableOption'
import { Text } from '../catalyst/text'
import { Textarea } from '../catalyst/textarea'
import { Input } from '../catalyst/input'

interface TaskCardProps {
  transformationId: string
  task: TaskDefinition & {
    taskDefinitionOptions: TaskDefinitionOption[]
  }
}

const TaskCard: React.FC<TaskCardProps> = ({ transformationId, task }) => {
  const router = useRouter()
  const apiUtils = api.useUtils()
  const [name, setName] = useState(task.title ?? '')
  const [description, setDescription] = useState(task.description ?? '')

  const updateTaskNameMutation = api.task.updateTitle.useMutation({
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
  const updateTaskDescriptionMutation = api.task.updateDescription.useMutation({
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

  const addOptionMutation = api.task.addOption.useMutation({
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

  const updateOptionMutation = api.task.updateOption.useMutation({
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

  const deleteOptionMutation = api.task.deleteOption.useMutation({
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

  const deleteTaskMutation = api.task.delete.useMutation({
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

  const handleUpdateTaskName = async () => {
    void updateTaskNameMutation.mutateAsync({
      id: task.id,
      title: name,
    })
  }

  const handleUpdateTaskDescription = async () => {
    void updateTaskDescriptionMutation.mutateAsync({
      id: task.id,
      description: description,
    })
  }

  const handleDeleteTask = async () => {
    void deleteTaskMutation.mutateAsync({
      id: task.id,
    })
  }

  const handleAddOption = async () => {
    void addOptionMutation.mutateAsync({
      id: task.id,
    })
  }

  const handleUpdateOption = async (newValue: string, id: string) => {
    void updateOptionMutation.mutateAsync({
      id: id,
      title: newValue,
    })
  }

  const handleDeleteOption = async (id: string) => {
    void deleteOptionMutation.mutateAsync({
      id,
    })
  }

  return (
    <div className="relative flex w-full flex-col gap-4 rounded-lg border border-border-primary p-4">
      <div className="z-[1] flex w-full items-center justify-between gap-4 text-core-purple-dark dark:text-core-purple-default">
        <div className="flex items-center gap-4 ">
          <Text className="text-core-purple-dark dark:text-core-purple-default">
            {task.title}
          </Text>
        </div>
        <div className="text-content-secondary" onClick={handleDeleteTask}>
          <Icon size="sm">
            <TrashIcon />
          </Icon>
        </div>
      </div>
      <div className="z-[1] flex w-full flex-col gap-4">
        {' '}
        <Input
          name={'inputName'}
          label={<Text className="text-sm">Title</Text>}
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={handleUpdateTaskName}
        />
        <div className="flex w-full items-center justify-between">
          <Textarea
            name={'description'}
            label={<Text className="text-sm">Description</Text>}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            resizable={false}
            placeholder="Write your text"
            onBlur={handleUpdateTaskDescription}
          />
        </div>
        <Text className="text-sm">Checklist</Text>
        {task.taskDefinitionOptions
          .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())
          .map((option) => (
            <EditableOption
              key={option.id}
              value={option.title}
              updateValue={(newValue) =>
                handleUpdateOption(newValue, option.id)
              }
              deleteOption={() => handleDeleteOption(option.id)}
            />
          ))}
        <Button outline className="size-6" onClick={handleAddOption}>
          <Icon size="md">
            <PlusIcon />
          </Icon>
        </Button>
      </div>
    </div>
  )
}

export default TaskCard
