import { useItems } from '../hooks/useItems'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import ItemList from '../components/ItemList'

export default function ItemsPage() {
  const { items, loading, error, refetch } = useItems()

  if (loading) return <Loading />
  if (error) return <ErrorState onRetry={refetch} />
  if (items.length === 0) return <EmptyState />

  return (
    <>
      <h1>기록 목록</h1>
      <ItemList items={items} />
    </>
  )
}
