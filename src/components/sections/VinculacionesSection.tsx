
import React, { useState } from 'react';
import { PlusCircle, ExternalLink, Trash2 } from 'lucide-react';
import { COLORS } from '../../../constants';
import { AuditLog } from '../../../types';
import AddLinkingModal from '../AddLinkingModal';
import DeleteLinkingModal from '../DeleteLinkingModal';
//import { COLORS } from '../../constants';
//import AddLinkingModal from '../AddLinkingModal';
//import DeleteLinkingModal from '../DeleteLinkingModal';
//import { AuditLog } from '../../types';

interface VinculacionesSectionProps {
  onAddLog: (accion: AuditLog['accion'], campo: string, valorAnterior: string, valorNuevo: string) => void;
}

const ContextField = ({ label, value, flex }: { label: string, value: string, flex?: string }) => (
  <div className={`flex flex-col ${flex || ''}`}>
    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1 ml-1">{label}</span>
    <div className="bg-gray-200 p-2.5 rounded-lg border border-transparent text-sm font-semibold text-gray-800">
      {value}
    </div>
  </div>
);

const VinculacionesSection: React.FC<VinculacionesSectionProps> = ({ onAddLog }) => {
  const [vinculaciones, setVinculaciones] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [linkingToDelete, setLinkingToDelete] = useState<any>(null);

  const convenioInfo = {
    id: "26928",
    objeto: "Prácticas curriculares no remuneradas",
    entidad: "Comisión Nacional de los Mercados y la Competencia"
  };

  const handleAddLinking = (newLinking: any) => {
    onAddLog(
        'CREACION', 
        'Vinculación Convenio', 
        '-', 
        `[${newLinking.vinculacion}] ID: ${newLinking.idConvenio} - ${newLinking.descripcion}`
    );
    setVinculaciones(prev => [...prev, newLinking]);
  };

  const handleOpenDelete = (linking: any, index: number) => {
    setLinkingToDelete({
      ...linking,
      index,
      convenioId: convenioInfo.id
    });
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (linkingToDelete) {
      onAddLog(
        'ELIMINACION', 
        'Vinculación Convenio', 
        `[${linkingToDelete.vinculacion}] ID: ${linkingToDelete.idConvenio} - ${linkingToDelete.descripcion}`, 
        '-'
      );
      setVinculaciones(prev => prev.filter((_, i) => i !== linkingToDelete.index));
      setIsDeleteModalOpen(false);
      setLinkingToDelete(null);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 animate-fadeIn">
      {/* Barra de Contexto Superior */}
      <div className="bg-white p-4 rounded-2xl flex gap-6 items-end mb-4 border border-gray-100 shadow-sm">
        <ContextField label="Id Convenio" value={convenioInfo.id} flex="w-32" />
        <ContextField label="Objeto" value={convenioInfo.objeto} flex="flex-1" />
        <ContextField label="Entidad" value={convenioInfo.entidad} flex="flex-[1.5]" />
      </div>

      {/* Cabecera de Sección y Botón de Acción */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-700">Vinculaciones</h3>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-2 px-6 py-2 rounded-full text-white font-bold shadow-md transition-all hover:brightness-110 active:scale-95 text-xs"
            style={{ backgroundColor: COLORS.ucmMaroon }}
          >
            <PlusCircle size={14} />
            <span>Añadir Vinculación</span>
          </button>
        </div>

        {/* Tabla de Vinculaciones */}
        <div className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm min-h-[120px]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-50 bg-gray-50/30">
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest w-32">Id Convenio</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest w-48">Vinculación</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Descripción</th>
                <th className="p-4 w-24"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {vinculaciones.length > 0 ? (
                vinculaciones.map((v, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors group text-sm">
                    <td className="p-4 text-gray-800 font-bold font-mono">{v.idConvenio}</td>
                    <td className="p-4 text-gray-700 font-semibold">{v.vinculacion}</td>
                    <td className="p-4 text-gray-600 italic">"{v.descripcion}"</td>
                    <td className="p-4">
                      <div className="flex items-center justify-center space-x-3 text-gray-400">
                        <button className="hover:text-blue-600 transition-colors" title="Ver Convenio">
                          <ExternalLink size={16} />
                        </button>
                        <button 
                          onClick={() => handleOpenDelete(v, i)}
                          className="hover:text-red-600 transition-colors" 
                          title="Eliminar Vinculación"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="p-10 text-center text-gray-300 italic text-sm">
                    No hay convenios vinculados a este registro.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AddLinkingModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddLinking}
        convenioInfo={convenioInfo}
      />

      <DeleteLinkingModal 
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setLinkingToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        linkingData={linkingToDelete}
      />
    </div>
  );
};

export default VinculacionesSection;
