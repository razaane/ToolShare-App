
import { useQuery } from '@tanstack/react-query'
import adminService from '../../services/adminService'
import storeService from '../../services/storeService'

function getList(response, keys = []) {
  if (Array.isArray(response)) return response

  for (const key of keys) {
    if (Array.isArray(response?.[key])) return response[key]
  }

  if (Array.isArray(response?.data)) return response.data

  return []
}

function AdminDashboard() {
  const {
    data: usersResponse,
    isLoading: usersLoading,
    isError: usersError,
    error: usersErrorMessage,
    refetch: refetchUsers,
  } = useQuery({
    queryKey: ['admin', 'users'],
    queryFn: adminService.getUsers,
  })

  const {
    data: storesResponse,
    isLoading: storesLoading,
    isError: storesError,
    error: storesErrorMessage,
    refetch: refetchStores,
  } = useQuery({
    queryKey: ['admin', 'stores'],
    queryFn: storeService.getAll,
  })

  const users = getList(usersResponse, ['users', 'utilisateurs'])
  const stores = getList(storesResponse, ['stores', 'magasins'])

  const loading = usersLoading || storesLoading
  const hasError = usersError || storesError

  if (loading) {
    return (
      <div className="dashboard-state">
        <div className="loading-spinner" />
        <p>Chargement du tableau de bord...</p>
      </div>
    )
  }

  if (hasError) {
    return (
      <div className="dashboard-error">
        <h2>Impossible de charger le dashboard</h2>
        <p>
          {usersErrorMessage?.message || storesErrorMessage?.message}
        </p>
        <button
          className="dashboard-button"
          onClick={() => {
            refetchUsers()
            refetchStores()
          }}
        >
          Réessayer
        </button>
      </div>
    )
  }

  const activeStores = stores.filter(
    (store) => store.isActive !== false && store.active !== false,
  )

  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div>
          <span className="dashboard-eyebrow">VUE D'ENSEMBLE</span>
          <h1>Dashboard</h1>
          <p>Bienvenue dans votre espace d'administration ToolShare.</p>
        </div>

        <div className="dashboard-date">
          {new Intl.DateTimeFormat('fr-FR', {
            dateStyle: 'long',
          }).format(new Date())}
        </div>
      </div>

      <section className="stats-grid">
        <article className="stat-card">
          <div className="stat-icon purple">♙</div>
          <div>
            <p className="stat-label">Utilisateurs</p>
            <h2>{users.length}</h2>
            <span className="stat-description">
              Comptes enregistrés
            </span>
          </div>
        </article>

        <article className="stat-card">
          <div className="stat-icon teal">⌂</div>
          <div>
            <p className="stat-label">Magasins actifs</p>
            <h2>{activeStores.length}</h2>
            <span className="stat-description">
              Magasins disponibles
            </span>
          </div>
        </article>

        <article className="stat-card">
          <div className="stat-icon blue">▣</div>
          <div>
            <p className="stat-label">Total magasins</p>
            <h2>{stores.length}</h2>
            <span className="stat-description">
              Magasins enregistrés
            </span>
          </div>
        </article>
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>Utilisateurs récents</h2>
            <p>Les comptes récupérés depuis la plateforme.</p>
          </div>
          <span className="section-count">{users.length} comptes</span>
        </div>

        {users.length === 0 ? (
          <div className="dashboard-empty">
            Aucun utilisateur à afficher pour le moment.
          </div>
        ) : (
          <div className="dashboard-table-wrapper">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Utilisateur</th>
                  <th>Email</th>
                  <th>Rôle</th>
                </tr>
              </thead>

              <tbody>
                {users.slice(0, 5).map((user, index) => (
                  <tr key={user._id || user.id || user.email || index}>
                    <td>
                      <div className="table-user">
                        <span className="table-avatar">
                          {(user.name || user.nom || 'U')
                            .charAt(0)
                            .toUpperCase()}
                        </span>
                        <strong>{user.name || user.nom || 'Sans nom'}</strong>
                      </div>
                    </td>
                    <td>{user.email || '—'}</td>
                    <td>
                      <span className="role-badge">
                        {user.role || user.roleName || '—'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>Magasins</h2>
            <p>Aperçu des magasins de la plateforme.</p>
          </div>
          <span className="section-count">{stores.length} magasins</span>
        </div>

        {stores.length === 0 ? (
          <div className="dashboard-empty">
            Aucun magasin à afficher pour le moment.
          </div>
        ) : (
          <div className="stores-grid">
            {stores.slice(0, 4).map((store, index) => (
              <article
                className="store-card"
                key={store._id || store.id || index}
              >
                <div className="store-card-top">
                  <div className="store-icon">⌂</div>
                  <span className="store-status">
                    {store.isActive === false || store.active === false
                      ? 'Inactif'
                      : 'Actif'}
                  </span>
                </div>

                <h3>{store.name || store.nom || 'Magasin sans nom'}</h3>
                <p>{store.address || store.adresse || 'Adresse non renseignée'}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default AdminDashboard
