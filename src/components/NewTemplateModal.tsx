
import React, { useState, useRef, useEffect } from 'react';
import { X, ChevronDown, UploadCloud, Trash2 } from 'lucide-react';
import { TIPOS_CONVENIO, COLORS } from '../../constants';
/*import { COLORS, TIPOS_CONVENIO } from '../constants';*/

interface NewTemplateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (template: any) => void;
  initialData?: any;
}

const AMBITO_OPTIONS = ["Todos", "Intranet", "Extranet"];

const NewTemplateModal: React.FC<NewTemplateModalProps> = ({ isOpen, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState({
    ambito: '',
    tipo: '',
    descripcion: ''
  });
  
  const [files, setFiles] = useState<{name: string, size: string}[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          ambito: initialData.ambito || '',
          tipo: initialData.tipo || '',
          descripcion: initialData.descripcion || ''
        });
        // Si editamos, simulamos que ya tiene un archivo
        setFiles([{ name: 'plantilla_actual.docx', size: '45 KB' }]);
      } else {
        setFormData({ ambito: '', tipo: '', descripcion: '' });
        setFiles([]);
      }
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (selectedFiles && selectedFiles.length > 0) {
      const newFiles = Array.from(selectedFiles).map((file: File) => ({
        name: file.name,
        size: (file.size / 1024).toFixed(1) + ' KB'
      }));
      setFiles(newFiles); // Para plantillas solemos tener un solo archivo principal
    }
  };

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    if (!formData.ambito || !formData.tipo || !formData.descripcion) {
      alert("Por favor, rellene todos los campos obligatorios.");
      return;
    }
    onSave({
      ...formData,
      id: initialData?.id,
      fecha: initialData?.fecha || new Date().toLocaleDateString('es-ES'),
      hasDoc: files.length > 0
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[400] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fadeIn p-4">
      <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-5xl overflow-hidden animate-scaleIn relative border border-gray-100 p-10">
        
        <button onClick={onClose} className="absolute top-8 right-8 text-gray-400 hover:text-gray-600 transition-colors z-10">
          <X size={28} />
        </button>

        <h2 className="text-2xl font-black text-gray-800 mb-10 uppercase tracking-tight">
          {initialData ? 'Editar Plantilla' : 'Nueva Plantilla'}
        </h2>

        <div className="space-y-8">
          {/* Fila 1: Ámbito y Tipo Convenio */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Ámbito</label>
              <div className="relative border border-gray-200 bg-white rounded-xl px-4 py-2 focus-within:border-red-800 transition-all shadow-sm">
                <select 
                  value={formData.ambito}
                  onChange={(e) => setFormData({...formData, ambito: e.target.value})}
                  className="w-full bg-transparent appearance-none focus:outline-none text-sm text-gray-600 font-medium py-1"
                >
                  <option value="">Seleccione ámbito...</option>
                  {AMBITO_OPTIONS.map((opt, i) => <option key={i} value={opt}>{opt}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-3.5 text-gray-300 pointer-events-none" size={16} />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Tipo Convenio</label>
              <div className="relative border border-gray-200 bg-white rounded-xl px-4 py-2 focus-within:border-red-800 transition-all shadow-sm">
                <select 
                  value={formData.tipo}
                  onChange={(e) => setFormData({...formData, tipo: e.target.value})}
                  className="w-full bg-transparent appearance-none focus:outline-none text-sm text-gray-600 font-medium py-1"
                >
                  <option value="">Seleccione tipo...</option>
                  {TIPOS_CONVENIO.map((opt, i) => <option key={i} value={opt}>{opt}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-3.5 text-gray-300 pointer-events-none" size={16} />
              </div>
            </div>
          </div>

          {/* Fila 2: Descripción */}
          <div className="flex flex-col">
            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Descripción</label>
            <input 
              type="text"
              value={formData.descripcion}
              onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
              className="w-full border border-gray-200 bg-white rounded-xl p-3.5 focus:outline-none focus:border-red-800 transition-all text-sm font-medium text-gray-600 shadow-sm"
              placeholder="Ingrese el nombre descriptivo de la plantilla..."
            />
          </div>

          {/* Fila 3: Arrastre y Suelte */}
          <div className="flex flex-col md:flex-row gap-8 items-start pt-4">
            <div className="flex-1 w-full">
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                onChange={handleFileChange} 
                accept=".docx,.pdf"
              />
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-100 rounded-[2rem] p-10 flex items-center space-x-6 cursor-pointer hover:bg-gray-50 transition-all group"
              >
                <div className="p-4 bg-red-50 rounded-full group-hover:scale-110 transition-transform">
                  <UploadCloud size={40} className="text-red-800" />
                </div>
                <div className="text-left">
                  <p className="text-base font-bold text-gray-700">Arrastre y suelte o <span className="text-red-800 underline">Buscar</span></p>
                  <p className="text-[11px] text-gray-400 font-black uppercase tracking-widest mt-1">Formatos permitidos: docx, pdf</p>
                </div>
              </div>
            </div>
            
            <div className="flex-1 w-full space-y-4">
              {files.map((file, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 border border-green-500 bg-white rounded-2xl shadow-sm animate-fadeIn">
                  <div className="flex flex-col truncate mr-2">
                    <span className="text-xs font-mono font-black text-gray-600 truncate">{file.name}</span>
                    <span className="text-[10px] text-gray-400 font-bold">{file.size}</span>
                  </div>
                  <button 
                    onClick={() => removeFile(idx)}
                    className="p-2 text-red-300 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
              {files.length === 0 && (
                <div className="h-28 flex items-center justify-center border border-gray-100 border-dashed rounded-[2rem] text-[11px] text-gray-300 uppercase tracking-widest font-black">
                  Ningún archivo seleccionado
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Botonera */}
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

export default NewTemplateModal;
