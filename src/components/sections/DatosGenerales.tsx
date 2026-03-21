
import React, { useRef } from 'react';
import { ChevronDown, Calendar } from 'lucide-react';
import { TIPOS_CONVENIO, CENTROS_UCM, ENTIDADES_EXTERNAS } from '../../../constants';
import { AuditLog } from '../../../types';
//import { TIPOS_CONVENIO, CENTROS_UCM, ENTIDADES_EXTERNAS } from '../../constants';
//// Add AuditLog import
//import { AuditLog } from '../../types';

const ContextField = ({ label, value, flex }: { label: string, value: string, flex?: string }) => (
  <div className={`flex flex-col ${flex || ''}`}>
    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1 ml-1">{label}</span>
    <div className="bg-gray-200 p-2.5 rounded-lg border border-transparent text-sm font-semibold text-gray-800">
      {value}
    </div>
  </div>
);

// Define Props interface
interface Props {
  onAddLog: (accion: AuditLog['accion'], campo: string, valorAnterior: string, valorNuevo: string) => void;
}

// Update component definition to accept onAddLog prop
const DatosGenerales: React.FC<Props> = ({ onAddLog }) => {
  const estadosOficiales = [
    'Sin Vigencia',
    'Vigente',
    'Desestimado',
    'Trámite',
    'Denunciado'
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8 animate-fadeIn">
      {/* Barra de Contexto Superior (Lectura) */}
      <div className="bg-white p-4 rounded-2xl flex gap-6 items-end mb-4 border border-gray-100 shadow-sm">
        <ContextField label="Id Convenio" value="26928" flex="w-32" />
        <ContextField label="Objeto" value="Prácticas curriculares no remuneradas" flex="flex-1" />
        <ContextField label="Entidad" value="Comisión Nacional de los Mercados y la Competencia" flex="flex-[1.5]" />
      </div>

      <div className="space-y-10">
        {/* PRIMERA FILA: Estado, Tipo Convenio (OCUPA EL DOBLE), Adendas y Carga Económica (JUNTOS) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-end">
          <div className="md:col-span-1">
            <SelectField label="Estado" value="Trámite" options={estadosOficiales} />
          </div>
          
          <div className="md:col-span-2">
            <SelectField label="Tipo Convenio" value="02.- bis PRÁCTICAS CURRICULARES NO REMUNERADAS" options={TIPOS_CONVENIO} />
          </div>

          <div className="md:col-span-1 flex items-end justify-between space-x-6 pb-0.5 px-2 border-b-2 border-transparent">
            <LiteralField label="Adendas" active={true} />
            <LiteralField label="Carga Econ." active={false} />
          </div>
        </div>

        {/* SEGUNDA FILA: Centro UCM, Entidad Externa (Usa listado sincronizado) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <SelectField label="Centro UCM" value="FACULTAD DE DERECHO" options={CENTROS_UCM} />
          <SelectField label="Entidad Externa" value="2332 - BIBLIOTECA DEL AYUNTAMIENTO DE TORRES DE LA ALAMEDA" options={ENTIDADES_EXTERNAS} />
        </div>

        {/* TERCERA FILA: Objeto */}
        <div className="w-full">
          <TextAreaField label="Objeto" placeholder="Detalle aquí el objeto completo del convenio..." />
        </div>

        {/* CUARTA FILA: Observaciones */}
        <div className="w-full">
          <TextAreaField label="Observaciones" placeholder="Añadir notas internas o comentarios adicionales..." />
        </div>

        {/* QUINTA FILA: Fecha Creación, Fecha Firma, Fecha BOE */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <DateField label="Fecha Creación" value="2024-10-24" />
          <DateField label="Fecha Firma" value="" />
          <DateField label="Fecha BOE" value="" />
        </div>

        {/* SEXTA FILA: Vigencia del convenio */}
        <div className="border-t border-gray-100 pt-8">
          <DateRange label="Vigencia del Convenio" from="" to="" />
        </div>
      </div>
    </div>
  );
};

const SelectField = ({ label, value, options }: { label: string, value: string, options?: string[] }) => (
  <div className="flex flex-col relative group w-full">
    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">{label}</label>
    <div className="relative border-b-2 border-gray-200 group-focus-within:border-red-800 transition-colors">
      <select 
        defaultValue={value}
        className="w-full py-1 bg-transparent text-sm font-medium focus:outline-none appearance-none cursor-pointer text-gray-500"
      >
        {options ? options.map((opt, i) => (
          <option key={i} value={opt}>{opt}</option>
        )) : <option value={value}>{value}</option>}
      </select>
      <ChevronDown size={14} className="absolute right-0 top-2.5 text-gray-400 pointer-events-none" />
    </div>
  </div>
);

const TextAreaField = ({ label, placeholder }: { label: string, placeholder: string }) => (
  <div className="flex flex-col group">
    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">{label}</label>
    <textarea 
      placeholder={placeholder}
      rows={3}
      className="text-sm font-normal p-3 border-2 border-gray-100 rounded-xl bg-gray-50/30 focus:outline-none focus:border-red-800 focus:bg-white transition-all resize-none placeholder:italic placeholder:text-gray-300 text-gray-500"
    ></textarea>
  </div>
);

const LiteralField = ({ label, active }: { label: string, active: boolean }) => (
  <div className="flex flex-col">
    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 whitespace-nowrap">{label}</label>
    <div className="flex items-center space-x-2">
      <div className={`w-2.5 h-2.5 rounded-full ${active ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-gray-300'}`}></div>
      <span className={`text-sm font-bold uppercase tracking-tight ${active ? 'text-gray-600' : 'text-gray-400'}`}>
        {active ? 'Sí' : 'No'}
      </span>
    </div>
  </div>
);

const DateField = ({ label, value }: { label: string, value: string }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  
  const openPicker = () => {
    if (inputRef.current?.showPicker) {
      try { inputRef.current.showPicker(); } catch (e) { inputRef.current.focus(); }
    } else { inputRef.current?.focus(); }
  };

  return (
    <div className="flex flex-col group">
      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">{label}</label>
      <div 
        className="flex items-center bg-white border-2 border-gray-100 rounded-xl px-4 py-2.5 focus-within:border-red-800 focus-within:ring-4 focus-within:ring-red-50 hover:border-red-200 transition-all shadow-sm cursor-pointer"
        onClick={openPicker}
      >
        <input 
          ref={inputRef}
          type="date" 
          defaultValue={value}
          className="w-full bg-transparent text-sm font-bold text-gray-700 outline-none cursor-pointer uppercase tracking-wider placeholder-transparent"
          onClick={openPicker}
        />
        <Calendar size={18} className="text-gray-300 group-hover:text-red-800 group-focus-within:text-red-800 transition-colors cursor-pointer" onClick={openPicker} />
      </div>
    </div>
  );
};

const DateRange = ({ label, from, to }: { label: string, from: string, to: string }) => {
  const startRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLInputElement>(null);

  const openPicker = (ref: React.RefObject<HTMLInputElement>) => {
    if (ref.current?.showPicker) {
      try { ref.current.showPicker(); } catch (e) { ref.current.focus(); }
    } else { ref.current?.focus(); }
  };

  return (
    <div className="flex flex-col">
      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">{label}</label>
      <div className="flex items-center space-x-16">
        <div className="flex-1 flex flex-col group" onClick={() => openPicker(startRef)}>
          <span className="text-[9px] font-black text-gray-300 uppercase tracking-tighter mb-1 ml-1">Fecha Inicio</span>
          <div className="flex items-center bg-white border-2 border-gray-100 rounded-xl px-4 py-2.5 focus-within:border-red-800 focus-within:ring-4 focus-within:ring-red-50 hover:border-red-200 transition-all shadow-sm cursor-pointer">
            <input 
              ref={startRef}
              type="date" 
              defaultValue={from}
              className="w-full bg-transparent text-sm font-bold text-gray-700 outline-none cursor-pointer uppercase tracking-wider placeholder-transparent"
              onClick={() => openPicker(startRef)}
            />
            <Calendar size={18} className="text-gray-300 group-hover:text-red-800 group-focus-within:text-red-800 transition-colors cursor-pointer" onClick={() => openPicker(startRef)} />
          </div>
        </div>
        <div className="flex-1 flex flex-col group" onClick={() => openPicker(endRef)}>
          <span className="text-[9px] font-black text-gray-300 uppercase tracking-tighter mb-1 ml-1">Fecha Fin</span>
          <div className="flex items-center bg-white border-2 border-gray-100 rounded-xl px-4 py-2.5 focus-within:border-red-800 focus-within:ring-4 focus-within:ring-red-50 hover:border-red-200 transition-all shadow-sm cursor-pointer">
            <input 
              ref={endRef}
              type="date" 
              defaultValue={to}
              className="w-full bg-transparent text-sm font-bold text-gray-700 outline-none cursor-pointer uppercase tracking-wider placeholder-transparent"
              onClick={() => openPicker(endRef)}
            />
            <Calendar size={18} className="text-gray-300 group-hover:text-red-800 group-focus-within:text-red-800 transition-colors cursor-pointer" onClick={() => openPicker(endRef)} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatosGenerales;
