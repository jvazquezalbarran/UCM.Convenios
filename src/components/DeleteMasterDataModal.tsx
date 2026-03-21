
import React from 'react';
import { X, AlertCircle, FileText } from 'lucide-react';
import { COLORS } from '../../constants';
//import { COLORS } from '../constants';

interface DeleteMasterDataModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  data: {
    id: number;
    descripcion: string;
  } | null;
  tableName: string;
}

const DeleteMasterDataModal: React.FC<DeleteMasterDataModalProps> = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  data,
  tableName
}) => {
  if (!isOpen || !data) return null;

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fadeIn p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-scaleIn border border-gray-100 relative">
        
        <div className="pt-10 pb-4 flex flex-col items-center">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4">
            <AlertCircle size={32} className="text-red-800" />
          </div>
          <h2 className="text-xl font-black text-gray-800 uppercase tracking-tight text-center px-6 leading-tight">
            ¿Desea borrar este registro de {tableName}?
          </h2>
        </div>

        <div className="px-8 py-4 space-y-4">
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 shadow-inner">
            <div className="mb-3">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Valor seleccionado</span>
              <div className="flex items-start space-x-2">
                <FileText size={14} className="text-red-800 mt-0.5 shrink-0" />
                <p className="text-sm font-bold text-gray-700 leading-tight italic">
                  "{data.descripcion}"
                </p>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">ID del Sistema</span>
              <p className="text-xs font-mono font-bold text-gray-400">#{data.id}</p>
            </div>
          </div>
          <p className="text-[11px] text-gray-400 font-medium text-center px-4 leading-relaxed">
            Esta acción es irreversible y podría afectar a los registros que utilicen este valor actualmente.
          </p>
        </div>

        <div className="p-8 flex items-center space-x-3">
          <button 
            onClick={onClose} 
            className="flex-1 px-6 py-3 bg-gray-50 border border-gray-200 rounded-xl font-black text-gray-400 hover:bg-gray-100 transition-all text-[11px] uppercase tracking-widest"
          >
            Cancelar
          </button>
          <button 
            onClick={onConfirm}
            style={{ backgroundColor: COLORS.ucmMaroon }}
            className="flex-1 px-6 py-3 text-white rounded-xl font-black shadow-lg hover:brightness-110 active:scale-95 transition-all text-[11px] uppercase tracking-widest"
          >
            Borrar
          </button>
        </div>

        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-300 hover:text-gray-500 transition-colors"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
};

export default DeleteMasterDataModal;
