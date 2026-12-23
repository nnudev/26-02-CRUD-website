import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

// 참고 구현: useItemDetail(id)를 만들 때 이 패턴을 따라 하세요.
export function useItems() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchItems = useCallback(async () => {
    setLoading(true)
    setError(null)
    const { data, error } = await supabase
      .from('items')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) setError(error)
    else setItems(data)
    setLoading(false)
  }, [])

  // 화면이 처음 나타난 뒤 실행 (fetchItems는 useCallback이라 바뀌지 않음)
  useEffect(() => {
    fetchItems()
  }, [fetchItems])

  return { items, loading, error, refetch: fetchItems }
}
