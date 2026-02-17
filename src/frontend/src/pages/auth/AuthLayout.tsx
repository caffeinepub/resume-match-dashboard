// Shared auth layout with header background
import React, { type ReactNode } from 'react';

interface AuthLayoutProps {
  children: ReactNode;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div
        className="relative h-48 w-full bg-cover bg-center"
        style={{ backgroundImage: 'url(/assets/generated/header-bg.dim_1600x400.png)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
      </div>
      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
};
