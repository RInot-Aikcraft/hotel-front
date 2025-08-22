'use client';

import { useState, useEffect } from 'react';
import { Customer } from '@/services/customer';
import { Upload, X, FileImage } from 'lucide-react';

interface CustomerFormProps {
  onSubmit: (customer: Customer, files?: File[]) => void;
  onCancel: () => void;
  initialData?: Customer | null;
}

export default function CustomerForm({ onSubmit, onCancel, initialData }: CustomerFormProps) {
  // État initial avec valeurs par défaut pour éviter les undefined
  const [formData, setFormData] = useState<Omit<Customer, 'id' | 'documentId' | 'createdAt' | 'updatedAt' | 'publishedAt'>>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    postalCode: '',
    dateOfBirth: '',
    idDocument: '',
    idDocumentType: 'Passport',
    loyaltyPoints: 0,
    notes: '',
    isActive: true,
    locale: 'fr',
  });

  const [idDocumentFiles, setIdDocumentFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  // Initialiser avec les données si en mode édition
  useEffect(() => {
    if (initialData) {
      setFormData({
        firstName: initialData.firstName || '',
        lastName: initialData.lastName || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        address: initialData.address || '',
        city: initialData.city || '',
        country: initialData.country || '',
        postalCode: initialData.postalCode || '',
        dateOfBirth: initialData.dateOfBirth || '',
        idDocument: initialData.idDocument || '',
        idDocumentType: initialData.idDocumentType || 'Passport',
        loyaltyPoints: initialData.loyaltyPoints || 0,
        notes: initialData.notes || '',
        isActive: initialData.isActive ?? true,
        locale: initialData.locale || 'fr',
      });
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    // Gérer les cases à cocher séparément
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({
        ...prev,
        [name]: checked
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: name === 'loyaltyPoints' ? parseInt(value) || 0 : value
      }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setIdDocumentFiles(files);
    
    // Créer des aperçus
    const newPreviews = files.map(file => URL.createObjectURL(file));
    setPreviews(newPreviews);
  };

  const removeFile = (index: number) => {
    const newFiles = [...idDocumentFiles];
    newFiles.splice(index, 1);
    setIdDocumentFiles(newFiles);
    
    const newPreviews = [...previews];
    URL.revokeObjectURL(newPreviews[index]);
    newPreviews.splice(index, 1);
    setPreviews(newPreviews);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);
    
    try {
      await onSubmit(formData, idDocumentFiles);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-y-4 gap-x-6 sm:grid-cols-6">
        {/* Champs obligatoires */}
        <div className="sm:col-span-3">
          <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
            Prénom <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="firstName"
            id="firstName"
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            value={formData.firstName || ''}
            onChange={handleChange}
          />
        </div>

        <div className="sm:col-span-3">
          <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
            Nom <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="lastName"
            id="lastName"
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            value={formData.lastName || ''}
            onChange={handleChange}
          />
        </div>

        <div className="sm:col-span-3">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            id="email"
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            value={formData.email || ''}
            onChange={handleChange}
          />
        </div>

        <div className="sm:col-span-3">
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
            Téléphone <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            id="phone"
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            value={formData.phone || ''}
            onChange={handleChange}
          />
        </div>

        <div className="sm:col-span-6">
          <label htmlFor="address" className="block text-sm font-medium text-gray-700">
            Adresse <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="address"
            id="address"
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            value={formData.address || ''}
            onChange={handleChange}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="city" className="block text-sm font-medium text-gray-700">
            Ville <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="city"
            id="city"
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            value={formData.city || ''}
            onChange={handleChange}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="country" className="block text-sm font-medium text-gray-700">
            Pays <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="country"
            id="country"
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            value={formData.country || ''}
            onChange={handleChange}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700">
            Code postal <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="postalCode"
            id="postalCode"
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            value={formData.postalCode || ''}
            onChange={handleChange}
          />
        </div>

        <div className="sm:col-span-3">
          <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700">
            Date de naissance <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            name="dateOfBirth"
            id="dateOfBirth"
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            value={formData.dateOfBirth || ''}
            onChange={handleChange}
          />
        </div>

        <div className="sm:col-span-3">
          <label htmlFor="idDocumentType" className="block text-sm font-medium text-gray-700">
            Type de pièce d'identité <span className="text-red-500">*</span>
          </label>
          <select
            name="idDocumentType"
            id="idDocumentType"
            required
            className="mt-1 block w-full bg-white border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            value={formData.idDocumentType || 'Passport'}
            onChange={handleChange}
          >
            <option value="Passport">Passeport</option>
            <option value="ID Card">Carte d'identité</option>
            <option value="Driver License">Permis de conduire</option>
          </select>
        </div>

        <div className="sm:col-span-6">
          <label htmlFor="idDocument" className="block text-sm font-medium text-gray-700">
            Numéro de pièce d'identité <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="idDocument"
            id="idDocument"
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            value={formData.idDocument || ''}
            onChange={handleChange}
          />
        </div>

        {/* Upload de pièce d'identité */}
        <div className="sm:col-span-6">
          <label className="block text-sm font-medium text-gray-700">
            Photos de la pièce d'identité
          </label>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
            <div className="space-y-1 text-center">
              <Upload className="mx-auto h-12 w-12 text-gray-400" />
              <div className="flex text-sm text-gray-600">
                <label className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500">
                  <span>Télécharger des fichiers</span>
                  <input 
                    type="file" 
                    className="sr-only" 
                    multiple
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                </label>
                <p className="pl-1">ou glisser-déposer</p>
              </div>
              <p className="text-xs text-gray-500">
                PNG, JPG jusqu'à 10MB
              </p>
            </div>
          </div>
          
          {/* Aperçu des fichiers */}
          {previews.length > 0 && (
            <div className="mt-4 grid grid-cols-3 gap-4">
              {previews.map((preview, index) => (
                <div key={index} className="relative">
                  <img 
                    src={preview} 
                    alt={`Aperçu ${index + 1}`}
                    className="h-24 w-full object-cover rounded-md"
                  />
                  <button
                    type="button"
                    className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1 text-white hover:bg-red-600"
                    onClick={() => removeFile(index)}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="sm:col-span-3">
          <label htmlFor="loyaltyPoints" className="block text-sm font-medium text-gray-700">
            Points de fidélité
          </label>
          <input
            type="number"
            name="loyaltyPoints"
            id="loyaltyPoints"
            min="0"
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            value={formData.loyaltyPoints || 0}
            onChange={handleChange}
          />
        </div>

        <div className="sm:col-span-3">
          <label htmlFor="locale" className="block text-sm font-medium text-gray-700">
            Langue
          </label>
          <select
            name="locale"
            id="locale"
            className="mt-1 block w-full bg-white border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            value={formData.locale || 'fr'}
            onChange={handleChange}
          >
            <option value="fr">Français</option>
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="de">Deutsch</option>
            <option value="it">Italiano</option>
          </select>
        </div>

        <div className="sm:col-span-6">
          <label htmlFor="notes" className="block text-sm font-medium text-gray-700">
            Notes
          </label>
          <textarea
            name="notes"
            id="notes"
            rows={3}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            value={formData.notes || ''}
            onChange={handleChange}
          />
        </div>

        <div className="sm:col-span-6">
          <div className="flex items-center">
            <input
              id="isActive"
              name="isActive"
              type="checkbox"
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              checked={formData.isActive ?? true}
              onChange={handleChange}
            />
            <label htmlFor="isActive" className="ml-2 block text-sm text-gray-700">
              Client actif
            </label>
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-3">
        <button
          type="button"
          onClick={onCancel}
          className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Annuler
        </button>
        <button
          type="submit"
          disabled={isUploading}
          className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
        >
          {isUploading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Envoi en cours...
            </>
          ) : (
            initialData ? 'Mettre à jour' : 'Enregistrer'
          )}
        </button>
      </div>
    </form>
  );
}