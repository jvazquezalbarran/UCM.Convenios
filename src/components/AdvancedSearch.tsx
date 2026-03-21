
import React, { useRef } from 'react';
import { Search, Calendar, ChevronDown } from 'lucide-react';
import { TIPOS_CONVENIO, CENTROS_UCM, ENTIDADES_EXTERNAS, COLORS } from '../../constants';
import { useConvenioStore } from '../store/useConvenioStore';
//import { COLORS, TIPOS_CONVENIO, CENTROS_UCM, ENTIDADES_EXTERNAS } from '../constants';
//import { useConvenioStore } from '../store/useConvenioStore';

interface AdvancedSearchProps {
  onSearch: () => void;
}

const AdvancedSearch: React.FC<AdvancedSearchProps> = ({ onSearch }) => {
  const { fetchConvenios } = useConvenioStore();

  const handleSearchTrigger = () => {
    fetchConvenios();
    onSearch();
  };
  return (
    <div className="p-8 w-[90%] mx-auto animate-fadeIn">
      <h2 className="text-2xl font-bold text-gray-800 mb-8 pb-2 border-b-2 border-gray-100">Búsqueda Avanzada</h2>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        <div className="space-y-12 mb-10">

          {/* Primera fila: Id Convenio, Tipo Convenio, Estado */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 items-end">
            <FormField label="Id Convenio" placeholder="Ej. 26928" />
            <div className="md:col-span-2">
              <SelectField label="Tipo Convenio" options={['Cualquiera', ...TIPOS_CONVENIO]} />
            </div>
            <SelectField label="Estado" options={['Cualquiera', 'Sin Vigencia', 'Vigente', 'Desestimado', 'Trámite', 'Denunciado']} />
          </div>

          {/* Segunda fila: Usuario Creación, Carga Económica, Adendas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-end">
            <FormField label="Usuario Creación" placeholder="@ucm" />
            <SelectField label="Carga Económica" options={['Todas', 'Sí', 'No', 'Paga UCM', 'Recibe UCM']} />
            <SelectField label="Adendas" options={['Todas', 'Con Adendas', 'Sin Adendas']} />
          </div>

          {/* Fila Objeto: TextArea full width */}
          <div className="w-full">
            <TextAreaField label="Objeto" placeholder="Detalle aquí palabras clave o la descripción completa del objeto para su búsqueda..." />
          </div>

          {/* Centro UCM y Contacto Interno (50/50) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <SelectField label="Centro UCM" options={['Cualquiera', ...CENTROS_UCM]} />
            <FormField label="Contacto Interno" placeholder="Nombre o email del responsable UCM..." />
          </div>

          {/* Entidad y Contacto Externo (50/50) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <SelectField label="Entidad" options={['Cualquiera', ...ENTIDADES_EXTERNAS]} />
            <FormField label="Contacto Externo" placeholder="Nombre o email de la contraparte..." />
          </div>

          {/* Vigencias */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <DateRangeField label="Vigencia Inicio" />
            <DateRangeField label="Vigencia Fin" />
          </div>

          {/* Otras Fechas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <DateRangeField label="Fecha de Firma" />
            <DateRangeField label="Fecha de Registro/Creación" />
          </div>

        </div>

        <div className="flex justify-end pt-8 border-t border-gray-100">
          <button
            onClick={handleSearchTrigger}
            className="flex items-center space-x-3 px-10 py-3 rounded-xl text-white font-black shadow-xl transition-all hover:scale-105 active:scale-95 text-[11px] uppercase tracking-[0.2em]"
            style={{ backgroundColor: COLORS.ucmMaroon }}
          >
            <Search size={16} />
            <span>Buscar</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const FormField = ({ label, placeholder }: { label: string, placeholder: string }) => (
  <div className="flex flex-col group">
    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 ml-1">{label}</label>
    <input
      type="text"
      placeholder={placeholder}
      className="py-2 border-b-2 border-gray-100 focus:outline-none focus:border-red-800 bg-transparent placeholder:text-gray-300 transition-colors text-sm font-medium text-gray-500"
    />
  </div>
);

const TextAreaField = ({ label, placeholder }: { label: string, placeholder: string }) => (
  <div className="flex flex-col group">
    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 ml-1">{label}</label>
    <textarea
      placeholder={placeholder}
      rows={3}
      className="py-2 border-b-2 border-gray-100 focus:outline-none focus:border-red-800 bg-transparent placeholder:text-gray-300 transition-colors text-sm font-medium text-gray-500 resize-none min-h-[60px] leading-relaxed"
    ></textarea>
  </div>
);

const SelectField = ({ label, options }: { label: string, options: string[] }) => (
  <div className="flex flex-col relative group w-full">
    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 ml-1">{label}</label>
    <div className="relative border-b-2 border-gray-100 group-focus-within:border-red-800 transition-colors">
      <select className="w-full py-2 bg-transparent focus:outline-none appearance-none text-sm font-medium cursor-pointer text-gray-500">
        {options.map((opt, i) => (
          <option key={i} value={opt} className="text-gray-700 bg-white">{opt}</option>
        ))}
      </select>
      <ChevronDown className="absolute right-0 top-2.5 text-gray-300 pointer-events-none" size={16} />
    </div>
  </div>
);

const DateRangeField = ({ label }: { label: string }) => {
  const startRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLInputElement>(null);

  const openPicker = (ref: React.RefObject<HTMLInputElement>) => {
    if (ref.current?.showPicker) {
      try { ref.current.showPicker(); } catch (e) { ref.current.focus(); }
    } else {
      ref.current?.focus();
    }
  };

  return (
    <div className="space-y-4">
      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block ml-1">{label}</label>
      <div className="flex space-x-10 items-center">
        <div className="flex-1 relative group">
          <span className="absolute -top-4 left-0 text-[9px] text-gray-300 font-black uppercase tracking-tighter">Desde</span>
          <div className="flex items-center bg-white border-2 border-gray-100 rounded-xl px-4 py-2.5 focus-within:border-red-800 focus-within:ring-4 focus-within:ring-red-50 hover:border-red-200 transition-all shadow-sm">
            <input
              ref={startRef}
              type="date"
              className="w-full bg-transparent text-sm font-bold text-gray-700 outline-none cursor-pointer uppercase tracking-wider placeholder-transparent"
              onClick={() => openPicker(startRef)}
            />
            <Calendar
              size={18}
              className="text-gray-300 group-hover:text-red-800 group-focus-within:text-red-800 transition-colors cursor-pointer"
              onClick={() => openPicker(startRef)}
            />
          </div>
        </div>
        <span className="text-gray-200 text-xs font-bold pt-2">/</span>
        <div className="flex-1 relative group">
          <span className="absolute -top-4 left-0 text-[9px] text-gray-300 font-black uppercase tracking-tighter">Hasta</span>
          <div className="flex items-center bg-white border-2 border-gray-100 rounded-xl px-4 py-2.5 focus-within:border-red-800 focus-within:ring-4 focus-within:ring-red-50 hover:border-red-200 transition-all shadow-sm">
            <input
              ref={endRef}
              type="date"
              className="w-full bg-transparent text-sm font-bold text-gray-700 outline-none cursor-pointer uppercase tracking-wider placeholder-transparent"
              onClick={() => openPicker(endRef)}
            />
            <Calendar
              size={18}
              className="text-gray-300 group-hover:text-red-800 group-focus-within:text-red-800 transition-colors cursor-pointer"
              onClick={() => openPicker(endRef)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedSearch;
