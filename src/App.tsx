import { useState } from 'react';
import { Home } from './screens/Home';
import { Profile } from './screens/Profile';
import { Home as HomeIcon, User, Heart } from 'lucide-react';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'home' | 'matches' | 'profile'>('home');

  return (
    <div className="flex flex-col h-screen w-full max-w-md mx-auto bg-gray-50 shadow-2xl overflow-hidden relative">
      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden relative">
        {currentScreen === 'home' && <Home />}
        {currentScreen === 'matches' && (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center h-full">
            <Heart size={48} className="text-rose-500 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Seus Matches</h2>
            <p className="text-gray-500">Aqui aparecerão os imóveis que você curtiu e que estão disponíveis.</p>
          </div>
        )}
        {currentScreen === 'profile' && <Profile />}
      </div>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-gray-200 px-6 py-3 flex justify-between items-center z-50">
        <button 
          onClick={() => setCurrentScreen('home')}
          className={`flex flex-col items-center gap-1 p-2 transition-colors ${currentScreen === 'home' ? 'text-emerald-600' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <HomeIcon size={24} strokeWidth={currentScreen === 'home' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Explorar</span>
        </button>
        
        <button 
          onClick={() => setCurrentScreen('matches')}
          className={`flex flex-col items-center gap-1 p-2 transition-colors ${currentScreen === 'matches' ? 'text-rose-500' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <Heart size={24} strokeWidth={currentScreen === 'matches' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Matches</span>
        </button>
        
        <button 
          onClick={() => setCurrentScreen('profile')}
          className={`flex flex-col items-center gap-1 p-2 transition-colors ${currentScreen === 'profile' ? 'text-emerald-600' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <User size={24} strokeWidth={currentScreen === 'profile' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Perfil</span>
        </button>
      </nav>
    </div>
  );
}
