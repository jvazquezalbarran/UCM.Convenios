
import React, { useState, useMemo, useEffect } from 'react';
import { X, Save, ArrowLeft, ChevronDown, FileText, Euro, Users, PlusCircle, UserPlus, Eye, Trash2, AlertCircle } from 'lucide-react';
/*import { COLORS } from '../constants';*/
import NewEntityContactModal from './NewEntityContactModal';
import NewBankAccountModal from './NewBankAccountModal';
import { COLORS } from '../../constants';

interface NewEntityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (entity: any) => void;
  initialData?: any; // Datos opcionales para modo edición/detalle
}

// --- CONSTANTES TÉCNICAS ---
const CARACTER_OPTIONS = [
  { id: 1, label: 'Pública' },
  { id: 2, label: 'Privada' }
];

const NATURALEZA_OPTIONS = [
  { id: 1, label: 'Interna' },
  { id: 2, label: 'Externa' }
];

const TIPO_VIA_OPTIONS = [
  { id: 1, label: 'Calle' }, { id: 2, label: 'Avenida' }, { id: 3, label: 'Plaza' },
  { id: 4, label: 'Barrio' }, { id: 5, label: 'Polígono Industrial' }, { id: 6, label: 'Paseo' },
  { id: 7, label: 'Ronda' }, { id: 8, label: 'Carretera' }, { id: 9, label: 'Travesía' },
  { id: 10, label: 'Parque Empresarial' }, { id: 11, label: 'Campus' }, { id: 12, label: 'Parque Ferial' },
  { id: 13, label: 'Camino' }, { id: 14, label: 'Vía' }, { id: 15, label: 'Glorieta' }, { id: 16, label: 'Finca' }
];

const TIPO_INTERNA = [
  { id: 1, label: 'SIN CLASIFICAR' }, { id: 17, label: 'DEPARTAMENTO' }, { id: 18, label: 'BIBLIOTECA' },
  { id: 21, label: 'FACULTAD' }, { id: 22, label: 'ESCUELA UNIVERSITARIA' }, { id: 23, label: 'CENTRO DE ASISTENCIA A LA INVESTIGACIÓN' },
  { id: 24, label: 'INSTITUTO UNIVERSITARIO' }, { id: 25, label: 'ESCUELA DE ESPECIALIZACIÓN PROFESIONAL' },
  { id: 26, label: 'HOSPITAL UNIVERSITARIO' }, { id: 27, label: 'COLEGIO MAYOR' }, { id: 28, label: 'COLEGIO UNIVERSITARIO' },
  { id: 29, label: 'ESCUELA ADSCRITA' }, { id: 30, label: 'CENTRO DE ESTUDIOS SUPERIORES' },
  { id: 31, label: 'UNIDAD/SERVICIO' }, { id: 32, label: 'ÓRGANOS DE GOBIERGO' },
];

const CAMPO_INTERNA = [
  { id: 1, label: 'Ciencias Sociales' }, { id: 2, label: 'Ciencias de la Salud' },
  { id: 3, label: 'Ciencias Experimentales' }, { id: 4, label: 'Humanidades' },
];

const SECTOR_EXTERNA = [
  { id: 5, label: 'EMPRESA' }, { id: 7, label: 'FUNDACIÓN' }, { id: 15, label: 'ORGANIZACIÓN NO GUBERNAMENTAL' },
  { id: 19, label: 'UNIVERSIDAD PÚBLICA' }, { id: 4, label: 'COLEGIO PROFESIONAL' }, { id: 14, label: 'INSTITUCIÓN PÚBLICA LOCAL' }
];

const ACTIVIDAD_EXTERNA = [
  { id: 7, label: 'Educación' }, { id: 9, label: 'Hostelería' }, { id: 6, label: 'Construcción' },
  { id: 5, label: 'Comercio y Reparaciones' }, { id: 2, label: 'Actividades Sanitarias' }
];

const NewEntityModal: React.FC<NewEntityModalProps> = ({ isOpen, onClose, onSave, initialData }) => {
  const [activeTab, setActiveTab] = useState('datos');
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  
  // Estado centralizado del formulario
  const [formData, setFormData] = useState({
    idEntidad: '',
    nif: '',
    descripcion: '',
    naturaleza: '',
    caracter: '',
    tipo: '',
    campo: '',
    tipoVia: '',
    via: '',
    num: '',
    cp: '',
    localidad: ''
  });

  // Listas locales para la nueva entidad
  const [cuentas, setCuentas] = useState<any[]>([]);
  const [contactos, setContactos] = useState<any[]>([]);

  // Estado para borrado
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean, type: 'cuenta' | 'contacto', id: any, label: string } | null>(null);

  // Carga de datos iniciales o reset al abrir
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          idEntidad: initialData.idEntidad || '',
          nif: initialData.nif || '',
          descripcion: initialData.descripcion || '',
          naturaleza: initialData.naturaleza || '',
          caracter: initialData.caracter || 'Pública',
          tipo: initialData.tipo || '',
          campo: initialData.campo || '',
          tipoVia: initialData.tipoVia || 'Calle',
          via: initialData.via || '',
          num: initialData.num || '',
          cp: initialData.cp || '',
          localidad: initialData.localidad || ''
        });
        setContactos([
          { id: 1, nombre: 'Mª Gloria Trasancos García', cargo: 'Secretaria Regional', desde: '02/02/2021', hasta: '—' }
        ]);
        setCuentas([]);
      } else {
        // Generar ID aleatorio para nueva entidad (ej. entre 10000 y 99999)
        const randomId = Math.floor(Math.random() * 90000) + 10000;
        setFormData({
          idEntidad: randomId.toString(),
          nif: '',
          descripcion: '',
          naturaleza: '',
          caracter: '',
          tipo: '',
          campo: '',
          tipoVia: '',
          via: '',
          num: '',
          cp: '',
          localidad: ''
        });
        setContactos([]);
        setCuentas([]);
      }
      setActiveTab('datos');
    }
  }, [isOpen, initialData]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const dynamicSectorOptions = useMemo(() => {
    if (formData.naturaleza === 'Interna') return TIPO_INTERNA;
    if (formData.naturaleza === 'Externa') return SECTOR_EXTERNA;
    return [];
  }, [formData.naturaleza]);

  const dynamicActividadOptions = useMemo(() => {
    if (formData.naturaleza === 'Interna') return CAMPO_INTERNA;
    if (formData.naturaleza === 'Externa') return ACTIVIDAD_EXTERNA;
    return [];
  }, [formData.naturaleza]);

  const handleDeleteItem = () => {
    if (!deleteConfirm) return;
    if (deleteConfirm.type === 'cuenta') {
      setCuentas(prev => prev.filter(c => c.id !== deleteConfirm.id));
    } else {
      setContactos(prev => prev.filter(c => c.id !== deleteConfirm.id));
    }
    setDeleteConfirm(null);
  };

  const handleAddAccount = (newAccount: any) => {
    const accountWithId = { ...newAccount, id: Date.now() };
    setCuentas(prev => [...prev, accountWithId]);
    setIsAccountModalOpen(false);
  };

  const handleAddContact = (newContact: any) => {
    setIsContactModalOpen(false);
  };

  if (!isOpen) return null;

  const renderContent = () => {
    switch (activeTab) {
      case 'datos':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputGroup 
                label="Id Entidad" 
                value={formData.idEntidad} 
                readOnly 
              />
              <InputGroup 
                label="NIF" 
                value={formData.nif} 
                onChange={(v) => handleInputChange('nif', v)}
              />
            </div>

            <InputGroup 
              label="Descripción" 
              fullWidth 
              value={formData.descripcion}
              onChange={(v) => handleInputChange('descripcion', v)}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SelectGroup 
                label="Naturaleza" 
                placeholder="Seleccione..." 
                options={NATURALEZA_OPTIONS}
                value={formData.naturaleza}
                onChange={(e) => handleInputChange('naturaleza', e.target.value)}
              />
              <SelectGroup 
                label="Carácter" 
                placeholder="Seleccione..." 
                options={CARACTER_OPTIONS}
                value={formData.caracter}
                onChange={(e) => handleInputChange('caracter', e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SelectGroup 
                label="Tipo/Sector" 
                options={dynamicSectorOptions}
                disabled={!formData.naturaleza}
                value={formData.tipo}
                onChange={(e) => handleInputChange('tipo', e.target.value)}
                placeholder={!formData.naturaleza ? 'Seleccione Naturaleza primero' : 'Seleccione...'}
              />
              <SelectGroup 
                label="Campo C. /Actividad" 
                options={dynamicActividadOptions}
                disabled={!formData.naturaleza}
                value={formData.campo}
                onChange={(e) => handleInputChange('campo', e.target.value)}
                placeholder={!formData.naturaleza ? 'Seleccione Naturaleza primero' : 'Seleccione...'}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-10 gap-4">
              <div className="md:col-span-3">
                <SelectGroup 
                  label="Tipo Vía" 
                  options={TIPO_VIA_OPTIONS} 
                  value={formData.tipoVia}
                  onChange={(e) => handleInputChange('tipoVia', e.target.value)}
                  placeholder="Seleccione..." 
                />
              </div>
              <div className="md:col-span-7">
                <InputGroup 
                  label="Vía" 
                  value={formData.via}
                  onChange={(v) => handleInputChange('via', v)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <InputGroup 
                label="Nº" 
                value={formData.num}
                onChange={(v) => handleInputChange('num', v)}
              />
              <InputGroup 
                label="Cod. Postal" 
                value={formData.cp}
                onChange={(v) => handleInputChange('cp', v)}
              />
              <div className="md:col-span-2">
                <InputGroup 
                  label="Localidad" 
                  value={formData.localidad}
                  onChange={(v) => handleInputChange('localidad', v)}
                />
              </div>
            </div>
          </div>
        );
      case 'cuentas':
        return (
          <div className="space-y-6 animate-fadeIn h-full flex flex-col">
            <div className="grid grid-cols-1 md:grid-cols-10 gap-4 shrink-0">
              <div className="md:col-span-3">
                <InputGroup label="Id Entidad" value={formData.idEntidad} readOnly />
              </div>
              <div className="md:col-span-7">
                <InputGroup label="Descripción" value={formData.descripcion} readOnly />
              </div>
            </div>

            <div className="flex items-center justify-between shrink-0">
              <h3 className="text-sm font-bold text-gray-500 tracking-tight uppercase">Cuentas Bancarias Asociadas</h3>
              <button 
                onClick={() => setIsAccountModalOpen(true)}
                className="flex items-center space-x-2 px-4 py-1.5 rounded-lg text-white font-bold shadow-sm hover:brightness-110 active:scale-95 transition-all text-[11px] uppercase tracking-wider"
                style={{ backgroundColor: COLORS.ucmMaroon }}
              >
                <PlusCircle size={14} />
                <span>Añadir Cuenta</span>
              </button>
            </div>

            <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden flex-1 overflow-y-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-100 sticky top-0 z-10">
                  <tr className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    <th className="px-4 py-3">Cuenta (IBAN)</th>
                    <th className="px-4 py-3">Descripción</th>
                    <th className="px-4 py-3">Fecha Inicio</th>
                    <th className="px-4 py-3 text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-xs">
                  {cuentas.length > 0 ? cuentas.map((cta) => (
                    <tr key={cta.id}>
                      <td className="px-4 py-3 font-mono text-gray-600">{cta.numero}</td>
                      <td className="px-4 py-3 text-gray-500">{cta.desc}</td>
                      <td className="px-4 py-3 text-gray-500">{cta.inicio}</td>
                      <td className="px-4 py-3 text-center">
                        <button 
                          onClick={() => setDeleteConfirm({ isOpen: true, type: 'cuenta', id: cta.id, label: cta.numero })}
                          className="text-gray-400 hover:text-red-800 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-gray-400 italic">No hay cuentas bancarias registradas.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'contactos':
        return (
          <div className="space-y-6 animate-fadeIn h-full flex flex-col">
            <div className="grid grid-cols-1 md:grid-cols-10 gap-4 shrink-0">
              <div className="md:col-span-3">
                <InputGroup label="Id Entidad" value={formData.idEntidad} readOnly />
              </div>
              <div className="md:col-span-7">
                <InputGroup label="Descripción" value={formData.descripcion} readOnly />
              </div>
            </div>

            <div className="flex items-center space-x-3 shrink-0">
              <h3 className="text-sm font-bold text-gray-500 tracking-tight uppercase">Contactos Asociados</h3>
              <button 
                onClick={() => setIsContactModalOpen(true)}
                className="text-[#9d2235] hover:scale-110 transition-transform"
              >
                <UserPlus size={20} />
              </button>
            </div>

            <div className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden flex-1 overflow-y-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-100 sticky top-0 z-10">
                  <tr className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    <th className="px-4 py-3">Nombre</th>
                    <th className="px-4 py-3">Cargo</th>
                    <th className="px-4 py-3">Desde</th>
                    <th className="px-4 py-3 w-24 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                   {contactos.map((cont) => (
                     <tr key={cont.id} className="hover:bg-gray-50 transition-colors group">
                       <td className="px-4 py-3 text-[12px] font-bold text-gray-600">{cont.nombre}</td>
                       <td className="px-4 py-3 text-[12px] font-medium text-gray-500">{cont.cargo}</td>
                       <td className="px-4 py-3 text-[12px] text-gray-400">{cont.desde}</td>
                       <td className="px-4 py-3">
                         <div className="flex items-center justify-end space-x-3 text-gray-400">
                           <button className="hover:text-gray-600 transition-colors"><Eye size={16} /></button>
                           <button 
                            onClick={() => setDeleteConfirm({ isOpen: true, type: 'contacto', id: cont.id, label: cont.nombre })}
                            className="hover:text-red-800 transition-colors"
                           >
                             <Trash2 size={16} />
                           </button>
                         </div>
                       </td>
                     </tr>
                   ))}
                   {contactos.length === 0 && (
                      <tr><td colSpan={4} className="px-4 py-8 text-center text-gray-400 italic">No hay contactos registrados.</td></tr>
                   )}
                </tbody>
              </table>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-[250] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fadeIn p-4">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl h-[700px] animate-scaleIn relative border border-gray-100 flex flex-col overflow-hidden">
          
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10"
          >
            <X size={24} />
          </button>

          <div className="flex flex-1 overflow-hidden">
            <aside className="w-56 border-r border-gray-100 flex flex-col py-6 bg-white shrink-0">
              <nav className="space-y-1">
                <SidebarItem icon={<FileText size={18} />} label="Datos Generales" active={activeTab === 'datos'} onClick={() => setActiveTab('datos')} />
                <SidebarItem icon={<Euro size={18} />} label="Cuentas Bancarias" active={activeTab === 'cuentas'} onClick={() => setActiveTab('cuentas')} />
                <SidebarItem icon={<Users size={18} />} label="Contactos" active={activeTab === 'contactos'} onClick={() => setActiveTab('contactos')} />
              </nav>
            </aside>

            <main className="flex-1 flex flex-col bg-white overflow-hidden">
              <div className="p-6 md:p-8 flex-1 overflow-hidden flex flex-col">
                <div className="mb-6 shrink-0">
                  <h2 className="text-xl font-bold text-gray-600 tracking-tight uppercase">
                    {initialData ? 'Detalle Entidad' : 'Nueva Entidad'}
                  </h2>
                  <div className="h-0.5 bg-gray-200 w-full mt-1.5 rounded-full"></div>
                </div>
                <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                  {renderContent()}
                </div>
              </div>

              <div className="p-6 flex items-center justify-between border-t border-gray-50 bg-white mt-auto shrink-0">
                <button 
                  onClick={onClose}
                  className="flex items-center space-x-2 px-5 py-2 rounded-full text-white font-bold shadow-md transition-all hover:scale-105 active:scale-95 text-[12px] uppercase tracking-widest bg-gray-400 hover:bg-gray-500"
                >
                  <div className="bg-white rounded-full p-0.5"><ArrowLeft size={14} className="text-gray-400" /></div>
                  <span>Volver</span>
                </button>

                <button 
                  onClick={() => onSave(formData)}
                  className="flex items-center space-x-2 px-5 py-2 rounded-full text-white font-bold shadow-md transition-all hover:scale-105 active:scale-95 text-[12px] uppercase tracking-widest"
                  style={{ backgroundColor: COLORS.ucmMaroon }}
                >
                  <span>Guardar</span>
                  <div className="bg-white rounded p-0.5 ml-1"><Save size={14} className="text-[#9d2235]" /></div>
                </button>
              </div>
            </main>
          </div>
        </div>
      </div>

      <NewEntityContactModal 
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        onAdd={handleAddContact}
        entityId={formData.idEntidad || 'NUEVA'}
      />

      <NewBankAccountModal 
        isOpen={isAccountModalOpen}
        onClose={() => setIsAccountModalOpen(false)}
        onAdd={handleAddAccount}
        entityData={{ id: formData.idEntidad || 'NUEVA', descripcion: formData.descripcion }}
      />

      {/* Modal de confirmación de borrado */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-scaleIn border border-gray-100">
            <div className="pt-8 pb-4 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mb-3">
                <AlertCircle size={24} className="text-red-800" />
              </div>
              <h2 className="text-lg font-black text-gray-600 uppercase tracking-tight px-4 leading-tight">
                ¿Borrar {deleteConfirm.type === 'cuenta' ? 'Cuenta' : 'Contacto'}?
              </h2>
            </div>
            <div className="px-6 py-2">
              <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Descripción</span>
                <p className="text-[13px] font-bold text-gray-500 leading-tight italic">"{deleteConfirm.label}"</p>
              </div>
            </div>
            <div className="p-6 flex items-center space-x-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg font-black text-gray-400 hover:bg-gray-100 transition-all text-[10px] uppercase tracking-widest">
                Cancelar
              </button>
              <button 
                onClick={handleDeleteItem}
                style={{ backgroundColor: COLORS.ucmMaroon }}
                className="flex-1 px-4 py-2 text-white rounded-lg font-black shadow-md hover:brightness-110 active:scale-95 transition-all text-[10px] uppercase tracking-widest"
              >
                Borrar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const SidebarItem = ({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) => (
  <button onClick={onClick} className={`w-full flex items-center space-x-3 px-6 py-3 transition-all border-l-4 ${active ? 'bg-red-50/30 border-red-800 text-red-800' : 'border-transparent text-gray-400 hover:bg-gray-50 hover:text-gray-500'}`}>
    <span className={active ? 'text-red-800' : 'text-gray-300'}>{icon}</span>
    <span className={`text-[12px] font-bold ${active ? 'text-red-800' : 'text-gray-500'}`}>{label}</span>
  </button>
);

const InputGroup = ({ label, fullWidth, value, readOnly, onChange }: { label: string, fullWidth?: boolean, value?: string, readOnly?: boolean, onChange?: (v: string) => void }) => (
  <div className={`flex flex-col space-y-1 ${fullWidth ? 'w-full' : ''}`}>
    <label className="text-[12px] font-medium text-gray-500 ml-1">{label}</label>
    <input 
      type="text" 
      value={value}
      readOnly={readOnly}
      onChange={(e) => onChange && onChange(e.target.value)}
      className={`w-full border border-gray-200 rounded-lg p-2 text-xs outline-none transition-all shadow-sm ${readOnly ? 'bg-gray-100 text-gray-400 cursor-not-allowed border-gray-100' : 'bg-white text-gray-600 focus:border-red-800 focus:ring-1 focus:ring-red-800'}`}
    />
  </div>
);

const SelectGroup = ({ label, placeholder, options = [], value, onChange, disabled = false }: { label: string, placeholder?: string, options?: { id: number | string, label: string }[], value?: string, onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void, disabled?: boolean }) => (
  <div className="flex flex-col space-y-1">
    <label className="text-[12px] font-medium text-gray-500 ml-1">{label}</label>
    <div className={`relative group ${disabled ? 'opacity-50' : ''}`}>
      <select disabled={disabled} value={value} onChange={onChange} className="w-full bg-white border border-gray-200 rounded-lg p-2 text-xs appearance-none focus:border-red-800 focus:ring-1 focus:ring-red-800 outline-none transition-all shadow-sm text-gray-500 cursor-pointer disabled:cursor-not-allowed">
        <option value="">{placeholder || ''}</option>
        {options.map((opt) => (<option key={opt.id} value={opt.label}>{opt.label}</option>))}
      </select>
      <ChevronDown size={14} className="absolute right-2 top-2.5 text-gray-300 pointer-events-none group-focus-within:text-red-800" />
    </div>
  </div>
);

export default NewEntityModal;
