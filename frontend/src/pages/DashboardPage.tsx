const DashboardPage = () => {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-muted">Welcome to QAcart Courses</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Total Courses</p>
              <p className="text-2xl font-bold text-white">24</p>
            </div>
            <div className="text-primary text-3xl">📚</div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Completed</p>
              <p className="text-2xl font-bold text-white">12</p>
            </div>
            <div className="text-success text-3xl">✅</div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">In Progress</p>
              <p className="text-2xl font-bold text-white">8</p>
            </div>
            <div className="text-warning text-3xl">⏳</div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Liked Courses</p>
              <p className="text-2xl font-bold text-white">15</p>
            </div>
            <div className="text-error text-3xl">❤️</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="card-header">
            <h2 className="text-xl font-semibold text-white">Recent Courses</h2>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
              <div>
                <p className="font-medium text-white">Introduction to Testing</p>
                <p className="text-sm text-muted">Beginner • Manual</p>
              </div>
              <span className="status-badge status-success">Active</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
              <div>
                <p className="font-medium text-white">API Automation</p>
                <p className="text-sm text-muted">Advanced • Automation</p>
              </div>
              <span className="status-badge status-primary">Featured</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
              <div>
                <p className="font-medium text-white">Performance Testing</p>
                <p className="text-sm text-muted">Intermediate • Manual</p>
              </div>
              <span className="status-badge status-warning">Coming Soon</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2 className="text-xl font-semibold text-white">Quick Actions</h2>
          </div>
          <div className="space-y-3">
            <button className="btn-primary w-full text-left">
              🎯 Browse All Courses
            </button>
            <button className="btn-secondary w-full text-left">
              📊 View My Progress
            </button>
            <button className="btn-outline w-full text-left">
              ⚙️ Account Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
