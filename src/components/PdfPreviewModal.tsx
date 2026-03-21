
import React from 'react';
import { X, Download, FileText } from 'lucide-react';
import { COLORS } from '../../constants';

interface PdfPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

const PdfPreviewModal: React.FC<PdfPreviewModalProps> = ({ isOpen, onClose, title }) => {
  if (!isOpen) return null;

  // URL de un PDF de prueba público
  const pdfUrl = "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-md animate-fadeIn p-4 md:p-10">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl h-full overflow-hidden flex flex-col animate-scaleIn border border-gray-100">
        
        {/* Header del Visor */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/80">
          <div className="flex items-center space-x-4">
             <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-red-800 shadow-sm">
                <FileText size={24} />
             </div>
             <div>
                <h3 className="text-sm font-black text-gray-800 uppercase tracking-tight line-clamp-1">{title}</h3>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mt-0.5">Visor de Documentación Oficial</p>
             </div>
          </div>
          <div className="flex items-center space-x-3">
             <button 
                className="p-2.5 text-gray-400 hover:text-red-800 hover:bg-white rounded-xl transition-all shadow-sm border border-transparent hover:border-gray-200" 
                title="Descargar Documento"
                onClick={() => window.open(pdfUrl, '_blank')}
             >
                <Download size={20} />
             </button>
             <div className="w-px h-8 bg-gray-200 mx-2"></div>
             <button 
                onClick={onClose} 
                className="p-2.5 text-gray-400 hover:text-red-800 hover:bg-white rounded-xl transition-all shadow-sm border border-transparent hover:border-gray-200"
                title="Cerrar visor"
             >
                <X size={24} />
             </button>
          </div>
        </div>

        {/* Contenido del PDF */}
        <div className="flex-1 bg-[#525659] relative">
          <iframe 
            src={`${pdfUrl}#toolbar=0&navpanes=0&scrollbar=0`}
            className="w-full h-full border-none"
            title="Vista previa del documento"
          />
          
          {/* Overlay sutil para indicar que es una vista previa */}
          <div className="absolute top-4 right-4 bg-black/20 backdrop-blur-sm px-3 py-1 rounded-full pointer-events-none">
            <span className="text-[9px] font-bold text-white uppercase tracking-widest">Modo Lectura</span>
          </div>
        </div>

        {/* Footer del Visor */}
        <div className="p-4 border-t border-gray-100 bg-white flex items-center justify-between">
           <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest ml-4">
             Archivo almacenado en el repositorio central UCM
           </p>
           <button 
             onClick={onClose}
             className="px-8 py-2.5 bg-gray-100 border border-gray-200 rounded-xl font-bold text-gray-500 hover:bg-gray-200 transition-all text-xs uppercase tracking-widest"
           >
             Cerrar Visor
           </button>
        </div>
      </div>
    </div>
  );
};

export default PdfPreviewModal;
