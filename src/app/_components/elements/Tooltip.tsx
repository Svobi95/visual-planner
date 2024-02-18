'use client'

import {
  type ReactNode,
  useState,
  useRef,
  useEffect,
  type PropsWithChildren,
} from 'react'
import ReactDOM from 'react-dom'

interface TooltipProps {
  /**
   * Display custom icon
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Icon?: any
  /**
   * Tooltip title
   */
  title?: string
  /**
   * Content in tooltip
   */
  content: ReactNode
  /**
   * Placement of tooltip
   */
  placement?: 'top' | 'right' | 'bottom' | 'left'
  /**
   * Justify placement of tooltip
   */
  justify?: 'start' | 'center' | 'end'
  /**
   * Show or hide arrow of Tooltip
   */
  showArrow?: boolean
  /**
   * Time in miliseconds to hide a tooltip after mouseOut
   */
  hideDelay?: number
  /**
   * Force disable open function
   * @default false
   */
  preventOpen?: boolean
  /**
   * We might want to show the tooltip after hovering on a text/node instead of an icon
   */
  children?: React.ReactNode
  /**
   * Custom classes for Tooltip
   */
  className?: string
}

interface TooltipState {
  x?: number
  y?: number
  visible: boolean
}

const Tooltip: React.FC<TooltipProps> = ({
  Icon,
  title,
  content,
  placement = 'top',
  justify = 'center',
  showArrow = true,
  hideDelay = 100,
  preventOpen = false,
  children,
  className,
}) => {
  const [tooltipPlacement, setTooltipPlacement] =
    useState<TooltipProps['placement']>(placement)
  const [tooltipJustify, setTooltipJustify] =
    useState<TooltipProps['justify']>(justify)
  const [tooltip, setTooltip] = useState<TooltipState>({
    x: 0,
    y: 0,
    visible: false,
  })
  const [tooltipHeight, setTooltipHeight] = useState(0)
  const [tooltipWidth, setTooltipWidth] = useState(0)

  const tooltipContainerRef = useRef<HTMLDivElement>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)

  let delayTimeout: ReturnType<typeof setTimeout> | null = null

  useEffect(() => {
    // Check to ensure the cursor is within the tooltip display area, to handle cases where the onMouseLeave event may not be triggered.
    const onMouseMove = (e: MouseEvent) => {
      if (tooltipContainerRef.current && !preventOpen) {
        const containerBounds =
          tooltipContainerRef.current.getBoundingClientRect()

        const offsetX = 15 // Offset 5px
        const mouseX = e.clientX
        const mouseY = e.clientY

        const mouseOverContainer =
          mouseX >= containerBounds.left - offsetX &&
          mouseX <= containerBounds.right + offsetX &&
          mouseY >= containerBounds.top - offsetX &&
          mouseY <= containerBounds.bottom + offsetX

        if (!mouseOverContainer) {
          onTooltipHide()
        }
      }
    }

    if (tooltip.visible) {
      window.addEventListener('mousemove', onMouseMove)
    }

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tooltip.visible])

  useEffect(() => {
    if (tooltipRef.current) {
      setTooltipHeight(tooltipRef.current.offsetHeight)
      setTooltipWidth(tooltipRef.current.offsetWidth)
    }
  }, [tooltip.visible])

  /**
   * Calculate position of Tooltip based on position and justify
   * @param target Element triggered show Tooltip
   */
  const getTooltipPosition = (target: HTMLElement) => {
    const targetRect = target.getBoundingClientRect()
    let x, y

    switch (tooltipJustify) {
      case 'start':
        if (tooltipPlacement === 'top' || tooltipPlacement === 'bottom') {
          x = targetRect.left - 20
        } else {
          y = targetRect.top - 20
        }
        break
      case 'center':
        if (tooltipPlacement === 'top' || tooltipPlacement === 'bottom') {
          x = targetRect.left + targetRect.width / 2 - tooltipWidth / 2
        } else {
          y = targetRect.top + targetRect.height / 2 - tooltipHeight / 2
        }
        break
      case 'end':
        if (tooltipPlacement === 'top' || tooltipPlacement === 'bottom') {
          x = targetRect.left + targetRect.width - tooltipWidth + 20
        } else {
          y = targetRect.top + targetRect.height - tooltipHeight + 20
        }
        break
      default:
        x = targetRect.left
        y = targetRect.top
    }

    switch (tooltipPlacement) {
      case 'top':
        return {
          x,
          y: targetRect.top - tooltipHeight - 10,
        }
      case 'bottom':
        return {
          x,
          y: targetRect.bottom + 10,
        }
      case 'left':
        return {
          x: targetRect.left - tooltipWidth - 10,
          y,
        }
      case 'right':
        return {
          x: targetRect.right + 10,
          y,
        }
      default:
        return { x: targetRect.left, y: targetRect.top }
    }
  }

  const onTooltipShow = () => {
    !preventOpen &&
      setTooltip({
        visible: true,
      })
  }

  /**
   * Adjusts the placement of a tooltip based on the position of the target element.
   * This function ensures that the tooltip does not overflow the window's boundaries.
   *
   * @param {HTMLElement} target - The HTML element that the tooltip is related to.
   */
  const adjustTooltipPlacement = (target: HTMLElement) => {
    let newPlacement = tooltipPlacement
    const { x, y } = getTooltipPosition(target)

    if (x === undefined || y === undefined) return

    // Check if the tooltip overflows on the right side, and adjust to left if needed
    if (newPlacement === 'right' && x + tooltipWidth > window.innerWidth) {
      if (y < 0) {
        setTooltipJustify('start')
      }
      newPlacement = 'left'
    } else if (newPlacement === 'left' && x < 0) {
      if (y < 0) {
        setTooltipJustify('start')
      }
      newPlacement = 'right'
    }

    if (newPlacement === 'bottom' && y + tooltipHeight > window.innerHeight) {
      newPlacement = 'top'
    } else if (newPlacement === 'top' && y < 0) {
      newPlacement = 'bottom'
    }

    setTooltipPlacement(newPlacement)
  }

  /**
   * Recalculate the size and actual position of the tooltip.
   * Address an issue where the height is sometimes calculated before the tooltip is rendered.
   * Prefer using onMouseMove event instead of onTooltipShow for improved reliability.
   */
  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.currentTarget

    if (tooltipRef.current && tooltipRef.current.offsetHeight > 0) {
      const position = getTooltipPosition(target)
      adjustTooltipPlacement(target)

      setTooltip({
        x: position.x,
        y: position.y,
        visible: true,
      })
    }
  }

  const onTooltipHide = () => {
    if (delayTimeout) clearTimeout(delayTimeout)
    delayTimeout = setTimeout(() => {
      setTooltip((prev) => ({
        ...prev,
        visible: false,
      }))
    }, hideDelay)
  }

  const tooltipStyle: React.CSSProperties = {
    left: `${tooltip.x ?? 0}px`,
    top: `${Math.max(-1, tooltip.y ?? 0)}px`,
    display: tooltip.visible ? 'block' : 'none',
  }

  return (
    <div
      ref={tooltipContainerRef}
      onMouseEnter={onTooltipShow}
      onMouseMove={onMouseMove}
      onMouseLeave={onTooltipHide}
    >
      <div className={`${!preventOpen ? 'cursor-pointer' : ''} items-center`}>
        {children ? children : Icon ? Icon : null}
      </div>
      {ReactDOM.createPortal(
        tooltip.visible && content && (
          <div
            ref={tooltipRef}
            className={`bg-background-tooltip pointer-events-none fixed z-[99] max-w-xs transform rounded-lg p-3 text-white shadow-lg dark:text-gray-800 ${
              tooltip.x === 0 || tooltip.x === undefined
                ? 'invisible'
                : 'visible'
            } ${className}`}
            style={tooltipStyle}
          >
            {title && <div className="mb-1 block font-bold">{title}</div>}
            {content}
            {showArrow && (
              <div
                className={`arrow-${tooltipPlacement} arrow-justify-${tooltipJustify}`}
              ></div>
            )}
          </div>
        ),
        document.body,
      )}
    </div>
  )
}

interface ConditionalTooltipProps extends TooltipProps {
  /**
   * Determines whether the Tooltip will be rendered.
   * If set to true, the Tooltip is rendered around the children.
   * If set to false, only the children are rendered.
   */
  enabled: boolean
}

/**
 * ConditionalTooltip is a Higher-Order Component that conditionally wraps
 * its children in a Tooltip based on the "enabled" prop.
 */
export const ConditionalTooltip: React.FC<
  PropsWithChildren<ConditionalTooltipProps>
> = ({ children, enabled, ...props }) => {
  return enabled ? <Tooltip {...props}>{children}</Tooltip> : <>{children}</>
}

export default Tooltip
