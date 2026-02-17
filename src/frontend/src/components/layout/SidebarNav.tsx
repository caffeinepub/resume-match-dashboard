// Sidebar navigation with logo and menu items using TanStack Router
import React from 'react';
import { Link } from '@tanstack/react-router';
import { LayoutDashboard, Briefcase, Upload, GitCompare, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface SidebarNavProps {
  onNavigate?: () => void;
}

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/jobs', label: 'Jobs', icon: Briefcase },
  { path: '/upload', label: 'Upload Resume', icon: Upload },
  { path: '/match', label: 'Match', icon: GitCompare },
];

export const SidebarNav: React.FC<SidebarNavProps> = ({ onNavigate }) => {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    onNavigate?.();
  };

  return (
    <div className="flex h-full flex-col bg-sidebar">
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-6">
        <img
          src="/assets/generated/logo-mark.dim_256x256.png"
          alt="Logo"
          className="h-8 w-8 rounded"
        />
        <span className="text-lg font-semibold text-sidebar-foreground">ResumeMatch</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onNavigate}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
              activeProps={{
                className: 'bg-sidebar-accent text-sidebar-accent-foreground',
              }}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="border-t border-sidebar-border p-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
        >
          <LogOut className="h-5 w-5" />
          Logout
        </button>
      </div>
    </div>
  );
};
