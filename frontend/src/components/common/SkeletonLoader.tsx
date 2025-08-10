import { type ReactNode } from 'react'

interface SkeletonLoaderProps {
  className?: string
  children?: ReactNode
}

/**
 * Skeleton loader component for loading states
 */
const SkeletonLoader = ({ className = '', children }: SkeletonLoaderProps) => {
  return (
    <div className={`animate-pulse bg-gray-700 rounded ${className}`}>
      {children}
    </div>
  )
}

interface TableSkeletonProps {
  rows?: number
  columns?: number
}

/**
 * Skeleton loader specifically for table content
 */
export const TableSkeleton = ({ rows = 5, columns = 5 }: TableSkeletonProps) => {
  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg border border-gray-700">
      {/* Table Header Skeleton */}
      <div className="bg-gray-750 p-4 border-b border-gray-700">
        <div className="flex items-center gap-4">
          <SkeletonLoader className="w-4 h-4" />
          {Array.from({ length: columns - 1 }).map((_, i) => (
            <SkeletonLoader key={i} className="h-4 w-24" />
          ))}
        </div>
      </div>
      
      {/* Table Body Skeleton */}
      <div className="bg-gray-800">
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div key={rowIndex} className="p-4 border-b border-gray-700 last:border-b-0">
            <div className="flex items-center gap-4">
              <SkeletonLoader className="w-4 h-4" />
              {Array.from({ length: columns - 1 }).map((_, colIndex) => (
                <SkeletonLoader 
                  key={colIndex} 
                  className={`h-4 ${
                    colIndex === 0 ? 'w-32' : 
                    colIndex === 1 ? 'w-20' : 
                    colIndex === 2 ? 'w-16' :
                    'w-12'
                  }`} 
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

interface CardSkeletonProps {
  lines?: number
}

/**
 * Skeleton loader for card content
 */
export const CardSkeleton = ({ lines = 3 }: CardSkeletonProps) => {
  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <SkeletonLoader className="h-6 w-3/4 mb-4" />
      {Array.from({ length: lines }).map((_, i) => (
        <SkeletonLoader 
          key={i} 
          className={`h-4 mb-3 last:mb-0 ${
            i === lines - 1 ? 'w-1/2' : 'w-full'
          }`} 
        />
      ))}
    </div>
  )
}

interface ButtonSkeletonProps {
  className?: string
}

/**
 * Skeleton loader for buttons
 */
export const ButtonSkeleton = ({ className = '' }: ButtonSkeletonProps) => {
  return (
    <SkeletonLoader className={`h-10 w-24 rounded-lg ${className}`} />
  )
}

export default SkeletonLoader
