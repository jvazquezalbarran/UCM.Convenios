
import React, { useState } from 'react';
import { UserPlus, Trash2, PlusCircle, UserCircle, CornerDownRight } from 'lucide-react';
import { COLORS } from '../../constants';
import InternalEntityModal from '../InternalEntityModal';
import ExternalEntityModal from '../ExternalEntityModal';
import DeleteEntityModal from '../DeleteEntityModal';
import DeleteExternalEntityModal from '../DeleteExternalEntityModal';
import AssociateContactModal from '../AssociateContactModal';
// Add AuditLog import
import { AuditLog } from '../../types';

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
const ContactosSection: React.FC<Props> = ({ onAddLog }) => {
  const [contactosInternos, setContactosInternos] = useState([
    { id: 1, contacto: 'Universidad Complutense de Madrid', responsabilidad: '', inicio: '', fin: '', type: 'entidad', parentId: null },
    { id: 3, contacto: 'Coello de Portugal, José María', responsabilidad: 'Promotor', inicio: '01/01/2024', fin: '', type: 'contacto', parentId: 1 },
    { id: 2, contacto: 'Facultad de Derecho', responsabilidad: '', inicio: '', fin: '', type: 'entidad', parentId: null },
    { id: 4, contacto: 'Almudí Cid, José M.', responsabilidad: 'Director de TTPP', inicio: '24/10/2024', fin: '', type: 'contacto', parentId: 2 },
    { id: 5, contacto: 'Alonso García, Ricardo', responsabilidad: 'Coordinador de TTPP', inicio: '24/10/2024', fin: '', type: 'contacto', parentId: 2 },
  ]);

  const [contactosExternos, setContactosExternos] = useState([
    { id: 101, contacto: 'Comisión Nacional de los Mercados y la Competencia', responsabilidad: '', inicio: '', fin: '', type: 'entidad', parentId: null },
    { id: 102, contacto: 'Reichardt, Martin', responsabilidad: 'Firmante', inicio: '24/10/2024', fin: '', type: 'contacto', parentId: 101 },
    { id: 103, contacto: 'García López, Lucía', responsabilidad: 'Contacto', inicio: '24/10/2024', fin: '', type: 'contacto', parentId: 101 },
  ]);

  const [isInternalModalOpen, setIsInternalModalOpen] = useState(false);
  const [isExternalModalOpen, setIsExternalModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleteExternalModalOpen, setIsDeleteExternalModalOpen] = useState(false);
  const [isAssociateModalOpen, setIsAssociateModalOpen] = useState(false);
  
  const [entityToDelete, setEntityToDelete] = useState<any>(null);
  const [externalToDelete, setExternalToDelete] = useState<any>(null);
  const [activeEntity, setActiveEntity] = useState<any>(null);
  const [associateMode, setAssociateMode] = useState<'internal' | 'external'>('internal');

  const convenioInfo = {
    id: "26928",
    objeto: "Prácticas curriculares no remuneradas",
    entidad: "Comisión Nacional de los Mercados y la Competencia"
  };

  const handleAddInternal = (newEntity: any) => {
    // Add audit log for creation
    onAddLog('CREACION', 'Entidad Interna', '-', newEntity.contacto);
    setContactosInternos(prev => [
      ...prev,
      { ...newEntity, id: Date.now(), type: newEntity.type || 'entidad' }
    ]);
  };

  const handleAddExternal = (newEntity: any) => {
    // Add audit log for creation
    onAddLog('CREACION', 'Entidad Externa', '-', newEntity.contacto);
    setContactosExternos(prev => [
      ...prev,
      { ...newEntity, id: Date.now(), type: 'entidad' }
    ]);
  };

  const handleOpenDeleteInternal = (entity: any) => {
    if (entity.contacto === 'Universidad Complutense de Madrid') return;
    setEntityToDelete({
      ...entity,
      convenioId: convenioInfo.id,
      itemType: entity.type === 'contacto' ? 'Contacto' : 'Entidad'
    });
    setIsDeleteModalOpen(true);
  };

  const handleOpenDeleteExternal = (entity: any) => {
    setExternalToDelete({
      ...entity,
      convenioId: convenioInfo.id,
      itemType: entity.type === 'contacto' ? 'Contacto' : 'Entidad'
    });
    setIsDeleteExternalModalOpen(true);
  };

  const handleOpenAssociate = (entity: any, mode: 'internal' | 'external') => {
    setActiveEntity(entity);
    setAssociateMode(mode);
    setIsAssociateModalOpen(true);
  };

  const handleConfirmDeleteInternal = () => {
    if (entityToDelete) {
      // Add audit log for deletion
      onAddLog('ELIMINACION', entityToDelete.itemType === 'Contacto' ? 'Contacto Interno' : 'Entidad Interna', entityToDelete.contacto, '-');
      setContactosInternos(prev => prev.filter(e => e.id !== entityToDelete.id && e.parentId !== entityToDelete.id));
      setIsDeleteModalOpen(false);
      setEntityToDelete(null);
    }
  };

  const handleConfirmDeleteExternal = () => {
    if (externalToDelete) {
      // Add audit log for deletion
      onAddLog('ELIMINACION', externalToDelete.itemType === 'Contacto' ? 'Contacto Externo' : 'Entidad Externo', externalToDelete.contacto, '-');
      setContactosExternos(prev => prev.filter(e => e.id !== externalToDelete.id && e.parentId !== externalToDelete.id));
      setIsDeleteExternalModalOpen(false);
      setExternalToDelete(null);
    }
  };

  const handleAddContact = (contact: any) => {
    const role = contact.responsabilidad || 'Sin cargo';
    // Add audit log for creation
    onAddLog(
        'CREACION', 
        associateMode === 'internal' ? 'Contacto Interno' : 'Contacto Externo', 
        '-', 
        `${contact.contacto} (${role})`
    );
    const contactWithParent = { ...contact, parentId: activeEntity?.id, type: 'contacto' };
    if (associateMode === 'internal') {
      setContactosInternos(prev => [...prev, { ...contactWithParent, id: Date.now() }]);
    } else {
      setContactosExternos(prev => [...prev, { ...contactWithParent, id: Date.now() }]);
    }
  };

  const renderTableRows = (items: any[], mode: 'internal' | 'external') => {
    const entities = items.filter(i => i.type === 'entidad');
    return entities.map(entity => (
      <React.Fragment key={entity.id}>
        <tr className="hover:bg-gray-50/50 transition-colors text-sm">
          <td className="p-4">
            <div className="flex items-center space-x-3">
              <div className={`w-2.5 h-2.5 rounded-full ${mode === 'internal' ? 'bg-red-800/30' : 'bg-blue-800/30'}`} />
              <span className="font-bold text-gray-800">{entity.contacto}</span>
            </div>
          </td>
          {/* Entidades no tienen valor en Responsabilidad */}
          <td className="p-4 text-gray-400 font-medium">—</td>
          {/* Entidades no tienen valor en Fecha Inicio */}
          <td className="p-4 text-gray-400">—</td>
          <td className="p-4 text-gray-400">{entity.fin || '—'}</td>
          <td className="p-4 text-right">
            <div className="flex items-center justify-end space-x-3">
              <button 
                onClick={() => handleOpenAssociate(entity, mode)}
                className="p-1.5 border border-white rounded-lg text-gray-400 hover:text-blue-600 hover:border-blue-600 hover:bg-blue-50 transition-all"
                title="Asociar persona"
              >
                <UserPlus size={16} />
              </button>
              {entity.contacto !== 'Universidad Complutense de Madrid' && (
                <button 
                  onClick={() => mode === 'internal' ? handleOpenDeleteInternal(entity) : handleOpenDeleteExternal(entity)}
                  className="p-1.5 border border-white rounded-lg text-gray-400 hover:text-red-600 hover:border-red-600 hover:bg-red-50 transition-all"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          </td>
        </tr>
        {items.filter(i => i.type === 'contacto' && i.parentId === entity.id).map(contact => (
          <tr key={contact.id} className="bg-gray-50/30 hover:bg-gray-50/80 transition-colors text-[13px]">
            <td className="p-3 pl-10">
              <div className="flex items-center space-x-2 text-gray-600">
                <CornerDownRight size={14} className="text-gray-300" />
                <UserCircle size={14} className="text-gray-400" />
                <span className="italic font-medium underline underline-offset-2 decoration-gray-300">{contact.contacto}</span>
              </div>
            </td>
            <td className="p-3 text-gray-800 font-medium italic">{contact.responsabilidad}</td>
            <td className="p-3 text-gray-400">{contact.inicio || '—'}</td>
            <td className="p-3 text-gray-400">{contact.fin || '—'}</td>
            <td className="p-3 text-right">
              <button 
                onClick={() => mode === 'internal' ? handleOpenDeleteInternal(contact) : handleOpenDeleteExternal(contact)}
                className="p-1 text-gray-300 hover:text-red-600 transition-colors mr-2"
                title="Eliminar contacto"
              >
                <Trash2 size={14} />
              </button>
            </td>
          </tr>
        ))}
      </React.Fragment>
    ));
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 animate-fadeIn">
      {/* Barra de Contexto Superior */}
      <div className="bg-white p-4 rounded-2xl flex gap-6 items-end mb-4 border border-gray-100 shadow-sm">
        <ContextField label="Id Convenio" value={convenioInfo.id} flex="w-32" />
        <ContextField label="Objeto" value={convenioInfo.objeto} flex="flex-1" />
        <ContextField label="Entidad" value={convenioInfo.entidad} flex="flex-[1.5]" />
      </div>

      {/* Sección Contactos Internos */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-700">Contactos Internos</h3>
          <button 
            onClick={() => setIsInternalModalOpen(true)}
            className="flex items-center space-x-2 px-4 py-1.5 bg-[#9d2235] text-white rounded-full text-[11px] font-bold uppercase tracking-wider shadow-sm hover:brightness-110 transition-all"
          >
             <PlusCircle size={14} />
             <span>Nueva Entidad Interna</span>
          </button>
        </div>

        <div className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-50 bg-gray-50/30">
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest w-1/3">Contacto</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Responsabilidad</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Fecha Inicio</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Fecha Fin</th>
                <th className="p-4 w-24"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {renderTableRows(contactosInternos, 'internal')}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sección Contactos Externos */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-700">Contactos Externos</h3>
          <button 
            onClick={() => setIsExternalModalOpen(true)}
            className="flex items-center space-x-2 px-4 py-1.5 bg-[#9d2235] text-white rounded-full text-[11px] font-bold uppercase tracking-wider shadow-sm hover:brightness-110 transition-all"
          >
             <PlusCircle size={14} />
             <span>Nueva Entidad Externa</span>
          </button>
        </div>

        <div className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/30">
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest w-1/3">Contacto</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Responsabilidad</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Fecha Inicio</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Fecha Fin</th>
                <th className="p-4 w-24"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {renderTableRows(contactosExternos, 'external')}
            </tbody>
          </table>
        </div>
      </div>

      <InternalEntityModal 
        isOpen={isInternalModalOpen}
        onClose={() => setIsInternalModalOpen(false)}
        onAdd={(e) => handleAddInternal({...e, type: 'entidad', parentId: null})}
        convenioInfo={convenioInfo}
      />
      <DeleteEntityModal 
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDeleteInternal}
        entityData={entityToDelete}
      />
      <AssociateContactModal 
        isOpen={isAssociateModalOpen}
        onClose={() => setIsAssociateModalOpen(false)}
        onAdd={handleAddContact}
        entityName={activeEntity?.contacto || ''}
        convenioInfo={convenioInfo}
      />
      <ExternalEntityModal 
        isOpen={isExternalModalOpen}
        onClose={() => setIsExternalModalOpen(false)}
        onAdd={(e) => handleAddExternal({...e, type: 'entidad', parentId: null})}
        convenioInfo={convenioInfo}
      />
      <DeleteExternalEntityModal 
        isOpen={isDeleteExternalModalOpen}
        onClose={() => setIsDeleteExternalModalOpen(false)}
        onConfirm={handleConfirmDeleteExternal}
        entityData={externalToDelete}
      />
    </div>
  );
};

export default ContactosSection;
