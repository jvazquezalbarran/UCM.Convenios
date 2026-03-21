
import React, { useState, useMemo, useEffect } from 'react';
import { Eye, FileSpreadsheet, Search, X, ArrowUpDown, ChevronLeft, ChevronRight, ListFilter, Loader2, AlertCircle } from 'lucide-react';
import { useConvenioStore } from '../store/useConvenioStore';

interface SearchResultsProps {
  onSelectConvenio: () => void;
}

type SortField = 'id' | 'tipo' | 'entidad' | null;
type SortDirection = 'asc' | 'desc';

const Tooltip: React.FC<{ text: string; children: React.ReactNode }> = ({ text, children }) => {
  return (
    <div className="group relative flex items-center w-full">
      {children}
      <div className="absolute bottom-full mb-3 hidden group-hover:block z-50 w-80 bg-white text-gray-500 text-[12px] p-4 rounded-xl shadow-2xl border border-gray-100 pointer-events-none transition-all duration-200 animate-fadeIn">
        <div className="relative leading-relaxed font-medium">
          {text}
          <div className="absolute -bottom-[22px] left-6 w-4 h-4 bg-white border-r border-b border-gray-100 rotate-45"></div>
        </div>
      </div>
    </div>
  );
};

const SearchResults: React.FC<SearchResultsProps> = ({ onSelectConvenio }) => {
  const { convenios, isLoading, error, fetchConvenios } = useConvenioStore();
  const [filterTipo, setFilterTipo] = useState('');
  const [filterObjeto, setFilterObjeto] = useState('');
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  useEffect(() => {
    setCurrentPage(1);
    // Si no hay convenios, forzamos una carga para asegurar que se vea el spinner
    if (convenios.length === 0) {
      fetchConvenios();
    }
  }, [filterTipo, filterObjeto, sortField, itemsPerPage, convenios, fetchConvenios]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filteredAndSortedData = useMemo(() => {
    let result = [...convenios];
    if (filterTipo) result = result.filter(item => item.tipo.toLowerCase().includes(filterTipo.toLowerCase()));
    if (filterObjeto) result = result.filter(item => item.objeto.toLowerCase().includes(filterObjeto.toLowerCase()));
    if (sortField) {
      result.sort((a, b) => {
        let valA = (a[sortField] || '').toLowerCase();
        let valB = (b[sortField] || '').toLowerCase();
        if (sortField === 'id') return sortDirection === 'asc' ? parseInt(a.id) - parseInt(b.id) : parseInt(b.id) - parseInt(a.id);
        if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
        if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return result;
  }, [filterTipo, filterObjeto, sortField, sortDirection, convenios]);

  const totalItems = filteredAndSortedData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredAndSortedData.slice(startIndex, startIndex + itemsPerPage);

  const handleExportToExcel = () => {
    if (filteredAndSortedData.length === 0) return;

    const headers = ['Id', 'Tipo Convenio', 'Objeto', 'Entidad'];
    const csvRows = filteredAndSortedData.map(item => [
      item.id,
      item.tipo,
      `"${item.objeto.replace(/"/g, '""')}"`, // Escapar comillas dobles y encerrar en comillas
      item.entidad
    ]);

    // Usamos punto y coma como separador para mejor compatibilidad con Excel en España
    const csvContent = [
      headers.join(';'),
      ...csvRows.map(row => row.join(';'))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'resultados_busqueda_convenios_ucm.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-8 max-w-[1400px] mx-auto animate-fadeIn space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h2 className="text-2xl font-black text-gray-800 tracking-tight">Resultado de la búsqueda</h2>
          <p className="text-[11px] text-gray-400 font-bold mt-1 uppercase tracking-[0.15em]">Total registros encontrados: <span className="text-red-800 font-black">{totalItems}</span></p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => fetchConvenios()}
            disabled={isLoading}
            className="flex items-center space-x-2 px-6 py-2.5 bg-gray-100 text-gray-700 rounded-xl font-black shadow-sm hover:bg-gray-200 transition-all active:scale-95 text-[11px] uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>REFRESCAR</span>
            <Loader2 size={16} className={isLoading ? "animate-spin" : ""} />
          </button>
          <button
            onClick={handleExportToExcel}
            className="flex items-center space-x-2 px-6 py-2.5 bg-[#9d2235] text-white rounded-xl font-black shadow-lg hover:shadow-xl transition-all active:scale-95 text-[11px] uppercase tracking-widest"
          >
            <span>EXPORTAR DATOS</span>
            <FileSpreadsheet size={16} />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/40 border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse table-fixed">
          <thead>
            <tr className="bg-gray-50/70 border-b border-gray-200 divide-x divide-gray-100">
              <th className="p-5 w-28"><div className="flex items-center justify-between text-[11px] font-bold text-gray-500 uppercase tracking-widest"><span>Id</span><ArrowUpDown size={14} className={`cursor-pointer transition-colors ${sortField === 'id' ? 'text-red-800' : 'text-gray-300 hover:text-red-800'}`} onClick={() => handleSort('id')} /></div></th>
              <th className="p-5 w-[25%]"><div className="space-y-4"><div className="flex items-center justify-between text-[11px] font-bold text-gray-500 uppercase tracking-widest"><div className="flex items-center space-x-2"><ListFilter size={14} className="text-gray-400" /><span>Tipo Convenio</span></div><ArrowUpDown size={14} className={`cursor-pointer transition-colors ${sortField === 'tipo' ? 'text-red-800' : 'text-gray-300 hover:text-red-800'}`} onClick={() => handleSort('tipo')} /></div><div className="relative group"><div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Search size={14} className="text-gray-400 group-focus-within:text-red-800 transition-colors" /></div><input type="text" value={filterTipo} onChange={(e) => setFilterTipo(e.target.value)} placeholder="Filtrar por tipo..." className="w-full pl-9 pr-8 py-2 bg-gray-100/50 border border-gray-200 rounded-xl outline-none text-xs text-gray-600 font-medium placeholder:text-gray-400 placeholder:italic transition-all focus:bg-white focus:ring-4 focus:ring-red-50 focus:border-red-800" /></div></div></th>
              <th className="p-5"><div className="space-y-4"><div className="flex items-center justify-between text-[11px] font-bold text-gray-500 uppercase tracking-widest"><div className="flex items-center space-x-2"><ListFilter size={14} className="text-gray-400" /><span>Objeto del Convenio</span></div></div><div className="relative group"><div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Search size={14} className="text-gray-400 group-focus-within:text-red-800 transition-colors" /></div><input type="text" value={filterObjeto} onChange={(e) => setFilterObjeto(e.target.value)} placeholder="Buscar en el objeto..." className="w-full pl-9 pr-8 py-2 bg-gray-100/50 border border-gray-200 rounded-xl outline-none text-xs text-gray-600 font-medium placeholder:text-gray-400 placeholder:italic transition-all focus:bg-white focus:ring-4 focus:ring-red-50 focus:border-red-800" /></div></div></th>
              <th className="p-5 w-[20%]"><div className="flex items-center justify-between text-[11px] font-bold text-gray-500 uppercase tracking-widest"><span>Entidad</span><ArrowUpDown size={14} className={`cursor-pointer transition-colors ${sortField === 'entidad' ? 'text-red-800' : 'text-gray-300 hover:text-red-800'}`} onClick={() => handleSort('entidad')} /></div></th>
              <th className="p-5 w-24"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 min-h-[400px]">
            {isLoading ? (
              <tr>
                <td colSpan={5} className="p-20 text-center">
                  <div className="flex flex-col items-center space-y-4">
                    <Loader2 className="w-10 h-10 text-red-800 animate-spin" />
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Cargando convenios...</p>
                  </div>
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={5} className="p-20 text-center">
                  <div className="flex flex-col items-center space-y-4">
                    <AlertCircle className="w-10 h-10 text-red-600" />
                    <p className="text-sm font-bold text-red-600 uppercase tracking-widest">Error: {error}</p>
                    <button
                      onClick={() => useConvenioStore.getState().fetchConvenios()}
                      className="px-4 py-2 bg-red-100 text-red-800 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-red-200 transition-colors"
                    >
                      Reintentar
                    </button>
                  </div>
                </td>
              </tr>
            ) : currentItems.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-20 text-center text-gray-400 italic">No se encontraron resultados</td>
              </tr>
            ) : (
              currentItems.map((item, idx) => (
                <tr key={idx} className="hover:bg-red-50/10 transition-all group cursor-default">
                  <td className="p-6 text-sm text-gray-400 font-mono font-bold tracking-tighter">{item.id}</td>
                  <td className="p-6"><span className="text-sm text-gray-700 font-medium group-hover:text-red-800 transition-colors leading-snug">{item.tipo}</span></td>
                  <td className="p-6"><Tooltip text={item.objeto}><p className="text-sm text-gray-600 font-medium leading-relaxed line-clamp-2 pr-4">{item.objeto}</p></Tooltip></td>
                  <td className="p-6"><div className="flex items-center space-x-2"><div className="min-w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-red-800 transition-colors"></div><span className="text-sm text-gray-600 font-medium italic truncate">{item.entidad}</span></div></td>
                  <td className="p-6 text-center"><button onClick={onSelectConvenio} className="p-3 text-gray-300 hover:text-white hover:bg-red-800 rounded-2xl transition-all shadow-sm border border-transparent hover:border-red-900 group/btn" title="Ver detalle del convenio"><Eye size={20} className="group-hover/btn:scale-110 transition-transform" /></button></td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <div className="p-6 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-3 text-[11px] font-black text-gray-400 uppercase tracking-widest">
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
            <p className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em]">{`Resultados ${startIndex + 1}-${Math.min(startIndex + itemsPerPage, totalItems)} de ${totalItems}`}</p>
          </div>
          <div className="flex items-center space-x-2">
            <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} className={`w-10 h-10 flex items-center justify-center rounded-xl border border-gray-200 bg-white shadow-sm transition-all ${currentPage === 1 ? 'text-gray-300 cursor-default' : 'text-gray-600 hover:bg-gray-50'}`}><ChevronLeft size={20} /></button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button key={page} onClick={() => setCurrentPage(page)} className={`w-10 h-10 flex items-center justify-center rounded-xl border font-black text-xs shadow-sm transition-all ${currentPage === page ? 'border-red-800 text-white bg-red-800' : 'border-gray-200 text-gray-400 bg-white hover:bg-gray-50'}`}>{page}</button>
            ))}
            <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages} className={`w-10 h-10 flex items-center justify-center rounded-xl border border-gray-200 bg-white shadow-sm transition-all ${currentPage === totalPages ? 'text-gray-300 cursor-default' : 'text-gray-600 hover:bg-gray-50'}`}><ChevronRight size={20} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
