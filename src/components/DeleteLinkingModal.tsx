
import React from 'react';
import { X, AlertCircle, Link2 } from 'lucide-react';
import { COLORS } from '../../constants';
//import { COLORS } from '../constants';

interface DeleteLinkingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  linkingData: {
    idConvenio: string;
    descripcion: string;
    convenioId: string;
  } | null;
}

const DeleteLinkingModal: React.FC<DeleteLinkingModalProps> = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  linkingData 
}) => {
  if (!isOpen || !linkingData) return null;

  return (
    <div className="fixed inset-0 z-[310] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fadeIn p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-scaleIn border border-gray-100 relative">
        
        {/* Cabecera con Icono de Advertencia */}
        <div className="pt-10 pb-4 flex flex-col items-center">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4">
            <AlertCircle size={32} className="text-red-800" />
          </div>
          <h2 className="text-xl font-black text-gray-800 uppercase tracking-tight text-center px-6 leading-tight">
            ¿Desea borrar la Vinculación?
          </h2>
        </div>

        {/* Contenido con Detalles de la Vinculación */}
        <div className="px-8 py-4 space-y-4">
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
            <div className="mb-3">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Convenio Vinculado</span>
              <div className="flex items-start space-x-2">
                <Link2 size={14} className="text-red-800 mt-0.5 shrink-0" />
                <p className="text-sm font-bold text-gray-700 leading-tight italic">
                  "{linkingData.descripcion}"
                </p>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">ID Vinculado</span>
                <p className="text-xs font-mono font-bold text-red-800 bg-white p-1 rounded border border-red-100 w-fit">
                  {linkingData.idConvenio}
                </p>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Id Convenio Base</span>
                <p className="text-xs font-black text-gray-500">
                  #{linkingData.convenioId}
                </p>
              </div>
            </div>
          </div>
          <p className="text-[11px] text-gray-400 font-medium text-center px-4 leading-relaxed">
            Esta acción desvinculará este convenio del registro actual. No se borrará el convenio de destino, solo la relación entre ambos.
          </p>
        </div>

        {/* Acciones */}
        <div className="p-8 flex items-center space-x-3">
          <button 
            onClick={onClose} 
            className="flex-1 px-6 py-3 bg-gray-50 border border-gray-200 rounded-xl font-black text-gray-500 hover:bg-gray-100 transition-all text-[11px] uppercase tracking-widest"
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

        {/* Botón cerrar esquina */}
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

export default DeleteLinkingModal;
