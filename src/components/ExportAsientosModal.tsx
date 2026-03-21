
import React, { useState } from 'react';
import { X, Search, Check } from 'lucide-react';
import { COLORS } from '../../constants';

interface ExportAsientosModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExport: (destinationId: string) => void;
  sourceId: string;
}

const ExportAsientosModal: React.FC<ExportAsientosModalProps> = ({ 
  isOpen, 
  onClose, 
  onExport, 
  sourceId 
}) => {
  const [destinationSearch, setDestinationSearch] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [selectedDestId, setSelectedDestId] = useState<string | null>(null);

  // Mock de datos para la búsqueda
  const searchResults = [
    { id: '26621', objeto: 'Estancias para TFG y TFM - Instituto de Salud Carlos III' },
    { id: '20371', objeto: 'Patrocinio del equipo y otras acciones - Hockey Complutense' },
    { id: '26686', objeto: 'Colaboración programa "Generación Docentes" - F. Princesa de Girona' },
    { id: '25410', objeto: 'Cátedra Extraordinaria de Transformación Social - F. La Caixa' },
  ];

  if (!isOpen) return null;

  const handleSearch = () => {
    if (destinationSearch.trim().length > 0) {
      setShowResults(true);
    }
  };

  const handleSelect = (id: string) => {
    setSelectedDestId(id === selectedDestId ? null : id);
  };

  const resetAndClose = () => {
    setShowResults(false);
    setSelectedDestId(null);
    setDestinationSearch('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[140] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fadeIn p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-6xl overflow-hidden animate-scaleIn relative border border-gray-100 flex flex-col max-h-[90vh]">
        
        {/* Botón cerrar */}
        <button 
          onClick={resetAndClose}
          className="absolute top-4 right-4 text-gray-800 hover:text-gray-600 transition-colors z-10"
        >
          <X size={24} />
        </button>

        <div className="p-10 flex flex-col h-full">
          <h2 className="text-xl font-bold text-gray-800 mb-8">Exportar Asientos</h2>

          <div className="flex flex-col md:flex-row gap-10 items-end mb-8">
            {/* Id Convenio Origen - Más pequeño y alineado */}
            <div className="space-y-2 w-full md:w-40">
              <label className="text-[13px] font-medium text-gray-700 block ml-1">Id Convenio origen</label>
              <div className="bg-white border border-gray-200 p-3.5 rounded-xl text-gray-800 font-bold text-sm text-center shadow-sm">
                {sourceId}
              </div>
            </div>

            {/* Convenio Destino - Ahora mejor alineado horizontalmente */}
            <div className="space-y-2 flex-1 w-full">
              <label className="text-[13px] font-medium text-gray-700 block ml-1">Convenio destino</label>
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <input 
                    type="text" 
                    placeholder="Buscar por ID u objeto..."
                    value={destinationSearch}
                    onChange={(e) => setDestinationSearch(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    className="w-full pl-5 pr-5 py-3.5 border border-gray-200 rounded-full text-sm text-gray-500 outline-none focus:border-red-800 transition-all placeholder:text-gray-400 bg-white shadow-sm font-medium"
                  />
                </div>
                <button 
                  onClick={handleSearch}
                  style={{ backgroundColor: COLORS.ucmMaroon }}
                  className="p-3.5 text-white rounded-full shadow-md hover:brightness-110 active:scale-95 transition-all flex items-center justify-center min-w-[52px]"
                >
                  <Search size={22} />
                </button>
              </div>
            </div>
          </div>

          {/* Listado de Resultados */}
          {showResults && (
            <div className="flex-1 overflow-hidden flex flex-col border border-gray-100 rounded-2xl mb-8 bg-gray-50/30">
              <div className="bg-gray-100/50 px-6 py-3 border-b border-gray-200">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Resultados de búsqueda</p>
              </div>
              <div className="overflow-y-auto flex-1">
                <table className="w-full text-left">
                  <thead className="sticky top-0 bg-white border-b border-gray-100 z-10 shadow-sm">
                    <tr className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                      <th className="px-8 py-4 w-20 text-center">Sel.</th>
                      <th className="px-8 py-4 w-40">ID Convenio</th>
                      <th className="px-8 py-4">Objeto</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {searchResults.map((res) => (
                      <tr 
                        key={res.id} 
                        className={`hover:bg-red-50/30 transition-colors cursor-pointer ${selectedDestId === res.id ? 'bg-red-50/50' : 'bg-white'}`}
                        onClick={() => handleSelect(res.id)}
                      >
                        <td className="px-8 py-5">
                          <div className="flex justify-center">
                            <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                              selectedDestId === res.id 
                                ? 'bg-red-800 border-red-800 text-white' 
                                : 'bg-white border-gray-300'
                            }`}>
                              {selectedDestId === res.id && <Check size={14} strokeWidth={4} />}
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-5 text-sm font-bold text-gray-700 font-mono tracking-tight">{res.id}</td>
                        <td className="px-8 py-5 text-sm text-gray-600 font-medium leading-relaxed">{res.objeto}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {!showResults && (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-300 py-20 border-2 border-dashed border-gray-100 rounded-[2rem] mb-8">
              <div className="p-6 bg-gray-50 rounded-full mb-6">
                <Search size={56} strokeWidth={1} className="opacity-20" />
              </div>
              <p className="text-sm font-medium italic">Utilice el buscador para encontrar un convenio destino</p>
            </div>
          )}

          {/* Botones de acción */}
          <div className="flex justify-end space-x-4 pt-6 border-t border-gray-100 mt-auto">
            <button 
              onClick={resetAndClose}
              className="px-8 py-3 bg-gray-100 border border-gray-200 rounded-xl font-bold text-gray-500 hover:bg-gray-200 transition-all text-xs uppercase tracking-widest"
            >
              Cancelar
            </button>
            <button 
              disabled={!selectedDestId}
              onClick={() => selectedDestId && onExport(selectedDestId)}
              style={{ backgroundColor: selectedDestId ? COLORS.ucmMaroon : undefined }}
              className={`px-10 py-3 text-white rounded-xl font-bold shadow-md transition-all text-xs uppercase tracking-widest ${
                !selectedDestId ? 'bg-gray-300 cursor-not-allowed opacity-50' : 'hover:brightness-110 active:scale-95'
              }`}
            >
              Exportar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportAsientosModal;
