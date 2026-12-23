import { NavLink, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <>
      <header>
        <nav>
          <NavLink to="/" end>홈</NavLink>
          <NavLink to="/items" end>기록 목록</NavLink>
          <NavLink to="/items/new">새 기록</NavLink>
          <NavLink to="/profile">프로필</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}
