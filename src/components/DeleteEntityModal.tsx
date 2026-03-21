
import React from 'react';
import { X, AlertCircle, UserMinus, Home } from 'lucide-react';
import { COLORS } from '../../constants';

interface DeleteEntityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  entityData: {
    contacto: string;
    convenioId: string;
    itemType: 'Contacto' | 'Entidad';
  } | null;
}

const DeleteEntityModal: React.FC<DeleteEntityModalProps> = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  entityData 
}) => {
  if (!isOpen || !entityData) return null;

  return (
    <div className="fixed inset-0 z-[260] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fadeIn p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-scaleIn border border-gray-100 relative">
        <div className="pt-10 pb-4 flex flex-col items-center">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4">
            <AlertCircle size={32} className="text-red-800" />
          </div>
          <h2 className="text-xl font-black text-gray-800 uppercase tracking-tight text-center px-6 leading-tight">
            ¿Desea borrar el {entityData.itemType}?
          </h2>
        </div>

        <div className="px-8 py-4 space-y-4">
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
            <div className="mb-3">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">
                {entityData.itemType === 'Contacto' ? 'Nombre del Contacto' : 'Nombre de la Entidad'}
              </span>
              <div className="flex items-center space-x-2">
                {entityData.itemType === 'Contacto' ? <UserMinus size={14} className="text-red-800" /> : <Home size={14} className="text-red-800" />}
                <p className="text-sm font-bold text-gray-700 leading-tight italic">
                  "{entityData.contacto}"
                </p>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Id Convenio Asociado</span>
              <p className="text-xs font-mono font-bold text-red-800 bg-white p-1 rounded border border-red-100 w-fit">
                {entityData.convenioId}
              </p>
            </div>
          </div>
          <p className="text-[11px] text-gray-400 font-medium text-center px-4">
            Esta acción desvinculará permanentemente este {entityData.itemType.toLowerCase()} de la ficha del convenio.
          </p>
        </div>

        <div className="p-8 flex items-center space-x-3">
          <button onClick={onClose} className="flex-1 px-6 py-3 bg-gray-50 border border-gray-200 rounded-xl font-black text-gray-500 hover:bg-gray-100 transition-all text-[11px] uppercase tracking-widest">
            Cancelar
          </button>
          <button 
            onClick={onConfirm}
            style={{ backgroundColor: COLORS.ucmMaroon }}
            className="flex-1 px-6 py-3 text-white rounded-xl font-black shadow-lg hover:brightness-110 active:scale-95 transition-all text-[11px] uppercase tracking-widest"
          >
            Confirmar Borrado
          </button>
        </div>

        <button onClick={onClose} className="absolute top-4 right-4 text-gray-300 hover:text-gray-500 transition-colors">
          <X size={20} />
        </button>
      </div>
    </div>
  );
};

export default DeleteEntityModal;
