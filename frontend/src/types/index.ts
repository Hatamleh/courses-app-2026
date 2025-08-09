// Re-export all API types
export * from './api';

// Additional component-specific types can be added here
export interface ComponentProps {
  className?: string;
  children?: React.ReactNode;
}
