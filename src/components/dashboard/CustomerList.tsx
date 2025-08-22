'use client';

import { Customer } from '@/services/customer';
import { useRouter } from 'next/navigation';
import { Edit, Trash2, Mail, Phone, MapPin, Calendar } from 'lucide-react';

interface CustomerListProps {
  customers: Customer[];
  onView: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (id: string) => void;
}

export default function CustomerList({ customers, onView, onEdit, onDelete }: CustomerListProps) {
  const router = useRouter();

  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-md">
      <ul className="divide-y divide-gray-200">
        {customers.length === 0 ? (
          <li className="px-4 py-4 sm:px-6">
            <p className="text-sm text-gray-500 text-center">Aucun client trouvé</p>
          </li>
        ) : (
          customers.map((customer) => (
            <li 
              key={customer.id} 
              className="hover:bg-gray-50 cursor-pointer transition-colors duration-150"
              onClick={() => onView(customer)}
            >
              <div className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="min-w-0 flex-1 flex items-center">
                      <div className="flex-shrink-0">
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <span className="text-blue-800 font-medium">
                            {customer.firstName.charAt(0)}{customer.lastName.charAt(0)}
                          </span>
                        </div>
                      </div>
                      <div className="min-w-0 flex-1 px-4">
                        <div>
                          <div className="flex items-center">
                            <p className="text-sm font-medium text-blue-600 truncate">
                              {customer.firstName} {customer.lastName}
                            </p>
                            {customer.isActive ? (
                              <span className="ml-2 flex-shrink-0 inline-flex px-2 py-0.5 text-xs font-medium rounded-full bg-green-100 text-green-800">
                                Actif
                              </span>
                            ) : (
                              <span className="ml-2 flex-shrink-0 inline-flex px-2 py-0.5 text-xs font-medium rounded-full bg-red-100 text-red-800">
                                Inactif
                              </span>
                            )}
                          </div>
                          <div className="mt-1 flex items-center text-sm text-gray-500">
                            <Mail className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                            <span className="truncate">{customer.email}</span>
                          </div>
                          <div className="mt-1 flex items-center text-sm text-gray-500">
                            <Phone className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                            <span>{customer.phone}</span>
                          </div>
                          <div className="mt-1 flex items-center text-sm text-gray-500">
                            <MapPin className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                            <span>
                              {customer.address}, {customer.city}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onEdit(customer);
                      }}
                      className="text-blue-600 hover:text-blue-900 p-1 rounded-md hover:bg-blue-50 transition-colors duration-150"
                      title="Modifier"
                    >
                      <Edit className="h-5 w-5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(customer.id!.toString());
                      }}
                      className="text-red-600 hover:text-red-900 p-1 rounded-md hover:bg-red-50 transition-colors duration-150"
                      title="Supprimer"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
                <div className="mt-2 flex justify-between">
                  <div className="sm:flex">
                    <div className="flex items-center text-sm text-gray-500">
                      <span>
                        {customer.idDocumentType}: {customer.idDocument}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <Calendar className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                      <span>
                        Né le: {new Date(customer.dateOfBirth).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                    <div>
                      <span>
                        Points: <span className="font-medium">{customer.loyaltyPoints}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}