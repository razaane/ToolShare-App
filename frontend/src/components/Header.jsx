
import { useNavigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

function Header({ role }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'U'

  return (
    <header className="app-header">
      <div className="header-title">Espace {role}</div>

      <div className="header-user">
        <div className="header-user-info">
          <span className="header-user-name">
            {user?.name || 'Utilisateur'}
          </span>

          <span className="header-user-role">
            {user?.role || role}
          </span>
        </div>

        <div className="user-avatar">{initials}</div>

        <button
          type="button"
          className="logout-button"
          onClick={handleLogout}
        >
          Déconnexion
        </button>
      </div>
    </header>
  )
}

export default Header
