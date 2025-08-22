'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Customer, createCustomer, getCustomers, deleteCustomer } from '@/services/customer';
import { useRouter } from 'next/navigation';
import { Users, Plus, Search } from 'lucide-react';
import CustomerForm from '@/components/dashboard/CustomerForm';
import CustomerList from '@/components/dashboard/CustomerList';
import Modal from '@/components/ui/Modal';

export default function CustomersPage() {
  const { jwt } = useAuth();
  const router = useRouter();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (jwt) {
      fetchCustomers();
    }
  }, [jwt]);

  const fetchCustomers = async () => {
    if (!jwt) return;
    
    try {
      const data = await getCustomers(jwt);
      setCustomers(data);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddCustomer = async (customer: Customer, files?: File[]) => {
    if (!jwt) return;
    
    try {
      await createCustomer(customer, jwt, files);
      await fetchCustomers();
      setShowForm(false);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handleDeleteCustomer = async (documentId: string) => {
    if (!jwt) return;
    
    try {
      await deleteCustomer(documentId, jwt);
      await fetchCustomers();
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const filteredCustomers = customers.filter(customer =>
    `${customer.firstName} ${customer.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Users className="h-6 w-6 mr-2 text-blue-500" />
            Clients
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Gérez les clients de votre hôtel
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md flex items-center shadow-sm hover:shadow-md transition-shadow duration-200"
        >
          <Plus className="h-4 w-4 mr-1" />
          Ajouter un client
        </button>
      </div>

      <div className="bg-white shadow rounded-lg p-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Rechercher un client..."
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Modal pour le formulaire */}
      <Modal
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        title="Ajouter un nouveau client"
      >
        <CustomerForm
          onSubmit={handleAddCustomer}
          onCancel={() => setShowForm(false)}
        />
      </Modal>

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">Chargement des clients...</p>
          </div>
        </div>
      ) : (
        <CustomerList
          customers={filteredCustomers}
          onView={(customer) => {
            if (customer.documentId) {
              router.push(`/dashboard/customers/${customer.documentId}`);
            }
          }}
          onEdit={(customer) => {
            if (customer.documentId) {
              router.push(`/dashboard/customers/${customer.documentId}`);
            }
          }}
          onDelete={(id) => {
            // Trouver le client par ID pour obtenir son documentId
            const customer = customers.find(c => c.id?.toString() === id);
            if (customer?.documentId) {
              handleDeleteCustomer(customer.documentId);
            }
          }}
        />
      )}
    </div>
  );
}