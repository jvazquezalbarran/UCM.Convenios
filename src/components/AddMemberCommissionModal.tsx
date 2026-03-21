
import React, { useState, useRef, useEffect } from 'react';
import { X, Calendar, ChevronDown, Plus, UserRoundSearch } from 'lucide-react';
/*import { COLORS } from '../constants';*/

interface AddMemberCommissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (member: any) => void;
  convenioInfo: {
    id: string;
    objeto: string;
    entidad: string;
  };
}

const TIPO_OPTIONS = [
  { id: 1, label: 'Interno' },
  { id: 2, label: 'Externo' },
];

const CARGO_OPTIONS = [
  { id: 1, label: 'Vicerrector' },
  { id: 2, label: 'Director internacional' },
  { id: 3, label: 'Vocal' },
  { id: 4, label: 'Secretario/a' },
  { id: 5, label: 'Presidente/a' },
];

const AddMemberCommissionModal: React.FC<AddMemberCommissionModalProps> = ({
  isOpen,
  onClose,
  onAdd,
  convenioInfo
}) => {
  const [formData, setFormData] = useState({
    email: '',
    apellido1: '',
    apellido2: '',
    nombre: '',
    tipo: '',
    cargo: '',
    fechaAlta: '',
    fechaBaja: ''
  });

  const altaDateRef = useRef<HTMLInputElement>(null);
  const bajaDateRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setFormData({
        email: '',
        apellido1: '',
        apellido2: '',
        nombre: '',
        tipo: '',
        cargo: '',
        fechaAlta: '',
        fechaBaja: ''
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleAdd = () => {
    if (!formData.nombre || !formData.apellido1 || !formData.tipo) return;
    
    onAdd({
      tipo: formData.tipo,
      cargo: formData.cargo,
      nombre: `${formData.apellido1}${formData.apellido2 ? ' ' + formData.apellido2 : ''}, ${formData.nombre}`,
      alta: formData.fechaAlta ? formData.fechaAlta.split('-').reverse().join('/') : '',
      baja: formData.fechaBaja ? formData.fechaBaja.split('-').reverse().join('/') : ''
    });
    onClose();
  };

  const openPicker = (ref: React.RefObject<HTMLInputElement>) => {
    if (ref.current?.showPicker) {
      try { ref.current.showPicker(); } catch (e) { ref.current.focus(); }
    } else { ref.current?.focus(); }
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fadeIn p-4 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl my-4 animate-scaleIn relative border border-gray-100 flex flex-col max-h-[90vh]">
        
        <button onClick={onClose} className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 transition-colors z-10">
          <X size={24} strokeWidth={1.5} />
        </button>

        <div className="p-7 space-y-6 overflow-y-auto">
          <h2 className="text-xl font-bold text-gray-800 tracking-tight">
            Nuevo Miembro Comisión Mixta
          </h2>

          {/* Contexto Superior Compacto */}
          <div className="flex flex-wrap gap-3">
            <div className="w-32">
              <label className="text-[11px] font-bold text-gray-500 mb-1 block uppercase tracking-wider">Id Convenio</label>
              <div className="bg-[#dcdcdc] px-3 py-2 rounded text-gray-800 font-bold text-[12px] border border-transparent shadow-inner">
                {convenioInfo.id}
              </div>
            </div>
            <div className="flex-1 min-w-[200px]">
              <label className="text-[11px] font-bold text-gray-500 mb-1 block uppercase tracking-wider">Objeto</label>
              <div className="bg-[#dcdcdc] px-3 py-2 rounded text-gray-800 font-medium text-[12px] border border-transparent truncate shadow-inner">
                {convenioInfo.objeto}
              </div>
            </div>
            <div className="flex-[1.5] min-w-[250px]">
              <label className="text-[11px] font-bold text-gray-500 mb-1 block uppercase tracking-wider">Entidad</label>
              <div className="bg-[#dcdcdc] px-3 py-2 rounded text-gray-800 font-medium text-[12px] border border-transparent truncate shadow-inner">
                {convenioInfo.entidad}
              </div>
            </div>
          </div>

          {/* Formulario Miembro Tighter Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-4 pt-1">
            
            {/* Email y Buscador */}
            <div className="md:col-span-12">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Email Corporativo</label>
              <div className="flex items-center space-x-3">
                <input 
                  type="text"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full md:w-1/3 border border-gray-200 bg-white rounded-lg px-3 py-2 outline-none text-[13px] font-medium text-gray-600 shadow-sm focus:border-red-800"
                  placeholder="usuario@ucm.es"
                />
                <button className="text-[#9d2235] hover:scale-110 transition-transform p-1">
                   <UserRoundSearch size={20} />
                </button>
              </div>
            </div>

            {/* Apellidos y Nombre */}
            <div className="md:col-span-4">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Apellido 1</label>
              <input 
                type="text" 
                value={formData.apellido1}
                onChange={(e) => setFormData({...formData, apellido1: e.target.value})}
                className="w-full border border-gray-200 bg-white rounded-lg px-3 py-2 outline-none text-[13px] font-medium text-gray-600 shadow-sm focus:border-red-800" 
              />
            </div>
            <div className="md:col-span-4">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Apellido 2</label>
              <input 
                type="text" 
                value={formData.apellido2}
                onChange={(e) => setFormData({...formData, apellido2: e.target.value})}
                className="w-full border border-gray-200 bg-white rounded-lg px-3 py-2 outline-none text-[13px] font-medium text-gray-600 shadow-sm focus:border-red-800" 
              />
            </div>
            <div className="md:col-span-4">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Nombre</label>
              <input 
                type="text" 
                value={formData.nombre}
                onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                className="w-full border border-gray-200 bg-white rounded-lg px-3 py-2 outline-none text-[13px] font-medium text-gray-600 shadow-sm focus:border-red-800" 
              />
            </div>

            {/* Tipo y Cargo */}
            <div className="md:col-span-3">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Tipo</label>
              <div className="relative border border-gray-200 bg-white rounded-lg px-3 py-2 shadow-sm focus-within:border-red-800">
                <select 
                  value={formData.tipo}
                  onChange={(e) => setFormData({...formData, tipo: e.target.value})}
                  className="w-full bg-transparent appearance-none focus:outline-none text-[13px] font-medium text-gray-600"
                >
                  <option value="">Seleccione...</option>
                  {TIPO_OPTIONS.map(opt => <option key={opt.id} value={opt.label}>{opt.label}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-2.5 text-gray-400 pointer-events-none" size={14} />
              </div>
            </div>

            <div className="md:col-span-3">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Cargo</label>
              <div className="relative border border-gray-200 bg-white rounded-lg px-3 py-2 shadow-sm focus-within:border-red-800">
                <select 
                  value={formData.cargo}
                  onChange={(e) => setFormData({...formData, cargo: e.target.value})}
                  className="w-full bg-transparent appearance-none focus:outline-none text-[13px] font-medium text-gray-600"
                >
                  <option value="">Seleccione...</option>
                  {CARGO_OPTIONS.map(opt => <option key={opt.id} value={opt.label}>{opt.label}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-2.5 text-gray-400 pointer-events-none" size={14} />
              </div>
            </div>

            {/* Fechas Alta/Baja */}
            <div className="md:col-span-3">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block mb-1">F. Alta</label>
              <div 
                className="flex items-center bg-white border border-gray-200 rounded-lg px-3 py-2 focus-within:border-red-800 shadow-sm cursor-pointer hover:border-red-200 transition-all"
                onClick={() => openPicker(altaDateRef)}
              >
                <input 
                  ref={altaDateRef}
                  type="date" 
                  value={formData.fechaAlta}
                  onChange={(e) => setFormData({...formData, fechaAlta: e.target.value})}
                  className="w-full bg-transparent focus:outline-none text-[13px] font-medium text-gray-600 cursor-pointer uppercase tracking-wide" 
                  onClick={() => openPicker(altaDateRef)}
                />
                <Calendar size={16} className="text-gray-400 cursor-pointer hover:text-red-800 pointer-events-none" onClick={() => openPicker(altaDateRef)} />
              </div>
            </div>

            <div className="md:col-span-3">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block mb-1">F. Baja</label>
              <div 
                className="flex items-center bg-white border border-gray-200 rounded-lg px-3 py-2 focus-within:border-red-800 shadow-sm cursor-pointer hover:border-red-200 transition-all"
                onClick={() => openPicker(bajaDateRef)}
              >
                <input 
                  ref={bajaDateRef}
                  type="date" 
                  value={formData.fechaBaja}
                  onChange={(e) => setFormData({...formData, fechaBaja: e.target.value})}
                  className="w-full bg-transparent focus:outline-none text-[13px] font-medium text-gray-600 cursor-pointer uppercase tracking-wide" 
                  onClick={() => openPicker(bajaDateRef)}
                />
                <Calendar size={16} className="text-gray-400 cursor-pointer hover:text-red-800 pointer-events-none" onClick={() => openPicker(bajaDateRef)} />
              </div>
            </div>
          </div>

          {/* Botones Finales */}
          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-50">
            <button 
              onClick={onClose} 
              className="px-6 py-2 bg-gray-100 text-gray-600 rounded-lg font-bold text-[12px] hover:bg-gray-200 transition-all border border-gray-200 uppercase tracking-widest"
            >
              Cancelar
            </button>
            <button 
              onClick={handleAdd}
              className="px-8 py-2 bg-[#9d2235] text-white rounded-lg font-bold text-[12px] shadow-md hover:brightness-110 active:scale-95 transition-all uppercase tracking-widest"
            >
              Añadir
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddMemberCommissionModal;
