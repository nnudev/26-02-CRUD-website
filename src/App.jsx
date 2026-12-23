import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import ItemsPage from './pages/ItemsPage'
import Todo from './pages/Todo'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Todo name="홈" />} />
        <Route path="/items" element={<ItemsPage />} />
        {/* TODO: 아래 Todo를 직접 만든 페이지로 하나씩 교체 */}
        <Route path="/items/new" element={<Todo name="기록 작성" />} />
        <Route path="/items/:id" element={<Todo name="기록 상세" />} />
        <Route path="/items/:id/edit" element={<Todo name="기록 수정" />} />
        <Route path="/profile" element={<Todo name="프로필" />} />
        <Route path="*" element={<Todo name="Not Found" />} />
      </Route>
    </Routes>
  )
}
