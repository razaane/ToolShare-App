
import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'

function ClientLayout() {
  return (
    <div className="app-layout">
      <Sidebar role="Client" />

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
