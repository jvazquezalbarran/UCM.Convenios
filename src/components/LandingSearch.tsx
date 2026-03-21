import React, { useState, useMemo, useRef } from 'react';
import { Search, ChevronDown, Calendar, Eye, XCircle } from 'lucide-react';
import { TIPOS_CONVENIO, ENTIDADES_EXTERNAS, CENTROS_UCM } from '../../constants';
import { useConvenioStore } from '../store/useConvenioStore';
/*import { useConvenioStore } from './store/useConvenioStore';*/

/* -------------------------- */
/* COMPONENTES AUXILIARES      */
/* -------------------------- */

const FormField: React.FC<{ label: string; placeholder: string; value?: string; onChange?: (e: any) => void }> = ({ label, placeholder, value, onChange }) => (
    <div className="flex flex-col group">
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 ml-1">{label}</label>
        <input
            type="text"
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className="py-2 border-b-2 border-gray-100 focus:outline-none focus:border-red-800 bg-transparent transition-colors text-sm font-bold text-gray-600 placeholder:text-gray-200"
        />
    </div>
);

const TextAreaField: React.FC<{ label: string; placeholder: string; value?: string; onChange?: (e: any) => void }> = ({ label, placeholder, value, onChange }) => (
    <div className="flex flex-col group">
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 ml-1">{label}</label>
        <textarea
            placeholder={placeholder}
            rows={1}
            value={value}
            onChange={onChange}
            className="py-2 border-b-2 border-gray-100 focus:outline-none focus:border-red-800 bg-transparent transition-colors text-sm font-bold text-gray-600 placeholder:text-gray-200 resize-none"
        />
    </div>
);

const SelectField: React.FC<{ label: string; options: string[]; value?: string; onChange?: (e: any) => void }> = ({ label, options, value, onChange }) => (
    <div className="flex flex-col relative group w-full">
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 ml-1">{label}</label>
        <div className="relative border-b-2 border-gray-100 group-focus-within:border-red-800 transition-colors">
            <select className="w-full py-2 bg-transparent focus:outline-none appearance-none text-sm font-bold cursor-pointer text-gray-600" value={value} onChange={onChange}>
                {options.map((opt, i) => (
                    <option key={i} value={opt} className="text-gray-700 bg-white">{opt}</option>
                ))}
            </select>
            <ChevronDown className="absolute right-0 top-2.5 text-gray-300 pointer-events-none" size={16} />
        </div>
    </div>
);

const DateRangeField: React.FC<{
    label: string;
    startValue?: string;
    onChangeStart?: (e: any) => void;
    endValue?: string;
    onChangeEnd?: (e: any) => void;
}> = ({ label, startValue, onChangeStart, endValue, onChangeEnd }) => {
    const startRef = useRef<HTMLInputElement>(null);
    const endRef = useRef<HTMLInputElement>(null);

    const openPicker = (ref: React.RefObject<HTMLInputElement>) => {
        if (ref.current?.showPicker) {
            try { ref.current.showPicker(); } catch { ref.current.focus(); }
        } else { ref.current?.focus(); }
    };

    return (
        <div className="space-y-4">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block ml-1">{label}</label>
            <div className="flex space-x-8 items-center">
                <div className="flex-1 relative group">
                    <div className="flex items-center bg-white border-2 border-gray-100 rounded-xl px-4 py-2.5 focus-within:border-red-800 focus-within:ring-4 focus-within:ring-red-50 hover:border-red-200 transition-all shadow-sm">
                        <input ref={startRef} type="date" value={startValue} onChange={onChangeStart} onClick={() => openPicker(startRef)} className="w-full bg-transparent text-sm font-bold text-gray-700 outline-none cursor-pointer uppercase tracking-wider placeholder-transparent" />
                        <Calendar size={18} className="text-gray-300 group-hover:text-red-800 group-focus-within:text-red-800 transition-colors cursor-pointer" onClick={() => openPicker(startRef)} />
                    </div>
                </div>
                <span className="text-gray-200 text-xs font-bold">—</span>
                <div className="flex-1 relative group">
                    <div className="flex items-center bg-white border-2 border-gray-100 rounded-xl px-4 py-2.5 focus-within:border-red-800 focus-within:ring-4 focus-within:ring-red-50 hover:border-red-200 transition-all shadow-sm">
                        <input ref={endRef} type="date" value={endValue} onChange={onChangeEnd} onClick={() => openPicker(endRef)} className="w-full bg-transparent text-sm font-bold text-gray-700 outline-none cursor-pointer uppercase tracking-wider placeholder-transparent" />
                        <Calendar size={18} className="text-gray-300 group-hover:text-red-800 group-focus-within:text-red-800 transition-colors cursor-pointer" onClick={() => openPicker(endRef)} />
                    </div>
                </div>
            </div>
        </div>
    );
};

/* -------------------------- */
/* COMPONENTE PRINCIPAL        */
/* -------------------------- */

interface LandingSearchProps {
    onGoToGestion?: () => void;
    onSelectConvenio?: () => void;
}

const LandingSearch: React.FC<LandingSearchProps> = ({ onGoToGestion, onSelectConvenio }) => {
    const { fetchConvenios } = useConvenioStore();

    const [filters, setFilters] = useState({
        id: '',
        tipo: '',
        estado: '',
        objeto: '',
        centro: '',
        entidad: '',
        fechaInicio: '',
        fechaFin: ''
    });

    const allData = useMemo(() => {
        return Array.from({ length: 60 }, (_, i) => ({
            id: (27000 - i).toString(),
            tipo: TIPOS_CONVENIO[i % TIPOS_CONVENIO.length],
            objeto: `Proyecto de colaboración número ${i + 1} para el desarrollo de actividades académicas y de investigación.`,
            entidad: ENTIDADES_EXTERNAS[i % ENTIDADES_EXTERNAS.length] || 'Entidad Externa Colaboradora',
            estado: i % 5 === 0 ? 'Trámite' : (i % 7 === 0 ? 'Denunciado' : 'Vigente'),
            centro: CENTROS_UCM[i % CENTROS_UCM.length]
        }));
    }, []);

    const [displayedResults, setDisplayedResults] = useState(allData.slice(0, 20));
    const [hasSearched, setHasSearched] = useState(false);

    const handleChange = (key: string, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const handleSearch = () => {
        setHasSearched(true);
        const filtered = allData.filter(item => {
            const matchId = !filters.id || item.id.includes(filters.id);
            const matchTipo = !filters.tipo || filters.tipo === 'Cualquiera' || item.tipo === filters.tipo;
            const matchEstado = !filters.estado || filters.estado === 'Cualquiera' || item.estado === filters.estado;
            const matchObjeto = !filters.objeto || item.objeto.toLowerCase().includes(filters.objeto.toLowerCase());
            const matchCentro = !filters.centro || filters.centro === 'Cualquiera' || item.centro === filters.centro;
            const matchEntidad = !filters.entidad || filters.entidad === 'Cualquiera' || item.entidad === filters.entidad;

            return matchId && matchTipo && matchEstado && matchObjeto && matchCentro && matchEntidad;
        });
        setDisplayedResults(filtered.slice(0, 20));
    };

    const handleClear = () => {
        setFilters({
            id: '',
            tipo: '',
            estado: '',
            objeto: '',
            centro: '',
            entidad: '',
            fechaInicio: '',
            fechaFin: ''
        });
        setDisplayedResults(allData.slice(0, 20));
        setHasSearched(false);
    };

    /* -------------------------- */
    /* JSX PRINCIPAL INTEGRADO     */
    /* -------------------------- */

    return (
        <div className="p-8 max-w-[1400px] mx-auto space-y-10 animate-fadeIn relative">

            {/* BLOQUE DE BÚSQUEDA INTEGRADA */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center space-x-3">
                        <div className="w-1.5 h-6 bg-red-800 rounded-full"></div>
                        <h2 className="text-xl font-black text-gray-800 uppercase tracking-tight">Buscador Principal</h2>
                    </div>
                    {hasSearched && (
                        <button onClick={handleClear} className="flex items-center space-x-1 text-gray-400 hover:text-red-800 text-[10px] font-bold uppercase tracking-widest transition-colors">
                            <XCircle size={14} />
                            <span>Limpiar Filtros</span>
                        </button>
                    )}
                </div>

                <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-end">
                        <FormField
                            label="Id Convenio"
                            placeholder="Ej. 26928"
                            value={filters.id}
                            onChange={(e) => handleChange('id', e.target.value)}
                        />
                        <div className="md:col-span-2">
                            <SelectField
                                label="Tipo Convenio"
                                options={['Cualquiera', ...TIPOS_CONVENIO]}
                                value={filters.tipo}
                                onChange={(e) => handleChange('tipo', e.target.value)}
                            />
                        </div>
                        <SelectField
                            label="Estado"
                            options={['Cualquiera', 'Vigente', 'Trámite', 'Denunciado']}
                            value={filters.estado}
                            onChange={(e) => handleChange('estado', e.target.value)}
                        />
                    </div>

                    <div className="w-full">
                        <TextAreaField
                            label="Objeto del Convenio"
                            placeholder="Busque por palabras clave en el objeto..."
                            value={filters.objeto}
                            onChange={(e) => handleChange('objeto', e.target.value)}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <SelectField
                            label="Centro Responsable UCM"
                            options={['Cualquiera', ...CENTROS_UCM]}
                            value={filters.centro}
                            onChange={(e) => handleChange('centro', e.target.value)}
                        />
                        <SelectField
                            label="Entidad Externa"
                            options={['Cualquiera', ...ENTIDADES_EXTERNAS]}
                            value={filters.entidad}
                            onChange={(e) => handleChange('entidad', e.target.value)}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
                        <DateRangeField
                            label="Rango de Vigencia"
                            startValue={filters.fechaInicio}
                            onChangeStart={(e) => handleChange('fechaInicio', e.target.value)}
                            endValue={filters.fechaFin}
                            onChangeEnd={(e) => handleChange('fechaFin', e.target.value)}
                        />
                        <div className="flex items-end justify-end">
                            <button
                                onClick={handleSearch}
                                className="flex items-center space-x-3 px-12 py-3.5 bg-slate-800 text-white rounded-xl font-black shadow-lg hover:bg-slate-900 transition-all text-[11px] uppercase tracking-[0.2em] active:scale-95"
                            >
                                <Search size={18} />
                                <span>Realizar Búsqueda</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* LISTA DE RESULTADOS */}
            <div className="space-y-4 pt-4">
                <div className="flex items-center justify-between px-2">
                    <h3 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em]">
                        {hasSearched ? `Resultados de la búsqueda (${displayedResults.length})` : 'Primeros 20 resultados detectados'}
                    </h3>
                </div>

                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                    <table className="w-full text-left border-collapse table-fixed">
                        <thead className="bg-gray-50/80 border-b border-gray-200">
                            <tr>
                                <th className="p-5 w-24 text-[10px] font-black text-gray-500 uppercase tracking-widest">ID</th>
                                <th className="p-5 w-[20%] text-[10px] font-black text-gray-500 uppercase tracking-widest">Tipo</th>
                                <th className="p-5 text-[10px] font-black text-gray-500 uppercase tracking-widest">Objeto</th>
                                <th className="p-5 w-[15%] text-[10px] font-black text-gray-500 uppercase tracking-widest">Entidad</th>
                                <th className="p-5 w-24 text-center text-[10px] font-black text-gray-500 uppercase tracking-widest">Estado</th>
                                <th className="p-5 w-20"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {displayedResults.length > 0 ? displayedResults.map((item) => (
                                <tr key={item.id} className="hover:bg-red-50/5 transition-colors group">
                                    <td className="p-5 text-sm font-mono font-bold text-gray-400">{item.id}</td>
                                    <td className="p-5 text-[11px] font-bold text-gray-600 uppercase leading-tight">{item.tipo}</td>
                                    <td className="p-5">
                                        <p className="text-sm text-gray-500 font-medium line-clamp-1 italic">{item.objeto}</p>
                                    </td>
                                    <td className="p-5">
                                        <p className="text-[12px] font-bold text-gray-700 truncate underline underline-offset-4 decoration-gray-200">{item.entidad}</p>
                                    </td>
                                    <td className="p-5 text-center">
                                        <span className={`px-2 py-1 rounded text-[10px] font-black uppercase ${item.estado === 'Trámite' ? 'bg-blue-50 text-blue-600' : item.estado === 'Denunciado' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                                            {item.estado}
                                        </span>
                                    </td>
                                    <td className="p-5 text-center">
                                        <button
                                            onClick={onSelectConvenio}
                                            className="p-2 text-gray-300 hover:text-red-800 transition-colors"
                                            title="Ver Ficha"
                                        >
                                            <Eye size={20} />
                                        </button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={6} className="p-10 text-center text-gray-400 italic text-sm">
                                        No se encontraron convenios con los criterios seleccionados.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>

                    <div className="p-6 bg-gray-50/50 text-center border-t border-gray-100">
                        <button
                            onClick={() => {
                                fetchConvenios();
                                onGoToGestion?.();
                            }}
                            className="text-[10px] font-black text-red-800 uppercase tracking-[0.3em] hover:underline"
                        >
                            Ver todos los resultados en Búsqueda Avanzada
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LandingSearch;

//import React, { useState, useMemo, useRef } from 'react';
//import { Search, ChevronDown, Calendar, Eye, XCircle } from 'lucide-react';
//import { TIPOS_CONVENIO, CENTROS_UCM, ENTIDADES_EXTERNAS } from '../constants';
//import { useConvenioStore } from '../store/useConvenioStore';

//interface LandingSearchProps {
//  onGoToGestion: () => void;
//  onSelectConvenio: () => void;
//}

//const LandingSearch: React.FC<LandingSearchProps> = ({ onGoToGestion, onSelectConvenio }) => {
//  const { fetchConvenios } = useConvenioStore();
//  // Estado de filtros
//  const [filters, setFilters] = useState({
//    id: '',
//    tipo: '',
//    estado: '',
//    objeto: '',
//    centro: '',
//    entidad: '',
//    fechaInicio: '',
//    fechaFin: ''
//  });

//  // Base de datos simulada (60 registros para tener variedad)
//  const allData = useMemo(() => {
//    return Array.from({ length: 60 }, (_, i) => ({
//      id: (27000 - i).toString(),
//      tipo: TIPOS_CONVENIO[i % TIPOS_CONVENIO.length],
//      objeto: `Proyecto de colaboración número ${i + 1} para el desarrollo de actividades académicas y de investigación.`,
//      entidad: ENTIDADES_EXTERNAS[i % ENTIDADES_EXTERNAS.length] || 'Entidad Externa Colaboradora',
//      estado: i % 5 === 0 ? 'Trámite' : (i % 7 === 0 ? 'Denunciado' : 'Vigente'),
//      centro: CENTROS_UCM[i % CENTROS_UCM.length]
//    }));
//  }, []);

//  // Estado de resultados mostrados
//  const [displayedResults, setDisplayedResults] = useState(allData.slice(0, 20));
//  const [hasSearched, setHasSearched] = useState(false);

//  // Manejador de cambios en filtros
//  const handleChange = (key: string, value: string) => {
//    setFilters(prev => ({ ...prev, [key]: value }));
//  };

//  // Función de búsqueda
//  const handleSearch = () => {
//    setHasSearched(true);
//    const filtered = allData.filter(item => {
//      const matchId = !filters.id || item.id.includes(filters.id);
//      const matchTipo = !filters.tipo || filters.tipo === 'Cualquiera' || item.tipo === filters.tipo;
//      const matchEstado = !filters.estado || filters.estado === 'Cualquiera' || item.estado === filters.estado;
//      const matchObjeto = !filters.objeto || item.objeto.toLowerCase().includes(filters.objeto.toLowerCase());
//      const matchCentro = !filters.centro || filters.centro === 'Cualquiera' || item.centro === filters.centro;
//      const matchEntidad = !filters.entidad || filters.entidad === 'Cualquiera' || item.entidad === filters.entidad;

//      return matchId && matchTipo && matchEstado && matchObjeto && matchCentro && matchEntidad;
//    });
//    setDisplayedResults(filtered.slice(0, 20)); // Limitamos a 20 resultados
//  };

//  const handleClear = () => {
//    setFilters({
//      id: '',
//      tipo: '',
//      estado: '',
//      objeto: '',
//      centro: '',
//      entidad: '',
//      fechaInicio: '',
//      fechaFin: ''
//    });
//    setDisplayedResults(allData.slice(0, 20));
//    setHasSearched(false);
//  };

//  return (
//    <div className="p-8 max-w-[1400px] mx-auto space-y-10 animate-fadeIn relative">

//      {/* BLOQUE DE BÚSQUEDA INTEGRADA */}
//      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
//        <div className="flex items-center justify-between mb-8">
//          <div className="flex items-center space-x-3">
//            <div className="w-1.5 h-6 bg-red-800 rounded-full"></div>
//            <h2 className="text-xl font-black text-gray-800 uppercase tracking-tight">Buscador Principal</h2>
//          </div>
//          {hasSearched && (
//            <button onClick={handleClear} className="flex items-center space-x-1 text-gray-400 hover:text-red-800 text-[10px] font-bold uppercase tracking-widest transition-colors">
//              <XCircle size={14} />
//              <span>Limpiar Filtros</span>
//            </button>
//          )}
//        </div>

//        <div className="space-y-8">
//          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-end">
//            <FormField
//              label="Id Convenio"
//              placeholder="Ej. 26928"
//              value={filters.id}
//              onChange={(e) => handleChange('id', e.target.value)}
//            />
//            <div className="md:col-span-2">
//              <SelectField
//                label="Tipo Convenio"
//                options={['Cualquiera', ...TIPOS_CONVENIO]}
//                value={filters.tipo}
//                onChange={(e) => handleChange('tipo', e.target.value)}
//              />
//            </div>
//            <SelectField
//              label="Estado"
//              options={['Cualquiera', 'Vigente', 'Trámite', 'Denunciado']}
//              value={filters.estado}
//              onChange={(e) => handleChange('estado', e.target.value)}
//            />
//          </div>

//          <div className="w-full">
//            <TextAreaField
//              label="Objeto del Convenio"
//              placeholder="Busque por palabras clave en el objeto..."
//              value={filters.objeto}
//              onChange={(e) => handleChange('objeto', e.target.value)}
//            />
//          </div>

//          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//            <SelectField
//              label="Centro Responsable UCM"
//              options={['Cualquiera', ...CENTROS_UCM]}
//              value={filters.centro}
//              onChange={(e) => handleChange('centro', e.target.value)}
//            />
//            <SelectField
//              label="Entidad Externa"
//              options={['Cualquiera', ...ENTIDADES_EXTERNAS]}
//              value={filters.entidad}
//              onChange={(e) => handleChange('entidad', e.target.value)}
//            />
//          </div>

//          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
//            <DateRangeField
//              label="Rango de Vigencia"
//              startValue={filters.fechaInicio}
//              onChangeStart={(e) => handleChange('fechaInicio', e.target.value)}
//              endValue={filters.fechaFin}
//              onChangeEnd={(e) => handleChange('fechaFin', e.target.value)}
//            />
//            <div className="flex items-end justify-end">
//              <button
//                onClick={handleSearch}
//                className="flex items-center space-x-3 px-12 py-3.5 bg-slate-800 text-white rounded-xl font-black shadow-lg hover:bg-slate-900 transition-all text-[11px] uppercase tracking-[0.2em] active:scale-95"
//              >
//                <Search size={18} />
//                <span>Realizar Búsqueda</span>
//              </button>
//            </div>
//          </div>
//        </div>
//      </div>

//      {/* LISTA DE RESULTADOS */}
//      <div className="space-y-4 pt-4">
//        <div className="flex items-center justify-between px-2">
//          <h3 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em]">
//            {hasSearched ? `Resultados de la búsqueda (${displayedResults.length})` : 'Primeros 20 resultados detectados'}
//          </h3>
//        </div>

//        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
//          <table className="w-full text-left border-collapse table-fixed">
//            <thead className="bg-gray-50/80 border-b border-gray-200">
//              <tr>
//                <th className="p-5 w-24 text-[10px] font-black text-gray-500 uppercase tracking-widest">ID</th>
//                <th className="p-5 w-[20%] text-[10px] font-black text-gray-500 uppercase tracking-widest">Tipo</th>
//                <th className="p-5 text-[10px] font-black text-gray-500 uppercase tracking-widest">Objeto</th>
//                <th className="p-5 w-[15%] text-[10px] font-black text-gray-500 uppercase tracking-widest">Entidad</th>
//                <th className="p-5 w-24 text-center text-[10px] font-black text-gray-500 uppercase tracking-widest">Estado</th>
//                <th className="p-5 w-20"></th>
//              </tr>
//            </thead>
//            <tbody className="divide-y divide-gray-100">
//              {displayedResults.length > 0 ? displayedResults.map((item) => (
//                <tr key={item.id} className="hover:bg-red-50/5 transition-colors group">
//                  <td className="p-5 text-sm font-mono font-bold text-gray-400">{item.id}</td>
//                  <td className="p-5 text-[11px] font-bold text-gray-600 uppercase leading-tight">{item.tipo}</td>
//                  <td className="p-5">
//                    <p className="text-sm text-gray-500 font-medium line-clamp-1 italic">{item.objeto}</p>
//                  </td>
//                  <td className="p-5">
//                    <p className="text-[12px] font-bold text-gray-700 truncate underline underline-offset-4 decoration-gray-200">{item.entidad}</p>
//                  </td>
//                  <td className="p-5 text-center">
//                    <span className={`px-2 py-1 rounded text-[10px] font-black uppercase ${item.estado === 'Trámite' ? 'bg-blue-50 text-blue-600' :
//                      item.estado === 'Denunciado' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
//                      }`}>
//                      {item.estado}
//                    </span>
//                  </td>
//                  <td className="p-5 text-center">
//                    <button
//                      onClick={onSelectConvenio}
//                      className="p-2 text-gray-300 hover:text-red-800 transition-colors"
//                      title="Ver Ficha"
//                    >
//                      <Eye size={20} />
//                    </button>
//                  </td>
//                </tr>
//              )) : (
//                <tr>
//                  <td colSpan={6} className="p-10 text-center text-gray-400 italic text-sm">
//                    No se encontraron convenios con los criterios seleccionados.
//                  </td>
//                </tr>
//              )}
//            </tbody>
//          </table>

//          <div className="p-6 bg-gray-50/50 text-center border-t border-gray-100">
//            <button
//              onClick={() => {
//                fetchConvenios();
//                onGoToGestion(); // This will show Dashboard, then user can go to Advanced? 
//                // Actually, onGoToGestion goes to dashboard.
//              }}
//              className="text-[10px] font-black text-red-800 uppercase tracking-[0.3em] hover:underline"
//            >
//              Ver todos los resultados en Búsqueda Avanzada
//            </button>
//          </div>
//        </div>
//      </div>
//    </div>
//  );
//};

///* COMPONENTES DE FORMULARIO REUTILIZADOS PARA COHERENCIA */

//const FormField = ({ label, placeholder, value, onChange }: { label: string, placeholder: string, value?: string, onChange?: (e: any) => void }) => (
//  <div className="flex flex-col group">
//    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 ml-1">{label}</label>
//    <input
//      type="text"
//      placeholder={placeholder}
//      value={value}
//      onChange={onChange}
//      className="py-2 border-b-2 border-gray-100 focus:outline-none focus:border-red-800 bg-transparent transition-colors text-sm font-bold text-gray-600 placeholder:text-gray-200"
//    />
//  </div>
//);

//const TextAreaField = ({ label, placeholder, value, onChange }: { label: string, placeholder: string, value?: string, onChange?: (e: any) => void }) => (
//  <div className="flex flex-col group">
//    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 ml-1">{label}</label>
//    <textarea
//      placeholder={placeholder}
//      rows={1}
//      value={value}
//      onChange={onChange}
//      className="py-2 border-b-2 border-gray-100 focus:outline-none focus:border-red-800 bg-transparent transition-colors text-sm font-bold text-gray-600 placeholder:text-gray-200 resize-none"
//    ></textarea>
//  </div>
//);

//const SelectField = ({ label, options, value, onChange }: { label: string, options: string[], value?: string, onChange?: (e: any) => void }) => (
//  <div className="flex flex-col relative group w-full">
//    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 ml-1">{label}</label>
//    <div className="relative border-b-2 border-gray-100 group-focus-within:border-red-800 transition-colors">
//      <select
//        className="w-full py-2 bg-transparent focus:outline-none appearance-none text-sm font-bold cursor-pointer text-gray-600"
//        value={value}
//        onChange={onChange}
//      >
//        {options.map((opt, i) => (
//          <option key={i} value={opt} className="text-gray-700 bg-white">{opt}</option>
//        ))}
//      </select>
//      <ChevronDown className="absolute right-0 top-2.5 text-gray-300 pointer-events-none" size={16} />
//    </div>
//  </div>
//);

//const DateRangeField = ({ label, startValue, onChangeStart, endValue, onChangeEnd }: { label: string, startValue?: string, onChangeStart?: (e: any) => void, endValue?: string, onChangeEnd?: (e: any) => void }) => {
//  const startRef = useRef<HTMLInputElement>(null);
//  const endRef = useRef<HTMLInputElement>(null);

//  const openPicker = (ref: React.RefObject<HTMLInputElement>) => {
//    if (ref.current?.showPicker) {
//      try { ref.current.showPicker(); } catch (e) { ref.current.focus(); }
//    } else { ref.current?.focus(); }
//  };

//  return (
//    <div className="space-y-4">
//      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block ml-1">{label}</label>
//      <div className="flex space-x-8 items-center">
//        <div className="flex-1 relative group">
//          <div className="flex items-center bg-white border-2 border-gray-100 rounded-xl px-4 py-2.5 focus-within:border-red-800 focus-within:ring-4 focus-within:ring-red-50 hover:border-red-200 transition-all shadow-sm">
//            <input
//              ref={startRef}
//              type="date"
//              className="w-full bg-transparent text-sm font-bold text-gray-700 outline-none cursor-pointer uppercase tracking-wider placeholder-transparent"
//              value={startValue}
//              onChange={onChangeStart}
//              onClick={() => openPicker(startRef)}
//            />
//            <Calendar
//              size={18}
//              className="text-gray-300 group-hover:text-red-800 group-focus-within:text-red-800 transition-colors cursor-pointer"
//              onClick={() => openPicker(startRef)}
//            />
//          </div>
//        </div>
//        <span className="text-gray-200 text-xs font-bold">—</span>
//        <div className="flex-1 relative group">
//          <div className="flex items-center bg-white border-2 border-gray-100 rounded-xl px-4 py-2.5 focus-within:border-red-800 focus-within:ring-4 focus-within:ring-red-50 hover:border-red-200 transition-all shadow-sm">
//            <input
//              ref={endRef}
//              type="date"
//              className="w-full bg-transparent text-sm font-bold text-gray-700 outline-none cursor-pointer uppercase tracking-wider placeholder-transparent"
//              value={endValue}
//              onChange={onChangeEnd}
//              onClick={() => openPicker(endRef)}
//            />
//            <Calendar
//              size={18}
//              className="text-gray-300 group-hover:text-red-800 group-focus-within:text-red-800 transition-colors cursor-pointer"
//              onClick={() => openPicker(endRef)}
//            />
//          </div>
//        </div>
//      </div>
//    </div>
//  );
//};

//export default LandingSearch;
