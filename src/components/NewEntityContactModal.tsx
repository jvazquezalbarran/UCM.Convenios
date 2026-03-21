
import React, { useRef } from 'react';
import { X, ChevronDown, Calendar } from 'lucide-react';
import { COLORS } from '../../constants';
//import { COLORS } from '../constants';

interface NewEntityContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (contact: any) => void;
  entityId: string | number;
}

const NewEntityContactModal: React.FC<NewEntityContactModalProps> = ({ isOpen, onClose, onAdd, entityId }) => {
  const desdeRef = useRef<HTMLInputElement>(null);
  const hastaRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const openPicker = (ref: React.RefObject<HTMLInputElement>) => {
    if (ref.current?.showPicker) {
      try {
        ref.current.showPicker();
      } catch (e) {
        ref.current.focus();
      }
    } else {
      ref.current?.focus();
    }
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fadeIn p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden animate-scaleIn relative border border-gray-100 p-8">
        
        {/* Botón Cerrar */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={24} />
        </button>

        <h2 className="text-xl font-bold text-gray-500 mb-8 uppercase tracking-tight">Nuevo Contacto Asociado a Entidad</h2>

        <div className="space-y-8">
          {/* Fila 1: Id Entidad y Documento */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-3">
              <label className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-2 block ml-1">Id Entidad</label>
              <div className="bg-gray-100 border border-gray-100 rounded-lg p-3 text-sm font-bold text-gray-400 shadow-inner">
                {entityId}
              </div>
            </div>
            <div className="md:col-span-4">
              <label className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-2 block ml-1">Documento</label>
              <input 
                type="text" 
                className="w-full bg-white border border-gray-200 rounded-lg p-3 text-sm text-gray-500 focus:border-red-800 outline-none transition-all shadow-sm"
              />
            </div>
          </div>

          {/* Fila 2: Apellidos y Nombre */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <label className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-2 block ml-1">Apellido 1</label>
              <input 
                type="text" 
                className="w-full bg-white border border-gray-200 rounded-lg p-3 text-sm text-gray-500 focus:border-red-800 outline-none transition-all shadow-sm"
              />
            </div>
            <div>
              <label className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-2 block ml-1">Apellido 2</label>
              <input 
                type="text" 
                className="w-full bg-white border border-gray-200 rounded-lg p-3 text-sm text-gray-500 focus:border-red-800 outline-none transition-all shadow-sm"
              />
            </div>
            <div>
              <label className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-2 block ml-1">Nombre</label>
              <input 
                type="text" 
                className="w-full bg-white border border-gray-200 rounded-lg p-3 text-sm text-gray-500 focus:border-red-800 outline-none transition-all shadow-sm"
              />
            </div>
          </div>

          {/* Fila 3: Cargo y Fechas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
            <div className="relative">
              <label className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-2 block ml-1">Cargo</label>
              <div className="relative">
                <select className="w-full bg-white border border-gray-200 rounded-lg p-3 pr-10 text-sm text-gray-500 appearance-none focus:border-red-800 outline-none cursor-pointer transition-all shadow-sm">
                  <option value="">Seleccione...</option>
                  <option value="1">Director General</option>
                  <option value="2">Secretaria Regional</option>
                  <option value="3">Responsable Jurídico</option>
                </select>
                <ChevronDown className="absolute right-3 top-3.5 text-gray-300 pointer-events-none" size={18} />
              </div>
            </div>
            
            {/* Campo Desde con estilo de la app */}
            <div className="flex flex-col group">
              <label className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-2 block ml-1">Desde</label>
              <div 
                className="flex items-center bg-white border-2 border-gray-100 rounded-xl px-4 py-2.5 focus-within:border-red-800 focus-within:ring-4 focus-within:ring-red-50 hover:border-red-200 transition-all shadow-sm cursor-pointer"
                onClick={() => openPicker(desdeRef)}
              >
                <input 
                  ref={desdeRef}
                  type="date" 
                  className="w-full bg-transparent text-sm font-bold text-gray-700 outline-none cursor-pointer uppercase tracking-wider placeholder-transparent"
                  onClick={() => openPicker(desdeRef)}
                />
                <Calendar size={18} className="text-gray-300 group-hover:text-red-800 group-focus-within:text-red-800 transition-colors cursor-pointer" onClick={() => openPicker(desdeRef)} />
              </div>
            </div>

            {/* Campo Hasta con estilo de la app */}
            <div className="flex flex-col group">
              <label className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-2 block ml-1">Hasta</label>
              <div 
                className="flex items-center bg-white border-2 border-gray-100 rounded-xl px-4 py-2.5 focus-within:border-red-800 focus-within:ring-4 focus-within:ring-red-50 hover:border-red-200 transition-all shadow-sm cursor-pointer"
                onClick={() => openPicker(hastaRef)}
              >
                <input 
                  ref={hastaRef}
                  type="date" 
                  className="w-full bg-transparent text-sm font-bold text-gray-700 outline-none cursor-pointer uppercase tracking-wider placeholder-transparent"
                  onClick={() => openPicker(hastaRef)}
                />
                <Calendar size={18} className="text-gray-300 group-hover:text-red-800 group-focus-within:text-red-800 transition-colors cursor-pointer" onClick={() => openPicker(hastaRef)} />
              </div>
            </div>
          </div>

          {/* Botonera */}
          <div className="flex justify-end space-x-3 pt-6">
            <button 
              onClick={onClose}
              className="px-8 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-400 border border-gray-200 rounded-lg font-black text-[11px] uppercase tracking-widest transition-all"
            >
              Cancelar
            </button>
            <button 
              onClick={() => onAdd({})}
              style={{ backgroundColor: COLORS.ucmMaroon }}
              className="px-8 py-2.5 text-white rounded-lg font-black text-[11px] uppercase tracking-widest shadow-md hover:brightness-110 active:scale-95 transition-all"
            >
              Añadir
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewEntityContactModal;
