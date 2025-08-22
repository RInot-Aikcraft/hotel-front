// src/services/customer.ts

export interface Customer {
  id?: number;
  documentId?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  postalCode: string;
  dateOfBirth: string;
  idDocument: string;
  idDocumentType: 'Passport' | 'ID Card' | 'Driver License';
  loyaltyPoints: number;
  notes: string;
  idDocumentMedia?: string[];
  isActive: boolean;
  locale: string;
  localizations?: string[];
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string;
}

export interface CustomerResponse {
  data: Customer[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

// Upload d'un fichier
export const uploadFile = async (file: File, jwt: string): Promise<{ id: string; url: string }> => {
  const formData = new FormData();
  formData.append('files', file);

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/upload`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${jwt}`,
    },
    body: formData,
  });

  if (!res.ok) {
    throw new Error('Erreur lors de l\'upload du fichier');
  }

  const response = await res.json();
  return {
    id: response[0].id,
    url: response[0].url,
  };
};

// Récupérer tous les clients
export const getCustomers = async (jwt: string): Promise<Customer[]> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/customers`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Authorization': `Bearer ${jwt}`,
    },
  });

  if (!res.ok) {
    const errorData = await res.json();
    console.error('Erreur API:', errorData);
    throw new Error('Erreur lors de la récupération des clients');
  }

  const response: CustomerResponse = await res.json();
  return response.data;
};


// Mettez à jour la fonction getCustomerByDocumentId
export const getCustomerByDocumentId = async (documentId: string, jwt: string): Promise<Customer> => {
  console.log('Tentative de récupération du client avec documentId:', documentId);
  
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/customers?filters[documentId][$eq]=${documentId}&populate=*`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Authorization': `Bearer ${jwt}`,
    },
  });

  console.log('Status HTTP:', res.status);
  console.log('Status Text:', res.statusText);

  if (!res.ok) {
    const errorText = await res.text();
    console.error('Réponse erreur:', errorText);
    
    try {
      const errorData = JSON.parse(errorText);
      console.error('Erreur API:', errorData);
      throw new Error(errorData.error?.message || `Erreur ${res.status}: ${res.statusText}`);
    } catch (e) {
      throw new Error(`Erreur ${res.status}: ${res.statusText}`);
    }
  }

  const response = await res.json();
  console.log('Réponse succès:', response);
  
  // Retourner le premier (et unique) résultat
  if (response.data && response.data.length > 0) {
    return response.data[0];
  }
  
  throw new Error('Client non trouvé');
};

// Mettre à jour un client avec médias
export const updateCustomer = async (
  documentId: string,
  customer: Partial<Omit<Customer, 'id' | 'documentId' | 'createdAt' | 'updatedAt' | 'publishedAt'>>, 
  jwt: string,
  idDocumentFiles?: File[]
): Promise<Customer> => {
  let uploadedMediaIds: string[] = [];

  // Upload des nouveaux fichiers si présents
  if (idDocumentFiles && idDocumentFiles.length > 0) {
    const uploadPromises = idDocumentFiles.map(file => uploadFile(file, jwt));
    const uploadResults = await Promise.all(uploadPromises);
    uploadedMediaIds = uploadResults.map(result => result.id);
  }

  // Préparation des données
  const customerData = {
    ...customer,
    // Fusionner les médias existants avec les nouveaux
    idDocumentMedia: uploadedMediaIds.length > 0 
      ? [...(customer.idDocumentMedia || []), ...uploadedMediaIds]
      : customer.idDocumentMedia,
    locale: customer.locale || 'fr',
  };

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/customers/${documentId}?populate=idDocumentMedia`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Authorization': `Bearer ${jwt}`,
    },
    body: JSON.stringify({ data: customerData }),
  });

  if (!res.ok) {
    const errorData = await res.json();
    console.error('Erreur API:', errorData);
    throw new Error(errorData.error?.message || 'Erreur lors de la mise à jour du client');
  }

  const response = await res.json();
  return response.data;
};

// Création d'un client
export const createCustomer = async (
  customer: Omit<Customer, 'id' | 'documentId' | 'createdAt' | 'updatedAt' | 'publishedAt'>, 
  jwt: string,
  idDocumentFiles?: File[]
): Promise<Customer> => {
  let uploadedMediaIds: string[] = [];

  // Upload des fichiers si présents
  if (idDocumentFiles && idDocumentFiles.length > 0) {
    const uploadPromises = idDocumentFiles.map(file => uploadFile(file, jwt));
    const uploadResults = await Promise.all(uploadPromises);
    uploadedMediaIds = uploadResults.map(result => result.id);
  }

  // Préparation des données
  const customerData = {
    ...customer,
    idDocumentMedia: uploadedMediaIds.length > 0 ? uploadedMediaIds : undefined,
    locale: customer.locale || 'fr',
  };

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/customers`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Authorization': `Bearer ${jwt}`,
    },
    body: JSON.stringify({ data: customerData }),
  });

  if (!res.ok) {
    const errorData = await res.json();
    console.error('Erreur API:', errorData);
    throw new Error(errorData.error?.message || 'Erreur lors de la création du client');
  }

  const response = await res.json();
  return response.data;
};



// Supprimer un client
export const deleteCustomer = async (documentId: string, jwt: string): Promise<void> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/customers/${documentId}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${jwt}`,
    },
  });

  if (!res.ok) {
    const errorData = await res.json();
    console.error('Erreur API:', errorData);
    throw new Error(errorData.error?.message || 'Erreur lors de la suppression du client');
  }
};