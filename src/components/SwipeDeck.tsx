import { useState } from 'react';
import { Property } from '../data/mock';
import { SwipeCard } from './SwipeCard';
import { Heart, X } from 'lucide-react';

interface SwipeDeckProps {
  properties: Property[];
  onMatch: (propertyId: string) => void;
  onPass: (propertyId: string) => void;
}

export function SwipeDeck({ properties, onMatch, onPass }: SwipeDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleSwipe = (direction: 'left' | 'right', propertyId: string) => {
    if (direction === 'right') {
      onMatch(propertyId);
    } else {
      onPass(propertyId);
    }
    setCurrentIndex((prev) => prev + 1);
  };

  if (currentIndex >= properties.length) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <Heart size={40} className="text-gray-300" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Não há mais imóveis</h2>
        <p className="text-gray-500">Ajuste seus filtros ou tente novamente mais tarde.</p>
      </div>
    );
  }

  // Render current and next card for smooth transition
  const currentProperty = properties[currentIndex];
  const nextProperty = properties[currentIndex + 1];

  return (
    <div className="flex-1 flex flex-col items-center justify-center w-full px-4 py-6">
      <div className="relative w-full max-w-md aspect-[3/4] mb-8">
        {nextProperty && (
          <SwipeCard
            key={nextProperty.id}
            property={nextProperty}
            onSwipe={handleSwipe}
            isFront={false}
          />
        )}
        {currentProperty && (
          <SwipeCard
            key={currentProperty.id}
            property={currentProperty}
            onSwipe={handleSwipe}
            isFront={true}
          />
        )}
      </div>

      {/* Manual Controls */}
      <div className="flex items-center justify-center gap-6">
        <button 
          onClick={() => handleSwipe('left', currentProperty.id)}
          className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center text-rose-500 hover:bg-rose-50 transition-colors border border-gray-100"
        >
          <X size={32} strokeWidth={3} />
        </button>
        <button 
          onClick={() => handleSwipe('right', currentProperty.id)}
          className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center text-emerald-500 hover:bg-emerald-50 transition-colors border border-gray-100"
        >
          <Heart size={32} strokeWidth={3} />
        </button>
      </div>
    </div>
  );
}
