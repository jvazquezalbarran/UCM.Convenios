
import React, { useState, useMemo } from 'react';
//import { COLORS } from '../../constants';
import { Plus, Edit2, Trash2, List } from 'lucide-react';
import AportacionDetailModal from '../AportacionDetailModal';
import DeleteAportacionModal from '../DeleteAportacionModal';
import PlazoDetailModal from '../PlazoDetailModal';
import DeletePlazoModal from '../DeletePlazoModal';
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

interface Aportacion {
  id: string;
  descripcion: string;
  importeBruto: string;
  pctRetencion: string;
  financ: string;
  entidad: string;
  fechaCreacion: string;
  destinatario?: string;
  cuentaBancaria?: string;
}

interface Plazo {
  id: string;
  idAportacion: string;
  n: number;
  bruto: string;
  real: string;
  prev: string;
  realDate: string;
  observaciones?: string;
  refContable?: string;
}

// Define Props interface
interface Props {
  onAddLog: (accion: AuditLog['accion'], campo: string, valorAnterior: string, valorNuevo: string) => void;
}

// Update component definition to accept onAddLog prop
const GestionEconomica: React.FC<Props> = ({ onAddLog }) => {
  const [selectedAportacion, setSelectedAportacion] = useState<Aportacion | null>(null);
  const [isAportacionModalOpen, setIsAportacionModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingAportacion, setEditingAportacion] = useState<Aportacion | null>(null);
  const [aportacionToDelete, setAportacionToDelete] = useState<any>(null);

  // Estados para Plazos
  const [isPlazoModalOpen, setIsPlazoModalOpen] = useState(false);
  const [isDeletePlazoModalOpen, setIsDeletePlazoModalOpen] = useState(false);
  const [editingPlazo, setEditingPlazo] = useState<Plazo | null>(null);
  const [plazoToDelete, setPlazoToDelete] = useState<any>(null);

  // Mock data for Aportaciones
  const [aportaciones, setAportaciones] = useState<Aportacion[]>([
    {
      id: 'AP-001',
      descripcion: 'Aportación Inicial Convenio',
      importeBruto: '10.000,00',
      pctRetencion: '21',
      financ: 'Externa',
      entidad: 'Comisión Nacional de los Mercados y la Competencia',
      fechaCreacion: '24/10/2024'
    },
    {
      id: 'AP-002',
      descripcion: 'Aportación Extraordinaria Equipamiento',
      importeBruto: '5.500,00',
      pctRetencion: '21',
      financ: 'Interna',
      entidad: 'Rectorado UCM',
      fechaCreacion: '15/11/2024'
    }
  ]);

  const convenioInfo = {
    id: "26928",
    objeto: "Prácticas curriculares no remuneradas",
    entidad: "Comisión Nacional de los Mercados y la Competencia"
  };

  // Mock data for Plazos vinculados a aportaciones
  const [allPlazos, setAllPlazos] = useState<Plazo[]>([
    { id: '1', idAportacion: 'AP-001', n: 1, bruto: '3.333,33 €', real: '--', prev: '20/10/2025', realDate: '--' },
    { id: '2', idAportacion: 'AP-001', n: 2, bruto: '3.333,33 €', real: '--', prev: '20/02/2026', realDate: '--' },
    { id: '3', idAportacion: 'AP-001', n: 3, bruto: '3.333,33 €', real: '--', prev: '20/06/2026', realDate: '--' },
    { id: '4', idAportacion: 'AP-002', n: 1, bruto: '5.500,00 €', real: '5.500,00 €', prev: '01/12/2024', realDate: '02/12/2024' },
  ]);

  const filteredPlazos = useMemo(() => {
    if (!selectedAportacion) return [];
    return allPlazos.filter(p => p.idAportacion === selectedAportacion.id);
  }, [selectedAportacion, allPlazos]);

  const handleOpenNewAportacion = () => {
    setEditingAportacion(null);
    setIsAportacionModalOpen(true);
  };

  const handleOpenEditAportacion = (ap: Aportacion) => {
    setEditingAportacion(ap);
    setIsAportacionModalOpen(true);
  };

  const handleOpenDeleteAportacion = (ap: Aportacion) => {
    setAportacionToDelete({
      id: ap.id,
      descripcion: ap.descripcion,
      convenioId: convenioInfo.id
    });
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDeleteAportacion = () => {
    if (aportacionToDelete) {
      // Add audit log for deletion
      onAddLog('ELIMINACION', 'Aportación Económica', aportacionToDelete.descripcion, '-');
      setAportaciones(prev => prev.filter(a => a.id !== aportacionToDelete.id));
      setAllPlazos(prev => prev.filter(p => p.idAportacion !== aportacionToDelete.id));
      if (selectedAportacion?.id === aportacionToDelete.id) {
        setSelectedAportacion(null);
      }
      setIsDeleteModalOpen(false);
      setAportacionToDelete(null);
    }
  };

  const handleSaveAportacion = (data: any) => {
    const importe = data.importeBruto.includes('€') ? data.importeBruto : `${data.importeBruto},00 €`;
    const newAportacion: Aportacion = {
      id: data.id,
      descripcion: data.descripcion,
      importeBruto: data.importeBruto.includes('€') ? data.importeBruto : `${data.importeBruto},00`,
      pctRetencion: data.pctRetencion,
      financ: data.cargaEconomica,
      entidad: data.entidad,
      destinatario: data.destinatario,
      cuentaBancaria: data.cuentaBancaria,
      fechaCreacion: data.fechaCreacion
    };

    if (editingAportacion) {
      // Add audit log for modification
      onAddLog(
        'MODIFICACION', 
        'Aportación Económica', 
        `${editingAportacion.descripcion} (${editingAportacion.importeBruto})`, 
        `${data.descripcion} (${importe})`
      );
      setAportaciones(prev => prev.map(a => a.id === data.id ? newAportacion : a));
    } else {
      // Add audit log for creation
      onAddLog(
        'CREACION', 
        'Aportación Económica', 
        '-', 
        `${data.descripcion} (Importe: ${importe}, Financ.: ${data.cargaEconomica})`
      );
      setAportaciones(prev => [...prev, newAportacion]);
    }
    
    if (selectedAportacion?.id === data.id) {
      setSelectedAportacion(newAportacion);
    }
  };

  // Lógica de Plazos
  const handleOpenNewPlazo = () => {
    setEditingPlazo(null);
    setIsPlazoModalOpen(true);
  };

  const handleOpenEditPlazo = (p: Plazo) => {
    setEditingPlazo(p);
    setIsPlazoModalOpen(true);
  };

  const handleOpenDeletePlazo = (p: Plazo) => {
    setPlazoToDelete({
      id: p.id,
      n: p.n,
      descripcionAportacion: selectedAportacion?.descripcion || '',
      convenioId: convenioInfo.id
    });
    setIsDeletePlazoModalOpen(true);
  };

  const handleConfirmDeletePlazo = () => {
    if (plazoToDelete) {
      // Add audit log for deletion
      onAddLog('ELIMINACION', 'Plazo Aportación', `Plazo ${plazoToDelete.n} - ${plazoToDelete.descripcionAportacion}`, '-');
      setAllPlazos(prev => prev.filter(p => p.id !== plazoToDelete.id));
      setIsDeletePlazoModalOpen(false);
      setPlazoToDelete(null);
    }
  };

  const handleSavePlazo = (data: any) => {
    if (!selectedAportacion) return;

    if (editingPlazo) {
      // Add audit log for modification
      onAddLog(
        'MODIFICACION', 
        'Plazo Aportación', 
        `Plazo ${editingPlazo.n} (${editingPlazo.bruto})`, 
        `Importe: ${data.bruto}, Prev: ${data.prev}, Real: ${data.real}`
      );
      setAllPlazos(prev => prev.map(p => p.id === editingPlazo.id ? { 
        ...p, 
        bruto: data.bruto,
        real: data.real,
        prev: data.prev,
        realDate: data.realDate,
        observaciones: data.observaciones,
        refContable: data.refContable
      } : p));
    } else {
      const currentAportacionPlazos = allPlazos.filter(p => p.idAportacion === selectedAportacion.id);
      const nextN = currentAportacionPlazos.length > 0 ? Math.max(...currentAportacionPlazos.map(p => p.n)) + 1 : 1;
      const newPlazo: Plazo = {
        id: `PL-${Math.floor(Math.random() * 10000)}`,
        idAportacion: selectedAportacion.id,
        n: nextN,
        bruto: data.bruto,
        real: data.real,
        prev: data.prev,
        realDate: data.realDate,
        observaciones: data.observaciones,
        refContable: data.refContable
      };
      // Add audit log for creation
      onAddLog(
        'CREACION', 
        'Plazo Aportación', 
        '-', 
        `Plazo ${nextN} para ${selectedAportacion.descripcion} (Importe: ${data.bruto}, Fecha: ${data.prev})`
      );
      setAllPlazos(prev => [...prev, newPlazo]);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8 animate-fadeIn">
      {/* Barra de Contexto Superior */}
      <div className="bg-white p-4 rounded-2xl flex gap-6 items-end mb-4 border border-gray-100 shadow-sm">
        <ContextField label="Id Convenio" value={convenioInfo.id} flex="w-32" />
        <ContextField label="Objeto" value={convenioInfo.objeto} flex="flex-1" />
        <ContextField label="Entidad" value={convenioInfo.entidad} flex="flex-[1.5]" />
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
             <h3 className="text-xl font-bold text-gray-800">Aportaciones</h3>
             {selectedAportacion && (
                <span className="bg-red-50 text-red-800 text-[10px] font-black px-2 py-0.5 rounded-full border border-red-100 animate-fadeIn">
                   SELECCIONADA: {selectedAportacion.id}
                </span>
             )}
          </div>
          <button 
            onClick={handleOpenNewAportacion}
            className="flex items-center space-x-2 px-6 py-2 rounded-full text-white font-bold shadow-md transition-all hover:scale-105 active:scale-95 text-xs"
            style={{ backgroundColor: COLORS.ucmMaroon }}
          >
            <Plus size={16} />
            <span>Añadir Aportación</span>
          </button>
        </div>
        
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Descripción</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Importe Bruto</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">% Reten.</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Financ.</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Entidad</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {aportaciones.map((ap) => (
                <tr 
                  key={ap.id} 
                  className={`hover:bg-gray-50 transition-colors text-sm cursor-default ${selectedAportacion?.id === ap.id ? 'bg-red-50/30' : ''}`}
                >
                  <td className="px-6 py-4 text-gray-800">{ap.descripcion}</td>
                  <td className="px-6 py-4 font-bold text-gray-800">{ap.importeBruto.includes('€') ? ap.importeBruto : `${ap.importeBruto} €`}</td>
                  <td className="px-6 py-4 text-gray-600">{ap.pctRetencion}%</td>
                  <td className="px-6 py-4 text-gray-600">{ap.financ}</td>
                  <td className="px-6 py-4 text-gray-600 max-w-[150px] truncate">{ap.entidad}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3 text-gray-400">
                      <button 
                        onClick={() => handleOpenEditAportacion(ap)}
                        className="p-1.5 border border-white rounded-lg hover:text-red-800 hover:border-red-800 hover:bg-red-50 transition-all" 
                        title="Editar"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => handleOpenDeleteAportacion(ap)}
                        className="p-1.5 border border-white rounded-lg hover:text-slate-800 hover:border-slate-800 hover:bg-slate-50 transition-all" 
                        title="Eliminar"
                      >
                        <Trash2 size={16} />
                      </button>
                      <button 
                        onClick={() => setSelectedAportacion(ap)}
                        className={`p-1.5 border border-white rounded-lg transition-all ${selectedAportacion?.id === ap.id ? 'text-red-800 border-red-800 bg-red-50' : 'hover:text-blue-700 hover:border-blue-700 hover:bg-blue-50'}`} 
                        title="Ver detalle"
                      >
                        <List size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Plazos Section */}
      <section className="space-y-4 animate-fadeIn">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <h3 className="text-xl font-bold text-gray-800">Plazos Aportación</h3>
            {selectedAportacion && (
              <span className="text-sm font-medium text-gray-500 italic animate-fadeIn truncate max-w-md">
                — {selectedAportacion.descripcion}
              </span>
            )}
          </div>
          {selectedAportacion && (
            <button 
              onClick={handleOpenNewPlazo}
              className="flex items-center space-x-2 px-6 py-2 rounded-full text-white font-bold shadow-md transition-all hover:scale-105 active:scale-95 text-xs animate-scaleIn"
              style={{ backgroundColor: COLORS.ucmMaroon }}
            >
              <Plus size={16} />
              <span>Añadir Plazo</span>
            </button>
          )}
        </div>
        
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden min-h-[150px] flex flex-col">
          {selectedAportacion ? (
            <table className="w-full text-left animate-fadeIn">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Número</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Importe Bruto</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Importe Real</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Fecha Prevista</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Fecha Real</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredPlazos.length > 0 ? (
                  filteredPlazos.map(p => (
                    <tr key={p.id} className="hover:bg-gray-50 text-sm">
                      <td className="px-6 py-4 text-gray-800">{p.n}</td>
                      <td className="px-6 py-4 font-semibold text-gray-800">{p.bruto}</td>
                      <td className="px-6 py-4 text-gray-600 font-bold">{p.real}</td>
                      <td className="px-6 py-4 text-gray-600">{p.prev}</td>
                      <td className="px-6 py-4 text-gray-600">{p.realDate}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3 text-gray-400">
                          <button 
                            onClick={() => handleOpenEditPlazo(p)}
                            className="p-1.5 border border-white rounded-lg hover:text-red-800 hover:border-red-800 hover:bg-red-50 transition-all"
                            title="Editar plazo"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button 
                            onClick={() => handleOpenDeletePlazo(p)}
                            className="p-1.5 border border-white rounded-lg hover:text-slate-800 hover:border-slate-800 hover:bg-slate-50 transition-all"
                            title="Eliminar plazo"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-10 text-center text-gray-400 italic text-sm">
                      No se han definido plazos para esta aportación.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center py-12 text-gray-400 italic text-sm">
               <div className="bg-gray-50 p-4 rounded-full mb-3">
                 <List size={24} className="opacity-20" />
               </div>
               Seleccione una aportación en la tabla superior para ver sus plazos.
            </div>
          )}
        </div>
      </section>

      {/* Modales de Aportación */}
      <AportacionDetailModal 
        isOpen={isAportacionModalOpen}
        onClose={() => {
          setIsAportacionModalOpen(false);
          setEditingAportacion(null);
        }}
        onSave={handleSaveAportacion}
        convenioInfo={convenioInfo}
        initialData={editingAportacion}
      />
      <DeleteAportacionModal 
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setAportacionToDelete(null);
        }}
        onConfirm={handleConfirmDeleteAportacion}
        aportacionData={aportacionToDelete}
      />

      {/* Modales de Plazo */}
      <PlazoDetailModal 
        isOpen={isPlazoModalOpen}
        onClose={() => {
          setIsPlazoModalOpen(false);
          setEditingPlazo(null);
        }}
        onSave={handleSavePlazo}
        convenioInfo={convenioInfo}
        initialData={editingPlazo}
      />
      <DeletePlazoModal 
        isOpen={isDeletePlazoModalOpen}
        onClose={() => {
          setIsDeletePlazoModalOpen(false);
          setPlazoToDelete(null);
        }}
        onConfirm={handleConfirmDeletePlazo}
        plazoData={plazoToDelete}
      />
    </div>
  );
};

export default GestionEconomica;
