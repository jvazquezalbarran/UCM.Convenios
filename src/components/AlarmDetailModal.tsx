
import React, { useState, useEffect, useRef } from 'react';
import { X, Calendar, ChevronDown, ArrowRight } from 'lucide-react';
import { COLORS } from '../../constants';
//import { COLORS } from '../constants';

interface AlarmDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGoToConvenio: () => void;
  onSave: (updatedData: any) => void;
  onSaveAndGo?: (updatedData: any) => void;
  showGoToConvenio?: boolean;
  convenioId?: string; // Nuevo: ID del convenio padre
  alarmData?: {
    id: string;
    objeto: string;
    entidad: string;
    tipo: string;
    estado: string;
    prioridad: string;
    fecha: string;
    descripcion: string;
  } | null;
}

const AlarmDetailModal: React.FC<AlarmDetailModalProps> = ({ 
  isOpen, 
  onClose, 
  onGoToConvenio, 
  onSave, 
  onSaveAndGo,
  showGoToConvenio = false,
  convenioId,
  alarmData 
}) => {
  const [tipo, setTipo] = useState('');
  const [estado, setEstado] = useState('');
  const [prioridad, setPrioridad] = useState('');
  const [fecha, setFecha] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [observaciones, setObservaciones] = useState('');
  
  const dateInputRef = useRef<HTMLInputElement>(null);
  const isNew = !alarmData?.id;

  useEffect(() => {
    if (alarmData) {
      setTipo(alarmData.tipo || 'Fin de vigencia');
      setEstado(alarmData.estado || 'Activa');
      setPrioridad(alarmData.prioridad || 'Alta');
      setFecha(alarmData.fecha || '');
      setDescripcion(alarmData.descripcion || '');
      setObservaciones('');
    } else {
      setTipo('Fin de vigencia');
      setEstado('Activa');
      setPrioridad('Alta');
      setFecha('');
      setDescripcion('');
      setObservaciones('');
    }
  }, [alarmData, isOpen]);

  if (!isOpen) return null;

  const handleOpenCalendar = () => {
    if (dateInputRef.current?.showPicker) {
      try {
        dateInputRef.current.showPicker();
      } catch (e) {
        dateInputRef.current.focus();
      }
    } else {
      dateInputRef.current?.focus();
    }
  };

  const getUpdatedData = () => ({
    id: alarmData?.id,
    tipo,
    estado,
    prioridad,
    fecha,
    descripcion,
    observaciones,
    objeto: alarmData?.objeto || 'Prácticas curriculares no remuneradas',
    entidad: alarmData?.entidad || 'Comisión Nacional de los Mercados y la Competencia'
  });

  const handleSave = () => {
    onSave(getUpdatedData());
  };

  const handleSaveAndGo = () => {
    if (onSaveAndGo) {
      onSaveAndGo(getUpdatedData());
    } else {
      onSave(getUpdatedData());
      onGoToConvenio();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fadeIn p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-6xl overflow-hidden animate-scaleIn relative">
        
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={24} />
        </button>

        <div className="p-10 space-y-8">
          <h2 className="text-2xl font-black text-gray-800 mb-6 uppercase tracking-tight">
            {isNew ? 'Nueva Alarma' : 'Detalle Alarma'}
          </h2>

          {/* Información fija del convenio */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2 ml-1">Id Convenio</label>
              <div className="bg-gray-100 p-3 rounded-xl text-gray-600 font-bold border border-gray-100">
                {convenioId || alarmData?.id || '26928'}
              </div>
            </div>
            <div className="md:col-span-4">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2 ml-1">Objeto</label>
              <div className="bg-gray-100 p-3 rounded-xl text-gray-600 font-bold border border-gray-100 truncate">
                {alarmData?.objeto || 'Prácticas curriculares no remuneradas'}
              </div>
            </div>
            <div className="md:col-span-6">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2 ml-1">Entidad</label>
              <div className="bg-gray-100 p-3 rounded-xl text-gray-600 font-bold border border-gray-100 truncate">
                {alarmData?.entidad || 'Comisión Nacional de los Mercados y la Competencia'}
              </div>
            </div>
          </div>

          {/* Formulario de Alarma */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2 ml-1">Tipo</label>
              <div className="relative border-b-2 border-gray-100 focus-within:border-red-800 transition-colors">
                <select 
                  className="w-full bg-transparent py-2.5 appearance-none focus:outline-none cursor-pointer text-sm font-medium text-gray-500"
                  value={tipo}
                  onChange={(e) => setTipo(e.target.value)}
                >
                  <option value="Fin de vigencia">Fin de vigencia</option>
                  <option value="Recordatorio">Recordatorio</option>
                  <option value="Sin definir">Sin definir</option>
                </select>
                <ChevronDown className="absolute right-0 top-3 text-gray-300 pointer-events-none" size={16} />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2 ml-1">Estado</label>
              <div className="relative border-b-2 border-gray-100 focus-within:border-red-800 transition-colors">
                <select 
                  className="w-full bg-transparent py-2.5 appearance-none focus:outline-none cursor-pointer text-sm font-medium text-gray-500"
                  value={estado}
                  onChange={(e) => setEstado(e.target.value)}
                >
                  <option value="Activa">Activa</option>
                  <option value="Desactivada">Desactivada</option>
                  <option value="Pendiente">Pendiente</option>
                </select>
                <ChevronDown className="absolute right-0 top-3 text-gray-300 pointer-events-none" size={16} />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2 ml-1">Prioridad</label>
              <div className="relative border-b-2 border-gray-100 focus-within:border-red-800 transition-colors">
                <select 
                  className="w-full bg-transparent py-2.5 appearance-none focus:outline-none cursor-pointer text-sm font-medium text-gray-500"
                  value={prioridad}
                  onChange={(e) => setPrioridad(e.target.value)}
                >
                  <option value="Alta">Alta</option>
                  <option value="Media">Media</option>
                  <option value="Baja">Baja</option>
                </select>
                <ChevronDown className="absolute right-0 top-3 text-gray-300 pointer-events-none" size={16} />
              </div>
            </div>
            
            {/* DATE INPUT REDESIGN */}
            <div className="flex flex-col group">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2 ml-1">Fecha de Alerta</label>
              <div 
                className="flex items-center bg-white border-2 border-gray-100 rounded-xl px-4 py-2.5 focus-within:border-red-800 focus-within:ring-4 focus-within:ring-red-50 hover:border-red-200 transition-all shadow-sm cursor-pointer"
                onClick={handleOpenCalendar}
              >
                <input 
                  ref={dateInputRef}
                  type="date" 
                  value={fecha}
                  onChange={(e) => setFecha(e.target.value)}
                  className="w-full bg-transparent text-sm font-bold text-gray-700 outline-none cursor-pointer uppercase tracking-wider placeholder-transparent"
                  onClick={handleOpenCalendar}
                />
                <Calendar 
                  className="text-gray-300 group-hover:text-red-800 group-focus-within:text-red-800 transition-colors cursor-pointer" 
                  size={18}
                  onClick={handleOpenCalendar} 
                />
              </div>
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2 ml-1">Descripción</label>
            <input 
              type="text"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Ej. Vencimiento fecha firma..."
              className="w-full bg-transparent border-b-2 border-gray-100 py-2.5 focus:outline-none focus:border-red-800 transition-colors text-sm font-medium text-gray-500 placeholder:text-gray-200"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2 ml-1">Observaciones</label>
            <textarea 
              rows={3}
              value={observaciones}
              onChange={(e) => setObservaciones(e.target.value)}
              className="w-full bg-gray-50 border-2 border-gray-100 p-4 rounded-2xl focus:outline-none focus:border-red-800 focus:bg-white transition-all resize-none text-sm font-medium text-gray-500 placeholder:text-gray-200"
              placeholder="Añadir observaciones adicionales relevantes para esta alerta..."
            ></textarea>
          </div>

          {/* Pie del modal con botones condicionales */}
          <div className="flex justify-end space-x-4 pt-8 border-t border-gray-100">
            <button 
              onClick={onClose}
              className="px-8 py-3 bg-gray-50 border border-gray-200 rounded-xl font-black text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-all text-[11px] uppercase tracking-widest"
            >
              Cancelar
            </button>
            <button 
              onClick={handleSave}
              style={{ backgroundColor: COLORS.ucmMaroon }}
              className="px-10 py-3 text-white rounded-xl font-black shadow-lg hover:brightness-110 active:scale-95 transition-all text-[11px] uppercase tracking-widest"
            >
              Guardar
            </button>
            
            {/* El botón "Guardar e ir al convenio" solo se muestra en edición para flujos desde Dashboard */}
            {showGoToConvenio && !isNew && (
              <button 
                onClick={handleSaveAndGo}
                className="px-7 py-3 bg-white border-2 border-red-800 text-red-800 rounded-xl font-black hover:bg-red-50 transition-all text-[11px] uppercase tracking-widest flex items-center space-x-2"
              >
                <ArrowRight size={16} />
                <span>Guardar e ir al convenio</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlarmDetailModal;
