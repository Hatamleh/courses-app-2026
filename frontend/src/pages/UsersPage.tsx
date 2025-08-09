const UsersPage = () => {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Users</h1>
          <p className="text-muted">Manage user accounts and roles (Admin Only)</p>
        </div>
        <button className="btn-primary">+ Create User</button>
      </div>

      {/* Search and Filter Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search users..."
            className="input-field"
          />
        </div>
        <button className="btn-secondary">🔽 Filter</button>
      </div>

      {/* Table Preview */}
      <div className="card">
        <div className="table">
          <div className="table-header grid grid-cols-6">
            <div className="table-cell">⋮</div>
            <div className="table-cell">☐</div>
            <div className="table-cell">Name</div>
            <div className="table-cell">Email</div>
            <div className="table-cell">Role</div>
            <div className="table-cell">Created</div>
          </div>
          
          <div className="table-row grid grid-cols-6">
            <div className="table-cell">⋮</div>
            <div className="table-cell">☐</div>
            <div className="table-cell font-medium">John Doe</div>
            <div className="table-cell text-muted">john@example.com</div>
            <div className="table-cell">
              <span className="status-badge status-primary">USER</span>
            </div>
            <div className="table-cell text-muted">2024-01-15</div>
          </div>

          <div className="table-row grid grid-cols-6">
            <div className="table-cell">⋮</div>
            <div className="table-cell">☐</div>
            <div className="table-cell font-medium">Jane Smith</div>
            <div className="table-cell text-muted">jane@example.com</div>
            <div className="table-cell">
              <span className="status-badge status-success">COURSES_ADMIN</span>
            </div>
            <div className="table-cell text-muted">2024-01-10</div>
          </div>

          <div className="table-row grid grid-cols-6">
            <div className="table-cell">⋮</div>
            <div className="table-cell">☐</div>
            <div className="table-cell font-medium">Admin User</div>
            <div className="table-cell text-muted">admin@example.com</div>
            <div className="table-cell">
              <span className="status-badge status-error">ADMIN</span>
            </div>
            <div className="table-cell text-muted">2024-01-01</div>
          </div>
        </div>
      </div>

      {/* Pagination Placeholder */}
      <div className="flex items-center justify-between mt-6">
        <p className="text-muted text-sm">Showing 1-10 of 45 users</p>
        <div className="flex gap-2">
          <button className="btn-secondary">Previous</button>
          <button className="btn-primary">1</button>
          <button className="btn-secondary">2</button>
          <button className="btn-secondary">3</button>
          <button className="btn-secondary">Next</button>
        </div>
      </div>
    </div>
  )
}

export default UsersPage
