
import React from 'react';
import { X, AlertCircle } from 'lucide-react';
import { COLORS } from '../../constants';
//import { COLORS } from '../constants';

interface DeleteExternalEntityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  entityData: {
    contacto: string;
    convenioId: string;
  } | null;
}

const DeleteExternalEntityModal: React.FC<DeleteExternalEntityModalProps> = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  entityData 
}) => {
  if (!isOpen || !entityData) return null;

  return (
    <div className="fixed inset-0 z-[260] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fadeIn p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-scaleIn border border-gray-100 relative">
        <div className="pt-12 pb-6 flex flex-col items-center">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4">
            <AlertCircle size={36} className="text-red-800" />
          </div>
          <h2 className="text-xl font-black text-gray-800 uppercase tracking-tight text-center px-10 leading-tight">
            ¿Desea borrar la Entidad?
          </h2>
        </div>

        <div className="px-10 py-4 space-y-4">
          <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 shadow-inner">
            <div className="mb-4">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">Descripción / Entidad</span>
              <p className="text-sm font-black text-gray-700 leading-snug italic">
                "{entityData.contacto}"
              </p>
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">Id Convenio</span>
              <p className="text-xs font-mono font-black text-red-800 bg-red-50/50 p-1 rounded w-fit">
                {entityData.convenioId}
              </p>
            </div>
          </div>
          <p className="text-[11px] text-gray-400 font-medium text-center px-4 leading-relaxed">
            Esta acción eliminará el contacto externo de este convenio permanentemente. No se puede deshacer.
          </p>
        </div>

        <div className="p-10 flex items-center space-x-3">
          <button onClick={onClose} className="flex-1 px-6 py-3.5 bg-gray-50 border border-gray-200 rounded-xl font-black text-gray-400 hover:bg-gray-100 transition-all text-[11px] uppercase tracking-widest">
            Cancelar
          </button>
          <button 
            onClick={onConfirm}
            style={{ backgroundColor: COLORS.ucmMaroon }}
            className="flex-1 px-6 py-3.5 text-white rounded-xl font-black shadow-lg hover:brightness-110 active:scale-95 transition-all text-[11px] uppercase tracking-widest"
          >
            Borrar
          </button>
        </div>

        <button onClick={onClose} className="absolute top-6 right-6 text-gray-300 hover:text-gray-500 transition-colors">
          <X size={20} />
        </button>
      </div>
    </div>
  );
};

export default DeleteExternalEntityModal;
