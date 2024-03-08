import { useState } from 'react'
import { Text } from '../catalyst/text'

interface InvisibleInputProps {
  value: string
  onSaveValue: (value: string) => Promise<void>
  isLoading: boolean
}

const InvisibleInput: React.FC<InvisibleInputProps> = ({
  value,
  onSaveValue,
  isLoading,
}) => {
  const [isEditing, setIsEditing] = useState(false)
  const [updatedValue, setUpdatedValue] = useState<string>(value)

  const handleSave = async () => {
    await onSaveValue(updatedValue)

    setIsEditing(false)
  }

  return (
    <>
      {isEditing ? (
        <>
          <input
            name="name"
            className="!sm:text-2xl !border-0 bg-transparent p-0 text-xl text-content-primary !outline-none !ring-0 dark:text-content-primary"
            value={updatedValue}
            onChange={(event) => setUpdatedValue(event.target.value)}
            onBlur={handleSave}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                void handleSave()
              }
            }}
            disabled={isLoading}
            autoFocus
            onFocus={(e) => {
              e.target.select()
            }}
          />
        </>
      ) : (
        <Text
          className="text-xl"
          onClick={() => {
            setUpdatedValue(value)
            setIsEditing(true)
          }}
        >
          {updatedValue}
        </Text>
      )}
    </>
  )
}

export default InvisibleInput
