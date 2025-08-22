'use client';

import { useAuth } from '@/contexts/AuthContext';
import SettingsDropdown from '@/components/dashboard/SettingsDropdown';
import { LogOut } from 'lucide-react';

export default function Header() {
  const { user, logout, globalData } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="bg-white shadow">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-800 flex items-center">
            Bienvenue, {user?.username}
          </h2>
          <p className="text-sm text-gray-600">
            {globalData?.hotelName} - {globalData?.hotelCity}
          </p>
        </div>
        <div className="flex items-center">
          <SettingsDropdown onLogout={handleLogout} />
        </div>
      </div>
    </header>
  );
}