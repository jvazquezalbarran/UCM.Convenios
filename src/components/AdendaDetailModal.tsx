
import React, { useState, useRef, useEffect } from 'react';
import { X, Calendar, ChevronDown, UploadCloud, Trash2 } from 'lucide-react';
import { COLORS } from '../../constants';

interface AdendaDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  convenioInfo: {
    id: string;
    objeto: string;
    entidad: string;
  };
  initialData?: any;
}

const AdendaDetailModal: React.FC<AdendaDetailModalProps> = ({ 
  isOpen, 
  onClose, 
  onSave,
  convenioInfo,
  initialData
}) => {
  const [formData, setFormData] = useState({
    id: '',
    objeto: '',
    tipo: '',
    fechaFirma: '',
  });
  
  const [files, setFiles] = useState<{name: string, size: string}[]>([]);
  const dateInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        // Mapear texto a ID para el select si es necesario
        const tipoId = initialData.tipo === 'Modificación' ? '1' : 
                       initialData.tipo === 'Vigencia' ? '2' : '';
        
        // Formatear fecha de DD/MM/YYYY a YYYY-MM-DD
        let formattedDate = '';
        if (initialData.fecha && initialData.fecha.includes('/')) {
          const parts = initialData.fecha.split('/');
          formattedDate = `${parts[2]}-${parts[1]}-${parts[0]}`;
        }

        setFormData({
          id: initialData.id || '',
          objeto: initialData.objeto || '',
          tipo: tipoId,
          fechaFirma: formattedDate || initialData.fechaFirma || '',
        });
        
        if (initialData.hasDoc) {
          setFiles([{ name: 'documento_adenda.pdf', size: '1.5 MB' }]);
        } else {
          setFiles([]);
        }
      } else {
        setFormData({
          id: '',
          objeto: '',
          tipo: '',
          fechaFirma: '',
        });
        setFiles([]);
      }
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave({
      ...formData,
      hasDoc: files.length > 0
    });
    onClose();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (selectedFiles && selectedFiles.length > 0) {
      const newFiles = Array.from(selectedFiles).map((file: File) => ({
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(1) + ' MB'
      }));
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const openPicker = () => {
    if (dateInputRef.current?.showPicker) {
      try { dateInputRef.current.showPicker(); } catch (e) { dateInputRef.current.focus(); }
    } else { dateInputRef.current?.focus(); }
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fadeIn p-4">
      <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-6xl overflow-hidden animate-scaleIn relative border border-gray-100">
        
        {/* Botón cerrar */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-800 hover:text-gray-600 transition-colors z-10"
        >
          <X size={24} />
        </button>

        <div className="p-10 space-y-8">
          <h2 className="text-2xl font-black text-gray-800 tracking-tight">
            {initialData ? 'Editar Adenda' : 'Nueva Adenda'}
          </h2>

          {/* Fila de Contexto (Solo Lectura) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-2">
              <label className="text-[11px] font-bold text-gray-500 mb-2 block ml-1 uppercase tracking-widest">Id Convenio</label>
              <div className="bg-[#dcdcdc] p-3 rounded-xl text-gray-800 font-bold text-sm border border-transparent">
                {convenioInfo.id}
              </div>
            </div>
            <div className="md:col-span-4">
              <label className="text-[11px] font-bold text-gray-500 mb-2 block ml-1 uppercase tracking-widest">Objeto</label>
              <div className="bg-[#dcdcdc] p-3 rounded-xl text-gray-800 font-bold text-sm border border-transparent truncate">
                {convenioInfo.objeto}
              </div>
            </div>
            <div className="md:col-span-6">
              <label className="text-[11px] font-bold text-gray-500 mb-2 block ml-1 uppercase tracking-widest">Entidad</label>
              <div className="bg-[#dcdcdc] p-3 rounded-xl text-gray-800 font-bold text-sm border border-transparent truncate">
                {convenioInfo.entidad}
              </div>
            </div>
          </div>

          {/* Campo Objeto */}
          <div>
            <label className="text-[11px] font-bold text-gray-500 mb-2 block ml-1 uppercase tracking-widest">Objeto</label>
            <textarea 
              rows={4}
              value={formData.objeto}
              onChange={(e) => setFormData({...formData, objeto: e.target.value})}
              className="w-full border border-gray-200 bg-white rounded-2xl p-4 focus:outline-none focus:border-red-800 transition-all text-sm font-medium text-gray-700 resize-none shadow-sm"
              placeholder="Describa el objeto de la adenda..."
            ></textarea>
          </div>

          {/* Tipo y Fecha Firma */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="flex flex-col">
              <label className="text-[11px] font-bold text-gray-500 mb-2 ml-1 uppercase tracking-widest">Tipo</label>
              <div className="relative border border-gray-200 bg-white rounded-xl px-4 py-2 focus-within:border-red-800 transition-all shadow-sm">
                <select 
                  value={formData.tipo}
                  onChange={(e) => setFormData({...formData, tipo: e.target.value})}
                  className="w-full bg-transparent appearance-none focus:outline-none text-sm text-gray-600 font-medium py-1"
                >
                  <option value="">Seleccione...</option>
                  <option value="1">Modificación</option>
                  <option value="2">Vigencia</option>
                </select>
                <ChevronDown className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" size={16} />
              </div>
            </div>

            <div className="flex flex-col group">
              <label className="text-[11px] font-bold text-gray-500 mb-2 ml-1 uppercase tracking-widest">Fecha Firma</label>
              <div 
                className="flex items-center bg-white border-2 border-gray-100 rounded-xl px-4 py-2.5 focus-within:border-red-800 focus-within:ring-4 focus-within:ring-red-50 hover:border-red-200 transition-all shadow-sm cursor-pointer"
                onClick={openPicker}
              >
                <input 
                  ref={dateInputRef}
                  type="date" 
                  value={formData.fechaFirma}
                  onChange={(e) => setFormData({...formData, fechaFirma: e.target.value})}
                  className="w-full bg-transparent text-sm font-bold text-gray-700 outline-none cursor-pointer uppercase tracking-wider placeholder-transparent"
                  onClick={openPicker}
                />
                <Calendar 
                  size={18} 
                  className="text-gray-300 group-hover:text-red-800 group-focus-within:text-red-800 transition-colors cursor-pointer"
                  onClick={openPicker}
                />
              </div>
            </div>
          </div>

          {/* Sección de Adjuntos */}
          <div className="flex flex-col md:flex-row gap-8 items-start pt-4">
            <div className="flex-1 w-full">
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                multiple
                onChange={handleFileChange} 
              />
              <div 
                onClick={triggerFileSelect}
                className="border-2 border-dashed border-gray-100 rounded-[2rem] p-8 flex items-center space-x-6 cursor-pointer hover:bg-gray-50 transition-all group"
              >
                <div className="p-4 bg-red-50 rounded-full group-hover:scale-110 transition-transform">
                  <UploadCloud size={32} className="text-red-800" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-gray-800">Arrastre y suelte o <span className="text-red-800 underline">Buscar</span></p>
                  <p className="text-[11px] text-gray-400 font-black uppercase tracking-widest mt-1">Formatos permitidos: docx, pdf</p>
                </div>
              </div>
            </div>
            
            <div className="flex-1 w-full space-y-3">
              {files.map((file, idx) => (
                <div key={idx} className="flex items-center justify-between p-3.5 border border-green-500 bg-white rounded-xl shadow-sm">
                  <span className="text-xs font-mono font-bold text-gray-600 truncate mr-2">{file.name}</span>
                  <div className="flex items-center space-x-3">
                    <span className="text-[10px] text-gray-300 font-bold">{file.size}</span>
                    <button 
                      onClick={() => removeFile(idx)}
                      className="text-red-300 hover:text-red-600 transition-colors p-1"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
              {files.length === 0 && (
                <div className="h-14 flex items-center justify-center border border-gray-100 border-dashed rounded-2xl text-[10px] text-gray-300 uppercase tracking-widest font-black">
                  Sin archivos adjuntos
                </div>
              )}
            </div>
          </div>

          {/* Botones de acción */}
          <div className="flex justify-end space-x-4 pt-10 border-t border-gray-50">
            <button 
              onClick={onClose}
              className="px-10 py-3 bg-gray-100 border border-gray-200 rounded-xl font-black text-gray-500 hover:bg-gray-200 transition-all text-[12px] uppercase tracking-widest"
            >
              Cancelar
            </button>
            <button 
              onClick={handleSave}
              style={{ backgroundColor: COLORS.ucmMaroon }}
              className="px-12 py-3 text-white rounded-xl font-black shadow-lg hover:brightness-110 active:scale-95 transition-all text-[12px] uppercase tracking-widest"
            >
              Guardar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdendaDetailModal;
