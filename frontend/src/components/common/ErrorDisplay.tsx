import { type ReactNode } from 'react'
import { 
  MdError, 
  MdWarning, 
  MdInfo, 
  MdRefresh, 
  MdWifiOff,
  MdBlock 
} from 'react-icons/md'

interface ErrorDisplayProps {
  // Error content
  title?: string
  message?: string
  details?: string
  
  // Error type affects styling and icon
  type?: 'error' | 'warning' | 'info' | 'network' | 'permission'
  
  // Actions
  onRetry?: () => void
  retryText?: string
  onDismiss?: () => void
  
  // Layout
  size?: 'small' | 'medium' | 'large'
  className?: string
  children?: ReactNode
}

/**
 * Comprehensive error display component for various error scenarios
 * NO TOAST FUNCTIONALITY - purely inline error display
 */
const ErrorDisplay = ({
  title,
  message,
  details,
  type = 'error',
  onRetry,
  retryText = 'Try Again',
  onDismiss,
  size = 'medium',
  className = '',
  children
}: ErrorDisplayProps) => {
  
  // Get icon and colors based on error type
  const getTypeConfig = () => {
    switch (type) {
      case 'warning':
        return {
          icon: MdWarning,
          bgColor: 'bg-yellow-500/10',
          borderColor: 'border-yellow-500/20',
          iconColor: 'text-yellow-400',
          textColor: 'text-yellow-300'
        }
      case 'info':
        return {
          icon: MdInfo,
          bgColor: 'bg-blue-500/10',
          borderColor: 'border-blue-500/20',
          iconColor: 'text-blue-400',
          textColor: 'text-blue-300'
        }
      case 'network':
        return {
          icon: MdWifiOff,
          bgColor: 'bg-orange-500/10',
          borderColor: 'border-orange-500/20',
          iconColor: 'text-orange-400',
          textColor: 'text-orange-300'
        }
      case 'permission':
        return {
          icon: MdBlock,
          bgColor: 'bg-purple-500/10',
          borderColor: 'border-purple-500/20',
          iconColor: 'text-purple-400',
          textColor: 'text-purple-300'
        }
      default: // error
        return {
          icon: MdError,
          bgColor: 'bg-red-500/10',
          borderColor: 'border-red-500/20',
          iconColor: 'text-red-400',
          textColor: 'text-red-300'
        }
    }
  }
  
  const getSizeConfig = () => {
    switch (size) {
      case 'small':
        return {
          padding: 'p-3',
          iconSize: 'w-4 h-4',
          titleSize: 'text-sm',
          messageSize: 'text-xs',
          gap: 'gap-2'
        }
      case 'large':
        return {
          padding: 'p-6',
          iconSize: 'w-8 h-8',
          titleSize: 'text-lg',
          messageSize: 'text-base',
          gap: 'gap-4'
        }
      default: // medium
        return {
          padding: 'p-4',
          iconSize: 'w-5 h-5',
          titleSize: 'text-base',
          messageSize: 'text-sm',
          gap: 'gap-3'
        }
    }
  }
  
  const typeConfig = getTypeConfig()
  const sizeConfig = getSizeConfig()
  const Icon = typeConfig.icon
  
  return (
    <div className={`
      ${typeConfig.bgColor} 
      ${typeConfig.borderColor} 
      ${sizeConfig.padding}
      border rounded-xl 
      ${className}
    `}>
      <div className={`flex items-start ${sizeConfig.gap}`}>
        {/* Icon */}
        <div className="flex-shrink-0">
          <Icon className={`${sizeConfig.iconSize} ${typeConfig.iconColor}`} />
        </div>
        
        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Title */}
          {title && (
            <h3 className={`font-semibold text-white ${sizeConfig.titleSize} mb-1`}>
              {title}
            </h3>
          )}
          
          {/* Message */}
          {message && (
            <p className={`${typeConfig.textColor} ${sizeConfig.messageSize} mb-2`}>
              {message}
            </p>
          )}
          
          {/* Details (only shown in development or when explicitly provided) */}
          {details && (
            <details className="mt-2">
              <summary className={`cursor-pointer ${typeConfig.textColor} text-xs hover:text-white`}>
                Error Details
              </summary>
              <pre className={`mt-2 p-2 bg-gray-900 rounded text-xs ${typeConfig.textColor} overflow-auto`}>
                {details}
              </pre>
            </details>
          )}
          
          {/* Custom children content */}
          {children}
          
          {/* Actions */}
          {(onRetry || onDismiss) && (
            <div className="flex items-center gap-2 mt-3">
              {onRetry && (
                <button
                  onClick={onRetry}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-primary-600 text-white text-xs rounded-lg hover:bg-primary-700 transition-colors"
                >
                  <MdRefresh className="w-3 h-3" />
                  {retryText}
                </button>
              )}
              {onDismiss && (
                <button
                  onClick={onDismiss}
                  className={`text-xs ${typeConfig.textColor} hover:text-white underline`}
                >
                  Dismiss
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Preset error components for common scenarios

interface NetworkErrorProps {
  onRetry?: () => void
  className?: string
}

export const NetworkError = ({ onRetry, className }: NetworkErrorProps) => (
  <ErrorDisplay
    type="network"
    title="Connection Problem"
    message="Unable to connect to the server. Please check your internet connection."
    onRetry={onRetry}
    retryText="Retry Connection"
    className={className}
  />
)

interface PermissionErrorProps {
  action?: string
  className?: string
}

export const PermissionError = ({ action = "perform this action", className }: PermissionErrorProps) => (
  <ErrorDisplay
    type="permission"
    title="Access Denied"
    message={`You don't have permission to ${action}.`}
    className={className}
  />
)

interface LoadingErrorProps {
  resource?: string
  onRetry?: () => void
  className?: string
}

export const LoadingError = ({ resource = "data", onRetry, className }: LoadingErrorProps) => (
  <ErrorDisplay
    type="error"
    title="Loading Failed"
    message={`Failed to load ${resource}. Please try again.`}
    onRetry={onRetry}
    className={className}
  />
)

export default ErrorDisplay
