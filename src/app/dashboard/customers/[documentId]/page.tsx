'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Customer, getCustomerByDocumentId, updateCustomer, deleteCustomer } from '@/services/customer';
import { ArrowLeft, Edit, Trash2, Mail, Phone, MapPin, Calendar, CreditCard, Globe, FileText, Download } from 'lucide-react';
import CustomerForm from '@/components/dashboard/CustomerForm';
import Modal from '@/components/ui/Modal';

export default function CustomerDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { jwt } = useAuth();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showEditForm, setShowEditForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const documentId = params.documentId as string;

  useEffect(() => {
    if (jwt && documentId) {
      fetchCustomer();
    }
  }, [jwt, documentId]);

  const fetchCustomer = async () => {
    if (!jwt || !documentId) return;
    
    try {
      const data = await getCustomerByDocumentId(documentId, jwt);
      setCustomer(data);
    } catch (error) {
      console.error('Erreur:', error);
      router.push('/dashboard/customers');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditCustomer = async (updatedCustomer: Customer, files?: File[]) => {
    if (!jwt || !documentId) return;
    
    try {
      await updateCustomer(documentId, updatedCustomer, jwt, files);
      await fetchCustomer();
      setShowEditForm(false);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handleDeleteCustomer = async () => {
    if (!jwt || !documentId) return;
    
    setIsDeleting(true);
    try {
      await deleteCustomer(documentId, jwt);
      router.push('/dashboard/customers');
    } catch (error) {
      console.error('Erreur:', error);
      setIsDeleting(false);
    }
  };

  const handleDownloadMedia = async (media: any) => {
    if (!jwt) return;
    
    try {
      // Utiliser l'URL de l'image originale
      const imageUrl = `${process.env.NEXT_PUBLIC_API_URL}${media.url}`;
      const res = await fetch(imageUrl, {
        headers: {
          'Authorization': `Bearer ${jwt}`,
        },
      });
      
      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = media.name;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }
    } catch (error) {
      console.error('Erreur lors du téléchargement:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des détails du client...</p>
        </div>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">Client non trouvé</p>
      </div>
    );
  }

  // Vérifier si idDocumentMedia existe et est un tableau
  const mediaFiles = customer.idDocumentMedia || [];

  return (
    <div className="space-y-6">
      {/* En-tête avec retour */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => router.push('/dashboard/customers')}
          className="flex items-center text-blue-600 hover:text-blue-800"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Retour à la liste
        </button>
        <h1 className="text-2xl font-bold text-gray-900">
          Détails du client
        </h1>
      </div>

      {/* Carte principale */}
      <div className="bg-white shadow rounded-lg">
        {/* En-tête de la carte */}
        <div className="bg-blue-600 px-6 py-4 rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center">
                <span className="text-blue-800 text-xl font-bold">
                  {customer.firstName.charAt(0)}{customer.lastName.charAt(0)}
                </span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">
                  {customer.firstName} {customer.lastName}
                </h2>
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
            <div className="flex space-x-2">
              <button
                onClick={() => setShowEditForm(true)}
                className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-4 py-2 rounded-md flex items-center"
              >
                <Edit className="h-4 w-4 mr-2" />
                Modifier
              </button>
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md flex items-center"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Supprimer
              </button>
            </div>
          </div>
        </div>

        {/* Contenu de la carte */}
        <div className="p-6 space-y-6">
          {/* Contact */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                <Mail className="h-5 w-5 mr-2 text-blue-500" />
                Contact
              </h3>
              <dl className="space-y-3">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Email</dt>
                  <dd className="mt-1 text-sm text-gray-900">{customer.email}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Téléphone</dt>
                  <dd className="mt-1 text-sm text-gray-900">{customer.phone}</dd>
                </div>
              </dl>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                <MapPin className="h-5 w-5 mr-2 text-blue-500" />
                Adresse
              </h3>
              <dl className="space-y-3">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Adresse</dt>
                  <dd className="mt-1 text-sm text-gray-900">{customer.address}</dd>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Ville</dt>
                    <dd className="mt-1 text-sm text-gray-900">{customer.city}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Pays</dt>
                    <dd className="mt-1 text-sm text-gray-900">{customer.country}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Code postal</dt>
                    <dd className="mt-1 text-sm text-gray-900">{customer.postalCode}</dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>

          {/* Pièce d'identité */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
              <CreditCard className="h-5 w-5 mr-2 text-blue-500" />
              Pièce d'identité
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <dl className="space-y-3">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Type</dt>
                  <dd className="mt-1 text-sm text-gray-900">{customer.idDocumentType}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Numéro</dt>
                  <dd className="mt-1 text-sm text-gray-900">{customer.idDocument}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Date de naissance</dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {new Date(customer.dateOfBirth).toLocaleDateString('fr-FR', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Langue</dt>
                  <dd className="mt-1 text-sm text-gray-900">{customer.locale}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Médias */}
          {Array.isArray(mediaFiles) && mediaFiles.length > 0 && (
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                <FileText className="h-5 w-5 mr-2 text-blue-500" />
                Photos de la pièce d'identité
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mediaFiles.map((media, index) => (
                  <div key={index} className="relative group">
                    {/* Utiliser le format medium pour un bon équilibre qualité/taille */}
                    <img
                      src={`${process.env.NEXT_PUBLIC_API_URL}${media.formats?.medium?.url || media.url}`}
                      alt={`Pièce d'identité ${index + 1}`}
                      className="h-48 w-full object-cover rounded-lg shadow-sm"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-200 rounded-lg flex items-center justify-center">
                      <button
                        onClick={() => handleDownloadMedia(media)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-white rounded-full p-3 hover:bg-gray-100 shadow-lg"
                        title="Télécharger l'image originale"
                      >
                        <Download className="h-5 w-5 text-gray-700" />
                      </button>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent text-white p-3 rounded-b-lg">
                      <div className="flex justify-between items-center">
                        <p className="text-sm font-medium truncate">{media.name}</p>
                        <div className="text-xs opacity-75">
                          {Math.round(media.size)}KB
                        </div>
                      </div>
                      {media.formats && (
                        <div className="flex space-x-2 mt-1 text-xs opacity-75">
                          {media.formats.thumbnail && (
                            <span>Miniature</span>
                          )}
                          {media.formats.small && (
                            <span>Petit</span>
                          )}
                          {media.formats.medium && (
                            <span>Moyen</span>
                          )}
                          {media.formats.large && (
                            <span>Grand</span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Notes */}
          {customer.notes && (
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-lg font-medium text-gray-900 mb-2 flex items-center">
                <FileText className="h-5 w-5 mr-2 text-blue-500" />
                Notes
              </h3>
              <p className="text-sm text-gray-700 whitespace-pre-wrap bg-white p-3 rounded-md">
                {customer.notes}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Modal d'édition */}
      <Modal
        isOpen={showEditForm}
        onClose={() => setShowEditForm(false)}
        title="Modifier le client"
      >
        <CustomerForm
          onSubmit={handleEditCustomer}
          onCancel={() => setShowEditForm(false)}
          initialData={customer}
        />
      </Modal>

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
                onClick={handleDeleteCustomer}
                disabled={isDeleting}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-md disabled:opacity-50"
              >
                {isDeleting ? 'Suppression...' : 'Supprimer'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}