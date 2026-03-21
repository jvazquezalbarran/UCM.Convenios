
import { Check, Plus, Eye, Edit2, Trash2, Download, ChevronLeft, ChevronRight } from 'lucide-react';
import React, { useState } from 'react';
import { COLORS } from '../../../constants';
import { AuditLog } from '../../../types';
import AsientoDetailModal from '../AsientoDetailModal';
import DeleteAsientoModal from '../DeleteAsientoModal';
import ExportAsientosModal from '../ExportAsientosModal';
import PdfPreviewModal from '../PdfPreviewModal';
//import { COLORS } from '../../constants';
//import { Plus, Eye, Edit2, Trash2, Download, ChevronLeft, ChevronRight, Check } from 'lucide-react';
//import AsientoDetailModal from '../AsientoDetailModal';
//import DeleteAsientoModal from '../DeleteAsientoModal';
//import ExportAsientosModal from '../ExportAsientosModal';
//import PdfPreviewModal from '../PdfPreviewModal';
//// Add AuditLog import
//import { AuditLog } from '../../types';

const ContextField = ({ label, value, flex }: { label: string, value: string, flex?: string }) => (
  <div className={`flex flex-col ${flex || ''}`}>
    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1 ml-1">{label}</span>
    <div className="bg-gray-200 p-2.5 rounded-lg border border-transparent text-sm font-semibold text-gray-800">{value}</div>
  </div>
);

const CustomCheckbox = ({ checked, onChange }: { checked?: boolean, onChange?: () => void }) => (
  <div 
    onClick={onChange}
    className={`w-5 h-5 rounded-md border-2 transition-all cursor-pointer flex items-center justify-center ${
      checked 
        ? 'bg-[#9d2235] border-[#9d2235] shadow-sm shadow-red-100' 
        : 'bg-white border-gray-300 hover:border-[#9d2235]'
    }`}
  >
    {checked && <Check size={14} className="text-white" strokeWidth={4} />}
  </div>
);

// Define Props interface
interface Props {
  onAddLog: (accion: AuditLog['accion'], campo: string, valorAnterior: string, valorNuevo: string) => void;
}

// Update component definition to accept onAddLog prop
const AsientosSection: React.FC<Props> = ({ onAddLog }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isPdfPreviewOpen, setIsPdfPreviewOpen] = useState(false);
  const [selectedPdfTitle, setSelectedPdfTitle] = useState('');
  const [editingAsiento, setEditingAsiento] = useState<any>(null);
  const [asientoToDelete, setAsientoToDelete] = useState<any>(null);

  const [asientos, setAsientos] = useState([
    { id: 5, fecha: '25/10/2024', desc: 'Envío a Lorena el texto modificado y espero noticias', obs: true, hasDoc: true, naturaleza: 'Comunicación', tipo: 'Propuesta de Convenio', estado: 'Finalizado', datosRegistro: 'Se ha enviado el documento por correo electrónico a la oficina de prácticas.' },
    { id: 4, fecha: '25/10/2024', desc: 'Respuesta de Lola (OPE) con una pequeña modificacion', obs: false, hasDoc: false, naturaleza: 'Comunicación', tipo: 'Conformidad al Convenio', estado: 'Finalizado', datosRegistro: '' },
    { id: 3, fecha: '24/10/2024', desc: 'Reviso la propuesta y se la envio a Conchita y a la OPE. Espero noticias', obs: true, hasDoc: true, naturaleza: 'Convenio', tipo: 'Borrador de Convenio', estado: 'Finalizado', datosRegistro: 'Pendiente de validación por los servicios jurídicos.' },
    { id: 2, fecha: '23/10/2024', desc: 'Texto en el que estoy trabajando', obs: true, hasDoc: false, naturaleza: 'Convenio', tipo: 'Borrador de Convenio', estado: 'Borrador', datosRegistro: 'Faltan los anexos técnicos por definir.' },
    { id: 1, fecha: '23/10/2024', desc: 'Mail de Lorna (Derecho) con modelo de convenio según modelo de la CNMC', obs: false, hasDoc: true, naturaleza: 'Comunicación', tipo: 'Solicitud de Informe', estado: 'Finalizado', datosRegistro: '' },
  ]);

  const toggleSelect = (id: number) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleSelectAll = () => {
    if (selectedIds.length === asientos.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(asientos.map(a => a.id));
    }
  };

  const handleOpenNew = () => {
    setEditingAsiento(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: any) => {
    setEditingAsiento(item);
    setIsModalOpen(true);
  };

  const handleViewPdf = (item: any) => {
    setSelectedPdfTitle(item.desc);
    setIsPdfPreviewOpen(true);
  };

  const handleOpenDelete = (item: any) => {
    setAsientoToDelete({
      id: item.id,
      desc: item.desc,
      convenioId: "26928"
    });
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (asientoToDelete) {
      // Detailed audit log for deletion
      onAddLog(
        'ELIMINACION', 
        'Asiento', 
        `ID ${asientoToDelete.id}: ${asientoToDelete.desc}`, 
        '-'
      );
      setAsientos(prev => prev.filter(a => a.id !== asientoToDelete.id));
      setSelectedIds(prev => prev.filter(id => id !== asientoToDelete.id));
      setIsDeleteModalOpen(false);
      setAsientoToDelete(null);
      const remainingItems = asientos.length - 1;
      const totalPagesNew = Math.ceil(remainingItems / itemsPerPage);
      if (currentPage > totalPagesNew && totalPagesNew > 0) {
        setCurrentPage(totalPagesNew);
      }
    }
  };

  const handleSaveAsiento = (newData: any) => {
    const formattedDate = newData.fechaRegistro ? newData.fechaRegistro.split('-').reverse().join('/') : new Date().toLocaleDateString('es-ES');

    if (newData.id) {
      // Add audit log for modification
      const prevAsiento = asientos.find(a => a.id === newData.id);
      
      const changes = [];
      if (prevAsiento?.desc !== newData.descripcion) changes.push('Descripción');
      if (prevAsiento?.estado !== newData.estado) changes.push('Estado');
      
      onAddLog(
        'MODIFICACION', 
        `Asiento ${newData.id} ${changes.length > 0 ? `(${changes.join(', ')})` : ''}`, 
        `${prevAsiento?.tipo} - ${prevAsiento?.desc}`, 
        `${newData.tipo} - ${newData.descripcion}`
      );

      setAsientos(prev => prev.map(a => a.id === newData.id ? { ...a, ...newData, desc: newData.descripcion } : a));
    } else {
      const maxId = asientos.length > 0 ? Math.max(...asientos.map(a => a.id)) : 0;
      const newId = maxId + 1;
      const item = { ...newData, id: newId, desc: newData.descripcion };
      
      // Detailed audit log for creation
      onAddLog(
        'CREACION', 
        'Asiento', 
        '-', 
        `[${newData.naturaleza} - ${newData.tipo}] ${newData.descripcion} (${formattedDate})`
      );
      
      setAsientos(prev => [item, ...prev]);
      setCurrentPage(1); 
    }
    setIsModalOpen(false);
  };

  const handleExportAction = (destinationId: string) => {
    // Add audit log for export
    onAddLog(
      'EXPORTACION', 
      'Asientos', 
      `IDs seleccionados: ${selectedIds.join(', ')}`, 
      `Exportado a Convenio ID: ${destinationId}`
    );
    console.log(`Exportando asientos [${selectedIds.join(', ')}] de 26928 a ${destinationId}`);
    setIsExportModalOpen(false);
  };

  const totalItems = asientos.length;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = asientos.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const convenioInfo = {
    id: "26928",
    objeto: "Prácticas no remuneradas",
    entidad: "Comisión Nacional de los Mercados y la Competencia"
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 animate-fadeIn">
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
          <span>Añadir Asiento</span>
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="p-4 w-10">
                <div className="flex justify-center">
                  <CustomCheckbox 
                    checked={selectedIds.length === asientos.length && asientos.length > 0} 
                    onChange={handleSelectAll} 
                  />
                </div>
              </th>
              <th className="p-4 text-[10px] font-bold text-gray-800 uppercase text-center w-20 tracking-widest">Orden</th>
              <th className="p-4 text-[10px] font-bold text-gray-800 uppercase w-32 tracking-widest">Fecha Registro</th>
              <th className="p-4 text-[10px] font-bold text-gray-800 uppercase tracking-widest">Descripción</th>
              <th className="p-4 text-[10px] font-bold text-gray-800 uppercase text-center w-16 tracking-widest">Obs.</th>
              <th className="p-4 text-[10px] font-bold text-gray-800 uppercase text-center w-16 tracking-widest">Doc</th>
              <th className="p-4 text-[10px] font-bold text-gray-800 uppercase text-center w-24 tracking-widest">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {currentItems.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                <td className="p-4 text-center">
                  <div className="flex justify-center">
                    <CustomCheckbox checked={selectedIds.includes(item.id)} onChange={() => toggleSelect(item.id)} />
                  </div>
                </td>
                <td className="p-4 text-sm text-gray-700 text-center font-medium">{item.id}</td>
                <td className="p-4 text-sm text-gray-700">{item.fecha}</td>
                <td className="p-4 text-sm text-gray-600 leading-relaxed">{item.desc}</td>
                <td className="p-4 text-center">{item.obs && <Check size={16} className="text-gray-700 mx-auto" />}</td>
                <td className="p-4 text-center">
                  {item.hasDoc && (
                    <button 
                      onClick={() => handleViewPdf(item)} 
                      className="text-gray-400 hover:text-red-800 transition-all p-1.5 border border-white rounded-lg hover:bg-red-50" 
                      title="Ver Documento"
                    >
                      <Eye size={18} />
                    </button>
                  )}
                </td>
                <td className="p-4">
                  <div className="flex items-center justify-center space-x-3 text-gray-400">
                    <button onClick={() => handleOpenEdit(item)} className="p-1.5 border border-white rounded-lg hover:text-green-600 transition-all" title="Editar"><Edit2 size={16} /></button>
                    <button onClick={() => handleOpenDelete(item)} className="p-1.5 border border-white rounded-lg hover:text-red-600 transition-all" title="Eliminar"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="p-3 bg-white border-t border-gray-100 flex items-center justify-between">
          <button 
            onClick={() => setIsExportModalOpen(true)}
            disabled={selectedIds.length === 0}
            className={`flex items-center space-x-2 px-4 py-1.5 rounded-lg text-white font-bold shadow-sm transition-all text-[9px] uppercase tracking-widest ${
              selectedIds.length === 0 ? 'opacity-40 cursor-not-allowed bg-gray-400' : 'hover:brightness-110'
            }`} 
            style={{ backgroundColor: selectedIds.length > 0 ? COLORS.ucmMaroon : undefined }}
          >
            <span>EXPORTAR</span>
            <Download size={12} className="ml-1" />
          </button>
          <div className="flex items-center space-x-4 text-[10px] text-gray-500 font-bold uppercase tracking-tight">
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
            <span>{indexOfFirstItem + 1}-{Math.min(indexOfLastItem, totalItems)} de {totalItems}</span>
            <div className="flex items-center space-x-4">
              <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} className={`${currentPage === 1 ? 'text-gray-300' : 'text-gray-600'}`}><ChevronLeft size={16} /></button>
              <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages} className={`${currentPage === totalPages ? 'text-gray-300' : 'text-gray-600'}`}><ChevronRight size={16} /></button>
            </div>
          </div>
        </div>
      </div>

      <AsientoDetailModal 
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingAsiento(null);
        }}
        onSave={handleSaveAsiento}
        convenioInfo={convenioInfo}
        initialData={editingAsiento}
      />

      <DeleteAsientoModal 
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setAsientoToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        asientoData={asientoToDelete}
      />

      <ExportAsientosModal 
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        onExport={handleExportAction}
        sourceId={convenioInfo.id}
      />

      <PdfPreviewModal 
        isOpen={isPdfPreviewOpen}
        onClose={() => setIsPdfPreviewOpen(false)}
        title={selectedPdfTitle}
      />
    </div>
  );
};

export default AsientosSection;
