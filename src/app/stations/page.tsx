import { api } from '~/trpc/server'
import withAuth from '../_components/auth/withAuth'
import StationsTable from '../_components/stations/StationsTable'

const Stations = async () => {
  const stations = await api.station.getAll.query()

  return <StationsTable stations={stations.data} count={stations.count} />
}

export default withAuth(Stations)
