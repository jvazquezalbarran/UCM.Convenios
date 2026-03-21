
import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { COLORS } from '../../constants';
//import { COLORS } from '../constants';

interface MasterDataDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  initialData?: any;
  tableName: string;
}

const MasterDataDetailModal: React.FC<MasterDataDetailModalProps> = ({ 
  isOpen, 
  onClose, 
  onSave, 
  initialData,
  tableName
}) => {
  const [descripcion, setDescripcion] = useState('');

  useEffect(() => {
    if (isOpen) {
      setDescripcion(initialData ? initialData.descripcion : '');
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!descripcion.trim()) return;
    onSave({ descripcion });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[400] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fadeIn p-4">
      <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-2xl overflow-hidden animate-scaleIn relative border border-gray-100 p-10">
        
        <button onClick={onClose} className="absolute top-8 right-8 text-gray-400 hover:text-gray-600 transition-colors z-10">
          <X size={28} />
        </button>

        <h2 className="text-2xl font-black text-gray-800 mb-10 uppercase tracking-tight">
          {initialData ? 'Editar' : 'Añadir'} {tableName.slice(0, -1)}
        </h2>

        <div className="space-y-8">
          <div className="flex flex-col">
            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Descripción / Valor</label>
            <input 
              autoFocus
              type="text"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              className="w-full border border-gray-200 bg-white rounded-xl p-3.5 focus:outline-none focus:border-red-800 transition-all text-sm font-medium text-gray-600 shadow-sm"
              placeholder={`Ingrese el nuevo valor para ${tableName}...`}
            />
          </div>
        </div>

        <div className="flex justify-end space-x-4 mt-12 pt-8 border-t border-gray-50">
          <button 
            onClick={onClose}
            className="px-10 py-3.5 bg-gray-100 border border-gray-200 rounded-xl font-black text-gray-500 hover:bg-gray-200 transition-all text-[12px] uppercase tracking-widest"
          >
            Cancelar
          </button>
          <button 
            onClick={handleSave}
            style={{ backgroundColor: COLORS.ucmMaroon }}
            className="px-12 py-3.5 text-white rounded-xl font-black shadow-lg hover:brightness-110 active:scale-95 transition-all text-[12px] uppercase tracking-widest"
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
};

export default MasterDataDetailModal;
