import { useState, useEffect, useRef } from 'react'
import { MdMoreVert, MdFilterList, MdAdd, MdEdit, MdDelete, MdSearch, MdClear } from 'react-icons/md'
import { useAuth, usePermissions } from '@/hooks'
import { UsersService } from '@/services'
import { TableSkeleton, LoadingError } from '@/components/common'
import { type User, type UserRole, UserRole as UserRoleEnum } from '@/types'

const UsersPage = () => {
  // Authentication and permissions
  const { user: currentUser } = useAuth()
  const { canCreateUser, canEditUser, canDeleteUser } = usePermissions()

  // Core user data state
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  // Search and filter state
  const [searchInput, setSearchInput] = useState<string>('')
  const [searching, setSearching] = useState<boolean>(false)
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  
  interface FiltersType {
    page: number
    limit: number
    search?: string
    role?: UserRole
  }
  
  const [filters, setFilters] = useState<FiltersType>({
    page: 1,
    limit: 10
  })

  // Filter panel state
  const [showFilterPanel, setShowFilterPanel] = useState<boolean>(false)
  
  interface TempFiltersType {
    role?: UserRole
  }
  
  const [tempFilters, setTempFilters] = useState<TempFiltersType>({})

  // Pagination state
  const [totalPages, setTotalPages] = useState<number>(1)
  const [totalCount, setTotalCount] = useState<number>(0)

  // UI state
  const [selectedUsers, setSelectedUsers] = useState<Set<number>>(new Set())
  const [isDeletingUser, setIsDeletingUser] = useState<boolean>(false)
  const [activeKebabMenu, setActiveKebabMenu] = useState<number | null>(null)
  
  interface KebabPositionType {
    x: number
    y: number
    direction: 'top' | 'bottom'
  }
  
  const [kebabPosition, setKebabPosition] = useState<KebabPositionType | null>(null)

  // Edit user role state
  const [showEditRolePanel, setShowEditRolePanel] = useState<boolean>(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [selectedRole, setSelectedRole] = useState<UserRole | ''>('')
  const [isSubmittingRoleEdit, setIsSubmittingRoleEdit] = useState<boolean>(false)

  // Load users data using the service
  const loadUsers = async () => {
    try {
      setLoading(true)
      setError(null)

      // Use the UsersService which handles the correct API base URL and auth
      const result = await UsersService.getUsers(filters)

      setUsers(result.data || [])
      setTotalPages(result.pagination?.totalPages || 1)
      setTotalCount(result.pagination?.totalCount || 0)
    } catch (error) {
      console.error('Error loading users:', error)
      setError(`Failed to load users: ${error instanceof Error ? error.message : String(error)}`)
    } finally {
      setLoading(false)
    }
  }

  // Load users on mount and filter changes
  useEffect(() => {
    loadUsers()
  }, [filters])

  // Click outside to close kebab menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      const target = event.target as Element
      if (activeKebabMenu !== null && !target.closest('[data-kebab-menu]') && !target.closest('button')) {
        setActiveKebabMenu(null)
        setKebabPosition(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [activeKebabMenu])

  // Handler functions
  const handleCreateUser = (): void => {
    console.log('Create user functionality coming soon...')
  }

  const handleBulkDeleteUsers = async (): Promise<void> => {
    if (selectedUsers.size === 0) return

    try {
      setIsDeletingUser(true)

      await UsersService.deleteUsers(Array.from(selectedUsers))

      // Remove deleted users from local state
      setUsers(prevUsers =>
        prevUsers.filter(user => !selectedUsers.has(user.id))
      )

      // Clear selection
      setSelectedUsers(new Set())

      console.log(`${selectedUsers.size} user(s) deleted successfully`)
    } catch (error) {
      console.error('Error deleting users:', error)
    } finally {
      setIsDeletingUser(false)
    }
  }

  // Single user deletion
  const handleDeleteUser = async (userId: number): Promise<void> => {
    try {
      setIsDeletingUser(true)

      await UsersService.deleteUser(userId)

      // Remove the user from local state
      setUsers(prevUsers => prevUsers.filter(user => user.id !== userId))

      // Remove from selection if it was selected
      setSelectedUsers(prev => {
        const newSet = new Set(prev)
        newSet.delete(userId)
        return newSet
      })

      console.log('User deleted successfully')
    } catch (error) {
      console.error('Error deleting user:', error)
    } finally {
      setIsDeletingUser(false)
    }
  }

  // Role editing handlers
  const handleEditUserRole = (user: User): void => {
    setEditingUser(user)
    setSelectedRole(user.role)
    setShowEditRolePanel(true)
  }

  const closeEditRolePanel = (): void => {
    setShowEditRolePanel(false)
    setEditingUser(null)
    setSelectedRole('')
  }

  const handleSubmitRoleEdit = async (): Promise<void> => {
    if (!editingUser || !selectedRole) return

    try {
      setIsSubmittingRoleEdit(true)

      // Call the API to update user role
      await UsersService.updateUserRole(editingUser.id, { role: selectedRole })

      // Update the user in local state
      setUsers(prevUsers =>
        prevUsers.map(user =>
          user.id === editingUser.id
            ? { ...user, role: selectedRole }
            : user
        )
      )

      console.log('User role updated successfully')
      closeEditRolePanel()
    } catch (error) {
      console.error('Error updating user role:', error)
    } finally {
      setIsSubmittingRoleEdit(false)
    }
  }

  // Search handlers
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const value = e.target.value
    setSearchInput(value)
    setSearching(true)

    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current)
    }

    searchTimeoutRef.current = setTimeout(() => {
      setFilters(prev => ({
        ...prev,
        search: value.trim() || undefined,
        page: 1
      }))
      setSearching(false)
    }, 300)
  }

  const clearSearch = (): void => {
    setSearchInput('')
    setFilters(prev => ({
      ...prev,
      search: undefined,
      page: 1
    }))
  }

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter') {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current)
      }
      setFilters(prev => ({
        ...prev,
        search: searchInput.trim() || undefined,
        page: 1
      }))
      setSearching(false)
    }
  }

  // Filter handlers
  const toggleFilterPanel = (): void => {
    setShowFilterPanel(!showFilterPanel)
    if (!showFilterPanel) {
      setTempFilters({
        role: filters.role
      })
    }
  }

  const handleTempRoleFilter = (role: UserRole | undefined): void => {
    setTempFilters(prev => ({ ...prev, role }))
  }

  const applyFilters = (): void => {
    setFilters(prev => ({
      ...prev,
      role: tempFilters.role,
      page: 1
    }))
    setShowFilterPanel(false)
  }

  const clearAllFilters = (): void => {
    const clearedFilters = {
      page: 1,
      limit: 10
    }
    setFilters(clearedFilters)
    setTempFilters({})
    setShowFilterPanel(false)
  }

  const clearTempFilters = (): void => {
    setTempFilters({})
  }

  // Utility functions
  const hasActiveFilters = (): boolean => {
    return filters.role !== undefined
  }

  const getActiveFilterCount = (): number => {
    let count = 0
    if (filters.role) count++
    return count
  }

  // Selection handlers
  const handleUserSelect = (userId: number): void => {
    setSelectedUsers(prev => {
      const newSet = new Set(prev)
      if (newSet.has(userId)) {
        newSet.delete(userId)
      } else {
        newSet.add(userId)
      }
      return newSet
    })
  }

  const handleSelectAll = (): void => {
    // Get users that can be selected (exclude current user)
    const selectableUsers = users.filter(user => user.id !== currentUser?.id)

    if (selectedUsers.size === selectableUsers.length && selectableUsers.length > 0) {
      setSelectedUsers(new Set())
    } else {
      setSelectedUsers(new Set(selectableUsers.map(user => user.id)))
    }
  }

  // Pagination handlers
  const handlePageChange = (newPage: number): void => {
    if (newPage >= 1 && newPage <= totalPages) {
      setFilters(prev => ({ ...prev, page: newPage }))
    }
  }

  // Role display functions
  const getRoleBadgeColor = (role: UserRole): string => {
    switch (role) {
      case 'ADMIN':
        return 'bg-red-500/10 text-red-400 border-red-500/20'
      case 'COURSES_ADMIN':
        return 'bg-primary-500/10 text-primary-400 border-primary-500/20'
      case 'USER':
        return 'bg-green-500/10 text-green-400 border-green-500/20'
      default:
        return 'bg-gray-500/10 text-gray-400 border-gray-500/20'
    }
  }

  const getRoleDisplayText = (role: UserRole): string => {
    return role.replace('_', ' ')
  }

  // User initials for avatar
  const getUserInitials = (fullName: string): string => {
    return fullName
      .split(' ')
      .map(name => name.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  // Format date
  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="p-6">
      {/* Dynamic Header - Changes based on selection */}
      {selectedUsers.size > 0 ? (
        // Selection Header - Different actions based on single vs multi-selection
        <div className="flex items-center justify-between mb-6 p-4 bg-primary-900 rounded-lg border border-primary-600">
          <div className="flex items-center gap-4">
            <div className="text-white font-medium">
              {selectedUsers.size} user{selectedUsers.size > 1 ? 's' : ''} selected
            </div>
            <button
              onClick={() => setSelectedUsers(new Set())}
              className="text-primary-300 hover:text-white text-sm underline"
            >
              Clear selection
            </button>
          </div>

          <div className="flex items-center gap-2">
            {/* Single Selection Actions - Show edit role and delete */}
            {selectedUsers.size === 1 && (() => {
              const selectedUser = users.find(user => selectedUsers.has(user.id))
              if (!selectedUser) return null

              return (
                <>
                  {/* Edit Role Action */}
                  {canEditUser && (
                    <button
                      onClick={() => {
                        handleEditUserRole(selectedUser)
                        setSelectedUsers(new Set()) // Clear selection after opening edit
                      }}
                      className="btn-secondary flex items-center gap-2"
                    >
                      <MdEdit className="w-4 h-4" />
                      Edit Role
                    </button>
                  )}

                  {/* Delete Action */}
                  {canDeleteUser && (
                    <button
                      onClick={async () => {
                        await handleDeleteUser(selectedUser.id)
                        setSelectedUsers(new Set()) // Clear selection after delete
                      }}
                      className="btn-danger flex items-center gap-2"
                    >
                      <MdDelete className="w-4 h-4" />
                      Delete User
                    </button>
                  )}
                </>
              )
            })()}

            {/* Multi-Selection Actions - Only delete */}
            {selectedUsers.size > 1 && canDeleteUser && (
              <button
                onClick={handleBulkDeleteUsers}
                disabled={isDeletingUser}
                className="btn-danger flex items-center gap-2"
              >
                {isDeletingUser ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Deleting...
                  </>
                ) : (
                  <>
                    <MdDelete className="w-4 h-4" />
                    Delete Selected ({selectedUsers.size})
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      ) : (
        // Normal Header
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Users</h1>
            <p className="text-muted">Manage user accounts and roles (Admin Only)</p>
          </div>
          {canCreateUser && (
            <button
              onClick={handleCreateUser}
              className="btn-primary flex items-center gap-2"
            >
              <MdAdd className="w-4 h-4" />
              Create User
            </button>
          )}
        </div>
      )}

      {/* Search and Filter Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 relative">
          <div className="relative">
            <MdSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchInput}
              onChange={handleSearchChange}
              onKeyDown={handleSearchKeyDown}
              className="input-field pl-10 pr-10"
            />
            {(searchInput || searching) && (
              <button
                onClick={clearSearch}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-200"
              >
                {searching ? (
                  <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <MdClear className="w-4 h-4" />
                )}
              </button>
            )}
          </div>
        </div>

        <button
          onClick={toggleFilterPanel}
          className={`btn-secondary flex items-center gap-2 relative ${hasActiveFilters() ? 'bg-primary-600' : ''}`}
        >
          <MdFilterList className="w-4 h-4" />
          Filter
          {hasActiveFilters() && (
            <span className="bg-primary-400 text-primary-900 text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
              {getActiveFilterCount()}
            </span>
          )}
        </button>
      </div>

      {/* Filter Panel */}
      {showFilterPanel && (
        <div className="bg-gray-800 rounded-lg border border-gray-700 p-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-medium">Filter Users</h3>
            <button
              onClick={clearTempFilters}
              className="text-sm text-primary-400 hover:text-primary-300"
            >
              Clear all
            </button>
          </div>

          {/* Role Filter */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">Role</label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleTempRoleFilter(undefined)}
                className={`px-3 py-1 rounded-full text-xs border transition-colors ${
                  tempFilters.role === undefined
                    ? 'bg-primary-600 border-primary-500 text-white'
                    : 'border-gray-600 text-gray-300 hover:border-gray-500'
                }`}
              >
                All Roles
              </button>
              {[UserRoleEnum.USER, UserRoleEnum.COURSES_ADMIN, UserRoleEnum.ADMIN].map((role) => (
                <button
                  key={role}
                  onClick={(): void => handleTempRoleFilter(role)}
                  className={`px-3 py-1 rounded-full text-xs border transition-colors ${
                    tempFilters.role === role
                      ? 'bg-primary-600 border-primary-500 text-white'
                      : 'border-gray-600 text-gray-300 hover:border-gray-500'
                  }`}
                >
                  {getRoleDisplayText(role)}
                </button>
              ))}
            </div>
          </div>

          {/* Filter Actions */}
          <div className="flex gap-2 pt-4 border-t border-gray-700">
            <button onClick={applyFilters} className="btn-primary">
              Apply Filters
            </button>
            <button onClick={clearAllFilters} className="btn-secondary">
              Clear All
            </button>
          </div>
        </div>
      )}

      {/* Active Filters Display */}
      {hasActiveFilters() && (
        <div className="flex items-center gap-2 mb-6">
          <span className="text-sm text-gray-400">Active filters:</span>
          {filters.role && (
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs bg-primary-600 text-white">
              Role: {getRoleDisplayText(filters.role)}
              <button
                onClick={() => setFilters(prev => ({ ...prev, role: undefined, page: 1 }))}
                className="text-primary-200 hover:text-white"
              >
                ×
              </button>
            </span>
          )}
        </div>
      )}

      {/* Users Table */}
      <div className="bg-gray-800 rounded-xl overflow-x-auto overflow-y-visible shadow-lg border border-gray-700">
        {error ? (
          <div className="p-6">
            <LoadingError
              resource="users"
              onRetry={loadUsers}
            />
          </div>
        ) : loading ? (
          <TableSkeleton rows={5} columns={4} />
        ) : users.length > 0 ? (
          <table className="w-full">
            <thead className="bg-gray-750">
              <tr className="border-b border-gray-700">
                <th className="text-left p-4 text-gray-300 font-semibold text-xs uppercase tracking-wider w-12">
                  {canDeleteUser ? (
                    <input
                      type="checkbox"
                      checked={(() => {
                        const selectableUsers = users.filter(user => user.id !== currentUser?.id)
                        return selectedUsers.size === selectableUsers.length && selectableUsers.length > 0
                      })()}
                      onChange={handleSelectAll}
                      className="w-4 h-4 text-primary-500 bg-gray-700 border-gray-600 rounded focus:ring-primary-500 focus:ring-2"
                    />
                  ) : (
                    'Actions'
                  )}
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
              {users.map((user) => (
                <tr key={user.id} className={`border-b border-gray-700 transition-colors ${
                  user.id === currentUser?.id 
                    ? 'bg-blue-500/10 hover:bg-blue-500/20 border-blue-500/20' 
                    : 'hover:bg-gray-750'
                }`}>
                  <td className="p-4">
                    {(canEditUser || canDeleteUser) && user.id !== currentUser?.id && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => {
                            if (activeKebabMenu === user.id) {
                              setActiveKebabMenu(null)
                              setKebabPosition(null)
                            } else {
                              const rect = e.currentTarget.getBoundingClientRect()
                              const viewportHeight = window.innerHeight
                              const isNearBottom = rect.bottom > (viewportHeight * 0.7)

                              setKebabPosition({
                                x: rect.left,
                                y: isNearBottom ? rect.top - 8 : rect.bottom + 8,
                                direction: isNearBottom ? 'top' : 'bottom'
                              })
                              setActiveKebabMenu(user.id)
                            }
                          }}
                          className="text-gray-400 hover:text-gray-200 p-1"
                        >
                          <MdMoreVert className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                    {user.id === currentUser?.id && (
                      <div className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-300 border border-blue-500/30">
                        You
                      </div>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      {canDeleteUser && user.id !== currentUser?.id && (
                        <input
                          type="checkbox"
                          checked={selectedUsers.has(user.id)}
                          onChange={() => handleUserSelect(user.id)}
                          className="w-4 h-4 text-primary-500 bg-gray-700 border-gray-600 rounded focus:ring-primary-500 focus:ring-2"
                        />
                      )}
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-medium">{getUserInitials(user.full_name || 'User')}</span>
                        </div>
                        <span className="font-medium text-white">{user.full_name || 'Unknown User'}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-gray-300">{user.email}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getRoleBadgeColor(user.role)}`}>
                      {getRoleDisplayText(user.role)}
                    </span>
                  </td>
                  <td className="p-4 text-gray-400">{formatDate(user.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="p-8 text-center">
            <p className="text-gray-400 mb-4">
              {filters.search || filters.role
                ? 'No users found matching your filters'
                : 'No users found'
              }
            </p>
            {(filters.search || filters.role) && (
              <button
                onClick={clearAllFilters}
                className="btn-secondary"
              >
                Clear filters
              </button>
            )}
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6">
          <p className="text-muted text-sm">
            Showing {users.length > 0 ? (filters.page - 1) * filters.limit + 1 : 0}-{Math.min(filters.page * filters.limit, totalCount)} of {totalCount} users
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => handlePageChange(filters.page - 1)}
              disabled={filters.page === 1}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum
              if (totalPages <= 5) {
                pageNum = i + 1
              } else if (filters.page <= 3) {
                pageNum = i + 1
              } else if (filters.page >= totalPages - 2) {
                pageNum = totalPages - 4 + i
              } else {
                pageNum = filters.page - 2 + i
              }

              return (
                <button
                  key={pageNum}
                  onClick={() => handlePageChange(pageNum)}
                  className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                    filters.page === pageNum
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {pageNum}
                </button>
              )
            })}

            <button
              onClick={() => handlePageChange(filters.page + 1)}
              disabled={filters.page === totalPages}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Fixed Position Kebab Menu */}
      {activeKebabMenu !== null && kebabPosition && (
        <div
          data-kebab-menu
          className="fixed z-[9999] bg-gray-800 border border-gray-700 rounded-lg shadow-xl py-2 min-w-[120px]"
          style={{
            left: `${kebabPosition.x}px`,
            top: `${kebabPosition.y}px`,
          }}
        >
          {canEditUser && (
            <button
              onClick={() => {
                const user = users.find(u => u.id === activeKebabMenu)
                if (user) {
                  handleEditUserRole(user)
                }
                setActiveKebabMenu(null)
                setKebabPosition(null)
              }}
              className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-700 flex items-center gap-2 transition-colors"
            >
              <MdEdit className="w-4 h-4" />
              Edit Role
            </button>
          )}
          {canDeleteUser && (
            <button
              onClick={async () => {
                if (activeKebabMenu) {
                  await handleDeleteUser(activeKebabMenu)
                }
                setActiveKebabMenu(null)
                setKebabPosition(null)
              }}
              className="w-full text-left px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-gray-700 flex items-center gap-2 transition-colors"
            >
              <MdDelete className="w-4 h-4" />
              Delete
            </button>
          )}
        </div>
      )}

      {/* Edit Role Side Panel */}
      {showEditRolePanel && editingUser && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/50" onClick={closeEditRolePanel}></div>
          <div className="absolute right-0 top-0 h-full w-96 bg-gray-800 border-l border-gray-700 shadow-xl">
            <div className="flex flex-col h-full">
              {/* Panel Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-700">
                <h2 className="text-xl font-semibold text-white">Edit User Role</h2>
                <button
                  onClick={closeEditRolePanel}
                  className="text-gray-400 hover:text-white"
                >
                  <MdClear className="w-6 h-6" />
                </button>
              </div>

              {/* Panel Content */}
              <div className="flex-1 p-6 overflow-y-auto">
                {/* User Info */}
                <div className="mb-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-lg font-medium">
                        {getUserInitials(editingUser.full_name || 'User')}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-white font-medium">{editingUser.full_name || 'Unknown User'}</h3>
                      <p className="text-gray-400 text-sm">{editingUser.email}</p>
                    </div>
                  </div>
                  <div className="text-sm">
                    <span className="text-gray-400">Current Role: </span>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getRoleBadgeColor(editingUser.role)}`}>
                      {getRoleDisplayText(editingUser.role)}
                    </span>
                  </div>
                </div>

                {/* Role Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-300 mb-3">Select New Role</label>
                  <div className="space-y-3">
                    {[UserRoleEnum.USER, UserRoleEnum.COURSES_ADMIN, UserRoleEnum.ADMIN].map((role) => (
                      <label key={role} className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="radio"
                          name="role"
                          value={role}
                          checked={selectedRole === role}
                          onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                          className="w-4 h-4 text-primary-500 bg-gray-700 border-gray-600 focus:ring-primary-500 focus:ring-2"
                        />
                        <div className="flex items-center space-x-2">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getRoleBadgeColor(role)}`}>
                            {getRoleDisplayText(role)}
                          </span>
                          <span className="text-sm text-gray-300">
                            {role === UserRoleEnum.USER && 'Basic user access'}
                            {role === UserRoleEnum.COURSES_ADMIN && 'Can manage courses'}
                            {role === UserRoleEnum.ADMIN && 'Full system access'}
                          </span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Warning for role changes */}
                {selectedRole !== editingUser.role && (
                  <div className="mb-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                      <span className="text-yellow-400 font-medium text-sm">Role Change Warning</span>
                    </div>
                    <p className="text-yellow-300 text-sm">
                      Changing this user's role will immediately affect their permissions and access to the system.
                    </p>
                  </div>
                )}
              </div>

              {/* Panel Footer */}
              <div className="p-6 border-t border-gray-700">
                <div className="flex gap-3">
                  <button
                    onClick={closeEditRolePanel}
                    className="flex-1 btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSubmitRoleEdit}
                    disabled={isSubmittingRoleEdit || selectedRole === editingUser.role}
                    className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmittingRoleEdit ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Updating...
                      </>
                    ) : (
                      'Update Role'
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default UsersPage
