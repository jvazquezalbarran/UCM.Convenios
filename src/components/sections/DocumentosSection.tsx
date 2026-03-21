
import React, { useState } from 'react';
import { Save, Eye, ChevronLeft, ChevronRight, ArrowLeft, Check } from 'lucide-react';
/*import { COLORS } from '../../constants';*/
import PdfPreviewModal from '../PdfPreviewModal';
import { COLORS } from '../../../constants';

interface DocumentosSectionProps {
  onBackToResumen?: () => void;
}

const ContextField = ({ label, value, flex }: { label: string, value: string, flex?: string }) => (
  <div className={`flex flex-col ${flex || ''}`}>
    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1 ml-1">{label}</span>
    <div className="bg-gray-200 p-2.5 rounded-lg border border-transparent text-sm font-semibold text-gray-800">{value}</div>
  </div>
);

const CustomCheckbox = ({ checked, onChange }: { checked?: boolean, onChange?: () => void }) => (
  <div 
    onClick={onChange}
    className={`w-5 h-5 rounded-md border-2 transition-all cursor-pointer flex items-center justify-center ${
      checked 
        ? 'bg-[#9d2235] border-[#9d2235] shadow-sm shadow-red-100' 
        : 'bg-white border-gray-300 hover:border-[#9d2235]'
    }`}
  >
    {checked && <Check size={14} className="text-white" strokeWidth={4} />}
  </div>
);

const DocumentosSection: React.FC<DocumentosSectionProps> = ({ onBackToResumen }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [selectedDocs, setSelectedDocs] = useState<number[]>([]);
  const [isPdfPreviewOpen, setIsPdfPreviewOpen] = useState(false);
  const [selectedPdfTitle, setSelectedPdfTitle] = useState('');

  const documentos = [
    { id: 0, desc: 'CONVENIO DEFINITIVO DE PRACTICAS DE BIBLIOTECONOMÍA', estado: 'Definitivo' },
    { id: 1, desc: 'NRI DE ANTONIO CARPALLO CON ORIGINAL DE CONVENIO Y ANEXO', estado: 'Definitivo' },
    { id: 2, desc: 'Anexo del alumno Manuel Vállez Rodríguez', estado: 'Definitivo' },
    { id: 3, desc: 'ANEXO TITULACION DE LA DIPLOMATURA EN BIBLIOTECONOMIA Y DOCUMENTACIÓN', estado: 'Definitivo' },
  ];

  const pdfUrl = "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";

  const toggleSelect = (id: number) => {
    setSelectedDocs(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleSelectAll = () => {
    if (selectedDocs.length === documentos.length) {
      setSelectedDocs([]);
    } else {
      setSelectedDocs(documentos.map(d => d.id));
    }
  };

  const handleViewPdf = (desc: string) => {
    setSelectedPdfTitle(desc);
    setIsPdfPreviewOpen(true);
  };

  const handleDownload = () => {
    window.open(pdfUrl, '_blank');
  };

  const totalItems = documentos.length;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = documentos.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fadeIn bg-white min-h-screen">
      <div className="border-b-2 border-gray-100 pb-4"><h2 className="text-xl font-bold text-gray-800">Resumen Expediente - Documentos Asociados al convenio</h2></div>

      <div className="bg-white p-4 rounded-2xl flex gap-6 items-end mb-4 border border-gray-100 shadow-sm">
        <ContextField label="Id Convenio" value="26928" flex="w-32" />
        <ContextField label="Objeto" value="Prácticas curriculares no remuneradas" flex="flex-1" />
        <ContextField label="Entidad" value="Comisión Nacional de los Mercados y la Competencia" flex="flex-[1.5]" />
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden mt-8">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-50">
              <th className="p-4 w-12 text-center">
                <div className="flex justify-center">
                  <CustomCheckbox 
                    checked={selectedDocs.length === documentos.length && documentos.length > 0} 
                    onChange={handleSelectAll} 
                  />
                </div>
              </th>
              <th className="p-4 text-[10px] font-bold text-gray-800 uppercase tracking-widest">Descripción</th>
              <th className="p-4 text-[10px] font-bold text-gray-800 uppercase tracking-widest w-32">Estado</th>
              <th className="p-4 text-center w-32">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {currentItems.map((doc) => (
              <tr key={doc.id} className={`hover:bg-gray-50/50 transition-colors group ${selectedDocs.includes(doc.id) ? 'bg-red-50/10' : ''}`}>
                <td className="p-4 text-center">
                  <div className="flex justify-center">
                    <CustomCheckbox checked={selectedDocs.includes(doc.id)} onChange={() => toggleSelect(doc.id)} />
                  </div>
                </td>
                <td className="p-4 text-[13px] text-gray-700 font-medium">{doc.desc}</td>
                <td className="p-4 text-[13px] text-gray-600">{doc.estado}</td>
                <td className="p-4">
                  <div className="flex items-center justify-center space-x-6 text-gray-400">
                    <button 
                      onClick={() => handleViewPdf(doc.desc)}
                      className="hover:text-blue-600 transition-colors p-1" 
                      title="Ver documento"
                    >
                      <Eye size={18} />
                    </button>
                    <button 
                      onClick={handleDownload}
                      className="hover:text-red-800 transition-colors p-1" 
                      title="Descargar"
                    >
                      <Save size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="p-6 flex justify-center border-t border-gray-50">
          <button 
            disabled={selectedDocs.length === 0}
            onClick={() => {
              alert(`Preparando descarga de ${selectedDocs.length} documentos...`);
              handleDownload();
            }}
            className={`flex items-center space-x-2 px-6 py-2.5 rounded-lg text-white font-bold shadow-md transition-all text-[11px] uppercase tracking-widest ${
              selectedDocs.length === 0 ? 'bg-gray-300 cursor-not-allowed opacity-60' : 'hover:brightness-110 active:scale-95'
            }`} 
            style={{ backgroundColor: selectedDocs.length > 0 ? COLORS.ucmMaroon : undefined }}
          >
            <span>DESCARGAR TODOS</span>
            <Save size={16} />
          </button>
        </div>

        <div className="p-4 bg-gray-50/30 border-t border-gray-50 flex items-center justify-end text-[11px] text-gray-500 font-bold uppercase tracking-tight space-x-12">
          <div className="flex items-center space-x-3">
            <span>Filas por página:</span>
            <select 
              value={itemsPerPage} 
              onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }}
              className="bg-transparent border-b border-gray-300 pb-0.5 outline-none cursor-pointer focus:border-red-800 text-gray-700 font-bold"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </div>
          <span>{indexOfFirstItem + 1}-{Math.min(indexOfLastItem, totalItems)} de {totalItems}</span>
          <div className="flex items-center space-x-6">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} 
              disabled={currentPage === 1} 
              className={`${currentPage === 1 ? 'text-gray-300 cursor-default' : 'text-gray-600 hover:text-red-800'}`}
            >
              <ChevronLeft size={16} />
            </button>
            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} 
              disabled={currentPage === totalPages || totalPages === 0} 
              className={`${currentPage === totalPages || totalPages === 0 ? 'text-gray-300 cursor-default' : 'text-gray-600 hover:text-red-800'}`}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-12 flex justify-start">
        <button 
          onClick={onBackToResumen} 
          className="flex items-center space-x-2 px-6 py-2 rounded-full text-white font-bold shadow-lg transition-all hover:scale-105 active:scale-95 text-[11px] uppercase tracking-widest" 
          style={{ backgroundColor: COLORS.ucmMaroon }}
        >
          <div className="bg-white rounded-full p-0.5">
            <ArrowLeft size={12} className="text-[#9d2235]" />
          </div>
          <span>Volver</span>
        </button>
      </div>

      <PdfPreviewModal 
        isOpen={isPdfPreviewOpen}
        onClose={() => setIsPdfPreviewOpen(false)}
        title={selectedPdfTitle}
      />
    </div>
  );
};

export default DocumentosSection;
