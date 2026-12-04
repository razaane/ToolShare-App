
import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'

const items = [
  { path: '/manager', label: 'Dashboard', icon: '▦' },
  { path: '/manager/reservations', label: 'Réservations', icon: '▣' },
  { path: '/manager/equipment', label: 'Mon matériel', icon: '⚙' },
  { path: '/manager/store', label: 'Mon magasin', icon: '⌂' },
]

function ManagerLayout() {
  return (
    <div className="app-layout">
      <Sidebar role="Gestionnaire" items={items} />

      <div className="app-main">
        <Header role="Gestionnaire" />
        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default ManagerLayout
