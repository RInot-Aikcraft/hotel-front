// src/services/auth.ts

interface AuthResponse {
  jwt: string;
  user: {
    id: number;
    username: string;
    email: string;
    confirmed: boolean;
    blocked: boolean;
  };
}

export const login = async (
  identifier: string,
  password: string
): Promise<AuthResponse> => {
  const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/auth/local`;

  console.log('URL appelée :', apiUrl);
  console.log('Body envoyé :', JSON.stringify({ identifier, password }));

  const res = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ identifier, password }),
  });

  console.log('Status HTTP :', res.status);

  if (!res.ok) {
    const errorData = await res.json();
    console.error('Erreur détaillée retournée par Strapi :', errorData);
    throw new Error(
      errorData.error?.message || 
      errorData.message?.[0]?.messages?.[0]?.message || 
      'Erreur lors de la connexion'
    );
  }

  return await res.json();
};