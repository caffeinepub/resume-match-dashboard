// Button wrapper with loading state support
import React from 'react';
import { Button } from '@/components/ui/button';
import { Spinner } from './Spinner';

interface LoadingButtonProps extends React.ComponentPropsWithoutRef<typeof Button> {
  isLoading?: boolean;
  loadingText?: string;
}

export const LoadingButton: React.FC<LoadingButtonProps> = ({
  isLoading = false,
  loadingText,
  children,
  disabled,
  className = '',
  ...props
}) => {
  return (
    <Button disabled={disabled || isLoading} className={`relative ${className}`} {...props}>
      {isLoading && (
        <span className="mr-2">
          <Spinner size="sm" />
        </span>
      )}
      {isLoading && loadingText ? loadingText : children}
    </Button>
  );
};
