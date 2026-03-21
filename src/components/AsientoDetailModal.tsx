
import React, { useState, useRef, useMemo, useEffect } from 'react';
import { X, Calendar, ChevronDown, UploadCloud, Trash2 } from 'lucide-react';
import { COLORS } from '../../constants';

interface AsientoDetailModalProps {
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

// Mapeo de Naturaleza a IDs según la especificación del usuario
const NATURALEZA_MAPPING: Record<string, number> = {
  'Comunicación': 1,
  'Convenio': 2,
  'Addenda': 3,
  'Acuerdo Marco': 4
};

// Datos del combo Tipo (idAdjunto, desAdjunto, idNaturaleza)
const TIPO_OPTIONS = [
  { id: 1, label: 'Solicitud de Informe', naturalezaId: 1 },
  { id: 2, label: 'Conformidad al Convenio', naturalezaId: 1 },
  { id: 3, label: 'No Conformidad al Convenio', naturalezaId: 1 },
  { id: 4, label: 'Ampliación de Información', naturalezaId: 1 },
  { id: 5, label: 'Solicitud de Firma Protocolaria', naturalezaId: 1 },
  { id: 6, label: 'Denegación de Firma Protocolaria', naturalezaId: 1 },
  { id: 7, label: 'Propuesta de Convenio', naturalezaId: 1 },
  { id: 8, label: 'Borrador de Convenio', naturalezaId: 2 },
  { id: 9, label: 'Recogida de Firma Administrativa', naturalezaId: 1 },
  { id: 10, label: 'Copia de Convenio Vigente', naturalezaId: 1 },
  { id: 11, label: 'Convenio Definitivo', naturalezaId: 2 },
  { id: 12, label: 'Convenio Firmado por el Rector o Vicerrector', naturalezaId: 2 },
  { id: 13, label: 'Convenio Firmado por la Entidad Externa', naturalezaId: 2 },
  { id: 14, label: 'Original del Convenio Vigente', naturalezaId: 2 },
  { id: 15, label: 'Aceptación de Firma Protocolaria', naturalezaId: 1 },
  { id: 16, label: 'Desestimación de Convenio', naturalezaId: 1 },
  { id: 17, label: 'Remisión de Convenio Vigente', naturalezaId: 1 },
  { id: 18, label: 'Conformidad a la Addenda', naturalezaId: 1 },
  { id: 19, label: 'Copia de Addenda Vigente', naturalezaId: 1 },
  { id: 20, label: 'Addenda Definitiva', naturalezaId: 3 },
  { id: 21, label: 'Desestimación de Addenda', naturalezaId: 1 },
  { id: 22, label: 'Addenda Firmada por la Entidad Externa', naturalezaId: 3 },
  { id: 23, label: 'Addenda Firmada por el Rector o Vicerrector', naturalezaId: 3 },
  { id: 24, label: 'No Conformidad a la Addenda', naturalezaId: 1 },
  { id: 25, label: 'Propuesta de Addenda', naturalezaId: 1 },
  { id: 26, label: 'Original de Addenda vigente', naturalezaId: 3 },
  { id: 27, label: 'Remisión de Addenda Vigente', naturalezaId: 1 },
  { id: 28, label: 'Borrador de Addenda', naturalezaId: 3 },
  { id: 29, label: 'Remisión de Originales de Anexos', naturalezaId: 1 },
  { id: 30, label: 'Devolución de Anexos', naturalezaId: 1 },
  { id: 31, label: 'Denuncia de Convenio', naturalezaId: 1 },
  { id: 32, label: 'Reclamación', naturalezaId: 1 },
  { id: 33, label: 'Copia de Convenio Vigente', naturalezaId: 2 },
  { id: 34, label: 'Copia de Addenda vigente', naturalezaId: 3 },
  { id: 35, label: 'Propuesta de Anexo', naturalezaId: 1 },
  { id: 36, label: 'Devolución de Convenio', naturalezaId: 1 },
  { id: 37, label: 'Remisión de copia de Anexo', naturalezaId: 1 },
  { id: 38, label: 'Solicitud de Renovación', naturalezaId: 1 },
  { id: 39, label: 'Acto de Protocolo', naturalezaId: 1 },
  { id: 40, label: 'Nombramiento de Director de Cátedra', naturalezaId: 1 },
  { id: 41, label: 'Borrador del Acuerdo Marco', naturalezaId: 4 },
  { id: 42, label: 'Propuesta de Acuerdo Marco', naturalezaId: 4 },
  { id: 43, label: 'Copia del Acuerdo Marco vigente', naturalezaId: 4 },
  { id: 44, label: 'Acuerdo Marco Definitivo', naturalezaId: 4 },
  { id: 45, label: 'Acuerdo Marco firmado por el Rector / Vicerrector', naturalezaId: 4 },
  { id: 46, label: 'Acuerdo Marco firmado por la entidad externa.', naturalezaId: 4 },
  { id: 47, label: 'Original del Acuerdo Marco Vigente', naturalezaId: 4 },
  { id: 48, label: 'Desestimación del Acuerdo Marco', naturalezaId: 1 },
  { id: 49, label: 'No conformidad al Acuerdo Marco', naturalezaId: 1 },
  { id: 50, label: 'Conformidad al Acuerdo Marco', naturalezaId: 1 },
];

const AsientoDetailModal: React.FC<AsientoDetailModalProps> = ({ 
  isOpen, 
  onClose, 
  onSave,
  convenioInfo,
  initialData
}) => {
  const [formData, setFormData] = useState({
    estado: 'Borrador',
    naturaleza: '',
    tipo: '',
    descripcion: '',
    fechaRegistro: '',
    datosRegistro: '',
  });
  
  const [files, setFiles] = useState<{name: string, size: string}[]>([]);

  const dateInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Efecto para cargar datos iniciales si existen
  useEffect(() => {
    if (initialData && isOpen) {
      // Intentar convertir fecha DD/MM/YYYY a YYYY-MM-DD para el input date
      let formattedDate = '';
      if (initialData.fecha && initialData.fecha.includes('/')) {
        const parts = initialData.fecha.split('/');
        formattedDate = `${parts[2]}-${parts[1]}-${parts[0]}`;
      }

      setFormData({
        estado: initialData.estado || 'Borrador',
        naturaleza: initialData.naturaleza || '',
        tipo: initialData.tipo || '',
        descripcion: initialData.desc || '',
        fechaRegistro: formattedDate || initialData.fechaRegistro || '',
        datosRegistro: initialData.datosRegistro || '',
      });
      
      // Si tiene documento, simulamos que hay uno cargado para la visualización
      if (initialData.hasDoc) {
        setFiles([{ name: 'documento_asociado.pdf', size: '1.2 MB' }]);
      } else {
        setFiles([]);
      }
    } else if (isOpen) {
      // Resetear si es nuevo
      setFormData({
        estado: 'Borrador',
        naturaleza: '',
        tipo: '',
        descripcion: '',
        fechaRegistro: '',
        datosRegistro: '',
      });
      setFiles([]);
    }
  }, [initialData, isOpen]);

  // Filtrar opciones de tipo basadas en la naturaleza seleccionada
  const filteredTipoOptions = useMemo(() => {
    if (!formData.naturaleza) return [];
    const idNat = NATURALEZA_MAPPING[formData.naturaleza];
    return TIPO_OPTIONS.filter(opt => opt.naturalezaId === idNat);
  }, [formData.naturaleza]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave({
      ...formData,
      id: initialData?.id, // Mantener ID si estamos editando
      fecha: formData.fechaRegistro ? formData.fechaRegistro.split('-').reverse().join('/') : new Date().toLocaleDateString('es-ES'),
      desc: formData.descripcion,
      obs: formData.datosRegistro.length > 0,
      hasDoc: files.length > 0,
      // Guardar también los campos crudos para futuras ediciones
      datosRegistro: formData.datosRegistro
    });
    onClose();
  };

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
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

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleNaturalezaChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData({
      ...formData, 
      naturaleza: e.target.value,
      tipo: '' // Reiniciar el tipo cuando cambia la naturaleza
    });
  };

  const openPicker = () => {
    if (dateInputRef.current?.showPicker) {
      try { dateInputRef.current.showPicker(); } catch (e) { dateInputRef.current.focus(); }
    } else { dateInputRef.current?.focus(); }
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fadeIn p-4">
      <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-5xl overflow-hidden animate-scaleIn relative border border-gray-100">
        
        {/* Botón cerrar */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={24} />
        </button>

        <div className="p-10 space-y-8">
          <h2 className="text-2xl font-black text-gray-800 tracking-tight">
            {initialData ? 'Detalle Asiento' : 'Nuevo Asiento'}
          </h2>

          {/* Fila de Contexto (Lectura) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-2">
              <label className="text-[11px] font-bold text-gray-500 mb-2 block ml-1">Id Convenio</label>
              <div className="bg-gray-200/70 p-3 rounded-xl text-gray-600 font-bold text-sm border border-transparent">
                {convenioInfo.id}
              </div>
            </div>
            <div className="md:col-span-4">
              <label className="text-[11px] font-bold text-gray-500 mb-2 block ml-1">Objeto</label>
              <div className="bg-gray-200/70 p-3 rounded-xl text-gray-600 font-bold text-sm border border-transparent truncate">
                {convenioInfo.objeto}
              </div>
            </div>
            <div className="md:col-span-6">
              <label className="text-[11px] font-bold text-gray-500 mb-2 block ml-1">Entidad</label>
              <div className="bg-gray-200/70 p-3 rounded-xl text-gray-600 font-bold text-sm border border-transparent truncate">
                {convenioInfo.entidad}
              </div>
            </div>
          </div>

          {/* Selectores de Estado, Naturaleza y Tipo */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col">
              <label className="text-[11px] font-bold text-gray-500 mb-2 ml-1">Estado</label>
              <div className="relative border border-gray-200 bg-white rounded-xl px-3 py-1.5 focus-within:border-red-800 transition-all shadow-sm">
                <select 
                  value={formData.estado}
                  onChange={(e) => setFormData({...formData, estado: e.target.value})}
                  className="w-full bg-transparent appearance-none focus:outline-none text-sm text-gray-600 font-medium py-1"
                >
                  <option value="Borrador">Borrador</option>
                  <option value="Finalizado">Finalizado</option>
                </select>
                <ChevronDown className="absolute right-3 top-2.5 text-gray-400 pointer-events-none" size={16} />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="text-[11px] font-bold text-gray-500 mb-2 ml-1">Naturaleza</label>
              <div className="relative border border-gray-200 bg-white rounded-xl px-3 py-1.5 focus-within:border-red-800 transition-all shadow-sm">
                <select 
                  className="w-full bg-transparent appearance-none focus:outline-none text-sm text-gray-600 font-medium py-1"
                  value={formData.naturaleza}
                  onChange={handleNaturalezaChange}
                >
                  <option value="">Seleccione...</option>
                  <option value="Comunicación">Comunicación</option>
                  <option value="Convenio">Convenio</option>
                  <option value="Addenda">Addenda</option>
                  <option value="Acuerdo Marco">Acuerdo Marco</option>
                </select>
                <ChevronDown className="absolute right-3 top-2.5 text-gray-400 pointer-events-none" size={16} />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="text-[11px] font-bold text-gray-500 mb-2 ml-1">Tipo</label>
              <div className={`relative border border-gray-200 bg-white rounded-xl px-3 py-1.5 focus-within:border-red-800 transition-all shadow-sm ${!formData.naturaleza ? 'opacity-50 cursor-not-allowed' : ''}`}>
                <select 
                  className="w-full bg-transparent appearance-none focus:outline-none text-sm text-gray-600 font-medium py-1"
                  value={formData.tipo}
                  onChange={(e) => setFormData({...formData, tipo: e.target.value})}
                  disabled={!formData.naturaleza}
                >
                  <option value="">{formData.naturaleza ? 'Seleccione tipo...' : 'Primero elija naturaleza'}</option>
                  {filteredTipoOptions.map((opt) => (
                    <option key={opt.id} value={opt.label}>{opt.label}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-2.5 text-gray-400 pointer-events-none" size={16} />
              </div>
            </div>
          </div>

          {/* Descripción */}
          <div>
            <label className="text-[11px] font-bold text-gray-500 mb-2 ml-1">Descripción</label>
            <input 
              type="text"
              value={formData.descripcion}
              onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
              className="w-full border border-gray-200 bg-white rounded-xl p-3 focus:outline-none focus:border-red-800 transition-all text-sm font-medium text-gray-600 shadow-sm"
              placeholder="Ingrese una descripción breve..."
            />
          </div>

          {/* Fecha y Datos Registro */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-3">
              <label className="text-[11px] font-bold text-gray-500 mb-2 ml-1">Fecha Registro</label>
              <div 
                className="flex items-center bg-white border-2 border-gray-100 rounded-xl px-4 py-2.5 focus-within:border-red-800 focus-within:ring-4 focus-within:ring-red-50 hover:border-red-200 transition-all shadow-sm cursor-pointer"
                onClick={openPicker}
              >
                <input 
                  ref={dateInputRef}
                  type="date" 
                  value={formData.fechaRegistro}
                  onChange={(e) => setFormData({...formData, fechaRegistro: e.target.value})}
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
            <div className="md:col-span-9">
              <label className="text-[11px] font-bold text-gray-500 mb-2 ml-1">Datos Registro</label>
              <textarea 
                rows={4}
                value={formData.datosRegistro}
                onChange={(e) => setFormData({...formData, datosRegistro: e.target.value})}
                className="w-full border border-gray-200 bg-white rounded-2xl p-4 focus:outline-none focus:border-red-800 transition-all text-sm font-medium text-gray-600 resize-none shadow-sm"
                placeholder="Detalle aquí la información extendida del asiento..."
              ></textarea>
            </div>
          </div>

          {/* Archivos Adjuntos */}
          <div className="flex flex-col md:flex-row gap-8 items-start">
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
                className="border-2 border-dashed border-gray-100 rounded-2xl p-6 flex items-center space-x-4 cursor-pointer hover:bg-gray-50 transition-all group"
              >
                <div className="p-3 bg-red-50 rounded-full group-hover:scale-110 transition-transform">
                  <UploadCloud size={32} className="text-red-800" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-gray-700">Arrastre y suelte o <span className="text-red-800 underline">Buscar</span></p>
                  <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mt-1">Formatos permitidos: docx, pdf</p>
                </div>
              </div>
            </div>
            
            <div className="flex-1 w-full space-y-3">
              {files.map((file, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 border border-green-500 bg-white rounded-lg shadow-sm">
                  <span className="text-xs font-mono font-bold text-gray-600 truncate mr-2">{file.name}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] text-gray-300 font-bold">{file.size}</span>
                    <button 
                      // Fix typo: change 'index' to 'idx'
                      onClick={() => removeFile(idx)}
                      className="text-red-300 hover:text-red-600 transition-colors p-1"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
              {files.length === 0 && (
                <div className="h-10 flex items-center justify-center border border-gray-100 border-dashed rounded-lg text-[10px] text-gray-300 uppercase tracking-widest font-black">
                  Sin archivos adjuntos
                </div>
              )}
            </div>
          </div>

          {/* Pie del modal - Botones */}
          <div className="flex justify-end space-x-3 pt-6">
            <button 
              onClick={onClose}
              className="px-8 py-3 bg-gray-100 border border-gray-200 rounded-xl font-black text-gray-500 hover:bg-gray-200 transition-all text-[12px] uppercase tracking-widest"
            >
              Cancelar
            </button>
            <button 
              onClick={handleSave}
              style={{ backgroundColor: COLORS.ucmMaroon }}
              className="px-10 py-3 text-white rounded-xl font-black shadow-lg hover:brightness-110 active:scale-95 transition-all text-[12px] uppercase tracking-widest"
            >
              Guardar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AsientoDetailModal;
