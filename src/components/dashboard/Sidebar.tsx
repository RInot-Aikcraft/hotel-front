'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard,
  Bed,
  Calendar,
  Users,
  Settings,
  Building,
} from 'lucide-react';

// Définition du type pour les éléments de navigation
interface NavigationItem {
  name: string;
  href: string;
  icon: React.ComponentType<any>; // Correction : typage explicite
  description?: string;
}

const navigation: NavigationItem[] = [
  { 
    name: 'Tableau de bord', 
    href: '/dashboard', 
    icon: LayoutDashboard,
    description: 'Vue d\'ensemble de votre hôtel'
  },
  { 
    name: 'Chambres', 
    href: '/dashboard/rooms', 
    icon: Bed,
    description: 'Gérer les chambres de l\'hôtel'
  },
  { 
    name: 'Réservations', 
    href: '/dashboard/reservations', 
    icon: Calendar,
    description: 'Suivre les réservations'
  },
  { 
    name: 'Clients', 
    href: '/dashboard/customers', 
    icon: Users,
    description: 'Gérer les clients'
  },
  { 
    name: 'Paramètres', 
    href: '/dashboard/settings', 
    icon: Settings,
    description: 'Configurer les paramètres'
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { globalData } = useAuth();

  return (
    <div className="hidden md:flex md:flex-shrink-0">
      <div className="flex flex-col w-64 bg-white border-r border-gray-200">
        {/* En-tête du sidebar */}
        <div className="flex items-center justify-center h-16 px-4 bg-blue-600">
          <div className="flex items-center">
            <Building className="h-8 w-8 text-white" />
            <h1 className="ml-2 text-white text-xl font-bold">
              {globalData?.hotelName || 'Hôtel'}
            </h1>
          </div>
        </div>
        
        {/* Navigation */}
        <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
          <nav className="mt-5 flex-1 px-2 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                    pathname === item.href
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                  title={item.description}
                >
                  <Icon
                    className={`mr-3 h-5 w-5 flex-shrink-0 ${
                      pathname === item.href 
                        ? 'text-blue-500' 
                        : 'text-gray-400 group-hover:text-gray-500'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>
        
        {/* Pied de page */}
        <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
          <div className="flex items-center">
            <Building className="h-6 w-6 text-gray-400 flex-shrink-0" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-700">
                {globalData?.hotelName || 'Hôtel'}
              </p>
              <p className="text-xs text-gray-500">
                {globalData?.hotelCity || 'Ville'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}