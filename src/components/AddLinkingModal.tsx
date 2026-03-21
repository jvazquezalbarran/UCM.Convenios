
import React, { useState, useEffect } from 'react';
import { X, Search, ChevronDown, Check } from 'lucide-react';
import { COLORS } from '../../constants';
//import { COLORS } from '../constants';

interface AddLinkingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (linking: any) => void;
  convenioInfo: {
    id: string;
    objeto: string;
    entidad: string;
  };
}

const TIPO_VINCULACION = [
  "Renovación",
  "Prórroga",
  "Adenda de modificación",
  "Convenio Marco relacionado",
  "Sustitución"
];

// Mock de datos para la búsqueda (mismo que en ExportAsientosModal)
const MOCK_RESULTS = [
  { id: '26621', objeto: 'Estancias para TFG y TFM - Instituto de Salud Carlos III' },
  { id: '20371', objeto: 'Patrocinio del equipo y otras acciones - Hockey Complutense' },
  { id: '26686', objeto: 'Colaboración programa "Generación Docentes" - F. Princesa de Girona' },
  { id: '25410', objeto: 'Cátedra Extraordinaria de Transformación Social - F. La Caixa' },
  { id: '214', objeto: 'Cooperación en Astrobiología JCVA - Universidad de McMaster' },
];

const AddLinkingModal: React.FC<AddLinkingModalProps> = ({
  isOpen,
  onClose,
  onAdd,
  convenioInfo
}) => {
  const [tipo, setTipo] = useState('Renovación');
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [selectedDestId, setSelectedDestId] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTipo('Renovación');
      setSearchQuery('');
      setShowResults(false);
      setSelectedDestId(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSearch = () => {
    if (searchQuery.trim().length > 0) {
      setShowResults(true);
    }
  };

  const handleSelect = (id: string) => {
    setSelectedDestId(id === selectedDestId ? null : id);
  };

  const handleAdd = () => {
    if (!selectedDestId) return;
    
    const selected = MOCK_RESULTS.find(r => r.id === selectedDestId);
    
    onAdd({
      idConvenio: selected?.id || selectedDestId,
      vinculacion: tipo,
      descripcion: selected?.objeto || 'Convenio vinculado'
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fadeIn p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-6xl overflow-hidden animate-scaleIn relative border border-gray-100 flex flex-col max-h-[90vh]">
        
        {/* Botón cerrar esquina superior derecha */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition-colors z-10"
        >
          <X size={24} strokeWidth={1.5} />
        </button>

        <div className="p-10 flex flex-col h-full overflow-y-auto">
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight mb-8">
            Nueva Vinculación
          </h2>

          {/* Fila de Contexto - Campos Grises de Solo Lectura */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-8">
            <div className="md:col-span-2">
              <label className="text-[13px] font-medium text-gray-700 mb-1.5 block">Id Convenio</label>
              <div className="bg-[#dcdcdc] p-2.5 rounded-lg text-gray-800 font-bold text-[14px] shadow-inner">
                {convenioInfo.id}
              </div>
            </div>
            <div className="md:col-span-5">
              <label className="text-[13px] font-medium text-gray-700 mb-1.5 block">Objeto</label>
              <div className="bg-[#dcdcdc] p-2.5 rounded-lg text-gray-800 font-medium text-[14px] shadow-inner truncate">
                {convenioInfo.objeto}
              </div>
            </div>
            <div className="md:col-span-5">
              <label className="text-[13px] font-medium text-gray-700 mb-1.5 block">Entidad</label>
              <div className="bg-[#dcdcdc] p-2.5 rounded-lg text-gray-800 font-medium text-[14px] shadow-inner truncate">
                {convenioInfo.entidad}
              </div>
            </div>
          </div>

          {/* Fila de Formulario - Tipo y Buscador (Mismo comportamiento que Export) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2 mb-6">
            <div className="md:col-span-3">
              <label className="text-[13px] font-medium text-gray-700 mb-1.5 block">Tipo Vinculación</label>
              <div className="relative">
                <select 
                  value={tipo}
                  onChange={(e) => setTipo(e.target.value)}
                  className="w-full bg-[#dcdcdc] border-none p-3 rounded-lg text-gray-800 font-medium text-[14px] appearance-none focus:ring-2 focus:ring-red-800 outline-none shadow-inner"
                >
                  {TIPO_VINCULACION.map((opt, i) => (
                    <option key={i} value={opt}>{opt}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-3.5 text-gray-600 pointer-events-none" size={16} />
              </div>
            </div>

            <div className="md:col-span-9">
              <label className="text-[13px] font-medium text-gray-700 mb-1.5 block">Convenio vinculado</label>
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <input 
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    placeholder="Buscar por ID u objeto..."
                    className="w-full bg-white border border-gray-300 p-3 pl-5 pr-5 rounded-full text-gray-800 font-medium text-[14px] outline-none focus:border-red-800 focus:ring-2 focus:ring-red-50 transition-all placeholder:text-gray-300 shadow-sm"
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

          {/* Listado de Resultados de Búsqueda */}
          {showResults && (
            <div className="flex-1 overflow-hidden flex flex-col border border-gray-100 rounded-2xl mb-8 bg-gray-50/30 min-h-[250px]">
              <div className="bg-gray-100/50 px-6 py-3 border-b border-gray-200">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Seleccione el convenio a vincular</p>
              </div>
              <div className="overflow-y-auto flex-1">
                <table className="w-full text-left border-collapse">
                  <thead className="sticky top-0 bg-white border-b border-gray-100 z-10 shadow-sm">
                    <tr className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                      <th className="px-8 py-4 w-20 text-center">Sel.</th>
                      <th className="px-8 py-4 w-40">ID Convenio</th>
                      <th className="px-8 py-4">Objeto</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {MOCK_RESULTS.map((res) => (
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
            <div className="flex-1 flex flex-col items-center justify-center text-gray-300 py-16 border-2 border-dashed border-gray-100 rounded-3xl mb-8">
              <div className="p-6 bg-gray-50 rounded-full mb-6">
                <Search size={56} strokeWidth={1} className="opacity-20" />
              </div>
              <p className="text-sm font-medium italic">Utilice el buscador para encontrar un convenio y poder vincularlo</p>
            </div>
          )}

          {/* Botonera inferior */}
          <div className="flex justify-end items-center space-x-4 pt-4 mt-auto border-t border-gray-100">
            <button 
              onClick={onClose}
              className="px-8 py-2.5 bg-[#e0e0e0] text-gray-700 rounded-lg font-bold text-[14px] border border-gray-300 hover:bg-gray-200 transition-all uppercase tracking-widest"
            >
              Cancelar
            </button>
            <button 
              onClick={handleAdd}
              disabled={!selectedDestId}
              style={{ backgroundColor: selectedDestId ? COLORS.ucmMaroon : undefined }}
              className={`px-10 py-2.5 text-white rounded-lg font-bold text-[14px] shadow-md transition-all uppercase tracking-widest ${
                !selectedDestId ? 'bg-gray-300 cursor-not-allowed opacity-50' : 'hover:brightness-110 active:scale-95'
              }`}
            >
              Añadir
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddLinkingModal;
