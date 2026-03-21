
import React, { useRef, useState, useEffect } from 'react';
import { X, Calendar } from 'lucide-react';
import { COLORS } from '../../constants';
//import { COLORS } from '../constants';

interface NewBankAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (account: any) => void;
  entityData: {
    id: string | number;
    descripcion: string;
  };
}

const NewBankAccountModal: React.FC<NewBankAccountModalProps> = ({ isOpen, onClose, onAdd, entityData }) => {
  const [formData, setFormData] = useState({
    descripcion: '',
    iban: '',
    fechaInicio: '',
    fechaFin: ''
  });

  const inicioRef = useRef<HTMLInputElement>(null);
  const finRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setFormData({
        descripcion: '',
        iban: '',
        fechaInicio: '',
        fechaFin: ''
      });
    }
  }, [isOpen]);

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

  const handleAdd = () => {
    onAdd({
      ...formData,
      numero: formData.iban,
      desc: formData.descripcion,
      inicio: formData.fechaInicio ? formData.fechaInicio.split('-').reverse().join('/') : '--'
    });
    onClose();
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

        <h2 className="text-xl font-bold text-gray-800 mb-8">Nueva Cuenta Bancaria</h2>

        <div className="space-y-6">
          {/* Fila 1: Id Entidad y Descripción (Contexto Bloqueado) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-3">
              <label className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-2 block ml-1">Id Entidad</label>
              <div className="bg-gray-100 border border-gray-100 rounded-lg p-3 text-sm font-bold text-gray-400 shadow-inner">
                {entityData.id}
              </div>
            </div>
            <div className="md:col-span-9">
              <label className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-2 block ml-1">Descripción</label>
              <div className="bg-gray-100 border border-gray-100 rounded-lg p-3 text-sm font-bold text-gray-400 shadow-inner truncate">
                {entityData.descripcion || 'Sin descripción'}
              </div>
            </div>
          </div>

          {/* Fila 2: Descripción (Input) */}
          <div>
            <label className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-2 block ml-1">Descripción</label>
            <input 
              type="text" 
              value={formData.descripcion}
              onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
              className="w-full bg-white border border-gray-200 rounded-lg p-3 text-sm text-gray-500 focus:border-red-800 outline-none transition-all shadow-sm"
              placeholder="Ej. Cuenta Principal Proyectos..."
            />
          </div>

          {/* Fila 3: IBAN (Sustituye Banco, Sucursal, DC, Cuenta) */}
          <div>
            <label className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-2 block ml-1">IBAN</label>
            <input 
              type="text" 
              value={formData.iban}
              onChange={(e) => setFormData({...formData, iban: e.target.value})}
              className="w-full bg-white border border-gray-200 rounded-lg p-3 text-sm text-gray-500 focus:border-red-800 outline-none transition-all shadow-sm font-mono"
              placeholder="ES00 0000 0000 0000 0000 0000"
            />
          </div>

          {/* Fila 4: Fechas Inicio y Fin */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-2">
            <div className="flex flex-col group">
              <label className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-2 block ml-1">Fecha de Inicio</label>
              <div 
                className="flex items-center bg-white border-2 border-gray-100 rounded-xl px-4 py-2.5 focus-within:border-red-800 focus-within:ring-4 focus-within:ring-red-50 hover:border-red-200 transition-all shadow-sm cursor-pointer"
                onClick={() => openPicker(inicioRef)}
              >
                <input 
                  ref={inicioRef}
                  type="date" 
                  value={formData.fechaInicio}
                  onChange={(e) => setFormData({...formData, fechaInicio: e.target.value})}
                  className="w-full bg-transparent text-sm font-bold text-gray-700 outline-none cursor-pointer uppercase tracking-wider placeholder-transparent"
                  onClick={() => openPicker(inicioRef)}
                />
                <Calendar size={18} className="text-gray-300 group-hover:text-red-800 group-focus-within:text-red-800 transition-colors pointer-events-none" onClick={() => openPicker(inicioRef)} />
              </div>
            </div>

            <div className="flex flex-col group">
              <label className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-2 block ml-1">Fecha de Fin</label>
              <div 
                className="flex items-center bg-white border-2 border-gray-100 rounded-xl px-4 py-2.5 focus-within:border-red-800 focus-within:ring-4 focus-within:ring-red-50 hover:border-red-200 transition-all shadow-sm cursor-pointer"
                onClick={() => openPicker(finRef)}
              >
                <input 
                  ref={finRef}
                  type="date" 
                  value={formData.fechaFin}
                  onChange={(e) => setFormData({...formData, fechaFin: e.target.value})}
                  className="w-full bg-transparent text-sm font-bold text-gray-700 outline-none cursor-pointer uppercase tracking-wider placeholder-transparent"
                  onClick={() => openPicker(finRef)}
                />
                <Calendar size={18} className="text-gray-300 group-hover:text-red-800 group-focus-within:text-red-800 transition-colors pointer-events-none" onClick={() => openPicker(finRef)} />
              </div>
            </div>
          </div>

          {/* Botonera */}
          <div className="flex justify-end space-x-3 pt-12">
            <button 
              onClick={onClose}
              className="px-8 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-400 border border-gray-200 rounded-lg font-black text-[11px] uppercase tracking-widest transition-all"
            >
              Cancelar
            </button>
            <button 
              onClick={handleAdd}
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

export default NewBankAccountModal;
