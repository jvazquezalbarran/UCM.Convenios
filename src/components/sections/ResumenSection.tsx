
import React, { useRef } from 'react';
import { Calendar, Save, ChevronDown, ArrowLeft } from 'lucide-react';
import { TIPOS_CONVENIO, CENTROS_UCM, COLORS } from '../../../constants';
/*import { COLORS, TIPOS_CONVENIO, CENTROS_UCM } from '../../constants';*/

interface ResumenSectionProps {
  onBackToDetails?: () => void;
  onGoToDocuments?: () => void;
}

const ResumenSection: React.FC<ResumenSectionProps> = ({ onBackToDetails, onGoToDocuments }) => {
  const estadosOficiales = [
    'Sin Vigencia',
    'Vigente',
    'Desestimado',
    'Trámite',
    'Denunciado'
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-10 animate-fadeIn bg-white min-h-screen relative pb-24">
      
      {/* 1. SECCIÓN SUPERIOR: IDENTIFICACIÓN Y DOCUMENTOS */}
      <div className="flex flex-col lg:flex-row justify-between items-start gap-8 border-b-2 border-gray-100 pb-8">
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          <FormField label="Id Convenio" value="26928" />
          <SelectField label="Estado" value="Trámite" options={estadosOficiales} />
          <FormField label="NIF" value="" />
          <div className="md:col-span-2">
             <SelectField label="Tipo Convenio" value="02.- bis PRÁCTICAS CURRICULARES NO REMUNERADAS" options={TIPOS_CONVENIO} />
          </div>
          <SelectField label="Centro" value="" options={CENTROS_UCM} />
        </div>
        
        <div className="flex flex-col items-end pt-6">
          <button 
            onClick={onGoToDocuments}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-lg text-white font-bold shadow-md hover:brightness-110 transition-all text-[11px] uppercase tracking-widest"
            style={{ backgroundColor: COLORS.ucmMaroon }}
          >
            <span>DOCUMENTOS</span>
            <Save size={16} />
          </button>
        </div>
      </div>

      {/* 2. SECCIÓN TEXTO: DESCRIPCIÓN, OBJETO Y OBSERVACIONES */}
      <div className="space-y-6">
        <TextAreaField label="Descripción" value="Prácticas curriculares no remuneradas" />
        <TextAreaField label="Objeto" value="" />
        <TextAreaField label="Observaciones" value="" />
      </div>

      {/* 3. SECCIÓN FECHAS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-end pt-4">
        <DateField label="Fecha Trámite" value="23/10/2024" />
        <DateField label="Fecha Firma" placeholder="Inicio" />
        <div className="flex flex-col">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Fecha Vigencia</label>
          <div className="grid grid-cols-2 gap-4">
            <DateField label="" placeholder="Inicio" compact />
            <DateField label="" placeholder="Fin" compact />
          </div>
        </div>
      </div>

      {/* 4. SECCIÓN INTERVINIENTES: CONTACTOS Y ENTIDADES */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-10">
        <div className="space-y-8">
          <ListCard title="Contactos Internos" items={['Contacto Interno 1']} />
          <ListCard title="Entidades Internas" items={['Entidad Interna 1']} />
        </div>
        <div className="space-y-8">
          <ListCard title="Contactos Externos" items={['Contacto Externo 1', 'Contacto Externo 2']} />
          <ListCard title="Entidades Externas" items={['Entidad Externa 1', 'Entidad Externa 2']} />
        </div>
      </div>

      {/* 5. SECCIÓN TABLAS: COMISIÓN Y APORTACIONES */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-4">
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-gray-800 uppercase tracking-widest">Comisión Mixta</h3>
          <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-100/50">
                <tr>
                  <th className="p-3 font-bold text-gray-600 uppercase">Tipo</th>
                  <th className="p-3 font-bold text-gray-600 uppercase border-l border-gray-200">Fecha</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr><td className="p-3 py-6">&nbsp;</td><td className="p-3 border-l border-gray-100">&nbsp;</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xs font-bold text-gray-800 uppercase tracking-widest">Aportaciones Económicas</h3>
          <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-100/50">
                <tr>
                  <th className="p-3 font-bold text-gray-600 uppercase">Descripción</th>
                  <th className="p-3 font-bold text-gray-600 uppercase border-l border-gray-200">Importe</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr><td className="p-3 py-6">&nbsp;</td><td className="p-3 border-l border-gray-100">&nbsp;</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* BOTÓN VOLVER (ESTILO IMAGEN ORIGINAL) */}
      {onBackToDetails && (
        <div className="mt-12 flex justify-start">
          <button 
            onClick={onBackToDetails}
            className="flex items-center space-x-2 px-6 py-2 rounded-full text-white font-bold shadow-lg transition-all hover:scale-105 active:scale-95 text-[11px] uppercase tracking-widest"
            style={{ backgroundColor: COLORS.ucmMaroon }}
          >
            <div className="bg-white rounded-full p-0.5">
              <ArrowLeft size={12} className="text-[#9d2235]" />
            </div>
            <span>Volver</span>
          </button>
        </div>
      )}
    </div>
  );
};

/* COMPONENTES AUXILIARES CON ESTILO INSTITUCIONAL */

const FormField = ({ label, value }: { label: string, value: string }) => (
  <div className="flex flex-col">
    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">{label}</label>
    <div className="p-2 border border-gray-200 rounded-md text-sm text-gray-600 bg-white min-h-[38px]">
      {value}
    </div>
  </div>
);

const SelectField = ({ label, value, options }: { label: string, value: string, options?: string[] }) => (
  <div className="flex flex-col">
    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">{label}</label>
    <div className="relative">
      <select 
        defaultValue={value}
        className="w-full p-2 border border-gray-200 rounded-md text-sm text-gray-500 bg-white appearance-none focus:outline-none focus:ring-1 focus:ring-red-800"
      >
        {options ? options.map((opt, i) => (
          <option key={i} value={opt}>{opt}</option>
        )) : <option value={value}>{value}</option>}
      </select>
      <ChevronDown size={14} className="absolute right-3 top-3 text-gray-400 pointer-events-none" />
    </div>
  </div>
);

const TextAreaField = ({ label, value }: { label: string, value: string }) => (
  <div className="flex flex-col">
    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">{label}</label>
    <div className="p-2 border border-gray-200 rounded-md text-sm text-gray-600 bg-white min-h-[42px]">
      {value}
    </div>
  </div>
);

const DateField = ({ label, value, placeholder, compact }: { label?: string, value?: string, placeholder?: string, compact?: boolean }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const handleIconClick = () => inputRef.current?.showPicker ? inputRef.current.showPicker() : inputRef.current?.focus();

  return (
    <div className={`flex flex-col ${compact ? '' : 'flex-1'}`}>
      {label && <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">{label}</label>}
      <div className="flex items-center border-b-2 border-gray-200 pb-1 group relative">
        <input 
          ref={inputRef}
          type="date" 
          defaultValue={value ? value.split('/').reverse().join('-') : ''}
          placeholder={placeholder}
          className="flex-1 text-sm font-normal py-1 bg-transparent outline-none cursor-pointer text-gray-600"
        />
        {!value && !inputRef.current?.value && <span className="absolute left-0 text-sm text-gray-300 pointer-events-none">{placeholder}</span>}
        <button type="button" onClick={handleIconClick} className="text-gray-400 hover:text-red-800 transition-colors p-1">
          <Calendar size={14} />
        </button>
      </div>
    </div>
  );
};

const ListCard = ({ title, items }: { title: string, items: string[] }) => (
  <div className="rounded-xl overflow-hidden border border-gray-100 shadow-sm">
    <div className="bg-[#f0f3f8] p-3 border-b border-gray-100">
      <h3 className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">{title}</h3>
    </div>
    <div className="bg-white">
      {items.map((item, i) => (
        <div key={i} className="p-3 text-xs text-gray-600 border-b border-gray-50 last:border-b-0">
          {item}
        </div>
      ))}
      {items.length === 0 && <div className="p-4 text-xs text-gray-300 italic">No hay datos</div>}
    </div>
  </div>
);

export default ResumenSection;
