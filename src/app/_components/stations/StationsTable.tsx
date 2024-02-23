'use client'
import { type Station } from '@prisma/client'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../catalyst/table'
import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from '../catalyst/dropdown'
import { Button } from '../catalyst/button'
import { EllipsisHorizontalIcon, PlusIcon } from '@heroicons/react/16/solid'
import { useState } from 'react'
import AddStationModal from './AddStationModal'
import DeleteStationModal from './DeleteStationModal'
import EditStationModal from './EditStationModal'

interface StationsTableProps {
  stations: Station[]
  count: number
}

const StationsTable: React.FC<StationsTableProps> = ({ stations }) => {
  const [isAddStationModalOpen, setIsAddStationModalOpen] = useState(false)
  const [editedStation, setEditedStation] = useState<Station | undefined>(
    undefined,
  )
  const [deletedStation, setDeletedStation] = useState<Station | undefined>(
    undefined,
  )

  const handleStationCreated = () => {
    setIsAddStationModalOpen(false)
  }

  const handleDeleteStation = (station: Station) => {
    setDeletedStation(station)
  }

  const handleStationDeleted = () => {
    setDeletedStation(undefined)
  }

  const handleStationUpdated = () => {
    setEditedStation(undefined)
  }

  return (
    <>
      <div className="flex w-full justify-between">
        <h1 className="mb-6 text-base font-semibold">Stations</h1>
        <Button
          className=""
          color="purple"
          onClick={() => setIsAddStationModalOpen(true)}
        >
          <PlusIcon />
          Add station
        </Button>
      </div>
      <Table>
        <TableHead>
          <TableRow>
            <TableHeader>Station name</TableHeader>
            <TableHeader className="relative w-0">
              <span className="sr-only">Actions</span>
            </TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {stations.map((station) => (
            <TableRow key={station.id}>
              <TableCell className="font-medium">{station.name}</TableCell>
              <TableCell>
                <div className="-mx-3 -my-1.5 sm:-mx-2.5">
                  <Dropdown>
                    <DropdownButton plain aria-label="More options">
                      <EllipsisHorizontalIcon />
                    </DropdownButton>
                    <DropdownMenu anchor="bottom end">
                      <DropdownItem onClick={() => setEditedStation(station)}>
                        Edit
                      </DropdownItem>
                      <DropdownItem
                        onClick={() => handleDeleteStation(station)}
                      >
                        Delete
                      </DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/** TODO paginations */}

      {isAddStationModalOpen ? (
        <AddStationModal
          onClose={() => setIsAddStationModalOpen(false)}
          onCreated={handleStationCreated}
        />
      ) : null}
      {editedStation && (
        <EditStationModal
          onClose={() => setEditedStation(undefined)}
          onUpdated={handleStationUpdated}
          data={editedStation}
        />
      )}
      {deletedStation && (
        <DeleteStationModal
          onCancel={() => setDeletedStation(undefined)}
          onDeleted={handleStationDeleted}
          stationId={deletedStation.id}
          stationName={deletedStation.name}
        />
      )}
    </>
  )
}

export default StationsTable
