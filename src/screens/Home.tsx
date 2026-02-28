import { useState, useEffect } from 'react';
import { SwipeDeck } from '../components/SwipeDeck';
import { MOCK_PROPERTIES, Property } from '../data/mock';
import { calculateDistance } from '../utils/geo';
import { MapPin, Loader2 } from 'lucide-react';

export function Home() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<{ lat: number; lon: number } | null>(null);

  useEffect(() => {
    // Simulate fetching user location
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ lat: latitude, lon: longitude });
          
          // Calculate distance and sort properties
          const sortedProperties = MOCK_PROPERTIES.map(prop => ({
            ...prop,
            distance: calculateDistance(latitude, longitude, prop.location.latitude, prop.location.longitude)
          })).sort((a, b) => (a.distance || 0) - (b.distance || 0));
          
          setProperties(sortedProperties);
          setLoading(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          setLocationError('Não foi possível obter sua localização. Mostrando imóveis em destaque.');
          setProperties(MOCK_PROPERTIES); // Fallback to unsorted
          setLoading(false);
        }
      );
    } else {
      setLocationError('Geolocalização não suportada pelo seu navegador.');
      setProperties(MOCK_PROPERTIES);
      setLoading(false);
    }
  }, []);

  const handleMatch = (propertyId: string) => {
    console.log(`Matched with property ${propertyId}`);
    // Here you would save the match to Firestore
  };

  const handlePass = (propertyId: string) => {
    console.log(`Passed property ${propertyId}`);
    // Here you would save the pass to Firestore
  };

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-gray-50">
        <Loader2 className="w-12 h-12 text-emerald-500 animate-spin mb-4" />
        <p className="text-gray-500 font-medium">Buscando imóveis próximos...</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-gray-50 h-full overflow-hidden">
      {/* Header */}
      <header className="px-6 py-4 bg-white shadow-sm z-10 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-emerald-600">GeoMatch</h1>
          {userLocation ? (
            <div className="flex items-center text-xs text-gray-500 mt-1">
              <MapPin size={12} className="mr-1" />
              <span>Buscando num raio de 50km</span>
            </div>
          ) : (
            <p className="text-xs text-rose-500 mt-1">{locationError}</p>
          )}
        </div>
        <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 font-bold">
          GM
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        <SwipeDeck 
          properties={properties} 
          onMatch={handleMatch} 
          onPass={handlePass} 
        />
      </main>
    </div>
  );
}
