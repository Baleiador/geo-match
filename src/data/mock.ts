export interface Property {
  id: string;
  title: string;
  price: number;
  photos: string[];
  location: {
    latitude: number;
    longitude: number;
  };
  features: {
    bedrooms: number;
    bathrooms: number;
    area: number;
  };
  distance?: number;
}

export const MOCK_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Apartamento Moderno no Centro',
    price: 450000,
    photos: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80'],
    location: { latitude: -23.5505, longitude: -46.6333 }, // São Paulo
    features: { bedrooms: 2, bathrooms: 1, area: 65 },
  },
  {
    id: '2',
    title: 'Cobertura com Vista para o Mar',
    price: 1200000,
    photos: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'],
    location: { latitude: -22.9068, longitude: -43.1729 }, // Rio de Janeiro
    features: { bedrooms: 3, bathrooms: 3, area: 150 },
  },
  {
    id: '3',
    title: 'Studio Aconchegante',
    price: 280000,
    photos: ['https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=800&q=80'],
    location: { latitude: -19.9167, longitude: -43.9345 }, // Belo Horizonte
    features: { bedrooms: 1, bathrooms: 1, area: 40 },
  },
  {
    id: '4',
    title: 'Casa de Campo',
    price: 850000,
    photos: ['https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80'],
    location: { latitude: -25.4284, longitude: -49.2733 }, // Curitiba
    features: { bedrooms: 4, bathrooms: 2, area: 200 },
  }
];
