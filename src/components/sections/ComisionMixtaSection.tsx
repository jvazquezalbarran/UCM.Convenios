
import React, { useState, useRef } from 'react';
import { PlusCircle, Calendar, Eye, Trash2, ChevronDown, Plus, Check } from 'lucide-react';
import { COLORS } from '../../../constants';
import { AuditLog } from '../../../types';
import AddMemberCommissionModal from '../AddMemberCommissionModal';
import DeleteMemberModal from '../DeleteMemberModal';
//import { COLORS } from '../../constants';
//import AddMemberCommissionModal from '../AddMemberCommissionModal';
//import DeleteMemberModal from '../DeleteMemberModal';
//import { AuditLog } from '../../types';

const ContextField = ({ label, value, flex }: { label: string, value: string, flex?: string }) => (
  <div className={`flex flex-col ${flex || ''}`}>
    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1 ml-1">{label}</span>
    <div className="bg-gray-200 p-2.5 rounded-lg border border-transparent text-sm font-semibold text-gray-800">
      {value}
    </div>
  </div>
);

interface Props {
  onAddLog: (accion: AuditLog['accion'], campo: string, valorAnterior: string, valorNuevo: string) => void;
}

const ComisionMixtaSection: React.FC<Props> = ({ onAddLog }) => {
  const [fechaConstitucion, setFechaConstitucion] = useState<string>('');
  const [isCreated, setIsCreated] = useState<boolean>(false);
  const [miembros, setMiembros] = useState<any[]>([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState<any>(null);

  const dateInputRef = useRef<HTMLInputElement>(null);

  const convenioInfo = {
    id: "26928",
    objeto: "Prácticas curriculares no remuneradas",
    entidad: "Comisión Nacional de los Mercados y la Competencia"
  };

  const handleCreateCommission = () => {
    let date = fechaConstitucion;
    if (!fechaConstitucion) {
      date = new Date().toISOString().split('T')[0];
      setFechaConstitucion(date);
    }
    onAddLog('CREACION', 'Comisión Mixta', '-', `Fecha constitución: ${date.split('-').reverse().join('/')}`);
    setIsCreated(true);
  };

  const handleAddMember = (newMember: any) => {
    onAddLog(
        'CREACION', 
        'Miembro Comisión Mixta', 
        '-', 
        `${newMember.nombre} (${newMember.cargo} - ${newMember.tipo})`
    );
    setMiembros(prev => [...prev, newMember]);
  };

  const handleOpenDelete = (member: any, index: number) => {
    setMemberToDelete({ ...member, index, convenioId: convenioInfo.id });
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (memberToDelete) {
      onAddLog(
        'ELIMINACION', 
        'Miembro Comisión Mixta', 
        `${memberToDelete.nombre} (${memberToDelete.cargo})`, 
        '-'
      );
      setMiembros(prev => prev.filter((_, i) => i !== memberToDelete.index));
      setIsDeleteModalOpen(false);
      setMemberToDelete(null);
    }
  };

  const openPicker = () => {
    if (dateInputRef.current?.showPicker) {
      try { dateInputRef.current.showPicker(); } catch (e) { dateInputRef.current.focus(); }
    } else { dateInputRef.current?.focus(); }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 animate-fadeIn">
      <div className="bg-white p-4 rounded-2xl flex gap-6 items-end mb-4 border border-gray-100 shadow-sm">
        <ContextField label="Id Convenio" value={convenioInfo.id} flex="w-32" />
        <ContextField label="Objeto" value={convenioInfo.objeto} flex="flex-1" />
        <ContextField label="Entidad" value={convenioInfo.entidad} flex="flex-[1.5]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
        <div className="flex flex-col group">
          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Tipo</label>
          <div className="relative border-b-2 border-gray-200 group-focus-within:border-red-800 transition-colors">
            <select className="w-full py-1.5 bg-transparent text-sm font-medium focus:outline-none appearance-none cursor-pointer text-gray-500">
              <option>Seguimiento</option>
              <option>Coordinación</option>
            </select>
            <ChevronDown size={14} className="absolute right-0 top-2.5 text-gray-400 pointer-events-none" />
          </div>
        </div>

        <div className="flex flex-col group">
          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Fecha constitución</label>
          <div className="flex items-center space-x-3">
            <div 
                className="flex-1 flex items-center bg-white border-2 border-gray-100 rounded-xl px-4 py-2.5 focus-within:border-red-800 focus-within:ring-4 focus-within:ring-red-50 hover:border-red-200 transition-all shadow-sm cursor-pointer"
                onClick={openPicker}
            >
              <input 
                ref={dateInputRef}
                type="date"
                value={fechaConstitucion}
                onChange={(e) => setFechaConstitucion(e.target.value)}
                className={`w-full bg-transparent focus:outline-none text-sm font-bold uppercase tracking-wider ${fechaConstitucion ? 'text-gray-700' : 'text-gray-300 italic'}`}
                onClick={openPicker}
              />
              <Calendar 
                size={18} 
                className="text-gray-300 group-hover:text-red-800 group-focus-within:text-red-800 transition-colors cursor-pointer"
                onClick={openPicker}
              />
            </div>
            {!isCreated ? (
              <button 
                onClick={handleCreateCommission}
                className="px-4 py-3 bg-slate-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm hover:bg-slate-800 transition-all flex items-center space-x-1"
              >
                <Plus size={14} />
                <span>Crear</span>
              </button>
            ) : (
              <div className="flex items-center space-x-1 text-green-600 animate-fadeIn bg-green-50 px-3 py-2 rounded-xl border border-green-100">
                <Check size={16} strokeWidth={3} />
                <span className="text-[10px] font-black uppercase tracking-tighter">Constituida</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-700">Miembros</h3>
          <button 
            disabled={!isCreated}
            onClick={() => setIsModalOpen(true)}
            className={`flex items-center space-x-2 px-6 py-2 rounded-full text-white font-bold shadow-md transition-all active:scale-95 text-xs ${
              !isCreated ? 'bg-gray-300 cursor-not-allowed opacity-60 shadow-none' : 'hover:brightness-110'
            }`}
            style={{ backgroundColor: isCreated ? COLORS.ucmMaroon : undefined }}
          >
            <PlusCircle size={14} />
            <span>Añadir Miembro</span>
          </button>
        </div>

        <div className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm min-h-[200px]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-50 bg-gray-50/30">
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Tipo</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Cargo</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Nombre</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Fecha Alta</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Fecha Baja</th>
                <th className="p-4 w-24"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {miembros.length > 0 ? miembros.map((m, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors group text-sm">
                  <td className="p-4 text-gray-700">{m.tipo}</td>
                  <td className="p-4 text-gray-700 font-medium">{m.cargo}</td>
                  <td className="p-4 text-gray-700">{m.nombre}</td>
                  <td className="p-4 text-gray-600">{m.alta}</td>
                  <td className="p-4 text-gray-400">{m.baja || '—'}</td>
                  <td className="p-4">
                    <div className="flex items-center justify-center space-x-3 text-gray-400">
                      <button className="hover:text-blue-600 transition-colors" title="Ver detalle">
                        <Eye size={16} />
                      </button>
                      <button 
                        onClick={() => handleOpenDelete(m, i)}
                        className="hover:text-red-600 transition-colors"
                        title="Eliminar miembro"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={6} className="p-16 text-center text-gray-300 italic">
                    <div className="flex flex-col items-center justify-center space-y-2">
                       <PlusCircle size={32} className="opacity-10" />
                       <span className="text-sm font-medium">No hay miembros registrados.</span>
                       {!isCreated && <span className="text-[11px] uppercase font-bold tracking-tighter">Debe crear la fecha de constitución primero</span>}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AddMemberCommissionModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddMember}
        convenioInfo={convenioInfo}
      />

      <DeleteMemberModal 
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        memberData={memberToDelete}
      />
    </div>
  );
};

export default ComisionMixtaSection;
