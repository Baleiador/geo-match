import { User, Settings, Heart, Home as HomeIcon, LogOut } from 'lucide-react';

export function Profile() {
  return (
    <div className="flex-1 flex flex-col bg-gray-50 h-full overflow-y-auto">
      <header className="px-6 py-6 bg-emerald-600 text-white shadow-md">
        <h1 className="text-2xl font-bold mb-6">Meu Perfil</h1>
        
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-emerald-600 font-bold text-2xl shadow-inner">
            GM
          </div>
          <div>
            <h2 className="text-xl font-semibold">Gabriel M.</h2>
            <p className="text-emerald-100 text-sm">Comprador</p>
          </div>
        </div>
      </header>

      <div className="p-6 space-y-6">
        {/* Vontades / Filtros */}
        <section>
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Minhas Vontades</h3>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-50 flex justify-between items-center">
              <span className="text-gray-700 font-medium">Orçamento Máximo</span>
              <span className="text-emerald-600 font-bold">R$ 500.000</span>
            </div>
            <div className="p-4 border-b border-gray-50 flex justify-between items-center">
              <span className="text-gray-700 font-medium">Quartos Mínimos</span>
              <span className="text-gray-900 font-bold">2</span>
            </div>
            <div className="p-4 flex justify-between items-center">
              <span className="text-gray-700 font-medium">Estilo de Vida</span>
              <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">Urbano</span>
            </div>
          </div>
        </section>

        {/* Menu */}
        <section>
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Configurações</h3>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <button className="w-full p-4 border-b border-gray-50 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left">
              <Heart className="text-rose-500" size={20} />
              <span className="text-gray-700 font-medium flex-1">Meus Matches</span>
              <span className="bg-rose-100 text-rose-600 px-2 py-0.5 rounded-full text-xs font-bold">3</span>
            </button>
            <button className="w-full p-4 border-b border-gray-50 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left">
              <Settings className="text-gray-400" size={20} />
              <span className="text-gray-700 font-medium flex-1">Ajustar Filtros</span>
            </button>
            <button className="w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left">
              <LogOut className="text-gray-400" size={20} />
              <span className="text-gray-700 font-medium flex-1">Sair da Conta</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
