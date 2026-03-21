
import React, { useState } from 'react';
//import { COLORS } from '../../constants';
import { Plus, Edit2, Trash2, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import AlarmDetailModal from '../AlarmDetailModal';
import DeleteAlarmModal from '../DeleteAlarmModal';
import { COLORS } from '../../../constants';
import { SidebarSection, AuditLog } from '../../../types';
//import { SidebarSection, AuditLog } from '../../types';

interface AlarmasSectionProps {
  onNavigateToSection?: (section: SidebarSection) => void;
  onAddLog: (accion: AuditLog['accion'], campo: string, valorAnterior: string, valorNuevo: string) => void;
}

const ContextField = ({ label, value, flex }: { label: string, value: string, flex?: string }) => (
  <div className={`flex flex-col ${flex || ''}`}>
    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1 ml-1">{label}</span>
    <div className="bg-gray-200 p-2.5 rounded-lg border border-transparent text-sm font-semibold text-gray-800">{value}</div>
  </div>
);

const AlarmasSection: React.FC<AlarmasSectionProps> = ({ onNavigateToSection, onAddLog }) => {
  const [alarmas, setAlarmas] = useState([
    { id: '1', tipo: 'Fin Vigencia', prioridad: 'Alta', estado: 'Activa', descripcion: 'Fin de vigencia del convenio', fecha: '2025-08-24', objeto: 'Prácticas curriculares no remuneradas', entidad: 'CNMC' },
    { id: '2', tipo: 'Recordatorio', prioridad: 'Media', estado: 'Activa', descripcion: 'Pendiente correo confirmación fac. Derecho', fecha: '2025-01-23', objeto: 'Prácticas curriculares no remuneradas', entidad: 'CNMC' },
    { id: '3', tipo: 'Recordatorio', prioridad: 'Media', estado: 'Activa', descripcion: 'Pendiente respuesta CNMC', fecha: '2025-03-23', objeto: 'Prácticas curriculares no remuneradas', entidad: 'CNMC' },
    { id: '4', tipo: 'Recordatorio', prioridad: 'Baja', estado: 'Desactivada', descripcion: 'Pendiente recibo memoria', fecha: '2025-02-23', objeto: 'Prácticas curriculares no remuneradas', entidad: 'CNMC' },
    { id: '5', tipo: 'Auditoría', prioridad: 'Media', estado: 'Activa', descripcion: 'Revisión anual de cumplimiento', fecha: '2025-05-15', objeto: 'Prácticas curriculares no remuneradas', entidad: 'CNMC' },
    { id: '6', tipo: 'Recordatorio', prioridad: 'Alta', estado: 'Activa', descripcion: 'Enviar informe semestral a Rectorado', fecha: '2025-06-10', objeto: 'Prácticas curriculares no remuneradas', entidad: 'CNMC' },
    { id: '7', tipo: 'Fin Vigencia', prioridad: 'Alta', estado: 'Activa', descripcion: 'Aviso 3 meses antes de fin vigencia', fecha: '2025-05-24', objeto: 'Prácticas curriculares no remuneradas', entidad: 'CNMC' },
    { id: '8', tipo: 'Recordatorio', prioridad: 'Baja', estado: 'Activa', descripcion: 'Actualizar contactos en la ficha', fecha: '2025-07-01', objeto: 'Prácticas curriculares no remuneradas', entidad: 'CNMC' },
    { id: '9', tipo: 'Financiero', prioridad: 'Media', estado: 'Activa', descripcion: 'Comprobar ingreso primer plazo', fecha: '2025-08-20', objeto: 'Prácticas curriculares no remuneradas', entidad: 'CNMC' },
    { id: '10', tipo: 'Recordatorio', prioridad: 'Media', estado: 'Desactivada', descripcion: 'Archivo de documentación física', fecha: '2025-09-30', objeto: 'Prácticas curriculares no remuneradas', entidad: 'CNMC' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedAlarm, setSelectedAlarm] = useState<any>(null);
  const [alarmToDelete, setAlarmToDelete] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const totalItems = alarmas.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = alarmas.slice(indexOfFirstItem, indexOfLastItem);

  const handleOpenNewAlarm = () => {
    setSelectedAlarm(null);
    setIsModalOpen(true);
  };

  const handleSaveAlarm = (updatedData: any) => {
    const formattedDate = updatedData.fecha ? updatedData.fecha.split('-').reverse().join('/') : '';

    if (updatedData.id && alarmas.find(a => a.id === updatedData.id)) {
      const prevAlarm = alarmas.find(a => a.id === updatedData.id);
      
      const changes = [];
      if (prevAlarm?.descripcion !== updatedData.descripcion) changes.push('Descripción');
      if (prevAlarm?.fecha !== updatedData.fecha) changes.push('Fecha');
      if (prevAlarm?.prioridad !== updatedData.prioridad) changes.push('Prioridad');
      if (prevAlarm?.estado !== updatedData.estado) changes.push('Estado');

      onAddLog(
        'MODIFICACION', 
        `Alarma ${updatedData.id} ${changes.length > 0 ? `(${changes.join(', ')})` : ''}`, 
        `${prevAlarm?.tipo} - ${prevAlarm?.descripcion} (${prevAlarm?.prioridad})`, 
        `${updatedData.tipo} - ${updatedData.descripcion} (${updatedData.prioridad})`
      );
      setAlarmas(prev => prev.map(a => a.id === updatedData.id ? { ...a, ...updatedData } : a));
    } else {
      onAddLog(
        'CREACION', 
        'Nueva Alarma', 
        '-', 
        `[${updatedData.tipo}] ${updatedData.descripcion} (Prioridad: ${updatedData.prioridad}, Fecha: ${formattedDate})`
      );
      const newAlarm = {
        ...updatedData,
        id: (Date.now()).toString(), 
        objeto: 'Prácticas curriculares no remuneradas',
        entidad: 'CNMC'
      };
      setAlarmas(prev => [newAlarm, ...prev]);
    }
    setIsModalOpen(false);
  };

  const handleOpenDeleteModal = (alarm: any) => {
    setAlarmToDelete({
      id: alarm.id,
      descripcion: alarm.descripcion,
      convenioId: "26928"
    });
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (alarmToDelete) {
      onAddLog('ELIMINACION', 'Alarma', alarmToDelete.descripcion, '-');
      setAlarmas(prev => prev.filter(a => a.id !== alarmToDelete.id));
      setIsDeleteModalOpen(false);
      setAlarmToDelete(null);
      
      if (currentItems.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    }
  };

  const handleSaveAndGo = (updatedData: any) => {
    handleSaveAlarm(updatedData);
    if (onNavigateToSection) {
      onNavigateToSection('datos_generales');
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 animate-fadeIn">
      <div className="bg-white p-4 rounded-2xl flex gap-6 items-end mb-4 border border-gray-100 shadow-sm">
        <ContextField label="Id Convenio" value="26928" flex="w-32" />
        <ContextField label="Objeto" value="Prácticas curriculares no remuneradas" flex="flex-1" />
        <ContextField label="Entidad" value="Comisión Nacional de los Mercados y la Competencia" flex="flex-[1.5]" />
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <h3 className="text-xl font-black text-gray-800 uppercase tracking-tighter">Gestión de Alarmas</h3>
          <div className="bg-red-50 text-red-800 text-[10px] font-black px-2 py-0.5 rounded-full border border-red-100">{alarmas.filter(a => a.estado === 'Activa').length} ACTIVAS</div>
        </div>
        <button onClick={handleOpenNewAlarm} className="flex items-center space-x-2 px-6 py-2 rounded-xl text-white font-bold shadow-lg transition-all hover:scale-105 active:scale-95 text-xs" style={{ backgroundColor: COLORS.ucmMaroon }}><Plus size={16} /><span className="uppercase tracking-widest">Añadir Alarma</span></button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50/50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Tipo</th>
              <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Prioridad</th>
              <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Estado</th>
              <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Descripción</th>
              <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Fecha Alerta</th>
              <th className="px-6 py-5 text-center text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {currentItems.map((item) => (
              <tr key={item.id} className={`hover:bg-gray-50 transition-colors ${item.estado === 'Desactivada' ? 'opacity-60' : ''}`}>
                <td className="px-6 py-5"><div className="flex items-center text-sm font-bold text-gray-700"><Clock size={14} className="mr-2 text-gray-400" />{item.tipo}</div></td>
                <td className="px-6 py-5"><span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${item.prioridad === 'Alta' ? 'bg-red-50 text-red-700 border-red-100' : item.prioridad === 'Media' ? 'bg-blue-50 text-blue-700 border-blue-100' : 'bg-green-50 text-green-700 border-green-100'}`}>{item.prioridad}</span></td>
                <td className="px-6 py-5"><div className="flex items-center space-x-2"><div className={`w-2 h-2 rounded-full ${item.estado === 'Activa' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]' : 'bg-gray-300'}`}></div><span className="text-xs font-bold text-gray-500 uppercase tracking-tighter">{item.estado}</span></div></td>
                <td className="px-6 py-5 text-sm text-gray-600 font-medium">{item.descripcion}</td>
                <td className="px-6 py-5 text-sm font-black text-gray-800 tracking-tight">{item.fecha.split('-').reverse().join('/')}</td>
                <td className="px-6 py-5">
                  <div className="flex items-center justify-center space-x-2 text-gray-400">
                    <button 
                      onClick={() => { setSelectedAlarm(item); setIsModalOpen(true); }} 
                      className="p-1.5 border border-white rounded-lg hover:text-red-800 hover:border-red-800 hover:bg-red-50 transition-all" 
                      title="Editar alarma"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => handleOpenDeleteModal(item)}
                      className="p-1.5 border border-white rounded-lg hover:text-slate-800 hover:border-slate-800 hover:bg-slate-50 transition-all" 
                      title="Eliminar alarma"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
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
            <span>{indexOfFirstItem + 1}-{Math.min(indexOfLastItem, totalItems)} de {totalItems}</span>
            <div className="flex items-center space-x-2">
              <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} className={`w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 bg-white transition-all ${currentPage === 1 ? 'text-gray-300 cursor-default' : 'text-gray-600 hover:bg-gray-50'}`}><ChevronLeft size={16} /></button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button key={page} onClick={() => setCurrentPage(page)} className={`w-8 h-8 flex items-center justify-center rounded-lg border font-bold text-xs shadow-sm transition-all ${currentPage === page ? 'border-red-800 text-white bg-red-800' : 'border-gray-200 text-gray-400 bg-white hover:bg-gray-50'}`}>{page}</button>
              ))}
              <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages} className={`w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 bg-white transition-all ${currentPage === totalPages ? 'text-gray-300 cursor-default' : 'text-gray-600 hover:bg-gray-50'}`}><ChevronRight size={16} /></button>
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
        showGoToConvenio={false}
        convenioId="26928" 
        onGoToConvenio={() => {
           if(onNavigateToSection) onNavigateToSection('datos_generales');
           setIsModalOpen(false);
        }} 
      />

      <DeleteAlarmModal 
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        alarmData={alarmToDelete}
      />
    </div>
  );
};

export default AlarmasSection;
