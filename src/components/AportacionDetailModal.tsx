
import React, { useState, useEffect } from 'react';
import { X, ChevronDown } from 'lucide-react';
import { CENTROS_UCM, ENTIDADES_EXTERNAS, COLORS } from '../../constants';
//import { COLORS, CENTROS_UCM, ENTIDADES_EXTERNAS } from '../constants';

interface AportacionDetailModalProps {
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

const AportacionDetailModal: React.FC<AportacionDetailModalProps> = ({ 
  isOpen, 
  onClose, 
  onSave,
  convenioInfo,
  initialData
}) => {
  const [formData, setFormData] = useState({
    id: '',
    descripcion: '',
    importeBruto: '',
    pctRetencion: '',
    cargaEconomica: '', // Interna o Externa
    entidad: '',
    destinatario: '',
    cuentaBancaria: ''
  });

  const [entidadOptions, setEntidadOptions] = useState<string[]>([]);
  const [destinatarioOptions, setDestinatarioOptions] = useState<string[]>([]);

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          id: initialData.id || '',
          descripcion: initialData.descripcion || '',
          importeBruto: initialData.importeBruto ? initialData.importeBruto.toString().replace(' €', '') : '',
          pctRetencion: initialData.pctRetencion || '',
          cargaEconomica: initialData.financ || '',
          entidad: initialData.entidad || '',
          destinatario: initialData.destinatario || '',
          cuentaBancaria: initialData.cuentaBancaria || ''
        });
      } else {
        setFormData({
          id: '',
          descripcion: '',
          importeBruto: '',
          pctRetencion: '',
          cargaEconomica: '',
          entidad: '',
          destinatario: '',
          cuentaBancaria: ''
        });
      }
    }
  }, [isOpen, initialData]);

  useEffect(() => {
    if (formData.cargaEconomica === 'Interna') {
      setEntidadOptions(CENTROS_UCM);
      setDestinatarioOptions(ENTIDADES_EXTERNAS);
    } else if (formData.cargaEconomica === 'Externa') {
      setEntidadOptions(ENTIDADES_EXTERNAS);
      setDestinatarioOptions(CENTROS_UCM);
    } else {
      setEntidadOptions([]);
      setDestinatarioOptions([]);
    }
  }, [formData.cargaEconomica]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave({
      ...formData,
      id: formData.id || `AP-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      fechaCreacion: initialData?.fechaCreacion || new Date().toLocaleDateString('es-ES')
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fadeIn p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-6xl overflow-hidden animate-scaleIn relative border border-gray-100">
        
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-800 hover:text-gray-600 transition-colors z-10"
        >
          <X size={24} />
        </button>

        <div className="p-10 space-y-6">
          <h2 className="text-2xl font-black text-gray-800 tracking-tight">
            {initialData ? 'Editar Aportación' : 'Nueva Aportación'}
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

          {/* Campo Descripción */}
          <div className="pt-2">
            <label className="text-[11px] font-bold text-gray-500 mb-2 block ml-1 uppercase tracking-widest">Descripción</label>
            <input 
              type="text"
              value={formData.descripcion}
              onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
              className="w-full border border-gray-200 bg-white rounded-xl p-3 focus:outline-none focus:border-red-800 transition-all text-sm font-medium text-gray-700 shadow-sm"
              placeholder="Nombre identificativo de la aportación..."
            />
          </div>

          {/* Importe y Retención */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col">
              <label className="text-[11px] font-bold text-gray-500 mb-2 ml-1 uppercase tracking-widest">Importe Bruto</label>
              <input 
                type="text"
                value={formData.importeBruto}
                onChange={(e) => setFormData({...formData, importeBruto: e.target.value})}
                className="w-full border border-gray-200 bg-white rounded-xl p-3 focus:outline-none focus:border-red-800 transition-all text-sm font-medium text-gray-700 shadow-sm"
                placeholder="0,00 €"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-[11px] font-bold text-gray-500 mb-2 ml-1 uppercase tracking-widest">% Retención</label>
              <input 
                type="text"
                value={formData.pctRetencion}
                onChange={(e) => setFormData({...formData, pctRetencion: e.target.value})}
                className="w-full border border-gray-200 bg-white rounded-xl p-3 focus:outline-none focus:border-red-800 transition-all text-sm font-medium text-gray-700 shadow-sm"
                placeholder="%"
              />
            </div>
          </div>

          {/* Carga Económica, Entidad, Destinatario y Cuenta */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-2">
            <div className="flex flex-col">
              <label className="text-[11px] font-bold text-gray-500 mb-2 ml-1 uppercase tracking-widest">Carga Económica</label>
              <div className="relative border border-gray-200 bg-white rounded-xl px-4 py-3 focus-within:border-red-800 transition-all shadow-sm">
                <select 
                  value={formData.cargaEconomica}
                  onChange={(e) => setFormData({...formData, cargaEconomica: e.target.value})}
                  className="w-full bg-transparent appearance-none focus:outline-none text-sm text-gray-600 font-medium"
                >
                  <option value="">Seleccione...</option>
                  <option value="Interna">Interna</option>
                  <option value="Externa">Externa</option>
                </select>
                <ChevronDown className="absolute right-3 top-4 text-gray-400 pointer-events-none" size={16} />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="text-[11px] font-bold text-gray-500 mb-2 ml-1 uppercase tracking-widest">Entidad</label>
              <div className="relative border border-gray-200 bg-white rounded-xl px-4 py-3 focus-within:border-red-800 transition-all shadow-sm">
                <select 
                  value={formData.entidad}
                  onChange={(e) => setFormData({...formData, entidad: e.target.value})}
                  className="w-full bg-transparent appearance-none focus:outline-none text-sm text-gray-600 font-medium"
                  disabled={!formData.cargaEconomica}
                >
                  <option value="">Seleccione...</option>
                  {entidadOptions.map((opt, i) => <option key={i} value={opt}>{opt}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-4 text-gray-400 pointer-events-none" size={16} />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="text-[11px] font-bold text-gray-500 mb-2 ml-1 uppercase tracking-widest">Destinatario</label>
              <div className="relative border border-gray-200 bg-white rounded-xl px-4 py-3 focus-within:border-red-800 transition-all shadow-sm">
                <select 
                  value={formData.destinatario}
                  onChange={(e) => setFormData({...formData, destinatario: e.target.value})}
                  className="w-full bg-transparent appearance-none focus:outline-none text-sm text-gray-600 font-medium"
                  disabled={!formData.cargaEconomica}
                >
                  <option value="">Seleccione...</option>
                  {destinatarioOptions.map((opt, i) => <option key={i} value={opt}>{opt}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-4 text-gray-400 pointer-events-none" size={16} />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="text-[11px] font-bold text-gray-500 mb-2 ml-1 uppercase tracking-widest">Cuenta Bancaria</label>
              <div className="relative border border-gray-200 bg-white rounded-xl px-4 py-3 focus-within:border-red-800 transition-all shadow-sm">
                <select 
                  value={formData.cuentaBancaria}
                  onChange={(e) => setFormData({...formData, cuentaBancaria: e.target.value})}
                  className="w-full bg-transparent appearance-none focus:outline-none text-sm text-gray-600 font-medium"
                >
                  <option value="">Seleccione...</option>
                  <option value="1">ES00 0000 0000 0000 0000</option>
                  <option value="2">ES11 1111 1111 1111 1111</option>
                </select>
                <ChevronDown className="absolute right-3 top-4 text-gray-400 pointer-events-none" size={16} />
              </div>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="flex justify-end space-x-4 pt-10">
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
              {initialData ? 'Guardar' : 'Añadir'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AportacionDetailModal;
