
import React, { useState } from 'react';
//import { COLORS } from '../../constants';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import AdendaDetailModal from '../AdendaDetailModal';
import DeleteAdendaModal from '../DeleteAdendaModal';
import { COLORS } from '../../../constants';
import { AuditLog } from '../../../types';
// Add AuditLog import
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
const AdendasSection: React.FC<Props> = ({ onAddLog }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingAdenda, setEditingAdenda] = useState<any>(null);
  const [adendaToDelete, setAdendaToDelete] = useState<any>(null);
  const [adendas, setAdendas] = useState([
    { id: '1', tipo: 'Modificación', objeto: 'Adenda 1', fecha: '24/08/2025', hasDoc: true },
    { id: '2', tipo: 'Modificación', objeto: 'Adenda 2', fecha: '23/01/2025', hasDoc: true },
    { id: '3', tipo: 'Vigencia', objeto: 'Adenda 3', fecha: '23/03/2025', hasDoc: false },
    { id: '4', tipo: 'Vigencia', objeto: 'Adenda 4', fecha: '23/02/2025', hasDoc: true },
  ]);

  const convenioInfo = {
    id: "26928",
    objeto: "Prácticas curriculares no remuneradas",
    entidad: "Comisión Nacional de los Mercados y la Competencia"
  };

  const handleOpenNew = () => {
    setEditingAdenda(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (adenda: any) => {
    setEditingAdenda(adenda);
    setIsModalOpen(true);
  };

  const handleOpenDelete = (adenda: any) => {
    setAdendaToDelete({
      id: adenda.id,
      objeto: adenda.objeto,
      tipo: adenda.tipo, // Capture type for detailed logging
      convenioId: convenioInfo.id
    });
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (adendaToDelete) {
      // Detailed audit log for deletion
      onAddLog(
        'ELIMINACION', 
        'Adenda', 
        `[${adendaToDelete.tipo}] ${adendaToDelete.objeto}`, 
        '-'
      );
      setAdendas(prev => prev.filter(a => a.id !== adendaToDelete.id));
      setIsDeleteModalOpen(false);
      setAdendaToDelete(null);
    }
  };

  const handleSaveAdenda = (newData: any) => {
    const tipoLabel = newData.tipo === '1' ? 'Modificación' : 'Vigencia';
    const formattedDate = newData.fechaFirma ? newData.fechaFirma.split('-').reverse().join('/') : '—';

    if (newData.id) {
      // Editar existente
      const prevAdenda = adendas.find(a => a.id === newData.id);
      
      // Determine what changed for a better log
      const changes = [];
      if (prevAdenda?.objeto !== newData.objeto) changes.push('Objeto');
      if (prevAdenda?.tipo !== tipoLabel) changes.push('Tipo');
      if (prevAdenda?.fecha !== formattedDate) changes.push('Fecha');

      // Log modification only if something changed (or always if preferred, currently logging the transition)
      onAddLog(
        'MODIFICACION', 
        `Adenda ${newData.id} ${changes.length > 0 ? `(${changes.join(', ')})` : ''}`, 
        `${prevAdenda?.tipo} - ${prevAdenda?.objeto} (${prevAdenda?.fecha})`, 
        `${tipoLabel} - ${newData.objeto} (${formattedDate})`
      );

      setAdendas(prev => prev.map(a => a.id === newData.id ? {
        ...a,
        tipo: tipoLabel,
        objeto: newData.objeto,
        fecha: formattedDate,
        hasDoc: newData.hasDoc
      } : a));
    } else {
      // Añadir nueva
      const newId = (adendas.length > 0 ? Math.max(...adendas.map(a => parseInt(a.id))) + 1 : 1).toString();
      
      // Detailed creation log
      onAddLog(
        'CREACION', 
        'Adenda', 
        '-', 
        `[${tipoLabel}] ${newData.objeto} (Firma: ${formattedDate})`
      );

      setAdendas(prev => [...prev, {
        id: newId,
        tipo: tipoLabel,
        objeto: newData.objeto,
        fecha: formattedDate,
        hasDoc: newData.hasDoc
      }]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 animate-fadeIn">
      {/* Barra de Contexto Superior */}
      <div className="bg-white p-4 rounded-2xl flex gap-6 items-end mb-4 border border-gray-100 shadow-sm">
        <ContextField label="Id Convenio" value={convenioInfo.id} flex="w-32" />
        <ContextField label="Objeto" value={convenioInfo.objeto} flex="flex-1" />
        <ContextField label="Entidad" value={convenioInfo.entidad} flex="flex-[1.5]" />
      </div>

      <div className="flex justify-end">
        <button 
          onClick={handleOpenNew}
          className="flex items-center space-x-2 px-6 py-2 rounded-xl text-white font-bold shadow-sm transition-all hover:brightness-110 active:scale-95 text-xs"
          style={{ backgroundColor: COLORS.ucmMaroon }}
        >
          <Plus size={14} strokeWidth={3} />
          <span>Añadir Adenda</span>
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="p-4 text-[10px] font-bold text-gray-800 uppercase tracking-widest w-40">Tipo</th>
              <th className="p-4 text-[10px] font-bold text-gray-800 uppercase tracking-widest">Objeto</th>
              <th className="p-4 text-[10px] font-bold text-gray-800 uppercase tracking-widest w-32">Fecha Firma</th>
              <th className="p-4 text-[10px] font-bold text-gray-800 uppercase text-center w-24 tracking-widest">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {adendas.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                <td className="p-4 text-sm text-gray-700 font-medium">{item.tipo}</td>
                <td className="p-4 text-sm text-gray-600 leading-relaxed">{item.objeto}</td>
                <td className="p-4 text-sm text-gray-700">{item.fecha}</td>
                <td className="p-4">
                  <div className="flex items-center justify-center space-x-3 text-gray-400">
                    <button onClick={() => handleOpenEdit(item)} className="p-1.5 border border-white rounded-lg hover:text-green-600 transition-all" title="Editar"><Edit2 size={16} /></button>
                    <button onClick={() => handleOpenDelete(item)} className="p-1.5 border border-white rounded-lg hover:text-red-600 transition-all" title="Eliminar"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
            {adendas.length === 0 && (
              <tr>
                <td colSpan={4} className="p-10 text-center text-gray-400 italic text-sm">No hay adendas registradas para este convenio.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <AdendaDetailModal 
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingAdenda(null);
        }}
        onSave={handleSaveAdenda}
        convenioInfo={convenioInfo}
        initialData={editingAdenda}
      />

      <DeleteAdendaModal 
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setAdendaToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        adendaData={adendaToDelete}
      />
    </div>
  );
};

export default AdendasSection;
