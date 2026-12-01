
import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'

function AdminLayout() {
  return (
    <div className="app-layout">
      <Sidebar role="Administrateur" />

      <div className="app-main">
        <Header role="Administrateur" />

        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
