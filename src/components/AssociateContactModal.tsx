
import React, { useState, useEffect, useRef } from 'react';
import { X, Calendar, ChevronDown, Plus, ChevronLeft, ChevronRight, Check, UserPlus } from 'lucide-react';
import { COLORS } from '../../constants';

interface AssociateContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (contact: any) => void;
  entityName: string;
  convenioInfo: {
    id: string;
    objeto: string;
    entidad: string;
  };
}

const RESPONSABILIDAD_OPTIONS = [
  { id: 3, label: 'No Asignada' },
  { id: 1, label: 'Contacto' },
  { id: 2, label: 'Promotor' },
  { id: 4, label: 'Firmante' },
  { id: 5, label: 'Director de TTPP' },
  { id: 6, label: 'Director de Cátedra Extraordinaria' },
  { id: 7, label: 'Tutor Entidad Externa' },
  { id: 8, label: 'Tutor Entidad Interna' },
  { id: 9, label: 'Directora de TTPP' },
  { id: 10, label: 'Coordinador de TTPP' },
  { id: 11, label: 'Coordinadora de TTPP' },
  { id: 12, label: 'Coordinador de Programa de Doctorado' },
  { id: 13, label: 'Miembro de la Comisión Mixta' },
];

const MOCK_ASSOCIATED = [
  { id: 1, responsabilidad: 'Director General', nombre: 'Reichardt , Martin', desde: '01/01/2024', hasta: '' },
  { id: 2, responsabilidad: 'Responsable Jurídico', nombre: 'García López, Lucía', desde: '15/03/2024', hasta: '' },
  { id: 3, responsabilidad: 'Técnico de Prácticas', nombre: 'Martínez Soria, Roberto', desde: '20/10/2024', hasta: '' },
  { id: 4, responsabilidad: 'Vicerrector', nombre: 'Pérez Blanco, Fernando', desde: '12/01/2023', hasta: '' },
  { id: 5, responsabilidad: 'Coordinadora', nombre: 'Sánchez Ruiz, Elena', desde: '05/05/2024', hasta: '' },
  { id: 6, responsabilidad: 'Tutor Externo', nombre: 'Gómez de la Serna, Javier', desde: '01/11/2024', hasta: '' },
  { id: 7, responsabilidad: 'Administrador', nombre: 'Torres Milán, Ana María', desde: '22/02/2024', hasta: '' },
  { id: 8, responsabilidad: 'Vocal Comisión', nombre: 'Vallejo Ortiz, Ricardo', desde: '10/08/2024', hasta: '' },
  { id: 9, responsabilidad: 'Secretario Técnico', nombre: 'Heras Castillo, Ignacio', desde: '14/09/2024', hasta: '' },
  { id: 10, responsabilidad: 'Delegado Institucional', nombre: 'Ruiz Mateos, Cristina', desde: '30/06/2023', hasta: '' },
];

const AssociateContactModal: React.FC<AssociateContactModalProps> = ({
  isOpen,
  onClose,
  onAdd,
  entityName,
  convenioInfo
}) => {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [formData, setFormData] = useState({
    email: '',
    apellido1: '',
    apellido2: '',
    nombre: '',
    responsabilidad: 'No Asignada',
    desde: '',
    hasta: ''
  });

  const desdeRef = useRef<HTMLInputElement>(null);
  const hastaRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setSelectedIds([]);
      setCurrentPage(1);
      setFormData({
        email: '',
        apellido1: '',
        apellido2: '',
        nombre: '',
        responsabilidad: 'No Asignada',
        desde: '',
        hasta: ''
      });
    }
  }, [isOpen]);

  const totalItems = MOCK_ASSOCIATED.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = MOCK_ASSOCIATED.slice(startIndex, startIndex + itemsPerPage);
  
  const toggleSelect = (id: number) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleAddSelected = () => {
    selectedIds.forEach(id => {
      const contact = MOCK_ASSOCIATED.find(c => c.id === id);
      if (contact) {
        onAdd({
          contacto: contact.nombre,
          responsabilidad: contact.responsabilidad,
          inicio: contact.desde,
          fin: contact.hasta,
          type: 'contacto'
        });
      }
    });
    onClose();
  };

  const handleAddNew = () => {
    if (!formData.nombre || !formData.apellido1) return;
    onAdd({
      contacto: `${formData.apellido1}${formData.apellido2 ? ' ' + formData.apellido2 : ''}, ${formData.nombre}`,
      responsabilidad: formData.responsabilidad,
      inicio: formData.desde ? formData.desde.split('-').reverse().join('/') : '',
      fin: formData.hasta ? formData.hasta.split('-').reverse().join('/') : '',
      type: 'contacto'
    });
    onClose();
  };

  const openPicker = (ref: React.RefObject<HTMLInputElement>) => {
    if (ref.current?.showPicker) {
      try { ref.current.showPicker(); } catch (e) { ref.current.focus(); }
    } else { ref.current?.focus(); }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[280] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fadeIn p-2 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl my-4 animate-scaleIn relative border border-gray-100 flex flex-col max-h-[98vh]">
        
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10">
          <X size={24} strokeWidth={1.5} />
        </button>

        <div className="p-6 space-y-6 overflow-y-auto">
          <h2 className="text-xl font-bold text-gray-800 tracking-tight">
            Asociar Contacto a <span className="text-gray-800">{entityName}</span>
          </h2>

          {/* Contexto Superior - Compacto */}
          <div className="flex flex-wrap gap-2">
            <div className="w-28">
              <label className="text-[11px] font-medium text-gray-600 mb-1 block">Id Convenio</label>
              <div className="bg-[#dcdcdc] px-2 py-1.5 rounded text-gray-800 font-semibold text-[12px]">
                {convenioInfo.id}
              </div>
            </div>
            <div className="flex-1 min-w-[150px]">
              <label className="text-[11px] font-medium text-gray-600 mb-1 block">Objeto</label>
              <div className="bg-[#dcdcdc] px-2 py-1.5 rounded text-gray-800 font-medium text-[12px] truncate">
                {convenioInfo.objeto}
              </div>
            </div>
            <div className="flex-[1.5] min-w-[200px]">
              <label className="text-[11px] font-medium text-gray-600 mb-1 block">Entidad</label>
              <div className="bg-[#dcdcdc] px-2 py-1.5 rounded text-gray-800 font-medium text-[12px] truncate">
                {convenioInfo.entidad}
              </div>
            </div>
          </div>

          {/* Listado de Contactos Sugeridos - Talla Reducida */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-md font-bold text-gray-700 tracking-tight">
                Sugerencias para {entityName}
              </h3>
              <span className="text-[10px] font-bold text-gray-400 uppercase bg-gray-50 px-2 py-1 rounded">Batería de prueba: {totalItems} registros</span>
            </div>
            
            <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                    <th className="p-2 w-10 text-center">Sel.</th>
                    <th className="p-2">Responsabilidad</th>
                    <th className="p-2">Nombre</th>
                    <th className="p-2 w-24">Desde</th>
                    <th className="p-2 w-10 text-center">Info</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {currentItems.map((item) => (
                    <tr 
                      key={item.id} 
                      className={`hover:bg-gray-50 transition-colors cursor-pointer ${selectedIds.includes(item.id) ? 'bg-red-50/20' : ''}`}
                      onClick={() => toggleSelect(item.id)}
                    >
                      <td className="p-2 text-center">
                         <div className={`w-4 h-4 mx-auto rounded border transition-all flex items-center justify-center ${
                          selectedIds.includes(item.id) ? 'bg-red-800 border-red-800 text-white' : 'bg-white border-gray-300'
                        }`}>
                          {selectedIds.includes(item.id) && <Check size={10} strokeWidth={4} />}
                        </div>
                      </td>
                      <td className="p-2 text-[12px] text-gray-600">{item.responsabilidad}</td>
                      <td className="p-2 text-[12px] font-medium text-gray-800 underline underline-offset-2 decoration-gray-300">{item.nombre}</td>
                      <td className="p-2 text-[12px] text-gray-500">{item.desde || '--'}</td>
                      <td className="p-2 text-center">
                        <div className="w-2 h-2 rounded-full bg-blue-400 inline-block" title="Contacto verificado"></div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Paginación */}
              <div className="p-2 bg-white border-t border-gray-100 flex items-center justify-end space-x-6 text-[10px] text-gray-400 font-medium">
                <div className="flex items-center space-x-2">
                  <span>Filas por página:</span>
                  <div className="flex items-center space-x-0.5 border-b border-gray-200">
                    <span className="text-gray-600 font-bold">5</span>
                    <ChevronDown size={10} />
                  </div>
                </div>
                <span>{startIndex + 1}-{Math.min(startIndex + itemsPerPage, totalItems)} de {totalItems}</span>
                <div className="flex space-x-4">
                   <button 
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    className={`transition-colors ${currentPage === 1 ? 'text-gray-200' : 'text-gray-600 hover:text-red-800'}`}
                   >
                     <ChevronLeft size={16} />
                   </button>
                   <button 
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    className={`transition-colors ${currentPage === totalPages ? 'text-gray-200' : 'text-gray-600 hover:text-red-800'}`}
                   >
                     <ChevronRight size={16} />
                   </button>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-2">
              <button 
                onClick={onClose} 
                className="px-4 py-1.5 bg-gray-100 text-gray-600 rounded text-[12px] font-bold hover:bg-gray-200 transition-all border border-gray-200"
              >
                Cancelar
              </button>
              <button 
                onClick={handleAddSelected}
                disabled={selectedIds.length === 0}
                className={`px-4 py-1.5 text-white rounded text-[12px] font-bold shadow-sm transition-all active:scale-95 ${
                  selectedIds.length === 0 ? 'bg-gray-300 cursor-not-allowed opacity-60' : 'bg-[#9d2235] hover:brightness-110'
                }`}
              >
                Vincular ({selectedIds.length}) Seleccionados
              </button>
            </div>
          </div>

          {/* Formulario Nuevo Contacto - Ultra Compacto */}
          <div className="space-y-3 pt-2 border-t border-gray-100">
            <h3 className="text-md font-bold text-gray-700 tracking-tight">
              Nuevo Contacto
            </h3>

            <div className="bg-gray-50/30 border border-gray-100 rounded-lg p-4 shadow-inner relative">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-x-4 gap-y-3">
                
                {/* Email */}
                <div className="md:col-span-4 space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">Email Corporativo</label>
                  <div className="flex items-center">
                    <input 
                      type="text"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="flex-1 border border-gray-300 bg-white rounded px-2 py-1.5 outline-none text-[12px] font-medium text-gray-600 focus:border-red-800"
                    />
                    <div className="ml-2 text-[#9d2235]">
                       <UserPlus size={18} />
                    </div>
                  </div>
                </div>

                <div className="md:col-span-8"></div>

                {/* Apellidos y Nombre */}
                <div className="md:col-span-4 space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">Apellido 1</label>
                  <input 
                    type="text" 
                    value={formData.apellido1}
                    onChange={(e) => setFormData({...formData, apellido1: e.target.value})}
                    className="w-full border border-gray-300 bg-white rounded px-2 py-1.5 outline-none text-[12px] font-medium text-gray-600 focus:border-red-800" 
                  />
                </div>
                <div className="md:col-span-4 space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">Apellido 2</label>
                  <input 
                    type="text" 
                    value={formData.apellido2}
                    onChange={(e) => setFormData({...formData, apellido2: e.target.value})}
                    className="w-full border border-gray-300 bg-white rounded px-2 py-1.5 outline-none text-[12px] font-medium text-gray-600 focus:border-red-800" 
                  />
                </div>
                <div className="md:col-span-4 space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">Nombre</label>
                  <input 
                    type="text" 
                    value={formData.nombre}
                    onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                    className="w-full border border-gray-300 bg-white rounded px-2 py-1.5 outline-none text-[12px] font-medium text-gray-600 focus:border-red-800" 
                  />
                </div>

                {/* Cargo y Fechas */}
                <div className="md:col-span-4 space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">Responsabilidad</label>
                  <div className="relative border border-gray-300 bg-white rounded px-2 py-1.5 focus-within:border-red-800">
                    <select 
                      value={formData.responsabilidad}
                      onChange={(e) => setFormData({...formData, responsabilidad: e.target.value})}
                      className="w-full bg-transparent appearance-none focus:outline-none text-[12px] font-medium text-gray-600 py-0"
                    >
                      {RESPONSABILIDAD_OPTIONS.map(opt => (
                        <option key={opt.id} value={opt.label}>{opt.label}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-2 top-2 text-gray-400 pointer-events-none" size={14} />
                  </div>
                </div>

                <div className="md:col-span-3 space-y-1 pt-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">F. Inicio</label>
                  <div 
                    className="flex items-center border-b border-gray-300 pb-1 relative group focus-within:border-red-800 transition-colors cursor-pointer"
                    onClick={() => openPicker(desdeRef)}
                  >
                    <input 
                      ref={desdeRef}
                      type="date" 
                      value={formData.desde}
                      onChange={(e) => setFormData({...formData, desde: e.target.value})}
                      className="w-full bg-transparent focus:outline-none text-[11px] font-medium text-gray-500 cursor-pointer uppercase tracking-wide" 
                      onClick={() => openPicker(desdeRef)}
                    />
                    <Calendar size={14} className="absolute right-0 text-gray-400 pointer-events-none group-hover:text-red-800" onClick={() => openPicker(desdeRef)} />
                  </div>
                </div>

                <div className="md:col-span-3 space-y-1 pt-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">F. Fin</label>
                  <div 
                    className="flex items-center border-b border-gray-300 pb-1 relative group focus-within:border-red-800 transition-colors cursor-pointer"
                    onClick={() => openPicker(hastaRef)}
                  >
                    <input 
                      ref={hastaRef}
                      type="date" 
                      value={formData.hasta}
                      onChange={(e) => setFormData({...formData, hasta: e.target.value})}
                      className="w-full bg-transparent focus:outline-none text-[11px] font-medium text-gray-500 cursor-pointer uppercase tracking-wide" 
                      onClick={() => openPicker(hastaRef)}
                    />
                    <Calendar size={14} className="absolute right-0 text-gray-400 pointer-events-none group-hover:text-red-800" onClick={() => openPicker(hastaRef)} />
                  </div>
                </div>

                <div className="md:col-span-2 flex justify-end items-end pb-0.5">
                   <button 
                    onClick={handleAddNew}
                    className="flex items-center space-x-1 px-4 py-1.5 bg-[#9d2235] text-white rounded font-bold text-[11px] uppercase tracking-wide shadow hover:brightness-110 active:scale-95 transition-all"
                   >
                     <span>CREAR</span>
                     <Plus size={14} strokeWidth={3} />
                   </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssociateContactModal;
