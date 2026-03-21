
import React, { useState, useEffect, useRef } from 'react';
import { X, Calendar } from 'lucide-react';
import { COLORS } from '../../constants';

interface PlazoDetailModalProps {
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

const PlazoDetailModal: React.FC<PlazoDetailModalProps> = ({ 
  isOpen, 
  onClose, 
  onSave,
  convenioInfo,
  initialData
}) => {
  const [formData, setFormData] = useState({
    observaciones: '',
    bruto: '',
    real: '',
    prev: '',
    realDate: '',
    refContable: ''
  });

  const prevDateRef = useRef<HTMLInputElement>(null);
  const realDateRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          observaciones: initialData.observaciones || '',
          bruto: initialData.bruto?.replace(' €', '') || '',
          real: initialData.real?.replace(' €', '') || '',
          prev: initialData.prev ? initialData.prev.split('/').reverse().join('-') : '',
          realDate: initialData.realDate && initialData.realDate !== '--' ? initialData.realDate.split('/').reverse().join('-') : '',
          refContable: initialData.refContable || ''
        });
      } else {
        setFormData({
          observaciones: '',
          bruto: '',
          real: '',
          prev: '',
          realDate: '',
          refContable: ''
        });
      }
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave({
      ...formData,
      id: initialData?.id,
      bruto: formData.bruto ? `${formData.bruto} €` : '--',
      real: formData.real ? `${formData.real} €` : '--',
      prev: formData.prev ? formData.prev.split('-').reverse().join('/') : '--',
      realDate: formData.realDate ? formData.realDate.split('-').reverse().join('/') : '--',
    });
    onClose();
  };

  const openPicker = (ref: React.RefObject<HTMLInputElement>) => {
    if (ref.current?.showPicker) {
      try { ref.current.showPicker(); } catch (e) { ref.current.focus(); }
    } else { ref.current?.focus(); }
  };

  return (
    <div className="fixed inset-0 z-[170] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fadeIn p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-6xl overflow-hidden animate-scaleIn relative border border-gray-100">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-800 hover:text-gray-600 transition-colors z-10">
          <X size={24} />
        </button>

        <div className="p-10 space-y-6">
          <h2 className="text-2xl font-black text-gray-800 tracking-tight">
            {initialData ? 'Editar Plazo Aportación' : 'Nuevo Plazo Aportación'}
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

          {/* Observaciones */}
          <div className="pt-2">
            <label className="text-[11px] font-bold text-gray-500 mb-2 block ml-1 uppercase tracking-widest">Observaciones</label>
            <input 
              type="text"
              value={formData.observaciones}
              onChange={(e) => setFormData({...formData, observaciones: e.target.value})}
              className="w-full border border-gray-200 bg-white rounded-xl p-3 focus:outline-none focus:border-red-800 transition-all text-sm font-medium text-gray-700 shadow-sm"
            />
          </div>

          {/* Importes y Fechas */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-2">
            <div className="flex flex-col">
              <label className="text-[11px] font-bold text-gray-500 mb-2 ml-1 uppercase tracking-widest">Importe Bruto</label>
              <input 
                type="text"
                value={formData.bruto}
                onChange={(e) => setFormData({...formData, bruto: e.target.value})}
                className="w-full border border-gray-200 bg-white rounded-xl p-3 focus:outline-none focus:border-red-800 transition-all text-sm font-medium text-gray-700 shadow-sm"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-[11px] font-bold text-gray-500 mb-2 ml-1 uppercase tracking-widest">Importe Real</label>
              <input 
                type="text"
                value={formData.real}
                onChange={(e) => setFormData({...formData, real: e.target.value})}
                className="w-full bg-[#dcdcdc] rounded-xl p-3 focus:outline-none transition-all text-sm font-bold text-gray-800"
              />
            </div>
            <div className="flex flex-col group">
              <label className="text-[11px] font-bold text-gray-500 mb-2 ml-1 uppercase tracking-widest">Fecha Prevista</label>
              <div 
                className="flex items-center bg-white border-2 border-gray-100 rounded-xl px-4 py-2.5 focus-within:border-red-800 focus-within:ring-4 focus-within:ring-red-50 hover:border-red-200 transition-all shadow-sm cursor-pointer"
                onClick={() => openPicker(prevDateRef)}
              >
                <input 
                  ref={prevDateRef}
                  type="date" 
                  value={formData.prev}
                  onChange={(e) => setFormData({...formData, prev: e.target.value})}
                  className="w-full bg-transparent text-sm font-bold text-gray-700 outline-none cursor-pointer uppercase tracking-wider placeholder-transparent"
                  onClick={() => openPicker(prevDateRef)}
                />
                <Calendar 
                  size={18} 
                  className="text-gray-300 group-hover:text-red-800 group-focus-within:text-red-800 transition-colors cursor-pointer" 
                  onClick={() => openPicker(prevDateRef)}
                />
              </div>
            </div>
            <div className="flex flex-col group">
              <label className="text-[11px] font-bold text-gray-500 mb-2 ml-1 uppercase tracking-widest">Fecha Real</label>
              <div 
                className="flex items-center bg-[#dcdcdc] border-2 border-transparent rounded-xl px-4 py-2.5 cursor-pointer"
                onClick={() => openPicker(realDateRef)}
              >
                <input 
                  ref={realDateRef}
                  type="date" 
                  value={formData.realDate}
                  onChange={(e) => setFormData({...formData, realDate: e.target.value})}
                  className="w-full bg-transparent text-sm font-bold text-gray-700 outline-none cursor-pointer uppercase tracking-wider placeholder-transparent"
                  onClick={() => openPicker(realDateRef)}
                />
                <Calendar size={18} className="text-gray-500 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Referencia Contable */}
          <div className="pt-2">
            <label className="text-[11px] font-bold text-gray-500 mb-2 block ml-1 uppercase tracking-widest">Referencia Contable</label>
            <input 
              type="text"
              value={formData.refContable}
              onChange={(e) => setFormData({...formData, refContable: e.target.value})}
              className="w-full md:w-1/2 bg-[#dcdcdc] rounded-xl p-3 focus:outline-none transition-all text-sm font-bold text-gray-800"
            />
          </div>

          {/* Botones de acción */}
          <div className="flex justify-end space-x-4 pt-10">
            <button onClick={onClose} className="px-10 py-3 bg-gray-100 border border-gray-200 rounded-xl font-black text-gray-500 hover:bg-gray-200 transition-all text-[12px] uppercase tracking-widest">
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

export default PlazoDetailModal;
