
import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Bell, Moon, Search, Settings, Sun, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const TopBar: React.FC = () => {
  const { authState, logout } = useAuth();
  const { user } = authState;
  const [dark, setDark] = useState(() => typeof window !== 'undefined' && localStorage.getItem('vitacare-theme') === 'dark');
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('vitacare-theme', dark ? 'dark' : 'light');
  }, [dark]);
  const roleLabel = user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : '';

  return (
    <header className="bg-white dark:bg-card border-b border-gray-200 dark:border-border py-3 px-4 md:px-6 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        {/* Removed system title */}
      </div>
      
      <div className="flex items-center gap-2 md:gap-4">
        {/* Search */}
        <div className="hidden md:flex items-center relative">
          <input
            type="text"
            placeholder="Search..."
            aria-label="Search"
            className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-medical-primary focus:border-transparent"
          />
          <Search className="absolute left-3 text-gray-400" size={18} />
        </div>
        
        <Button variant="ghost" size="icon" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Light mode' : 'Dark mode'} onClick={() => setDark(d => !d)}>
          {dark ? <Sun size={20} /> : <Moon size={20} />}
        </Button>
        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
          <Bell size={20} />
          <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500"></span>
        </Button>
        
        {/* Settings */}
        <Button variant="ghost" size="icon" aria-label="Settings">
          <Settings size={20} />
        </Button>
        
        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              className="flex items-center space-x-2 relative h-10 rounded-full"
            >
              <div className="h-8 w-8 rounded-full bg-medical-primary text-white flex items-center justify-center">
                <User size={18} />
              </div>
              <span className="hidden md:flex flex-col items-start leading-tight">
                <span className="font-medium text-sm">{user?.name || 'User'}</span>
                {roleLabel && <span className="text-[11px] text-gray-500 dark:text-muted-foreground">{roleLabel}</span>}
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>{user?.name || 'My Account'}{roleLabel ? ` · ${roleLabel}` : ''}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout}>
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default TopBar;
