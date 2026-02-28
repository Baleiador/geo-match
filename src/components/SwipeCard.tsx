import { motion, useMotionValue, useTransform, useAnimation } from 'motion/react';
import { Property } from '../data/mock';
import { Heart, X, MapPin, BedDouble, Bath, Maximize } from 'lucide-react';

interface SwipeCardProps {
  property: Property;
  onSwipe: (direction: 'left' | 'right', propertyId: string) => void;
  isFront: boolean;
}

export function SwipeCard({ property, onSwipe, isFront }: SwipeCardProps) {
  const x = useMotionValue(0);
  const controls = useAnimation();
  
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);
  
  const likeOpacity = useTransform(x, [0, 100], [0, 1]);
  const nopeOpacity = useTransform(x, [0, -100], [0, 1]);

  const handleDragEnd = async (event: any, info: any) => {
    const threshold = 100;
    if (info.offset.x > threshold) {
      await controls.start({ x: 500, opacity: 0, transition: { duration: 0.3 } });
      onSwipe('right', property.id);
    } else if (info.offset.x < -threshold) {
      await controls.start({ x: -500, opacity: 0, transition: { duration: 0.3 } });
      onSwipe('left', property.id);
    } else {
      controls.start({ x: 0, transition: { type: 'spring', stiffness: 300, damping: 20 } });
    }
  };

  return (
    <motion.div
      className="absolute w-full h-full rounded-3xl bg-white shadow-xl overflow-hidden"
      style={{ x, rotate, opacity: isFront ? opacity : 1, zIndex: isFront ? 10 : 0 }}
      drag={isFront ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      animate={controls}
      initial={false}
    >
      <div className="relative w-full h-3/4">
        <img 
          src={property.photos[0]} 
          alt={property.title} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        
        {/* Like/Nope Overlays */}
        <motion.div 
          style={{ opacity: likeOpacity }} 
          className="absolute top-8 left-8 border-4 border-emerald-500 text-emerald-500 rounded-lg px-4 py-1 font-bold text-4xl uppercase transform -rotate-12"
        >
          Match
        </motion.div>
        <motion.div 
          style={{ opacity: nopeOpacity }} 
          className="absolute top-8 right-8 border-4 border-rose-500 text-rose-500 rounded-lg px-4 py-1 font-bold text-4xl uppercase transform rotate-12"
        >
          Pass
        </motion.div>
      </div>

      <div className="p-6 bg-white h-1/4 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start">
            <h2 className="text-2xl font-bold text-gray-900 line-clamp-1">{property.title}</h2>
            <span className="text-xl font-bold text-emerald-600">
              R$ {property.price.toLocaleString('pt-BR')}
            </span>
          </div>
          
          {property.distance !== undefined && (
            <div className="flex items-center text-gray-500 mt-1">
              <MapPin size={16} className="mr-1" />
              <span className="text-sm font-medium">{property.distance.toFixed(1)} km de distância</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-4 text-gray-600">
          <div className="flex items-center gap-1 bg-gray-100 px-3 py-1.5 rounded-full text-sm font-medium">
            <BedDouble size={16} />
            <span>{property.features.bedrooms}</span>
          </div>
          <div className="flex items-center gap-1 bg-gray-100 px-3 py-1.5 rounded-full text-sm font-medium">
            <Bath size={16} />
            <span>{property.features.bathrooms}</span>
          </div>
          <div className="flex items-center gap-1 bg-gray-100 px-3 py-1.5 rounded-full text-sm font-medium">
            <Maximize size={16} />
            <span>{property.features.area}m²</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
