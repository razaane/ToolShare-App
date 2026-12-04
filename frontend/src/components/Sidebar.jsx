
import { NavLink } from 'react-router-dom'

function Sidebar({ role, items = [] }) {
  return (
    <aside className="app-sidebar">
      <div className="sidebar-brand">
        <span className="brand-logo-icon">T</span>
        <span>ToolShare</span>
      </div>

      <p className="sidebar-section-label">MENU PRINCIPAL</p>

      <nav>
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === `/${role.toLowerCase()}`}
            className={({ isActive }) =>
              isActive ? 'sidebar-link active' : 'sidebar-link'
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        ToolShare · Espace {role}
      </div>
    </aside>
  )
}

export default Sidebar
