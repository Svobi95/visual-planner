import { Button } from '../catalyst/button'

interface CanvasProps {
  onShowRightMenu: () => void
}

const Canvas: React.FC<CanvasProps> = ({ onShowRightMenu }) => {
  return (
    <div className="h-full w-full">
      <Button onClick={onShowRightMenu}>Right menu</Button>
    </div>
  )
}

export default Canvas
