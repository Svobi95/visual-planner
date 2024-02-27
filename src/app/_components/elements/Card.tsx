import { cn } from '~/utils/common-utils'
import { type HTMLAttributes, type PropsWithChildren } from 'react'
import { Text } from '../catalyst/text'

interface CardContainerProps
  extends PropsWithChildren,
    HTMLAttributes<HTMLDivElement> {
  title?: string
  style?: React.CSSProperties // TODO remove
  titleSuffix?: React.ReactNode
  isLoading?: boolean
}

const Card: React.FC<CardContainerProps> = ({
  children,
  className,
  title,
  style,
  titleSuffix,
  isLoading = false,
  ...otherProps
}): JSX.Element => {
  return (
    <div
      className={cn(
        'flex-grow overflow-auto rounded-xl border border-border-primary bg-background-primary-default',
        className,
      )}
      style={style}
      {...otherProps}
    >
      {title && (
        <div className="flex h-16 items-center justify-between bg-background-secondary-default p-5">
          <Text className="sm:text-lg">{title}</Text>
          {titleSuffix && <>{titleSuffix}</>}
        </div>
      )}

      {isLoading ? <>Loading...</> : children}
    </div>
  )
}

export default Card
