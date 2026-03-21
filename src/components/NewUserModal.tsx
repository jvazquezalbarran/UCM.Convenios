
import React, { useState, useEffect } from 'react';
import { X, Search, ChevronDown } from 'lucide-react';
import { CENTROS_UCM, COLORS } from '../../constants';
//import { COLORS, CENTROS_UCM } from '../constants';

interface NewUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (user: any) => void;
  initialData?: any;
}

const ROLES_OPTIONS = [
  "Administrador",
  "Gestión Económica",
  "Consulta"
];

const NewUserModal: React.FC<NewUserModalProps> = ({ isOpen, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState({
    email: '',
    nombre: '',
    apellido1: '',
    apellido2: '',
    rol: '',
    centro: ''
  });

  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        // En modo detalle, intentamos separar el nombre completo si es posible
        // o simplemente cargamos los datos tal cual
        const nameParts = initialData.nombre.split(' ');
        setFormData({
          email: initialData.email.replace('@ucm.es', ''),
          nombre: nameParts[0] || '',
          apellido1: nameParts[1] || '',
          apellido2: nameParts.slice(2).join(' ') || '',
          rol: initialData.rol || '',
          centro: initialData.centro || ''
        });
      } else {
        setFormData({
          email: '',
          nombre: '',
          apellido1: '',
          apellido2: '',
          rol: '',
          centro: ''
        });
      }
      setIsSearching(false);
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleSearchEmail = () => {
    if (!formData.email) return;
    setIsSearching(true);
    // Simulación de búsqueda en directorio UCM
    setTimeout(() => {
      setFormData(prev => ({
        ...prev,
        nombre: 'MARIA',
        apellido1: 'GARCIA',
        apellido2: 'LOPEZ'
      }));
      setIsSearching(false);
    }, 600);
  };

  const handleAction = () => {
    if (!formData.email || !formData.rol) return;
    onSave({
      nombre: `${formData.nombre} ${formData.apellido1} ${formData.apellido2}`.trim(),
      email: formData.email.includes('@') ? formData.email : `${formData.email}@ucm.es`,
      rol: formData.rol,
      centro: formData.centro
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fadeIn p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden animate-scaleIn relative border border-gray-100 p-8">
        
        {/* Botón Cerrar */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={24} />
        </button>

        <h2 className="text-xl font-bold text-gray-800 mb-8">
          {initialData ? 'Detalle Usuario' : 'Nuevo Usuario'}
        </h2>

        <div className="space-y-6">
          {/* Fila Email y Buscar */}
          <div className="flex items-end space-x-4">
            <div className="flex-1 max-w-md">
              <label className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-2 block ml-1">Email</label>
              <input 
                type="text" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-white border border-gray-200 rounded-lg p-3 text-sm text-gray-500 focus:border-red-800 outline-none transition-all shadow-sm"
                placeholder="@ucm"
                readOnly={!!initialData}
              />
            </div>
            {!initialData && (
              <button 
                onClick={handleSearchEmail}
                disabled={isSearching}
                className="flex items-center space-x-2 px-6 py-3 bg-[#9d2235] text-white rounded-full font-black text-[11px] uppercase tracking-widest shadow-md hover:brightness-110 active:scale-95 transition-all mb-0.5"
              >
                <span>{isSearching ? 'BUSCANDO...' : 'BUSCAR'}</span>
                <Search size={16} strokeWidth={3} />
              </button>
            )}
          </div>

          {/* Fila Nombre y Apellidos */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-2 block ml-1">Nombre</label>
              <div className="bg-gray-200/60 border border-gray-100 rounded-lg p-3 text-sm font-bold text-gray-500 h-11 flex items-center">
                {formData.nombre}
              </div>
            </div>
            <div>
              <label className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-2 block ml-1">Apellido 1</label>
              <div className="bg-gray-200/60 border border-gray-100 rounded-lg p-3 text-sm font-bold text-gray-500 h-11 flex items-center">
                {formData.apellido1}
              </div>
            </div>
            <div>
              <label className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-2 block ml-1">Apellido 2</label>
              <div className="bg-gray-200/60 border border-gray-100 rounded-lg p-3 text-sm font-bold text-gray-500 h-11 flex items-center">
                {formData.apellido2}
              </div>
            </div>
          </div>

          {/* Fila Rol y Centro UCM */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <label className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-2 block ml-1">Rol</label>
              <div className="relative">
                <select 
                  value={formData.rol}
                  onChange={(e) => setFormData({...formData, rol: e.target.value})}
                  className="w-full bg-white border border-gray-200 rounded-lg p-3 pr-10 text-sm text-gray-500 appearance-none focus:border-red-800 outline-none cursor-pointer transition-all shadow-sm"
                >
                  <option value="">Seleccione Rol</option>
                  {ROLES_OPTIONS.map((rol, i) => <option key={i} value={rol}>{rol}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-3.5 text-gray-300 pointer-events-none" size={18} />
              </div>
            </div>
            <div>
              <label className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-2 block ml-1">Centro UCM</label>
              <div className="relative">
                <select 
                  value={formData.centro}
                  onChange={(e) => setFormData({...formData, centro: e.target.value})}
                  className="w-full bg-white border border-gray-200 rounded-lg p-3 pr-10 text-sm text-gray-500 appearance-none focus:border-red-800 outline-none cursor-pointer transition-all shadow-sm"
                >
                  <option value="">Seleccione Centro</option>
                  {CENTROS_UCM.map((centro, i) => <option key={i} value={centro}>{centro}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-3.5 text-gray-300 pointer-events-none" size={18} />
              </div>
            </div>
          </div>

          {/* Botonera */}
          <div className="flex justify-end space-x-3 pt-12">
            <button 
              onClick={onClose}
              className="px-8 py-2.5 bg-gray-400 hover:bg-gray-500 text-white border border-transparent rounded-lg font-bold text-[12px] uppercase tracking-widest transition-all"
            >
              Cancelar
            </button>
            <button 
              onClick={handleAction}
              style={{ backgroundColor: COLORS.ucmMaroon }}
              className="px-8 py-2.5 text-white rounded-lg font-bold text-[12px] uppercase tracking-widest shadow-md hover:brightness-110 active:scale-95 transition-all"
            >
              {initialData ? 'Guardar' : 'Añadir'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewUserModal;
