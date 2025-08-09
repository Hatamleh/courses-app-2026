import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--gray-900)', color: 'var(--gray-50)' }}>
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2 text-primary">
            QAcart Courses App
          </h1>
          <p className="text-muted mb-8">Professional Learning Management System</p>
          
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Main Setup Card */}
            <div className="card fade-in">
              <div className="card-header">
                <h2 className="text-xl font-semibold text-white">🚀 Setup Complete</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-3 text-primary">Tech Stack</h3>
                  <ul className="space-y-2 text-sm text-muted">
                    <li>⚡ Vite + React 18</li>
                    <li>📘 TypeScript</li>
                    <li>🎨 Tailwind CSS v4</li>
                    <li>🎯 Professional Theme</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-3 text-primary">Interactive Test</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <button
                        className="btn-primary"
                        onClick={() => setCount((count) => count + 1)}
                      >
                        Count: {count}
                      </button>
                      <button
                        className="btn-secondary"
                        onClick={() => setCount(0)}
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Theme Showcase */}
            <div className="card fade-in">
              <div className="card-header">
                <h2 className="text-xl font-semibold text-white">🎨 Theme Components</h2>
              </div>
              
              <div className="space-y-6">
                {/* Buttons */}
                <div>
                  <h3 className="font-semibold mb-3 text-primary">Buttons</h3>
                  <div className="flex flex-wrap gap-3">
                    <button className="btn-primary">Primary</button>
                    <button className="btn-secondary">Secondary</button>
                    <button className="btn-outline">Outline</button>
                    <button className="btn-success">Success</button>
                    <button className="btn-danger">Danger</button>
                  </div>
                </div>

                {/* Status Badges */}
                <div>
                  <h3 className="font-semibold mb-3 text-primary">Status Badges</h3>
                  <div className="flex flex-wrap gap-3">
                    <span className="status-badge status-success">Active</span>
                    <span className="status-badge status-warning">Pending</span>
                    <span className="status-badge status-error">Error</span>
                    <span className="status-badge status-primary">Featured</span>
                  </div>
                </div>

                {/* Input Fields */}
                <div>
                  <h3 className="font-semibold mb-3 text-primary">Input Fields</h3>
                  <div className="max-w-md space-y-3">
                    <input
                      type="text"
                      placeholder="Search courses..."
                      className="input-field"
                    />
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="input-field"
                    />
                  </div>
                </div>

                {/* Sample Table */}
                <div>
                  <h3 className="font-semibold mb-3 text-primary">Table Preview</h3>
                  <div className="table">
                    <div className="table-header grid grid-cols-4">
                      <div className="table-cell">Course Name</div>
                      <div className="table-cell">Level</div>
                      <div className="table-cell">Type</div>
                      <div className="table-cell">Status</div>
                    </div>
                    <div className="table-row grid grid-cols-4">
                      <div className="table-cell font-medium">Introduction to Testing</div>
                      <div className="table-cell text-muted">Beginner</div>
                      <div className="table-cell text-muted">Manual</div>
                      <div className="table-cell">
                        <span className="status-badge status-success">Active</span>
                      </div>
                    </div>
                    <div className="table-row grid grid-cols-4">
                      <div className="table-cell font-medium">API Automation</div>
                      <div className="table-cell text-muted">Advanced</div>
                      <div className="table-cell text-muted">Automation</div>
                      <div className="table-cell">
                        <span className="status-badge status-primary">Featured</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Status Check */}
            <div className="card fade-in">
              <div className="text-center">
                <h3 className="font-semibold mb-4 text-success">✅ All Systems Ready</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="text-center">
                    <div className="text-success font-bold text-lg">✓</div>
                    <div className="text-muted">Dark Theme</div>
                  </div>
                  <div className="text-center">
                    <div className="text-success font-bold text-lg">✓</div>
                    <div className="text-muted">Primary Color</div>
                  </div>
                  <div className="text-center">
                    <div className="text-success font-bold text-lg">✓</div>
                    <div className="text-muted">Components</div>
                  </div>
                  <div className="text-center">
                    <div className="text-success font-bold text-lg">✓</div>
                    <div className="text-muted">TypeScript</div>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-primary/10 border border-primary/20 rounded-lg">
                  <p className="text-primary font-medium">
                    🎯 Ready to build the courses management system!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App