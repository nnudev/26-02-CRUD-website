import { Link } from 'react-router-dom'

export default function ItemList({ items }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          <Link to={`/items/${item.id}`}>{item.title}</Link>
        </li>
      ))}
    </ul>
  )
}
