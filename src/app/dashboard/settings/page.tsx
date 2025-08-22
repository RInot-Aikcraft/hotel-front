'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { HotelSettings, getGlobalSettings, updateGlobalSettings } from '@/services/global';
import { Settings, Building, Palette, Bell, Shield, Globe, Save } from 'lucide-react';

export default function SettingsPage() {
  const { jwt } = useAuth();
  const [settings, setSettings] = useState<HotelSettings | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('hotel');

  useEffect(() => {
    if (jwt) {
      fetchSettings();
    }
  }, [jwt]);

  const fetchSettings = async () => {
    if (!jwt) return;
    
    try {
      const data = await getGlobalSettings(jwt);
      setSettings(data);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    if (!jwt || !settings) return;
    
    setIsSaving(true);
    try {
      await updateGlobalSettings(settings, jwt);
      // Afficher un message de succès
      alert('Paramètres sauvegardés avec succès !');
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la sauvegarde des paramètres');
    } finally {
      setIsSaving(false);
    }
  };

  const handleChange = (field: keyof HotelSettings, value: string) => {
    if (settings) {
      setSettings(prev => ({
        ...prev!,
        [field]: value
      }));
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des paramètres...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Settings className="h-6 w-6 mr-2 text-blue-500" />
            Paramètres
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Gérez les paramètres de votre hôtel
          </p>
        </div>
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md flex items-center disabled:opacity-50"
        >
          <Save className="h-4 w-4 mr-2" />
          {isSaving ? 'Sauvegarde...' : 'Sauvegarder'}
        </button>
      </div>

      {/* Navigation par onglets */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('hotel')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'hotel'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Building className="h-4 w-4 mr-2 inline" />
            Hôtel
          </button>
          <button
            onClick={() => setActiveTab('appearance')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'appearance'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Palette className="h-4 w-4 mr-2 inline" />
            Apparence
          </button>
          <button
            onClick={() => setActiveTab('notifications')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'notifications'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Bell className="h-4 w-4 mr-2 inline" />
            Notifications
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'security'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Shield className="h-4 w-4 mr-2 inline" />
            Sécurité
          </button>
        </nav>
      </div>

      {/* Contenu des onglets */}
      <div className="bg-white shadow rounded-lg p-6">
        {activeTab === 'hotel' && settings && (
          <div className="space-y-6">
            <h2 className="text-lg font-medium text-gray-900">Informations de l'hôtel</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nom de l'hôtel
                </label>
                <input
                  type="text"
                  value={settings.hotelName || ''}
                  onChange={(e) => handleChange('hotelName', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={settings.hotelEmail || ''}
                  onChange={(e) => handleChange('hotelEmail', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Téléphone
                </label>
                <input
                  type="tel"
                  value={settings.hotelPhone || ''}
                  onChange={(e) => handleChange('hotelPhone', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Adresse
                </label>
                <input
                  type="text"
                  value={settings.hotelAddress || ''}
                  onChange={(e) => handleChange('hotelAddress', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ville
                </label>
                <input
                  type="text"
                  value={settings.hotelCity || ''}
                  onChange={(e) => handleChange('hotelCity', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Pays
                </label>
                <input
                  type="text"
                  value={settings.hotelCountry || ''}
                  onChange={(e) => handleChange('hotelCountry', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Code postal
                </label>
                <input
                  type="text"
                  value={settings.hotelPostalCode || ''}
                  onChange={(e) => handleChange('hotelPostalCode', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={settings.hotelDescription || ''}
                  onChange={(e) => handleChange('hotelDescription', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'appearance' && (
          <div className="space-y-6">
            <h2 className="text-lg font-medium text-gray-900">Apparence</h2>
            <div className="text-sm text-gray-500">
              Personnalisez l'apparence de votre hôtel
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <Palette className="h-5 w-5 text-yellow-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-yellow-800">Fonctionnalité à venir</h3>
                  <div className="mt-2 text-sm text-yellow-700">
                    <p>
                      Les options de personnalisation de l'apparence seront bientôt disponibles. Vous pourrez personnaliser les couleurs, les polices et plus encore.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-6">
            <h2 className="text-lg font-medium text-gray-900">Notifications</h2>
            <div className="text-sm text-gray-500">
              Gérez les préférences de notification
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <Bell className="h-5 w-5 text-yellow-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-yellow-800">Fonctionnalité à venir</h3>
                  <div className="mt-2 text-sm text-yellow-700">
                    <p>
                      Les options de notification seront bientôt disponibles. Vous pourrez configurer les alertes par email et les notifications push.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="space-y-6">
            <h2 className="text-lg font-medium text-gray-900">Sécurité</h2>
            <div className="text-sm text-gray-500">
              Gérez les paramètres de sécurité de votre compte
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <Shield className="h-5 w-5 text-yellow-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-yellow-800">Fonctionnalité à venir</h3>
                  <div className="mt-2 text-sm text-yellow-700">
                    <p>
                      Les options de sécurité avancées seront bientôt disponibles. Vous pourrez gérer l'authentification à deux facteurs et les journaux d'activité.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}