
import React, { useState, useRef } from 'react';
import { 
  BarChart2, 
  Download, 
  Calendar, 
  Filter, 
  ChevronDown, 
  TrendingUp, 
  FileText, 
  PieChart, 
  Activity,
  ArrowUpRight,
  BadgeCheck as BadgeCheckIcon, 
  EuroIcon as Euro 
} from 'lucide-react';
import { COLORS, TIPOS_CONVENIO, CENTROS_UCM } from '../../constants';
/*import { COLORS, TIPOS_CONVENIO, CENTROS_UCM } from '../constants';*/

const ReportsView: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const startRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLInputElement>(null);

  // Datos para exportación
  const reportData = {
    kpis: [
      { label: "Total Convenios", value: "1.248", trend: "+12%" },
      { label: "Convenios Vigentes", value: "842", trend: "+5%" },
      { label: "En Trámite", value: "156", trend: "-2%" },
      { label: "Carga Económica", value: "2.4M €", trend: "+18%" }
    ],
    tableRows: [
      { centro: "FACULTAD DE DERECHO", convenios: 142, inversion: "450.000 €", growth: "+4.5%" },
      { centro: "FACULTAD DE MEDICINA", convenios: 98, inversion: "1.200.000 €", growth: "+12.2%" },
      { centro: "GABINETE DEL RECTOR", convenios: 45, inversion: "120.000 €", growth: "-1.8%" },
      { centro: "FACULTAD DE CIENCIAS QUÍMICAS", convenios: 76, inversion: "890.000 €", growth: "+8.1%" }
    ]
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 2000);
  };

  const handleExportExcel = () => {
    const headers = ['Métrica/Centro', 'Valor/Convenios', 'Tendencia/Inversión', 'Crecimiento'];
    
    // Preparar filas del CSV
    const rows = [
      ['INFORME ESTADÍSTICO DE CONVENIOS UCM'],
      [`Fecha de exportación: ${new Date().toLocaleString()}`],
      [],
      ['KPIs PRINCIPALES'],
      ['Métrica', 'Valor', 'Tendencia'],
      ...reportData.kpis.map(k => [k.label, k.value, k.trend]),
      [],
      ['DESGLOSE POR CENTRO RESPONSABLE'],
      ['Centro', 'Nº Convenios', 'Inversión', 'Crecimiento Anual'],
      ...reportData.tableRows.map(r => [r.centro, r.convenios, r.inversion, r.growth])
    ];

    const csvContent = rows.map(row => row.join(';')).join('\n');
    
    // Crear el blob con BOM para UTF-8 (compatibilidad Excel España)
    const blob = new Blob([`\ufeff${csvContent}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `informe_estadistico_ucm_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportPdf = () => {
    const originalTitle = document.title;
    document.title = `Informe_Convenios_UCM_${new Date().toISOString().split('T')[0]}`;
    window.print();
    setTimeout(() => {
      document.title = originalTitle;
    }, 500);
  };

  const openPicker = (ref: React.RefObject<HTMLInputElement>) => {
    if (ref.current?.showPicker) {
      try { ref.current.showPicker(); } catch (e) { ref.current.focus(); }
    } else { ref.current?.focus(); }
  };

  return (
    <div className="p-8 max-w-[1400px] mx-auto space-y-10 animate-fadeIn print:p-0">
      
      {/* CABECERA DE LA SECCIÓN */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-6 print:hidden">
        <div>
          <h2 className="text-3xl font-black text-gray-800 tracking-tight flex items-center">
            <BarChart2 className="mr-3 text-red-800" size={32} />
            Informes y Estadísticas
          </h2>
          <p className="text-sm text-gray-400 font-bold uppercase tracking-widest mt-1 ml-11">
            Análisis de actividad y seguimiento de convenios
          </p>
        </div>
        <div className="flex space-x-3 ml-11 md:ml-0">
          <button 
            onClick={handleExportPdf}
            className="flex items-center space-x-2 px-5 py-2 border-2 border-gray-200 rounded-xl text-[11px] font-black text-gray-500 hover:bg-gray-50 hover:text-red-800 hover:border-red-200 transition-all uppercase tracking-widest group"
          >
            <Download size={16} className="text-gray-400 group-hover:text-red-800 transition-colors" />
            <span>Exportar PDF</span>
          </button>
          <button 
            onClick={handleExportExcel}
            className="flex items-center space-x-2 px-5 py-2 text-white rounded-xl text-[11px] font-black shadow-lg hover:brightness-110 transition-all uppercase tracking-widest"
            style={{ backgroundColor: COLORS.ucmMaroon }}
          >
            <FileText size={16} />
            <span>Exportar Excel</span>
          </button>
        </div>
      </div>

      {/* Título solo para impresión */}
      <div className="hidden print:block mb-8 text-center border-b-2 border-red-800 pb-4">
        <h1 className="text-2xl font-black uppercase">Informe Estadístico de Convenios - UCM</h1>
        <p className="text-xs font-bold text-gray-500 mt-1">Generado el {new Date().toLocaleString()}</p>
      </div>

      {/* PANEL DE FILTROS */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-4 gap-6 items-end print:hidden">
        <div className="flex flex-col group">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 flex items-center">
            <Calendar size={12} className="mr-1" /> Rango de Fechas
          </label>
          <div className="flex items-center space-x-4">
            <div className="flex-1 relative">
                <div className="flex items-center bg-white border-2 border-gray-100 rounded-xl px-2 py-1.5 focus-within:border-red-800 focus-within:ring-2 focus-within:ring-red-50 hover:border-red-200 transition-all shadow-sm">
                    <input 
                      ref={startRef} 
                      type="date" 
                      className="w-full bg-transparent text-xs font-bold text-gray-600 outline-none cursor-pointer uppercase tracking-wide placeholder-transparent" 
                      onClick={() => openPicker(startRef)}
                    />
                    <Calendar size={14} className="text-gray-300 cursor-pointer hover:text-red-800" onClick={() => openPicker(startRef)} />
                </div>
            </div>
            <span className="text-gray-300 font-bold">—</span>
            <div className="flex-1 relative">
                <div className="flex items-center bg-white border-2 border-gray-100 rounded-xl px-2 py-1.5 focus-within:border-red-800 focus-within:ring-2 focus-within:ring-red-50 hover:border-red-200 transition-all shadow-sm">
                    <input 
                      ref={endRef} 
                      type="date" 
                      className="w-full bg-transparent text-xs font-bold text-gray-600 outline-none cursor-pointer uppercase tracking-wide placeholder-transparent" 
                      onClick={() => openPicker(endRef)}
                    />
                    <Calendar size={14} className="text-gray-300 cursor-pointer hover:text-red-800" onClick={() => openPicker(endRef)} />
                </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col group">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 flex items-center">
            <Filter size={12} className="mr-1" /> Tipo de Convenio
          </label>
          <div className="relative border-b-2 border-gray-100 group-focus-within:border-red-800 transition-colors">
            <select className="w-full py-1.5 bg-transparent text-sm font-bold text-gray-600 outline-none appearance-none cursor-pointer">
              <option>Todos los tipos</option>
              {TIPOS_CONVENIO.map((t, i) => <option key={i}>{t}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-0 top-2.5 text-gray-400 pointer-events-none" />
          </div>
        </div>

        <div className="flex flex-col group">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 flex items-center">
            <TrendingUp size={12} className="mr-1" /> Centro UCM
          </label>
          <div className="relative border-b-2 border-gray-100 group-focus-within:border-red-800 transition-colors">
            <select className="w-full py-1.5 bg-transparent text-sm font-bold text-gray-600 outline-none appearance-none cursor-pointer">
              <option>Cualquier centro</option>
              {CENTROS_UCM.map((c, i) => <option key={i}>{c}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-0 top-2.5 text-gray-400 pointer-events-none" />
          </div>
        </div>

        <button 
          onClick={handleGenerate}
          disabled={isGenerating}
          className={`w-full py-3 rounded-xl font-black text-[11px] uppercase tracking-[0.2em] transition-all flex items-center justify-center space-x-2 ${
            isGenerating ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-slate-800 text-white hover:bg-slate-900 shadow-md'
          }`}
        >
          {isGenerating ? (
            <>
              <div className="w-4 h-4 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin"></div>
              <span>Generando...</span>
            </>
          ) : (
            <>
              <Activity size={14} />
              <span>Actualizar Informe</span>
            </>
          )}
        </button>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 print:grid-cols-4">
        <KpiCard label="Total Convenios" value="1.248" trend="+12%" icon={<FileText className="text-red-800" />} />
        <KpiCard label="Convenios Vigentes" value="842" trend="+5%" icon={<BadgeCheckIcon className="text-green-600" />} />
        <KpiCard label="En Trámite" value="156" trend="-2%" icon={<TrendingUp className="text-blue-600" />} />
        <KpiCard label="Carga Económica" value="2.4M €" trend="+18%" icon={<Euro className="text-amber-600" />} />
      </div>

      {/* DASHBOARD ANALÍTICO */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 print:block">
        
        {/* GRÁFICO POR TIPO */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 print:shadow-none print:border-none print:mb-10">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-sm font-black text-gray-800 uppercase tracking-widest flex items-center">
              <PieChart size={18} className="mr-2 text-red-800" /> Distribución por Tipo de Convenio
            </h3>
            <button className="text-[10px] font-black text-red-800 uppercase hover:underline print:hidden">Ver detalle</button>
          </div>
          <div className="space-y-6">
            <ProgressBar label="02.- PRÁCTICAS ACADÉMICAS EXTERNAS" value={45} color="bg-red-800" />
            <ProgressBar label="01.- ACUERDO MARCO" value={28} color="bg-slate-700" />
            <ProgressBar label="12.- INVESTIGACIÓN" value={15} color="bg-slate-400" />
            <ProgressBar label="09.- ACCIONES ESPECÍFICAS" value={12} color="bg-gray-200" />
          </div>
        </div>

        {/* ESTADO DE VIGENCIA */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 print:shadow-none print:border-none">
          <h3 className="text-sm font-black text-gray-800 uppercase tracking-widest mb-8 flex items-center">
            <Activity size={18} className="mr-2 text-red-800" /> Estado de Vigencia
          </h3>
          <div className="flex flex-col items-center justify-center space-y-8 py-4">
            <div className="relative w-40 h-40">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-gray-100" />
                <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray={440} strokeDashoffset={440 * (1 - 0.72)} className="text-red-800" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-gray-800">72%</span>
                <span className="text-[9px] font-black text-gray-400 uppercase">Vigentes</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 w-full">
              <div className="text-center p-3 bg-gray-50 rounded-2xl">
                <p className="text-[9px] font-black text-gray-400 uppercase">Vencidos</p>
                <p className="text-lg font-black text-gray-700">306</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-2xl">
                <p className="text-[9px] font-black text-gray-400 uppercase">Próx. Venc.</p>
                <p className="text-lg font-black text-red-800">42</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* TABLA DE RESUMEN DE INFORME */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden print:shadow-none print:border-none print:mt-10">
        <div className="p-6 border-b border-gray-50 bg-gray-50/30 flex items-center justify-between">
          <h3 className="text-xs font-black text-gray-800 uppercase tracking-widest">Resumen del reporte actual</h3>
          <div className="flex items-center text-[10px] text-gray-400 font-bold uppercase tracking-tighter">
            Última actualización: Hoy, 09:42 AM
          </div>
        </div>
        <table className="w-full text-left">
          <thead className="bg-white border-b border-gray-100">
            <tr>
              <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Centro Responsable</th>
              <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Convenios</th>
              <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Inversión Estimada</th>
              <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Crecimiento Anual</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {reportData.tableRows.map((row, idx) => (
              <ReportRow key={idx} centro={row.centro} convenios={row.convenios} inversion={row.inversion} growth={row.growth} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* COMPONENTES INTERNOS ESTILIZADOS */

const KpiCard = ({ label, value, trend, icon }: { label: string, value: string, trend: string, icon: React.ReactNode }) => (
  <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-md transition-all border-l-4" style={{ borderLeftColor: COLORS.ucmMaroon }}>
    <div className="flex items-center justify-between mb-4 print:mb-2">
      <div className="p-3 bg-gray-50 rounded-2xl group-hover:scale-110 transition-transform print:p-0 print:bg-transparent">
        {icon}
      </div>
      <div className={`flex items-center text-[10px] font-black px-2 py-1 rounded-full ${trend.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'} print:px-0 print:bg-transparent`}>
        {trend}
        <ArrowUpRight size={10} className="ml-1" />
      </div>
    </div>
    <div>
      <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.15em] mb-1">{label}</p>
      <p className="text-3xl font-black text-gray-800 tracking-tighter print:text-xl">{value}</p>
    </div>
  </div>
);

const ProgressBar = ({ label, value, color }: { label: string, value: number, color: string }) => (
  <div className="space-y-2">
    <div className="flex justify-between text-[11px] font-black text-gray-600 uppercase tracking-tight">
      <span className="truncate pr-4">{label}</span>
      <span className="text-gray-800">{value}%</span>
    </div>
    <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden print:border print:border-gray-200">
      <div className={`h-full ${color} rounded-full transition-all duration-1000`} style={{ width: `${value}%` }}></div>
    </div>
  </div>
);

const ReportRow: React.FC<{ centro: string, convenios: number, inversion: string, growth: string }> = ({ centro, convenios, inversion, growth }) => (
  <tr className="hover:bg-gray-50 transition-colors">
    <td className="px-8 py-5 text-sm font-black text-gray-700 tracking-tight">{centro}</td>
    <td className="px-8 py-5 text-sm text-gray-600">{convenios}</td>
    <td className="px-8 py-5 text-sm font-bold text-gray-800">{inversion}</td>
    <td className="px-8 py-5">
      <span className={`text-xs font-black ${growth.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
        {growth}
      </span>
    </td>
  </tr>
);

export default ReportsView;
