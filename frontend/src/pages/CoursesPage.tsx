const CoursesPage = () => {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Courses</h1>
          <p className="text-muted">Manage and browse all courses</p>
        </div>
        <button className="btn-primary">+ Create Course</button>
      </div>

      {/* Search and Filter Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search courses..."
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
            <div className="table-cell">Course Name</div>
            <div className="table-cell">Level</div>
            <div className="table-cell">Type</div>
            <div className="table-cell">Likes</div>
          </div>
          
          <div className="table-row grid grid-cols-6">
            <div className="table-cell">⋮</div>
            <div className="table-cell">☐</div>
            <div className="table-cell font-medium">Introduction to Testing</div>
            <div className="table-cell text-muted">Beginner</div>
            <div className="table-cell text-muted">Manual</div>
            <div className="table-cell">❤️ 15</div>
          </div>

          <div className="table-row grid grid-cols-6">
            <div className="table-cell">⋮</div>
            <div className="table-cell">☐</div>
            <div className="table-cell font-medium">API Automation</div>
            <div className="table-cell text-muted">Advanced</div>
            <div className="table-cell text-muted">Automation</div>
            <div className="table-cell">❤️ 32</div>
          </div>

          <div className="table-row grid grid-cols-6">
            <div className="table-cell">⋮</div>
            <div className="table-cell">☐</div>
            <div className="table-cell font-medium">Performance Testing</div>
            <div className="table-cell text-muted">Intermediate</div>
            <div className="table-cell text-muted">Manual</div>
            <div className="table-cell">❤️ 8</div>
          </div>
        </div>
      </div>

      {/* Pagination Placeholder */}
      <div className="flex items-center justify-between mt-6">
        <p className="text-muted text-sm">Showing 1-10 of 24 courses</p>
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

export default CoursesPage
