'use client';

import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Settings, LogOut, ChevronDown, User, Building, Globe, Palette, Bell, Shield } from 'lucide-react';

interface SettingsDropdownProps {
  onLogout: () => void;
}

export default function SettingsDropdown({ onLogout }: SettingsDropdownProps) {
  const { user, globalData } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Fermer le dropdown quand on clique en dehors
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        <span className="sr-only">Ouvrir le menu utilisateur</span>
        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
          <span className="text-blue-800 font-medium">
            {user?.username?.charAt(0).toUpperCase() || 'U'}
          </span>
        </div>
        <ChevronDown className="ml-2 h-4 w-4 text-gray-400" />
      </button>

      {isOpen && (
        <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
          <div className="py-1">
            {/* Informations de l'utilisateur */}
            <div className="px-4 py-2 border-b border-gray-100">
              <p className="text-sm font-medium text-gray-900">{user?.username}</p>
              <p className="text-sm text-gray-500">{user?.email}</p>
            </div>

            {/* Lien vers les paramètres */}
            <a
              href="/dashboard/settings"
              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              <Settings className="mr-3 h-4 w-4 text-gray-400" />
              Paramètres
            </a>

            {/* Liens vers les sections de paramètres */}
            <div className="border-t border-gray-100">
              <a
                href="/dashboard/settings/hotel"
                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                <Building className="mr-3 h-4 w-4 text-gray-400" />
                Informations de l'hôtel
              </a>
              <a
                href="/dashboard/settings/appearance"
                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                <Palette className="mr-3 h-4 w-4 text-gray-400" />
                Apparence
              </a>
              <a
                href="/dashboard/settings/notifications"
                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                <Bell className="mr-3 h-4 w-4 text-gray-400" />
                Notifications
              </a>
              <a
                href="/dashboard/settings/security"
                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                <Shield className="mr-3 h-4 w-4 text-gray-400" />
                Sécurité
              </a>
            </div>

            {/* Déconnexion */}
            <div className="border-t border-gray-100">
              <button
                onClick={onLogout}
                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                <LogOut className="mr-3 h-4 w-4 text-gray-400" />
                Déconnexion
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}