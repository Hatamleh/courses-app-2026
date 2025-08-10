import { useState, useEffect, useRef } from 'react'
import { MdMoreVert, MdFavorite, MdFilterList, MdAdd, MdSearch, MdClear, MdClose, MdEdit, MdDelete, MdSave } from 'react-icons/md'
import { CoursesService } from '@/services'
import { usePermissions } from '@/hooks'
import { analyzeError } from '@/utils'
import { TableSkeleton, NetworkError, LoadingError } from '@/components/common'
import type { Course, CourseFilters, PaginationMeta, CourseLevel, CourseType } from '@/types/api'

// Backend pagination result (matches what the backend returns)
interface PaginatedResult<T> {
  data: T[];
  pagination: PaginationMeta;
}

const CoursesPage = () => {
  // State management
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [searching, setSearching] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [likingCourses, setLikingCourses] = useState<Set<number>>(new Set())
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalCount: 0,
    perPage: 10,
    hasNextPage: false,
    hasPreviousPage: false
  })

  // Filters
  const [filters, setFilters] = useState<CourseFilters>({
    page: 1,
    limit: 10,
    search: '',
    level: undefined,
    type: undefined
  })

  // Search state (for input display vs actual filter)
  const [searchInput, setSearchInput] = useState('')

  // Filter panel state
  const [showFilterPanel, setShowFilterPanel] = useState(false)
  const filterPanelRef = useRef<HTMLDivElement>(null)

  // Edit panel state
  const [showEditPanel, setShowEditPanel] = useState(false)
  const [editingCourse, setEditingCourse] = useState<Course | null>(null)
  const [editFormData, setEditFormData] = useState({
    name: '',
    level: 'BEGINNER' as CourseLevel,
    type: 'MANUAL' as CourseType,
    price: '',
    description: ''
  })
  const [editFormErrors, setEditFormErrors] = useState<Record<string, string>>({})
  const [isSubmittingEdit, setIsSubmittingEdit] = useState(false)

  // Create panel state
  const [showCreatePanel, setShowCreatePanel] = useState(false)
  const [createFormData, setCreateFormData] = useState({
    name: '',
    level: 'BEGINNER' as CourseLevel,
    type: 'MANUAL' as CourseType,
    price: '',
    description: ''
  })
  const [createFormErrors, setCreateFormErrors] = useState<Record<string, string>>({})
  const [isSubmittingCreate, setIsSubmittingCreate] = useState(false)
  const [activeKebabMenu, setActiveKebabMenu] = useState<number | null>(null)
  const [kebabPosition, setKebabPosition] = useState<{ x: number; y: number; direction: 'top' | 'bottom' } | null>(null)

  // Selection state for bulk operations
  const [selectedCourses, setSelectedCourses] = useState<Set<number>>(new Set())
  const [isDeletingCourse, setIsDeletingCourse] = useState(false)

  // Temporary filter state (for the panel, before applying)
  const [tempFilters, setTempFilters] = useState<{
    level?: CourseLevel;
    type?: CourseType;
  }>({
    level: undefined,
    type: undefined
  })


  const { canCreateCourse, canLikeCourse, canEditCourse, canDeleteCourse } = usePermissions()





  // Fetch courses data
  const fetchCourses = async () => {
    try {
      if (filters.search) {
        setSearching(true)
      } else {
        setLoading(true)
      }
      setError(null)

      const response: PaginatedResult<Course> = await CoursesService.getCourses(filters)

      if (response.data && response.pagination) {
        setCourses(response.data)
        setPagination(response.pagination)
      } else {
        setError('Failed to load courses')
      }
    } catch (err) {
      console.error('Error fetching courses:', err)
      const errorInfo = analyzeError(err)
      setError(errorInfo.message)
    } finally {
      setLoading(false)
      setSearching(false)
    }
  }

  // Debounce search to avoid too many API calls
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchCourses()
    }, filters.search ? 500 : 0) // 500ms delay for search, immediate for other filters

    return () => clearTimeout(timeoutId)
  }, [filters])

  // Click outside to close filter panel
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filterPanelRef.current && !filterPanelRef.current.contains(event.target as Node)) {
        // Reset temp filters when clicking outside
        setTempFilters({
          level: filters.level,
          type: filters.type
        })
        setShowFilterPanel(false)
      }
    }

    if (showFilterPanel) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showFilterPanel, filters.level, filters.type])

  // Click outside to close kebab menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element
      // Don't close if clicking on kebab menu items
      if (target && !target.closest('[data-kebab-menu]')) {
        setActiveKebabMenu(null)
        setKebabPosition(null)
      }
    }

    if (activeKebabMenu !== null) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [activeKebabMenu])

  // Handle pagination
  const handlePageChange = (page: number) => {
    setFilters(prev => ({ ...prev, page }))
  }

  // Handle search input change
  const handleSearchChange = (value: string) => {
    setSearchInput(value)
    // Update filters with debounce via useEffect
    setFilters(prev => ({ ...prev, search: value, page: 1 }))
  }

  // Handle keyboard shortcuts
  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      clearSearch()
      e.currentTarget.blur()
    }
  }

  // Clear search
  const clearSearch = () => {
    setSearchInput('')
    setFilters(prev => ({ ...prev, search: '', page: 1 }))
  }

  // Get search results info
  const getSearchResultsText = () => {
    if (!filters.search) return null
    const resultsText = pagination.totalCount === 1 ? 'result' : 'results'
    return `${pagination.totalCount} ${resultsText} for "${filters.search}"`
  }

  // Filter management
  const toggleFilterPanel = () => {
    if (!showFilterPanel) {
      // When opening, sync temp filters with current filters
      setTempFilters({
        level: filters.level,
        type: filters.type
      })
    } else {
      // When closing without applying, reset temp filters
      setTempFilters({
        level: filters.level,
        type: filters.type
      })
    }
    setShowFilterPanel(!showFilterPanel)
  }

  const handleTempLevelFilter = (level: CourseLevel | undefined) => {
    setTempFilters(prev => ({ ...prev, level }))
  }

  const handleTempTypeFilter = (type: CourseType | undefined) => {
    setTempFilters(prev => ({ ...prev, type }))
  }

  const applyFilters = () => {
    setFilters(prev => ({
      ...prev,
      level: tempFilters.level,
      type: tempFilters.type,
      page: 1
    }))
    setShowFilterPanel(false)
  }

  const clearAllFilters = () => {
    setFilters(prev => ({
      ...prev,
      level: undefined,
      type: undefined,
      search: '',
      page: 1
    }))
    setTempFilters({
      level: undefined,
      type: undefined
    })
    setSearchInput('')
    setShowFilterPanel(false)
  }

  const clearTempFilters = () => {
    setTempFilters({
      level: undefined,
      type: undefined
    })
  }

  const hasActiveFilters = () => {
    return !!(filters.level || filters.type || filters.search)
  }

  const getActiveFilterCount = () => {
    let count = 0
    if (filters.level) count++
    if (filters.type) count++
    if (filters.search) count++
    return count
  }

  const hasTempFilters = () => {
    return !!(tempFilters.level || tempFilters.type)
  }

  // Course like/unlike functionality
  const handleCourseLike = async (courseId: number) => {
    // Prevent multiple clicks on the same course
    if (likingCourses.has(courseId)) {
      return
    }

    // Find the original course state before any changes
    const originalCourse = courses.find(course => course.id === courseId)
    if (!originalCourse) return

    try {
      // Add to liking set for loading state
      setLikingCourses(prev => new Set(prev).add(courseId))

      // Optimistic update
      setCourses(prevCourses =>
        prevCourses.map(course => {
          if (course.id === courseId) {
            return {
              ...course,
              isLiked: !course.isLiked,
              likesCount: course.isLiked
                ? Math.max(0, course.likesCount - 1)
                : course.likesCount + 1
            }
          }
          return course
        })
      )

      // Make API call
      const response = await CoursesService.toggleLike(courseId)

      if (response.data) {
        // Update with actual data from server
        setCourses(prevCourses =>
          prevCourses.map(course => {
            if (course.id === courseId) {
              return {
                ...course,
                isLiked: response.data.isLiked,
                likesCount: response.data.likesCount
              }
            }
            return course
          })
        )
      } else {
        // Revert to original state on failure
        setCourses(prevCourses =>
          prevCourses.map(course => {
            if (course.id === courseId) {
              return {
                ...course,
                isLiked: originalCourse.isLiked,
                likesCount: originalCourse.likesCount
              }
            }
            return course
          })
        )
      }
    } catch (error) {
      console.error('Error toggling course like:', error)

      // Revert to original state on error
      setCourses(prevCourses =>
        prevCourses.map(course => {
          if (course.id === courseId) {
            return {
              ...course,
              isLiked: originalCourse.isLiked,
              likesCount: originalCourse.likesCount
            }
          }
          return course
        })
      )
    } finally {
      // Remove from liking set
      setLikingCourses(prev => {
        const newSet = new Set(prev)
        newSet.delete(courseId)
        return newSet
      })
    }
  }

  // Course edit functionality
  const handleEditCourse = (course: Course) => {
    setEditingCourse(course)
    setEditFormData({
      name: course.name,
      level: course.level,
      type: course.type,
      price: course.price.toString(),
      description: course.description
    })
    setEditFormErrors({})
    setShowEditPanel(true)
  }

  const closeEditPanel = () => {
    setShowEditPanel(false)
    setEditingCourse(null)
    setEditFormData({
      name: '',
      level: 'BEGINNER' as CourseLevel,
      type: 'MANUAL' as CourseType,
      price: '',
      description: ''
    })
    setEditFormErrors({})
  }

  const validateEditForm = () => {
    const errors: Record<string, string> = {}

    if (!editFormData.name.trim()) {
      errors.name = 'Course name is required'
    }

    if (!editFormData.description.trim()) {
      errors.description = 'Description is required'
    }

    const price = parseFloat(editFormData.price)
    if (!editFormData.price.trim() || isNaN(price) || price < 0) {
      errors.price = 'Valid price is required'
    }

    setEditFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmitEdit = async () => {
    if (!editingCourse || !validateEditForm()) {
      return
    }

    try {
      setIsSubmittingEdit(true)

      const updateData = {
        name: editFormData.name.trim(),
        level: editFormData.level,
        type: editFormData.type,
        price: parseFloat(editFormData.price),
        description: editFormData.description.trim()
      }

      const updatedCourse = await CoursesService.updateCourse(editingCourse.id, updateData)

      // Update the course in the local state
      setCourses(prevCourses =>
        prevCourses.map(course =>
          course.id === editingCourse.id
            ? { ...course, ...updatedCourse }
            : course
        )
      )

      closeEditPanel()
    } catch (error) {
      console.error('Error updating course:', error)
    } finally {
      setIsSubmittingEdit(false)
    }
  }

  // Course create functionality
  const handleCreateCourse = () => {
    setCreateFormData({
      name: '',
      level: 'BEGINNER' as CourseLevel,
      type: 'MANUAL' as CourseType,
      price: '',
      description: ''
    })
    setCreateFormErrors({})
    setShowCreatePanel(true)
  }

  const closeCreatePanel = () => {
    setShowCreatePanel(false)
    setCreateFormData({
      name: '',
      level: 'BEGINNER' as CourseLevel,
      type: 'MANUAL' as CourseType,
      price: '',
      description: ''
    })
    setCreateFormErrors({})
  }

  const validateCreateForm = () => {
    const errors: Record<string, string> = {}

    if (!createFormData.name.trim()) {
      errors.name = 'Course name is required'
    }

    if (!createFormData.description.trim()) {
      errors.description = 'Description is required'
    }

    const price = parseFloat(createFormData.price)
    if (!createFormData.price.trim() || isNaN(price) || price < 0) {
      errors.price = 'Valid price is required'
    }

    setCreateFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmitCreate = async () => {
    if (!validateCreateForm()) {
      return
    }

    try {
      setIsSubmittingCreate(true)

      const createData = {
        name: createFormData.name.trim(),
        level: createFormData.level,
        type: createFormData.type,
        price: parseFloat(createFormData.price),
        description: createFormData.description.trim()
      }

      const newCourse = await CoursesService.createCourse(createData)

      // Add the new course to the beginning of the list
      setCourses(prevCourses => [newCourse, ...prevCourses])

      closeCreatePanel()
    } catch (error) {
      console.error('Error creating course:', error)
    } finally {
      setIsSubmittingCreate(false)
    }
  }

  // Course deletion functionality
  const handleDeleteCourse = async (courseId: number) => {
    try {
      setIsDeletingCourse(true)

      await CoursesService.deleteCourse(courseId)

      // Remove the course from local state
      setCourses(prevCourses => prevCourses.filter(course => course.id !== courseId))

      // Remove from selection if it was selected
      setSelectedCourses(prev => {
        const newSet = new Set(prev)
        newSet.delete(courseId)
        return newSet
      })

      console.log('Course deleted successfully')
    } catch (error) {
      console.error('Error deleting course:', error)
    } finally {
      setIsDeletingCourse(false)
    }
  }

  const handleBulkDeleteCourses = async () => {
    if (selectedCourses.size === 0) return

    try {
      setIsDeletingCourse(true)

      await CoursesService.deleteCourses(Array.from(selectedCourses))

      // Remove deleted courses from local state
      setCourses(prevCourses =>
        prevCourses.filter(course => !selectedCourses.has(course.id))
      )

      // Clear selection
      setSelectedCourses(new Set())

      console.log(`${selectedCourses.size} course(s) deleted successfully`)
    } catch (error) {
      console.error('Error deleting courses:', error)
    } finally {
      setIsDeletingCourse(false)
    }
  }

  // Selection handlers
  const handleCourseSelect = (courseId: number) => {
    setSelectedCourses(prev => {
      const newSet = new Set(prev)
      if (newSet.has(courseId)) {
        newSet.delete(courseId)
      } else {
        newSet.add(courseId)
      }
      return newSet
    })
  }

  const handleSelectAll = () => {
    if (selectedCourses.size === courses.length) {
      // Deselect all
      setSelectedCourses(new Set())
    } else {
      // Select all
      setSelectedCourses(new Set(courses.map(course => course.id)))
    }
  }

  // Format price
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price)
  }

  // Get level badge color
  const getLevelBadgeColor = (level: string) => {
    switch (level) {
      case 'BEGINNER':
        return 'bg-green-500/10 text-green-400 border-green-500/20'
      case 'INTERMEDIATE':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
      case 'ADVANCED':
        return 'bg-red-500/10 text-red-400 border-red-500/20'
      default:
        return 'bg-gray-500/10 text-gray-400 border-gray-500/20'
    }
  }

  // Get level display text
  const getLevelDisplayText = (level: string) => {
    return level.charAt(0) + level.slice(1).toLowerCase()
  }

  // Get type display text
  const getTypeDisplayText = (type: string) => {
    return type.charAt(0) + type.slice(1).toLowerCase()
  }
  return (
    <div className="p-6">
      {/* Dynamic Header - Changes based on selection */}
      {selectedCourses.size > 0 ? (
        // Selection Header - Different actions based on single vs multi-selection
        <div className="flex items-center justify-between mb-6 p-4 bg-primary-900 rounded-lg border border-primary-600">
          <div className="flex items-center gap-4">
            <div className="text-white font-medium">
              {selectedCourses.size} course{selectedCourses.size > 1 ? 's' : ''} selected
            </div>
            <button
              onClick={() => setSelectedCourses(new Set())}
              className="text-primary-300 hover:text-white text-sm underline"
            >
              Clear selection
            </button>
          </div>

          <div className="flex items-center gap-2">
            {/* Single Selection Actions - Show edit, delete, like based on role */}
            {selectedCourses.size === 1 && (() => {
              const selectedCourse = courses.find(course => selectedCourses.has(course.id))
              if (!selectedCourse) return null

              return (
                <>
                  {/* Like/Unlike Action */}
                  {canLikeCourse && (
                    <button
                      onClick={async () => {
                        try {
                          await handleCourseLike(selectedCourse.id)
                        } catch (error) {
                          console.error('Error toggling like from header:', error)
                        }
                      }}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors ${
                        selectedCourse.isLiked
                          ? 'bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/20'
                          : 'bg-primary-500/10 text-primary-400 border-primary-500/20 hover:bg-primary-500/20'
                      }`}
                    >
                      <MdFavorite className="w-4 h-4" />
                      {selectedCourse.isLiked ? 'Unlike' : 'Like'}
                    </button>
                  )}

                  {/* Edit Action */}
                  {canEditCourse && (
                    <button
                      onClick={() => {
                        handleEditCourse(selectedCourse)
                        setSelectedCourses(new Set()) // Clear selection after opening edit
                      }}
                      className="btn-secondary flex items-center gap-2"
                    >
                      <MdEdit className="w-4 h-4" />
                      Edit
                    </button>
                  )}

                  {/* Delete Action */}
                  {canDeleteCourse && (
                    <button
                      onClick={async () => {
                        await handleDeleteCourse(selectedCourse.id)
                        setSelectedCourses(new Set()) // Clear selection after delete
                      }}
                      className="btn-danger flex items-center gap-2"
                    >
                      <MdDelete className="w-4 h-4" />
                      Delete
                    </button>
                  )}
                </>
              )
            })()}

            {/* Multi-Selection Actions - Only delete */}
            {selectedCourses.size > 1 && canDeleteCourse && (
              <button
                onClick={handleBulkDeleteCourses}
                disabled={isDeletingCourse}
                className="btn-danger flex items-center gap-2"
              >
                {isDeletingCourse ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Deleting...
                  </>
                ) : (
                  <>
                    <MdDelete className="w-4 h-4" />
                    Delete Selected ({selectedCourses.size})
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
            <h1 className="text-3xl font-bold text-white mb-2">Courses</h1>
            <p className="text-muted">Manage and browse all courses</p>
          </div>
          {canCreateCourse && (
            <button
              onClick={handleCreateCourse}
              className="btn-primary flex items-center gap-2"
            >
              <MdAdd className="w-4 h-4" />
              Create Course
            </button>
          )}
        </div>
      )}

      {/* Search and Filter Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 relative">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              {searching ? (
                <div className="w-5 h-5 border-2 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <MdSearch className="h-5 w-5 text-gray-400" />
              )}
            </div>
            <input
              type="text"
              placeholder="Search courses by name..."
              className="input-field pl-10 pr-10"
              value={searchInput}
              onChange={(e) => handleSearchChange(e.target.value)}
              onKeyDown={handleSearchKeyDown}
            />
            {searchInput && (
              <button
                onClick={clearSearch}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-200 transition-colors"
              >
                <MdClear className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>
        <button
          onClick={toggleFilterPanel}
          className={`btn-secondary flex items-center gap-2 relative ${
            hasActiveFilters() ? 'ring-2 ring-primary-500' : ''
          }`}
        >
          <MdFilterList className="w-4 h-4" />
          Filter
          {getActiveFilterCount() > 0 && (
            <span className="absolute -top-2 -right-2 bg-primary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {getActiveFilterCount()}
            </span>
          )}
        </button>
      </div>

      {/* Search Results Info */}
      {getSearchResultsText() && !loading && (
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-gray-400">
            {getSearchResultsText()}
          </p>
          <button
            onClick={clearSearch}
            className="text-sm text-primary-400 hover:text-primary-300 transition-colors"
          >
            Clear search
          </button>
        </div>
      )}

      {/* Filter Panel */}
      {showFilterPanel && (
        <div ref={filterPanelRef} className="mb-6 bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Filter Courses</h3>
            <button
              onClick={toggleFilterPanel}
              className="text-gray-400 hover:text-gray-200 transition-colors"
            >
              <MdClose className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Level Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">Course Level</label>
              <div className="space-y-2">
                {[
                  { value: undefined, label: 'All Levels' },
                  { value: 'BEGINNER' as CourseLevel, label: 'Beginner' },
                  { value: 'INTERMEDIATE' as CourseLevel, label: 'Intermediate' },
                  { value: 'ADVANCED' as CourseLevel, label: 'Advanced' },
                ].map((option) => (
                  <label key={option.label} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="level"
                      checked={tempFilters.level === option.value}
                      onChange={() => handleTempLevelFilter(option.value)}
                      className="sr-only"
                    />
                    <div className={`w-4 h-4 rounded-full border-2 mr-3 transition-colors ${
                      tempFilters.level === option.value
                        ? 'border-primary-500 bg-primary-500'
                        : 'border-gray-500 hover:border-primary-400'
                    }`}>
                      {tempFilters.level === option.value && (
                        <div className="w-full h-full rounded-full bg-white scale-50 transform transition-transform"></div>
                      )}
                    </div>
                    <span className={`text-sm ${
                      tempFilters.level === option.value ? 'text-white font-medium' : 'text-gray-300'
                    }`}>
                      {option.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Type Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">Course Type</label>
              <div className="space-y-2">
                {[
                  { value: undefined, label: 'All Types' },
                  { value: 'MANUAL' as CourseType, label: 'Manual' },
                  { value: 'AUTOMATION' as CourseType, label: 'Automation' },
                ].map((option) => (
                  <label key={option.label} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="type"
                      checked={tempFilters.type === option.value}
                      onChange={() => handleTempTypeFilter(option.value)}
                      className="sr-only"
                    />
                    <div className={`w-4 h-4 rounded-full border-2 mr-3 transition-colors ${
                      tempFilters.type === option.value
                        ? 'border-primary-500 bg-primary-500'
                        : 'border-gray-500 hover:border-primary-400'
                    }`}>
                      {tempFilters.type === option.value && (
                        <div className="w-full h-full rounded-full bg-white scale-50 transform transition-transform"></div>
                      )}
                    </div>
                    <span className={`text-sm ${
                      tempFilters.type === option.value ? 'text-white font-medium' : 'text-gray-300'
                    }`}>
                      {option.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Filter Actions */}
          <div className="flex items-center justify-between pt-4 mt-6 border-t border-gray-700">
            <div className="text-sm text-gray-400">
              {hasTempFilters() ? (
                `${(tempFilters.level ? 1 : 0) + (tempFilters.type ? 1 : 0)} filter${(tempFilters.level ? 1 : 0) + (tempFilters.type ? 1 : 0) > 1 ? 's' : ''} selected`
              ) : (
                'No filters selected'
              )}
            </div>
            <div className="flex gap-2">
              {hasTempFilters() && (
                <button
                  onClick={clearTempFilters}
                  className="btn-secondary text-sm"
                >
                  Clear
                </button>
              )}
              <button
                onClick={applyFilters}
                className="btn-primary text-sm"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Active Filters Display */}
      {hasActiveFilters() && !showFilterPanel && (
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="text-sm text-gray-400">Active filters:</span>

          {filters.level && (
            <div className="flex items-center bg-primary-500/10 text-primary-400 px-3 py-1 rounded-full text-sm border border-primary-500/20">
              <span>Level: {getLevelDisplayText(filters.level)}</span>
              <button
                onClick={() => setFilters(prev => ({ ...prev, level: undefined, page: 1 }))}
                className="ml-2 text-primary-400 hover:text-primary-300"
              >
                <MdClear className="w-3 h-3" />
              </button>
            </div>
          )}

          {filters.type && (
            <div className="flex items-center bg-primary-500/10 text-primary-400 px-3 py-1 rounded-full text-sm border border-primary-500/20">
              <span>Type: {getTypeDisplayText(filters.type)}</span>
              <button
                onClick={() => setFilters(prev => ({ ...prev, type: undefined, page: 1 }))}
                className="ml-2 text-primary-400 hover:text-primary-300"
              >
                <MdClear className="w-3 h-3" />
              </button>
            </div>
          )}

          {filters.search && (
            <div className="flex items-center bg-primary-500/10 text-primary-400 px-3 py-1 rounded-full text-sm border border-primary-500/20">
              <span>Search: "{filters.search}"</span>
              <button
                onClick={clearSearch}
                className="ml-2 text-primary-400 hover:text-primary-300"
              >
                <MdClear className="w-3 h-3" />
              </button>
            </div>
          )}

          <button
            onClick={clearAllFilters}
            className="text-sm text-gray-400 hover:text-gray-200 underline transition-colors"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Error State */}
      {error && (() => {
        // Try to analyze the current error for smarter display
        try {
          // We only have the error message, so check if it looks like a network error
          if (error.includes('connect') || error.includes('network') || error.includes('timeout')) {
            return <NetworkError onRetry={fetchCourses} />
          }
        } catch (e) {
          // Fallback to generic error
        }

        return (
          <LoadingError
            resource="courses"
            onRetry={fetchCourses}
          />
        )
      })()}

      {/* Loading State */}
      {loading && (
        <TableSkeleton rows={6} columns={5} />
      )}

      {/* Courses Table */}
      {!loading && !error && (
        <div className="bg-gray-800 rounded-xl overflow-x-auto overflow-y-visible shadow-lg border border-gray-700">
          {courses.length > 0 ? (
            <table className="w-full">
              <thead className="bg-gray-750">
                <tr className="border-b border-gray-700">
                  <th className="text-left p-4 text-gray-300 font-semibold text-xs uppercase tracking-wider w-12">
                    {canDeleteCourse ? (
                      <input
                        type="checkbox"
                        checked={selectedCourses.size === courses.length && courses.length > 0}
                        onChange={handleSelectAll}
                        className="w-4 h-4 text-primary-500 bg-gray-700 border-gray-600 rounded focus:ring-primary-500 focus:ring-2"
                      />
                    ) : (
                      'Actions'
                    )}
                  </th>
                  <th className="text-left p-4 text-gray-300 font-semibold text-xs uppercase tracking-wider">
                    Course Name
                  </th>
                  <th className="text-left p-4 text-gray-300 font-semibold text-xs uppercase tracking-wider">
                    Level
                  </th>
                  <th className="text-left p-4 text-gray-300 font-semibold text-xs uppercase tracking-wider">
                    Type
                  </th>
                  <th className="text-left p-4 text-gray-300 font-semibold text-xs uppercase tracking-wider">
                    Price
                  </th>
                  <th className="text-left p-4 text-gray-300 font-semibold text-xs uppercase tracking-wider">
                    Description
                  </th>
                  <th className="text-left p-4 text-gray-300 font-semibold text-xs uppercase tracking-wider w-20">
                    Likes
                  </th>
                </tr>
              </thead>
              <tbody className="bg-gray-800">
                {courses.map((course) => (
                  <tr key={course.id} className="border-b border-gray-700 hover:bg-gray-750 transition-colors">
                    <td className="p-4 relative">
                      {(canEditCourse || canDeleteCourse || canLikeCourse) && (
                        <div className="relative">
                          <button
                            onClick={(e) => {
                              if (activeKebabMenu === course.id) {
                                // Close menu
                                setActiveKebabMenu(null)
                                setKebabPosition(null)
                              } else {
                                // Calculate fixed position coordinates
                                const rect = e.currentTarget.getBoundingClientRect()
                                const viewportHeight = window.innerHeight
                                const isNearBottom = rect.bottom > (viewportHeight * 0.7)

                                setKebabPosition({
                                  x: rect.left,
                                  y: isNearBottom ? rect.top - 8 : rect.bottom + 8,
                                  direction: isNearBottom ? 'top' : 'bottom'
                                })
                                setActiveKebabMenu(course.id)
                              }
                            }}
                            className="text-gray-400 hover:text-gray-200 p-1 transition-colors"
                          >
                            <MdMoreVert className="w-4 h-4" />
                          </button>

                        </div>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        {canDeleteCourse && (
                          <input
                            type="checkbox"
                            checked={selectedCourses.has(course.id)}
                            onChange={() => handleCourseSelect(course.id)}
                            className="w-4 h-4 text-primary-500 bg-gray-700 border-gray-600 rounded focus:ring-primary-500 focus:ring-2"
                          />
                        )}
                        <span className="font-medium text-white">{course.name}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getLevelBadgeColor(course.level)}`}>
                        {getLevelDisplayText(course.level)}
                      </span>
                    </td>
                    <td className="p-4 text-gray-300">{getTypeDisplayText(course.type)}</td>
                    <td className="p-4 text-gray-300">{formatPrice(course.price)}</td>
                    <td className="p-4 text-gray-400 text-sm max-w-xs truncate" title={course.description}>
                      {course.description}
                    </td>
                    <td className="p-4">
                      <div className={`flex items-center space-x-1 ${
                        course.isLiked
                          ? 'text-red-500'
                          : 'text-gray-400'
                      }`}>
                        {likingCourses.has(course.id) ? (
                          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                          <MdFavorite className="w-4 h-4" />
                        )}
                        <span className="text-sm">{course.likesCount}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-8 text-center">
              <MdSearch className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 text-lg mb-2">
                {filters.search ? 'No courses found' : 'No courses available'}
              </p>
              <p className="text-gray-500 text-sm mb-4">
                {filters.search
                  ? `No courses match "${filters.search}". Try a different search term.`
                  : 'There are no courses available at the moment.'
                }
              </p>
              {filters.search && (
                <button
                  onClick={clearSearch}
                  className="btn-secondary"
                >
                  Clear search
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Pagination */}
      {!loading && !error && courses.length > 0 && (
        <div className="flex items-center justify-between mt-6">
          <p className="text-muted text-sm">
            Showing {((pagination.currentPage - 1) * pagination.perPage) + 1}-
            {Math.min(pagination.currentPage * pagination.perPage, pagination.totalCount)} of {pagination.totalCount} courses
          </p>
          <div className="flex gap-2">
            <button
              className="btn-secondary"
              disabled={!pagination.hasPreviousPage}
              onClick={() => handlePageChange(pagination.currentPage - 1)}
            >
              Previous
            </button>

            {/* Page Numbers */}
            {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
              const pageNum = Math.max(1, pagination.currentPage - 2) + i;
              if (pageNum > pagination.totalPages) return null;

              return (
                <button
                  key={pageNum}
                  className={pageNum === pagination.currentPage ? "btn-primary" : "btn-secondary"}
                  onClick={() => handlePageChange(pageNum)}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              className="btn-secondary"
              disabled={!pagination.hasNextPage}
              onClick={() => handlePageChange(pagination.currentPage + 1)}
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Course Edit Side Panel */}
      {showEditPanel && editingCourse && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={closeEditPanel}></div>
          <div className="absolute right-0 top-0 h-full w-96 bg-gray-800 border-l border-gray-700 shadow-xl">
            <div className="flex flex-col h-full">
              {/* Panel Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-700">
                <h2 className="text-xl font-semibold text-white">Edit Course</h2>
                <button
                  onClick={closeEditPanel}
                  className="text-gray-400 hover:text-gray-200 transition-colors"
                >
                  <MdClose className="w-6 h-6" />
                </button>
              </div>

              {/* Panel Content */}
              <div className="flex-1 overflow-y-auto p-6">
                <form className="space-y-6">
                  {/* Course Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Course Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={editFormData.name}
                      onChange={(e) => setEditFormData(prev => ({ ...prev, name: e.target.value }))}
                      className={`input-field ${editFormErrors.name ? 'border-red-500' : ''}`}
                      placeholder="Enter course name"
                    />
                    {editFormErrors.name && (
                      <p className="mt-1 text-sm text-red-400">{editFormErrors.name}</p>
                    )}
                  </div>

                  {/* Course Level */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Level <span className="text-red-400">*</span>
                    </label>
                    <select
                      value={editFormData.level}
                      onChange={(e) => setEditFormData(prev => ({ ...prev, level: e.target.value as CourseLevel }))}
                      className="input-field"
                    >
                      <option value="BEGINNER">Beginner</option>
                      <option value="INTERMEDIATE">Intermediate</option>
                      <option value="ADVANCED">Advanced</option>
                    </select>
                  </div>

                  {/* Course Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Type <span className="text-red-400">*</span>
                    </label>
                    <select
                      value={editFormData.type}
                      onChange={(e) => setEditFormData(prev => ({ ...prev, type: e.target.value as CourseType }))}
                      className="input-field"
                    >
                      <option value="MANUAL">Manual</option>
                      <option value="AUTOMATION">Automation</option>
                    </select>
                  </div>

                  {/* Course Price */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Price <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">$</span>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={editFormData.price}
                        onChange={(e) => setEditFormData(prev => ({ ...prev, price: e.target.value }))}
                        className={`input-field pl-8 ${editFormErrors.price ? 'border-red-500' : ''}`}
                        placeholder="0.00"
                      />
                    </div>
                    {editFormErrors.price && (
                      <p className="mt-1 text-sm text-red-400">{editFormErrors.price}</p>
                    )}
                  </div>

                  {/* Course Description */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Description <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      value={editFormData.description}
                      onChange={(e) => setEditFormData(prev => ({ ...prev, description: e.target.value }))}
                      rows={4}
                      className={`input-field resize-none ${editFormErrors.description ? 'border-red-500' : ''}`}
                      placeholder="Enter course description"
                    />
                    {editFormErrors.description && (
                      <p className="mt-1 text-sm text-red-400">{editFormErrors.description}</p>
                    )}
                  </div>
                </form>
              </div>

              {/* Panel Footer */}
              <div className="p-6 border-t border-gray-700 flex gap-3">
                <button
                  onClick={closeEditPanel}
                  disabled={isSubmittingEdit}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitEdit}
                  disabled={isSubmittingEdit}
                  className="flex-1 btn-primary flex items-center justify-center gap-2"
                >
                  {isSubmittingEdit ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Saving...
                    </>
                  ) : (
                    <>
                      <MdSave className="w-4 h-4" />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Course Create Side Panel */}
      {showCreatePanel && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={closeCreatePanel}></div>
          <div className="absolute right-0 top-0 h-full w-96 bg-gray-800 border-l border-gray-700 shadow-xl">
            <div className="flex flex-col h-full">
              {/* Panel Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-700">
                <h2 className="text-xl font-semibold text-white">Create New Course</h2>
                <button
                  onClick={closeCreatePanel}
                  className="text-gray-400 hover:text-gray-200 transition-colors"
                >
                  <MdClose className="w-6 h-6" />
                </button>
              </div>

              {/* Panel Content */}
              <div className="flex-1 overflow-y-auto p-6">
                <form className="space-y-6">
                  {/* Course Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Course Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={createFormData.name}
                      onChange={(e) => setCreateFormData(prev => ({ ...prev, name: e.target.value }))}
                      className={`input-field ${createFormErrors.name ? 'border-red-500' : ''}`}
                      placeholder="Enter course name"
                    />
                    {createFormErrors.name && (
                      <p className="mt-1 text-sm text-red-400">{createFormErrors.name}</p>
                    )}
                  </div>

                  {/* Course Level */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Level <span className="text-red-400">*</span>
                    </label>
                    <select
                      value={createFormData.level}
                      onChange={(e) => setCreateFormData(prev => ({ ...prev, level: e.target.value as CourseLevel }))}
                      className="input-field"
                    >
                      <option value="BEGINNER">Beginner</option>
                      <option value="INTERMEDIATE">Intermediate</option>
                      <option value="ADVANCED">Advanced</option>
                    </select>
                  </div>

                  {/* Course Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Type <span className="text-red-400">*</span>
                    </label>
                    <select
                      value={createFormData.type}
                      onChange={(e) => setCreateFormData(prev => ({ ...prev, type: e.target.value as CourseType }))}
                      className="input-field"
                    >
                      <option value="MANUAL">Manual</option>
                      <option value="AUTOMATION">Automation</option>
                    </select>
                  </div>

                  {/* Course Price */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Price <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">$</span>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={createFormData.price}
                        onChange={(e) => setCreateFormData(prev => ({ ...prev, price: e.target.value }))}
                        className={`input-field pl-8 ${createFormErrors.price ? 'border-red-500' : ''}`}
                        placeholder="0.00"
                      />
                    </div>
                    {createFormErrors.price && (
                      <p className="mt-1 text-sm text-red-400">{createFormErrors.price}</p>
                    )}
                  </div>

                  {/* Course Description */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Description <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      value={createFormData.description}
                      onChange={(e) => setCreateFormData(prev => ({ ...prev, description: e.target.value }))}
                      rows={4}
                      className={`input-field resize-none ${createFormErrors.description ? 'border-red-500' : ''}`}
                      placeholder="Enter course description"
                    />
                    {createFormErrors.description && (
                      <p className="mt-1 text-sm text-red-400">{createFormErrors.description}</p>
                    )}
                  </div>
                </form>
              </div>

              {/* Panel Footer */}
              <div className="p-6 border-t border-gray-700 flex gap-3">
                <button
                  onClick={closeCreatePanel}
                  disabled={isSubmittingCreate}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitCreate}
                  disabled={isSubmittingCreate}
                  className="flex-1 btn-primary flex items-center justify-center gap-2"
                >
                  {isSubmittingCreate ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Creating...
                    </>
                  ) : (
                    <>
                      <MdSave className="w-4 h-4" />
                      Create Course
                    </>
                  )}
                </button>
              </div>
            </div>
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
          {canEditCourse && (
            <button
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                const course = courses.find(c => c.id === activeKebabMenu)
                if (course) {
                  handleEditCourse(course)
                }
                setActiveKebabMenu(null)
                setKebabPosition(null)
              }}
              className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-700 flex items-center gap-2 transition-colors"
            >
              <MdEdit className="w-4 h-4" />
              Edit
            </button>
          )}
          {canLikeCourse && (() => {
            const course = courses.find(c => c.id === activeKebabMenu)
            return (
              <button
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  if (activeKebabMenu) {
                    handleCourseLike(activeKebabMenu)
                  }
                  setActiveKebabMenu(null)
                  setKebabPosition(null)
                }}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-700 flex items-center gap-2 transition-colors ${
                  course?.isLiked 
                    ? 'text-red-400 hover:text-red-300' 
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                <MdFavorite className="w-4 h-4" />
                {course?.isLiked ? 'Unlike' : 'Like'}
              </button>
            )
          })()}
          {canDeleteCourse && (
            <button
              onClick={async () => {
                if (activeKebabMenu) {
                  await handleDeleteCourse(activeKebabMenu)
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
    </div>
  )
}

export default CoursesPage
