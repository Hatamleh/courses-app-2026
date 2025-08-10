import { MdMoreVert, MdFilterList } from 'react-icons/md'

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
        <button className="btn-secondary flex items-center gap-2">
          <MdFilterList className="w-4 h-4" />
          Filter
        </button>
      </div>

      {/* Users Table */}
      <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg border border-gray-700">
        <table className="w-full">
          <thead className="bg-gray-750">
            <tr className="border-b border-gray-700">
              <th className="text-left p-4 text-gray-300 font-semibold text-xs uppercase tracking-wider w-12">
                Actions
              </th>
              <th className="text-left p-4 text-gray-300 font-semibold text-xs uppercase tracking-wider">
                Name
              </th>
              <th className="text-left p-4 text-gray-300 font-semibold text-xs uppercase tracking-wider">
                Email
              </th>
              <th className="text-left p-4 text-gray-300 font-semibold text-xs uppercase tracking-wider">
                Role
              </th>
              <th className="text-left p-4 text-gray-300 font-semibold text-xs uppercase tracking-wider">
                Created Date
              </th>
            </tr>
          </thead>
          <tbody className="bg-gray-800">
            {/* User Row 1 */}
            <tr className="border-b border-gray-700 hover:bg-gray-750 transition-colors">
              <td className="p-4">
                <button className="text-gray-400 hover:text-gray-200 p-1">
                  <MdMoreVert className="w-4 h-4" />
                </button>
              </td>
              <td className="p-4">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-primary-500 bg-gray-700 border-gray-600 rounded focus:ring-primary-500 focus:ring-2"
                  />
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-medium">JD</span>
                    </div>
                    <span className="font-medium text-white">John Doe</span>
                  </div>
                </div>
              </td>
              <td className="p-4 text-gray-300">john@example.com</td>
              <td className="p-4">
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                  USER
                </span>
              </td>
              <td className="p-4 text-gray-400">Jan 15, 2024</td>
            </tr>

            {/* User Row 2 */}
            <tr className="border-b border-gray-700 hover:bg-gray-750 transition-colors">
              <td className="p-4">
                <button className="text-gray-400 hover:text-gray-200 p-1">
                  <MdMoreVert className="w-4 h-4" />
                </button>
              </td>
              <td className="p-4">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-primary-500 bg-gray-700 border-gray-600 rounded focus:ring-primary-500 focus:ring-2"
                  />
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-medium">JS</span>
                    </div>
                    <span className="font-medium text-white">Jane Smith</span>
                  </div>
                </div>
              </td>
              <td className="p-4 text-gray-300">jane@example.com</td>
              <td className="p-4">
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-500/10 text-primary-400 border border-primary-500/20">
                  COURSES_ADMIN
                </span>
              </td>
              <td className="p-4 text-gray-400">Jan 10, 2024</td>
            </tr>

            {/* User Row 3 */}
            <tr className="border-b border-gray-700 hover:bg-gray-750 transition-colors">
              <td className="p-4">
                <button className="text-gray-400 hover:text-gray-200 p-1">
                  <MdMoreVert className="w-4 h-4" />
                </button>
              </td>
              <td className="p-4">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-primary-500 bg-gray-700 border-gray-600 rounded focus:ring-primary-500 focus:ring-2"
                  />
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-medium">AU</span>
                    </div>
                    <span className="font-medium text-white">Admin User</span>
                  </div>
                </div>
              </td>
              <td className="p-4 text-gray-300">admin@example.com</td>
              <td className="p-4">
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20">
                  ADMIN
                </span>
              </td>
              <td className="p-4 text-gray-400">Jan 01, 2024</td>
            </tr>
          </tbody>
        </table>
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
