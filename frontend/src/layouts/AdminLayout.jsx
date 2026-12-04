
import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import React from 'react'

const items = [
  { path: '/admin', label: 'Dashboard', icon: '▦' },
  { path: '/admin/users', label: 'Utilisateurs', icon: '♙' },
  { path: '/admin/stores', label: 'Magasins', icon: '⌂' },
  { path: '/admin/equipment', label: 'Matériel', icon: '⚙' },
  { path: '/admin/reservations', label: 'Réservations', icon: '▣' },
]

function AdminLayout() {
  return (
    <div className="app-layout">
      <Sidebar role="Admin" items={items} />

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
