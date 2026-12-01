
import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'

function ManagerLayout() {
  return (
    <div className="app-layout">
      <Sidebar role="Gestionnaire" />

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
