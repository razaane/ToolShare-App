
import { NavLink } from 'react-router-dom'

function Sidebar({ role, items = [] }) {
  return (
    <aside className="app-sidebar">
      <h3>{role}</h3>

      <nav>
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? 'sidebar-link active' : 'sidebar-link'
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
