
import React, { useState } from 'react';
import { Bell, Eye, Search, AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react';
import { COLORS } from '../../constants';
import { SidebarSection } from '../../types';
import AlarmDetailModal from './AlarmDetailModal';
import { useConvenioStore } from '../store/useConvenioStore';
/*import { useConvenioStore } from './store/useConvenioStore';*/


interface DashboardProps {
  onNavigateToConvenio: (section: SidebarSection) => void;
  onNavigateToAdvanced: () => void;
  onSearch: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigateToConvenio, onNavigateToAdvanced, onSearch }) => {
  const { fetchConvenios } = useConvenioStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAlarm, setSelectedAlarm] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const [notifications, setNotifications] = useState([
    { id: '26928', objeto: 'Prácticas curriculares no remuneradas', entidad: 'Comisión Nacional de los Mercados y la Competencia', asunto: 'Vencimiento fecha firma', prioridad: 'Alta', fecha: '24/08/2025', estado: 'Activa' },
    { id: '26621', objeto: 'Estancias para TFG y TFM', entidad: 'Instituto de Salud Carlos III (ISCIII)', asunto: 'Actualización datos económicos', prioridad: 'Media', fecha: '12/09/2025', estado: 'Activa' },
    { id: '20371', objeto: 'Patrocinio del equipo y otras acciones', entidad: 'Club Deportivo Básico Hockey Complutense', asunto: 'Pendiente respuesta entidad', prioridad: 'Baja', fecha: '05/10/2025', estado: 'Activa' },
    { id: '26686', objeto: 'Colaboración con el programa "Generación Docentes"', entidad: 'Fundación Princesa de Girona', asunto: 'Vencimiento fecha firma', prioridad: 'Alta', fecha: '18/11/2025', estado: 'Activa' },
    { id: '214', objeto: 'Cooperación en Astrobiología JCVA', entidad: 'Universidad de McMaster', asunto: 'Actualización datos económicos', prioridad: 'Media', fecha: '20/12/2025', estado: 'Activa' },
    { id: '25410', objeto: 'Cátedra Extraordinaria de Transformación Social', entidad: 'Fundación La Caixa', asunto: 'Revisión memoria anual', prioridad: 'Media', fecha: '15/01/2026', estado: 'Activa' },
    { id: '24991', objeto: 'Acuerdo Marco de Colaboración Educativa', entidad: 'Ayuntamiento de Madrid', asunto: 'Firma pendiente Rectorado', prioridad: 'Alta', fecha: '02/02/2026', estado: 'Activa' },
    { id: '23882', objeto: 'Prácticas Externas Grado en Veterinaria', entidad: 'Clínica Veterinaria El Bosque', asunto: 'Convenio por denunciar', prioridad: 'Baja', fecha: '10/02/2026', estado: 'Activa' },
    { id: '27005', objeto: 'Investigación sobre Inteligencia Artificial', entidad: 'Google España SL', asunto: 'Vencimiento primer plazo', prioridad: 'Alta', fecha: '15/03/2026', estado: 'Activa' },
    { id: '26112', objeto: 'Programa de Voluntariado Universitario', entidad: 'Cruz Roja Española', asunto: 'Actualización contactos', prioridad: 'Media', fecha: '20/04/2026', estado: 'Activa' },
  ]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = notifications.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(notifications.length / itemsPerPage);

  const handleOpenAlarm = (alarm: any) => {
    setSelectedAlarm({
      ...alarm,
      tipo: alarm.asunto.includes('Vencimiento') ? 'Fin de vigencia' : 'Recordatorio',
      descripcion: alarm.asunto,
      estado: alarm.estado || 'Activa'
    });
    setIsModalOpen(true);
  };

  const handleSaveAlarm = (updatedData: any) => {
    setNotifications(prev => {
      if (updatedData.estado === 'Desactivada') {
        return prev.filter(item => item.id !== updatedData.id);
      }
      return prev.map(item =>
        item.id === updatedData.id
          ? {
            ...item,
            prioridad: updatedData.prioridad,
            asunto: updatedData.descripcion,
            fecha: updatedData.fecha,
            estado: updatedData.estado
          }
          : item
      );
    });
    setIsModalOpen(false);
  };

  const handleSaveAndGo = (updatedData: any) => {
    handleSaveAlarm(updatedData);
    // Al pulsar "Guardar e ir al convenio" desde el Dashboard, 
    // navegamos directamente a la ficha del convenio en la pestaña Datos Generales
    onNavigateToConvenio('datos_generales');
  };

  const handleSearchTrigger = () => {
    fetchConvenios();
    onSearch();
  };

  return (
    <div className="p-8 flex flex-col items-center space-y-12 animate-fadeIn">
      <div className="w-full max-w-4xl pt-4">
        <div className="text-center mb-6">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-[0.3em]">Buscador de Convenios</h3>
        </div>
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
            <Search size={22} className="text-gray-300 group-focus-within:text-red-800 transition-colors" />
          </div>
          <input
            type="text"
            placeholder="Buscar por ID, Entidad, Objeto o Centro Responsable..."
            className="w-full pl-16 pr-24 py-5 text-lg border-2 border-gray-100 rounded-2xl shadow-lg bg-white focus:outline-none focus:border-red-800 focus:ring-4 focus:ring-red-50 transition-all placeholder:text-gray-300 placeholder:italic font-medium"
            onKeyDown={(e) => e.key === 'Enter' && handleSearchTrigger()}
          />
          <button
            onClick={handleSearchTrigger}
            className="absolute right-3 top-3 bottom-3 px-7 rounded-xl text-white font-bold shadow-lg transition-all hover:brightness-110 active:scale-95 text-[11px] uppercase tracking-widest"
            style={{ backgroundColor: COLORS.ucmMaroon }}
          >
            Buscar
          </button>
        </div>
      </div>

      <div className="w-full max-w-[1300px] space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-bold text-gray-800 flex items-center">
            <Bell className="mr-3 text-red-800" size={22} />
            Alarmas y Notificaciones
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/80 border-b border-gray-100">
              <tr>
                <th className="px-5 py-4 w-12"></th>
                <th className="px-4 py-4 text-[11px] font-semibold text-gray-800 uppercase tracking-wider">Id Convenio</th>
                <th className="px-4 py-4 text-[11px] font-semibold text-gray-800 uppercase tracking-wider">Objeto</th>
                <th className="px-4 py-4 text-[11px] font-semibold text-gray-800 uppercase tracking-wider">Entidad</th>
                <th className="px-4 py-4 text-[11px] font-semibold text-gray-800 uppercase tracking-wider">Asunto</th>
                <th className="px-4 py-4 text-[11px] font-semibold text-gray-800 uppercase tracking-wider w-32">Prioridad</th>
                <th className="px-5 py-4 w-16"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {currentItems.map((item) => (
                <tr key={item.id} className="hover:bg-blue-50/30 transition-colors group">
                  <td className="px-5 py-4 text-center">
                    {item.prioridad === 'Alta' ? <AlertTriangle size={18} className="text-red-600 inline-block" /> : <Bell size={18} className="text-slate-700 inline-block" />}
                  </td>
                  <td className="px-4 py-4 text-[13px] font-medium text-slate-600">{item.id}</td>
                  <td className="px-4 py-4 text-[13px] text-slate-600 max-w-xs truncate">{item.objeto}</td>
                  <td className="px-4 py-4 text-[13px] text-slate-600 max-w-xs truncate">{item.entidad}</td>
                  <td className="px-4 py-4 text-[13px] text-slate-600">{item.asunto}</td>
                  <td className="px-4 py-4">
                    <span className={`px-2 py-0.5 rounded text-[12px] font-medium ${item.prioridad === 'Alta' ? 'text-red-600' : item.prioridad === 'Media' ? 'text-blue-600' : 'text-green-600'}`}>
                      {item.prioridad}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-center">
                    <button onClick={() => handleOpenAlarm(item)} className="text-slate-800 hover:text-red-800 transition-colors"><Eye size={20} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="p-4 bg-gray-50/30 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500 font-bold uppercase tracking-tight">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-3">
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
            </div>

            <div className="flex items-center space-x-12">
              <span>{indexOfFirstItem + 1}-{Math.min(indexOfLastItem, notifications.length)} de {notifications.length}</span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 bg-white transition-all ${currentPage === 1 ? 'text-gray-300 cursor-default' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  <ChevronLeft size={16} />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button key={page} onClick={() => setCurrentPage(page)} className={`w-8 h-8 flex items-center justify-center rounded-lg border font-bold text-xs shadow-sm transition-all ${currentPage === page ? 'border-red-800 text-white bg-red-800' : 'border-gray-200 text-gray-400 bg-white hover:bg-gray-50'}`}>
                    {page}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 bg-white transition-all ${currentPage === totalPages ? 'text-gray-300 cursor-default' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AlarmDetailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        alarmData={selectedAlarm}
        onSave={handleSaveAlarm}
        onSaveAndGo={handleSaveAndGo}
        showGoToConvenio={true} // Se accede desde Dashboard, mostramos el botón de navegación
        onGoToConvenio={() => onNavigateToConvenio('datos_generales')}
      />
    </div>
  );
};

export default Dashboard;
