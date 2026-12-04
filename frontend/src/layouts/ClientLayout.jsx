
import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'

const items = [
  { path: '/client', label: 'Dashboard', icon: '▦' },
  { path: '/client/reservations', label: 'Mes réservations', icon: '▣' },
  { path: '/client/equipment', label: 'Matériel', icon: '⚙' },
]

function ClientLayout() {
  return (
    <div className="app-layout">
      <Sidebar role="Client" items={items} />

      <div className="app-main">
        <Header role="Client" />
        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default ClientLayout
