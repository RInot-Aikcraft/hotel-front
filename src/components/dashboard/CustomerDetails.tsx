'use client';

import { useState } from 'react';
import { Customer } from '@/services/customer';
import { X, Edit, Trash2, Mail, Phone, MapPin, Calendar, CreditCard, Globe, FileText } from 'lucide-react';

interface CustomerDetailsProps {
  customer: Customer | null;
  onClose: () => void;
  onEdit: (customer: Customer) => void;
  onDelete: (id: string) => void;
  isLoading?: boolean;
}

export default function CustomerDetails({ customer, onClose, onEdit, onDelete, isLoading }: CustomerDetailsProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  if (!customer) return null;

  const handleDelete = () => {
    onDelete(customer.id!.toString());
    setShowDeleteConfirm(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        {/* Overlay */}
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={onClose}
        />
        
        {/* Modal content */}
        <div className="relative transform overflow-hidden rounded-lg bg-white shadow-xl transition-all w-full max-w-4xl">
          {/* Header */}
          <div className="bg-blue-600 px-6 py-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-white">Détails du client</h3>
              <button
                type="button"
                className="rounded-md text-white hover:text-blue-200 focus:outline-none"
                onClick={onClose}
              >
                <X className="h-6 w-6" />
              </button>
            </div>
          </div>
          
          {/* Body */}
          <div className="bg-white px-6 py-4">
            {isLoading ? (
              <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Informations principales */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center">
                        <span className="text-blue-800 text-xl font-bold">
                          {customer.firstName.charAt(0)}{customer.lastName.charAt(0)}
                        </span>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900">
                        {customer.firstName} {customer.lastName}
                      </h4>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          customer.isActive 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {customer.isActive ? 'Actif' : 'Inactif'}
                        </span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {customer.loyaltyPoints} points
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <h5 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                      <Mail className="h-4 w-4 mr-2 text-gray-400" />
                      Contact
                    </h5>
                    <dl className="space-y-2">
                      <div className="flex items-center">
                        <dt className="text-sm text-gray-500 w-20">Email:</dt>
                        <dd className="text-sm text-gray-900">{customer.email}</dd>
                      </div>
                      <div className="flex items-center">
                        <dt className="text-sm text-gray-500 w-20">Téléphone:</dt>
                        <dd className="text-sm text-gray-900">{customer.phone}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <h5 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                      <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                      Adresse
                    </h5>
                    <dl className="space-y-2">
                      <div>
                        <dt className="text-sm text-gray-500">Adresse:</dt>
                        <dd className="text-sm text-gray-900">{customer.address}</dd>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <dt className="text-sm text-gray-500">Ville:</dt>
                          <dd className="text-sm text-gray-900">{customer.city}</dd>
                        </div>
                        <div>
                          <dt className="text-sm text-gray-500">Pays:</dt>
                          <dd className="text-sm text-gray-900">{customer.country}</dd>
                        </div>
                        <div>
                          <dt className="text-sm text-gray-500">Code postal:</dt>
                          <dd className="text-sm text-gray-900">{customer.postalCode}</dd>
                        </div>
                      </div>
                    </dl>
                  </div>
                </div>

                {/* Pièce d'identité */}
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h5 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                    <CreditCard className="h-4 w-4 mr-2 text-gray-400" />
                    Pièce d'identité
                  </h5>
                  <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <dt className="text-sm text-gray-500">Type:</dt>
                      <dd className="text-sm text-gray-900">{customer.idDocumentType}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-500">Numéro:</dt>
                      <dd className="text-sm text-gray-900">{customer.idDocument}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-500">Date de naissance:</dt>
                      <dd className="text-sm text-gray-900">{new Date(customer.dateOfBirth).toLocaleDateString('fr-FR')}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-500">Langue:</dt>
                      <dd className="text-sm text-gray-900">{customer.locale}</dd>
                    </div>
                  </dl>
                </div>

                {/* Notes */}
                {customer.notes && (
                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <h5 className="text-sm font-medium text-gray-900 mb-2 flex items-center">
                      <FileText className="h-4 w-4 mr-2 text-gray-400" />
                      Notes
                    </h5>
                    <p className="text-sm text-gray-700 whitespace-pre-wrap">{customer.notes}</p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => setShowDeleteConfirm(true)}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Supprimer
                  </button>
                  <button
                    onClick={() => onEdit(customer)}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Modifier
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal de confirmation de suppression */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setShowDeleteConfirm(false)} />
          <div className="relative bg-white rounded-lg p-6 max-w-sm w-full">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Confirmer la suppression</h3>
            <p className="text-sm text-gray-500 mb-6">
              Êtes-vous sûr de vouloir supprimer ce client ? Cette action est irréversible.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md"
              >
                Annuler
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-md"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}