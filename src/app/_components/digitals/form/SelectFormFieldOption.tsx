import { useState } from 'react'
import { Input } from '../../catalyst/input'
import { Icon } from '../../elements/Icon'
import { XMarkIcon } from '@heroicons/react/16/solid'

interface SelectFormFieldOptionProps {
  value: string
  updateValue: (value: string) => void
  deleteOption: () => void
}

const SelectFormFieldOption: React.FC<SelectFormFieldOptionProps> = ({
  value,
  updateValue,
  deleteOption,
}) => {
  const [updatedValue, setUpdatedValue] = useState(value)

  const handleSaveOption = () => {
    if (value !== updatedValue) {
      updateValue(updatedValue)
    }
  }

  return (
    <div className="flex items-center gap-3">
      <Input
        name={'optionName'}
        value={updatedValue}
        onChange={(e) => setUpdatedValue(e.target.value)}
        onBlur={handleSaveOption}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            handleSaveOption()
          }
        }}
      />
      <span onClick={deleteOption}>
        <Icon size="md">
          <XMarkIcon />
        </Icon>
      </span>
    </div>
  )
}

export default SelectFormFieldOption
