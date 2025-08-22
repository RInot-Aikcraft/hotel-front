// src/services/global.ts

export interface HotelSettings {
  id?: number;
  documentId?: string;
  hotelName: string;
  hotelAddress: string;
  hotelCity: string;
  hotelCountry: string;
  hotelPostalCode: string;
  hotelEmail: string;
  hotelPhone: string;
  hotelDescription: string;
  hotelLogo?: string;
  hotelImages?: string[];
  locale: string;
  localizations?: string[];
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string;
}

export const getGlobalSettings = async (jwt: string): Promise<HotelSettings> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/global?populate=*`, {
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
    throw new Error('Erreur lors de la récupération des paramètres globaux');
  }

  const response = await res.json();
  return response.data;
};

export const updateGlobalSettings = async (
  settings: Partial<HotelSettings>,
  jwt: string,
  logoFile?: File,
  imageFiles?: File[]
): Promise<HotelSettings> => {
  const formData = new FormData();
  
  // Ajouter les données
  Object.keys(settings).forEach(key => {
    if (settings[key as keyof HotelSettings] !== undefined && settings[key as keyof HotelSettings] !== null) {
      formData.append(`data.${key}`, settings[key as keyof HotelSettings] as string);
    }
  });

  // Ajouter le logo si présent
  if (logoFile) {
    formData.append('files.hotelLogo', logoFile);
  }

  // Ajouter les images si présentes
  if (imageFiles && imageFiles.length > 0) {
    imageFiles.forEach(file => {
      formData.append('files.hotelImages', file);
    });
  }

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/global`, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${jwt}`,
    },
    body: formData,
  });

  if (!res.ok) {
    const errorData = await res.json();
    console.error('Erreur API:', errorData);
    throw new Error('Erreur lors de la mise à jour des paramètres globaux');
  }

  const response = await res.json();
  return response.data;
};