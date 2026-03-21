
import React, { useState, useMemo } from 'react';
import { History, User, ChevronLeft, ChevronRight, Filter, Search, ArrowLeft, Download, Calendar, X } from 'lucide-react';
import { COLORS } from '../../constants';
import { AuditLog } from '../../types';

interface AuditoriaSectionProps {
  logs: AuditLog[];
  onBack: () => void;
}

const ContextField = ({ label, value, flex }: { label: string, value: string, flex?: string }) => (
  <div className={`flex flex-col ${flex || ''}`}>
    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1 ml-1">{label}</span>
    <div className="bg-white p-2.5 rounded-lg border border-gray-200 text-sm font-semibold text-gray-500 shadow-sm">
      {value}
    </div>
  </div>
);

const AuditoriaSection: React.FC<AuditoriaSectionProps> = ({ logs, onBack }) => {
  const [filterText, setFilterText] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [showAdvanced, setShowAdvanced] = useState(false);
  
  // Filtros avanzados
  const [advFilters, setAdvFilters] = useState({
    fechaDesde: '',
    fechaHasta: '',
    accion: 'TODAS',
    usuario: 'TODOS'
  });

  const filteredLogs = useMemo(() => {
    let result = logs;
    
    // Filtro de texto general
    if (filterText) {
      const lower = filterText.toLowerCase();
      result = result.filter(log => 
        log.usuario.toLowerCase().includes(lower) || 
        log.campo.toLowerCase().includes(lower) ||
        log.accion.toLowerCase().includes(lower)
      );
    }

    // Filtros avanzados
    if (advFilters.accion !== 'TODAS') {
      result = result.filter(log => log.accion === advFilters.accion);
    }
    
    // Aquí se podrían añadir las comparaciones de fechas si los datos fuesen Date objects
    
    return result;
  }, [logs, filterText, advFilters]);

  const totalItems = filteredLogs.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredLogs.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className="p-10 max-w-7xl mx-auto space-y-8 animate-fadeIn bg-white min-h-screen relative pb-24">
      
      <div className="border-b-2 border-gray-100 pb-4 flex justify-between items-end">
        <h2 className="text-2xl font-black text-gray-800 tracking-tight flex items-center">
            <History className="mr-3 text-red-800" size={28} />
            Registro de Auditoría - Historial de Cambios
        </h2>
        <button className="flex items-center space-x-2 px-4 py-2 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-200 transition-colors">
          <Download size={14} />
          <span>Descargar Log</span>
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl flex gap-6 items-end mb-4 border border-gray-100 shadow-sm">
        <ContextField label="Id Convenio" value="26928" flex="w-32" />
        <ContextField label="Objeto" value="Prácticas curriculares no remuneradas" flex="flex-1" />
        <ContextField label="Entidad" value="Comisión Nacional de los Mercados y la Competencia" flex="flex-[1.5]" />
      </div>

      <div className="flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <div className="bg-blue-50 text-blue-800 text-[10px] font-black px-3 py-1 rounded-full border border-blue-100 uppercase tracking-widest">
              {totalItems} movimientos detectados
          </div>
          
          <div className="flex space-x-3">
              <div className="relative">
                  <input 
                    type="text" 
                    value={filterText}
                    onChange={(e) => { setFilterText(e.target.value); setCurrentPage(1); }}
                    placeholder="Filtrar por usuario, acción o campo..." 
                    className="pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-xs outline-none focus:border-red-800 transition-all w-80 bg-white text-gray-500 shadow-sm" 
                  />
                  <Search size={14} className="absolute left-3.5 top-2.5 text-gray-400" />
              </div>
              <button 
                onClick={() => setShowAdvanced(!showAdvanced)}
                className={`flex items-center space-x-2 px-4 py-2 border rounded-xl text-xs font-bold transition-all ${
                  showAdvanced ? 'bg-red-800 text-white border-red-800' : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
                }`}
              >
                  <Filter size={14} />
                  <span>Filtros avanzados</span>
              </button>
          </div>
        </div>

        {/* PANEL DE FILTROS AVANZADOS */}
        {showAdvanced && (
          <div className="bg-gray-50/50 p-6 rounded-2xl border border-gray-200 shadow-inner grid grid-cols-1 md:grid-cols-4 gap-6 animate-fadeIn">
            <div className="flex flex-col space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Fecha Desde</label>
              <input type="date" className="p-2 border border-gray-200 rounded-lg text-xs outline-none focus:border-red-800" />
            </div>
            <div className="flex flex-col space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Fecha Hasta</label>
              <input type="date" className="p-2 border border-gray-200 rounded-lg text-xs outline-none focus:border-red-800" />
            </div>
            <div className="flex flex-col space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Tipo de Acción</label>
              <select 
                value={advFilters.accion}
                onChange={(e) => setAdvFilters({...advFilters, accion: e.target.value})}
                className="p-2 border border-gray-200 rounded-lg text-xs outline-none focus:border-red-800 bg-white cursor-pointer"
              >
                <option value="TODAS">Todas las acciones</option>
                <option value="CREACION">CREACIÓN</option>
                <option value="MODIFICACION">MODIFICACIÓN</option>
                <option value="ELIMINACION">ELIMINACIÓN</option>
                <option value="EXPORTACION">EXPORTACIÓN</option>
              </select>
            </div>
            <div className="flex items-end">
              <button 
                onClick={() => setAdvFilters({fechaDesde:'', fechaHasta:'', accion:'TODAS', usuario:'TODOS'})}
                className="w-full py-2 bg-white border border-gray-300 rounded-lg text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-red-800 hover:border-red-800 transition-all flex items-center justify-center space-x-2"
              >
                <X size={12} />
                <span>Limpiar Filtros</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden min-h-[400px]">
        <table className="w-full text-left">
          <thead className="bg-gray-50/50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Fecha / Hora</th>
              <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Usuario</th>
              <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Acción</th>
              <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Entidad Afectada</th>
              <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Valor Anterior</th>
              <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Valor Nuevo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {currentItems.length > 0 ? currentItems.map((log) => (
              <tr key={log.id} className="hover:bg-gray-50 transition-colors group">
                <td className="px-6 py-5 text-xs font-mono font-bold text-gray-500">{log.fecha}</td>
                <td className="px-6 py-5">
                  <div className="flex items-center text-sm font-bold text-gray-700">
                    <User size={14} className="mr-2 text-gray-400" />
                    {log.usuario}
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${
                    log.accion === 'CREACION' ? 'bg-green-50 text-green-700 border-green-100' : 
                    log.accion === 'MODIFICACION' ? 'bg-blue-50 text-blue-700 border-blue-100' : 
                    log.accion === 'EXPORTACION' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                    'bg-red-50 text-red-700 border-red-100'
                  }`}>
                    {log.accion}
                  </span>
                </td>
                <td className="px-6 py-5 text-sm font-black text-gray-800">{log.campo}</td>
                <td className="px-6 py-5 text-xs text-gray-400 italic">
                  <div className="max-w-[150px] truncate" title={log.valorAnterior}>{log.valorAnterior}</div>
                </td>
                <td className="px-6 py-5 text-xs font-bold text-gray-700">
                  <div className="max-w-[150px] truncate" title={log.valorNuevo}>{log.valorNuevo}</div>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={6} className="p-20 text-center text-gray-300 italic">No se han encontrado registros con los filtros actuales.</td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="p-4 bg-gray-50/30 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500 font-bold uppercase tracking-tight">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <span>Filas por página:</span>
              <select 
                value={itemsPerPage} 
                onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }}
                className="bg-transparent border-b border-gray-300 pb-0.5 outline-none cursor-pointer focus:border-red-800 text-gray-700 font-bold"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
            </div>
            <span>Mostrando {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, totalItems)} de {totalItems}</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="px-4">Página {currentPage} de {totalPages}</span>
            <button 
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-12 flex justify-start">
        <button 
          onClick={onBack}
          className="flex items-center space-x-2 px-5 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-full font-bold shadow-md transition-all active:scale-95 text-[13px]"
        >
          <ArrowLeft size={16} />
          <span>Volver al Convenio</span>
        </button>
      </div>
    </div>
  );
};

export default AuditoriaSection;
