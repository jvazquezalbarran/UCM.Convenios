
import React, { useState, useMemo } from 'react';
import { 
  Building2, 
  Users, 
  FileStack, 
  TableProperties, 
  Search, 
  Plus, 
  Edit2, 
  Trash2, 
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  PlusCircle,
  ListFilter,
  ArrowLeft
} from 'lucide-react';
/*import { COLORS, TIPOS_CONVENIO, CENTROS_UCM } from '../constants';*/
import NewEntityModal from './NewEntityModal';
import MasterDataDetailModal from './MasterDataDetailModal';
import DeleteMasterDataModal from './DeleteMasterDataModal';
import NewUserModal from './NewUserModal';
import DeleteUserModal from './DeleteUserModal';
import NewTemplateModal from './NewTemplateModal';
import DeleteTemplateModal from './DeleteTemplateModal';
import { COLORS, TIPOS_CONVENIO, CENTROS_UCM } from '../../constants';

type ConfigSubView = 'entidades' | 'usuarios' | 'plantillas' | 'tablas';

const ConfigView: React.FC = () => {
  const [activeSubView, setActiveSubView] = useState<ConfigSubView>('entidades');

  const navItems = [
    { id: 'entidades', label: 'ENTIDADES', icon: <Building2 size={22} /> },
    { id: 'usuarios', label: 'USUARIOS', icon: <Users size={22} /> },
    { id: 'plantillas', label: 'PLANTILLAS', icon: <FileStack size={22} /> },
    { id: 'tablas', label: 'TABLAS AUX.', icon: <TableProperties size={22} /> },
  ];

  const renderSubView = () => {
    switch (activeSubView) {
      case 'entidades': return <EntidadesConfig />;
      case 'usuarios': return <UsuariosConfig />;
      case 'plantillas': return <PlantillasConfig />;
      case 'tablas': return <TablasConfig />;
      default: return <EntidadesConfig />;
    }
  };

  return (
    <div className="p-8 max-w-[1400px] mx-auto space-y-8 animate-fadeIn">
      <div className="flex justify-center items-center space-x-1 border-b border-gray-100 pb-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveSubView(item.id as ConfigSubView)}
            className={`flex flex-col items-center justify-center px-8 py-2 transition-all group relative ${
              activeSubView === item.id 
                ? 'text-red-800' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <div className={`mb-1 transition-transform ${activeSubView === item.id ? 'scale-110' : 'opacity-70'}`}>
              {item.icon}
            </div>
            <span className="text-[10px] font-black tracking-widest uppercase">
              {item.label}
            </span>
            {activeSubView === item.id && (
                <div className="absolute bottom-[-17px] h-1 w-full bg-red-800 rounded-t-full"></div>
            )}
          </button>
        ))}
      </div>

      <div className="min-h-[500px] pt-4">
        {renderSubView()}
      </div>
    </div>
  );
};

// --- ENTIDADES CONFIG ---
const INITIAL_ENTIDADES = [
  { nif: 'A82743287', idEntidad: 18046, naturaleza: 'Externa', tipo: 'Empresa', actividad: 'Actividades Inmobiliarias y de Alquiler', descripcion: 'AC Camerfirma, SA' },
  { nif: 'B55264667', idEntidad: 13055, naturaleza: 'Externa', tipo: 'Empresa', actividad: 'Comercio y Reparaciones', descripcion: 'AERVIO SOLUTIONS' },
  { nif: 'A28637304', idEntidad: 5110, naturaleza: 'Externa', tipo: 'Asociación', actividad: 'Agricultura, Ganadería, Caza y Selvicultura', descripcion: 'Agrupación Española de Entidades Aseguradoras...' },
  { nif: 'B85849750', idEntidad: 9154, naturaleza: 'Externa', tipo: 'Empresa', actividad: 'Otras Actividades Sociales y Servicios', descripcion: 'Alyner Auditores, SLP' },
  { nif: 'G36625309', idEntidad: 18104, naturaleza: 'Externa', tipo: 'Institución Pública Local', actividad: 'Agricultura, Ganadería, Caza y Selvicultura', descripcion: 'ANFACO-CECOPESCA' },
  { nif: '', idEntidad: 9530, naturaleza: 'Externa', tipo: 'Empresa', actividad: 'Actividades Sanitarias y Veterinarias', descripcion: 'arcelino Valle Fonck' },
  { nif: 'A78234123', idEntidad: 12001, naturaleza: 'Interna', tipo: 'Facultad', actividad: 'Derecho', descripcion: 'Facultad de Derecho' },
  { nif: 'B90123847', idEntidad: 15432, naturaleza: 'Externa', tipo: 'Empresa', actividad: 'Servicios de IT', descripcion: 'Sistemas Digitales SL' },
];

const EntidadesConfig = () => {
  const [entidades, setEntidades] = useState(INITIAL_ENTIDADES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [filters, setFilters] = useState({ nif: '', idEntidad: '', naturaleza: '', tipo: '', actividad: '', descripcion: '' });
  const [sortConfig, setSortConfig] = useState<{ key: string | null, direction: 'asc' | 'desc' }>({ key: null, direction: 'asc' });

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const filteredAndSortedData = useMemo(() => {
    let result = [...entidades].filter(item => 
      item.nif.toLowerCase().includes(filters.nif.toLowerCase()) &&
      item.idEntidad.toString().includes(filters.idEntidad) &&
      item.naturaleza.toLowerCase().includes(filters.naturaleza.toLowerCase()) &&
      item.tipo.toLowerCase().includes(filters.tipo.toLowerCase()) &&
      item.actividad.toLowerCase().includes(filters.actividad.toLowerCase()) &&
      item.descripcion.toLowerCase().includes(filters.descripcion.toLowerCase())
    );
    if (sortConfig.key) {
      result.sort((a: any, b: any) => {
        const valA = String(a[sortConfig.key!] || '').toLowerCase();
        const valB = String(b[sortConfig.key!] || '').toLowerCase();
        if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
        if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return result;
  }, [entidades, filters, sortConfig]);

  const totalItems = filteredAndSortedData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredAndSortedData.slice(indexOfFirstItem, indexOfLastItem);

  const SortIcon = ({ column }: { column: string }) => {
    if (sortConfig.key !== column) return <ArrowUpDown size={12} className="text-gray-300" />;
    return sortConfig.direction === 'asc' ? <ArrowUp size={12} className="text-red-800" /> : <ArrowDown size={12} className="text-red-800" />;
  };

  return (
    <div className="space-y-6 animate-fadeIn font-sans">
      <div className="flex justify-between items-center pb-2 border-b border-gray-100">
        <h3 className="text-lg font-black text-gray-800 uppercase tracking-tight flex items-center">
          <Building2 className="mr-2 text-red-800" size={20} /> Catálogo de Entidades
        </h3>
        <button onClick={() => setIsModalOpen(true)} style={{ backgroundColor: COLORS.ucmMaroon }} className="flex items-center space-x-2 px-6 py-2.5 rounded-xl text-white font-bold shadow-md hover:brightness-110 active:scale-95 transition-all text-sm">
          <PlusCircle size={18} /> <span className="tracking-wide uppercase text-[11px]">Añadir Entidad</span>
        </button>
      </div>
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#f8fafc]">
              <tr className="text-[10px] font-black text-gray-500 uppercase tracking-[0.15em]">
                {['nif', 'idEntidad', 'naturaleza', 'tipo', 'actividad', 'descripcion'].map(col => (
                  <th key={col} onClick={() => handleSort(col)} className="px-6 py-4 cursor-pointer hover:bg-gray-100 transition-colors border-b border-gray-200">
                    <div className="flex items-center justify-between"><span>{col.toUpperCase()}</span><SortIcon column={col} /></div>
                  </th>
                ))}
                <th className="px-4 py-4 w-24 border-b border-gray-200"></th>
              </tr>
              <tr className="bg-white border-b border-gray-100">
                {['nif', 'idEntidad', 'naturaleza', 'tipo', 'actividad', 'descripcion'].map(key => (
                  <td key={key} className="px-3 py-2">
                    <div className="relative group">
                      <input type="text" value={(filters as any)[key]} onChange={(e) => { setFilters({...filters, [key]: e.target.value}); setCurrentPage(1); }} placeholder="Filtrar..." className="w-full pl-7 pr-2 py-2 text-[10px] text-gray-500 bg-white border border-gray-200 rounded-lg focus:border-red-800 outline-none transition-all placeholder:text-gray-300 font-bold uppercase" />
                      <Search size={12} className="absolute left-2.5 top-2.5 text-gray-300 group-focus-within:text-red-800" />
                    </div>
                  </td>
                ))}
                <td></td>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {currentItems.map((item, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4 text-[12px] text-gray-400 font-mono font-bold uppercase">{item.nif || '—'}</td>
                  <td className="px-6 py-4 text-[12px] text-gray-400 font-mono">#{item.idEntidad}</td>
                  <td className="px-6 py-4 text-[11px] text-gray-600 font-black uppercase"><span className={`px-2 py-0.5 rounded-md ${item.naturaleza === 'Interna' ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'}`}>{item.naturaleza}</span></td>
                  <td className="px-6 py-4 text-[12px] text-gray-600">{item.tipo}</td>
                  <td className="px-6 py-4 text-[11px] text-gray-500 italic line-clamp-2">{item.actividad}</td>
                  <td className="px-6 py-4 text-[13px] text-gray-800 font-bold">{item.descripcion}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-2 text-gray-300">
                      <button className="hover:text-gray-600 p-1.5 border border-transparent hover:border-gray-200 rounded-lg transition-all"><Edit2 size={16} /></button>
                      <button className="hover:text-red-800 p-1.5 border border-transparent hover:border-red-50 rounded-lg transition-all"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <PaginationFooter currentPage={currentPage} totalPages={totalPages} totalItems={totalItems} itemsPerPage={itemsPerPage} indexOfFirstItem={indexOfFirstItem} indexOfLastItem={indexOfLastItem} onPageChange={setCurrentPage} onItemsPerPageChange={(val) => { setItemsPerPage(val); setCurrentPage(1); }} />
      </div>
      <NewEntityModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={(e) => { setEntidades([{...e, naturaleza: 'Externa', tipo: 'Nueva', actividad: '—'}, ...entidades]); setIsModalOpen(false); }} />
    </div>
  );
};

// --- USUARIOS CONFIG ---
const INITIAL_USERS = [
  { nombre: 'Silvia Izquierdo Mayor', email: 'silizq01@ucm.es', rol: 'Administrador' },
  { nombre: 'Carmen González Doncel', email: 'gondocar@ucm.es', rol: 'Administrador' },
  { nombre: 'Mónica Barrigón Baltasar', email: 'monicbar@ucm.es', rol: 'Administrador' },
  { nombre: 'Economicos Fac. Derecho', email: 'geconomicoderecho@ucm.es', rol: 'Gestión Económica' },
  { nombre: 'Económicos Rectorado', email: 'geconomicarectorado@ucm.es', rol: 'Gestión Económica' },
  { nombre: 'Economicos Fac. Medicina', email: 'geconomicamedicina@ucm.es', rol: 'Gestión Económica' },
];

const UsuariosConfig = () => {
  const [usuarios, setUsuarios] = useState(INITIAL_USERS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  
  const [filters, setFilters] = useState({ nombre: '', email: '', rol: '' });
  const [sortConfig, setSortConfig] = useState<{ key: string | null, direction: 'asc' | 'desc' }>({ key: null, direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const filteredAndSortedData = useMemo(() => {
    let result = [...usuarios].filter(u => 
      u.nombre.toLowerCase().includes(filters.nombre.toLowerCase()) &&
      u.email.toLowerCase().includes(filters.email.toLowerCase()) &&
      u.rol.toLowerCase().includes(filters.rol.toLowerCase())
    );
    if (sortConfig.key) {
      result.sort((a: any, b: any) => {
        const valA = String(a[sortConfig.key!] || '').toLowerCase();
        const valB = String(b[sortConfig.key!] || '').toLowerCase();
        if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
        if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return result;
  }, [usuarios, filters, sortConfig]);

  const totalItems = filteredAndSortedData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredAndSortedData.slice(indexOfFirstItem, indexOfLastItem);

  const SortIcon = ({ column }: { column: string }) => {
    if (sortConfig.key !== column) return <ArrowUpDown size={12} className="text-gray-300" />;
    return sortConfig.direction === 'asc' ? <ArrowUp size={12} className="text-red-800" /> : <ArrowDown size={12} className="text-red-800" />;
  };

  const handleEdit = (user: any) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleDelete = (user: any) => {
    setSelectedUser(user);
    setIsDeleteModalOpen(true);
  };

  const onConfirmDelete = () => {
    if (selectedUser) {
      setUsuarios(prev => prev.filter(u => u.email !== selectedUser.email));
      setIsDeleteModalOpen(false);
      setSelectedUser(null);
    }
  };

  const onSaveUser = (userData: any) => {
    setUsuarios(prev => {
      const exists = prev.findIndex(u => u.email === userData.email);
      if (exists !== -1) {
        const newList = [...prev];
        newList[exists] = userData;
        return newList;
      } else {
        return [userData, ...prev];
      }
    });
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  return (
    <div className="space-y-6 animate-fadeIn font-sans">
      <div className="flex justify-between items-end pb-4 border-b border-gray-100">
        <h2 className="text-2xl font-black text-gray-800 tracking-tight">Lista de Usuarios dados de alta en la aplicación</h2>
        <button 
          onClick={() => { setSelectedUser(null); setIsModalOpen(true); }} 
          style={{ backgroundColor: COLORS.ucmMaroon }} 
          className="flex items-center space-x-2 px-6 py-2.5 rounded-xl text-white font-black shadow-lg hover:brightness-110 active:scale-95 transition-all text-[11px] uppercase tracking-widest"
        >
          <Plus size={14} strokeWidth={4} /> <span>Añadir Usuario</span>
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#f8fafc]">
              <tr className="text-[10px] font-black text-gray-500 uppercase tracking-[0.15em]">
                <th onClick={() => handleSort('nombre')} className="px-8 py-5 cursor-pointer hover:bg-gray-100 transition-colors border-b border-gray-200">
                  <div className="flex items-center justify-between"><span>Nombre Completo</span><SortIcon column="nombre" /></div>
                </th>
                <th onClick={() => handleSort('email')} className="px-8 py-5 cursor-pointer hover:bg-gray-100 transition-colors border-b border-gray-200">
                  <div className="flex items-center justify-between"><span>Email</span><SortIcon column="email" /></div>
                </th>
                <th onClick={() => handleSort('rol')} className="px-8 py-5 cursor-pointer hover:bg-gray-100 transition-colors border-b border-gray-200">
                  <div className="flex items-center justify-between"><span>Rol</span><SortIcon column="rol" /></div>
                </th>
                <th className="px-8 py-5 w-32 border-b border-gray-200"></th>
              </tr>
              <tr className="bg-white border-b border-gray-100">
                {['nombre', 'email', 'rol'].map(key => (
                  <td key={key} className="px-6 py-2">
                    <div className="relative group">
                      <input 
                        type="text" 
                        value={(filters as any)[key]} 
                        onChange={(e) => { setFilters({...filters, [key]: e.target.value}); setCurrentPage(1); }} 
                        placeholder="Filtrar..." 
                        className="w-full pl-8 pr-2 py-2 text-[10px] text-gray-500 bg-white border border-gray-200 rounded-lg focus:border-red-800 outline-none transition-all placeholder:text-gray-300 font-bold uppercase" 
                      />
                      <Search size={12} className="absolute left-2.5 top-2.5 text-gray-300 group-focus-within:text-red-800" />
                    </div>
                  </td>
                ))}
                <td></td>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {currentItems.length > 0 ? currentItems.map((user, idx) => (
                <tr key={idx} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-8 py-5 text-[14px] font-bold text-gray-700">{user.nombre}</td>
                  <td className="px-8 py-5 text-[13px] text-gray-500 font-medium italic">{user.email}</td>
                  <td className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-600">
                    <span className={`px-3 py-1 rounded-lg ${
                      user.rol === 'Administrador' ? 'bg-red-50 text-red-800' : 
                      user.rol === 'Gestión Económica' ? 'bg-blue-50 text-blue-800' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {user.rol}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center justify-end space-x-4 text-gray-300">
                      <button 
                        onClick={() => handleEdit(user)}
                        className="p-1.5 hover:text-gray-600 transition-all border border-transparent hover:border-gray-200 rounded-lg"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(user)}
                        className="p-1.5 hover:text-red-800 transition-all border border-transparent hover:border-red-100 rounded-lg"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={4} className="px-8 py-20 text-center text-gray-300 italic">No se han encontrado usuarios con los criterios de búsqueda.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <PaginationFooter 
          currentPage={currentPage} 
          totalPages={totalPages} 
          totalItems={totalItems} 
          itemsPerPage={itemsPerPage} 
          indexOfFirstItem={indexOfFirstItem} 
          indexOfLastItem={Math.min(indexOfLastItem, totalItems)} 
          onPageChange={setCurrentPage} 
          onItemsPerPageChange={(val: number) => { setItemsPerPage(val); setCurrentPage(1); }} 
        />
      </div>
      <NewUserModal 
        isOpen={isModalOpen} 
        onClose={() => { setIsModalOpen(false); setSelectedUser(null); }} 
        onSave={onSaveUser} 
        initialData={selectedUser} 
      />
      <DeleteUserModal 
        isOpen={isDeleteModalOpen} 
        onClose={() => { setIsDeleteModalOpen(false); setSelectedUser(null); }} 
        onConfirm={onConfirmDelete} 
        userData={selectedUser} 
      />
    </div>
  );
};

// --- PLANTILLAS CONFIG (BASADO EN LA IMAGEN PROPORCIONADA) ---

const INITIAL_TEMPLATES = [
  { ambito: 'Todos', tipo: '04.- APRENDIZAJE-SERVICIO', descripcion: 'a. Apredizaje-Servicio', fecha: '25/11/2020' },
  { ambito: 'Todos', tipo: '05.- COLABORACIÓN CON FORMACIÓN PERMANENTE', descripcion: 'a. Colaboración Formación Permanente', fecha: '10/07/2015' },
  { ambito: 'Todos', tipo: '06.- ESTANCIAS TRABAJO FIN DE ESTUDIOS (TFG-TFM)', descripcion: 'a. Convenio estancias de TFG/TFM', fecha: '04/03/2024' },
  { ambito: 'Todos', tipo: '08.- ESTANCIAS DE DOCTORADO EN CENTROS DE INVESTIGACIÓN', descripcion: 'a. Modelo de convenio estancias de doctorado', fecha: '04/10/2005' },
  { ambito: 'Todos', tipo: '02.- PRÁCTICAS ACADÉMICAS EXTERNAS (todas las enseñanzas)', descripcion: 'a. Prácticas externas (español)', fecha: '07/10/2015' },
  { ambito: 'Todos', tipo: '09.- ACCIONES ESPECÍFICAS', descripcion: 'Acciones específicas - Inglés', fecha: '24/10/2024' },
];

const PlantillasConfig = () => {
  const [templates, setTemplates] = useState(INITIAL_TEMPLATES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null);
  
  const [filters, setFilters] = useState({ ambito: '', tipo: '', descripcion: '', fecha: '' });
  const [sortConfig, setSortConfig] = useState<{ key: string | null, direction: 'asc' | 'desc' }>({ key: null, direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const filteredAndSortedData = useMemo(() => {
    let result = [...templates].filter(t => 
      t.ambito.toLowerCase().includes(filters.ambito.toLowerCase()) &&
      t.tipo.toLowerCase().includes(filters.tipo.toLowerCase()) &&
      t.descripcion.toLowerCase().includes(filters.descripcion.toLowerCase()) &&
      t.fecha.toLowerCase().includes(filters.fecha.toLowerCase())
    );
    if (sortConfig.key) {
      result.sort((a: any, b: any) => {
        const valA = String(a[sortConfig.key!] || '').toLowerCase();
        const valB = String(b[sortConfig.key!] || '').toLowerCase();
        if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
        if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return result;
  }, [templates, filters, sortConfig]);

  const totalItems = filteredAndSortedData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredAndSortedData.slice(indexOfFirstItem, indexOfLastItem);

  const SortIcon = ({ column }: { column: string }) => {
    if (sortConfig.key !== column) return <ListFilter size={12} className="text-gray-300" />;
    return sortConfig.direction === 'asc' ? <ArrowUp size={12} className="text-red-800" /> : <ArrowDown size={12} className="text-red-800" />;
  };

  return (
    <div className="space-y-6 animate-fadeIn font-sans">
      <div className="flex justify-end pb-4">
        <button 
          onClick={() => { setSelectedTemplate(null); setIsModalOpen(true); }} 
          style={{ backgroundColor: COLORS.ucmMaroon }} 
          className="flex items-center space-x-2 px-6 py-2.5 rounded-xl text-white font-black shadow-lg hover:brightness-110 active:scale-95 transition-all text-[11px] uppercase tracking-widest"
        >
          <div className="border-2 border-white rounded-full p-0.5"><Plus size={14} strokeWidth={4} /></div>
          <span>Añadir Plantilla</span>
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#f8fafc]">
              <tr className="text-[10px] font-black text-gray-500 uppercase tracking-[0.15em]">
                <th onClick={() => handleSort('ambito')} className="px-6 py-5 cursor-pointer hover:bg-gray-100 transition-colors border-b border-gray-200">
                   <div className="flex items-center space-x-2"><span>Ámbito</span><SortIcon column="ambito" /></div>
                </th>
                <th onClick={() => handleSort('tipo')} className="px-6 py-5 cursor-pointer hover:bg-gray-100 transition-colors border-b border-gray-200">
                   <div className="flex items-center space-x-2"><span>Tipo Convenio</span><SortIcon column="tipo" /></div>
                </th>
                <th onClick={() => handleSort('descripcion')} className="px-6 py-5 cursor-pointer hover:bg-gray-100 transition-colors border-b border-gray-200">
                   <div className="flex items-center space-x-2"><span>Descripción</span><SortIcon column="descripcion" /></div>
                </th>
                <th onClick={() => handleSort('fecha')} className="px-6 py-5 cursor-pointer hover:bg-gray-100 transition-colors border-b border-gray-200">
                   <div className="flex items-center space-x-2"><span>Fecha Creación</span><SortIcon column="fecha" /></div>
                </th>
                <th className="px-6 py-5 w-24 border-b border-gray-200"></th>
              </tr>
              {/* FILA DE FILTROS INTEGRADOS */}
              <tr className="bg-white border-b border-gray-100">
                {['ambito', 'tipo', 'descripcion', 'fecha'].map(key => (
                  <td key={key} className="px-4 py-2">
                    <div className="relative group">
                      <input 
                        type="text" 
                        value={(filters as any)[key]} 
                        onChange={(e) => { setFilters({...filters, [key]: e.target.value}); setCurrentPage(1); }} 
                        placeholder="Filtrar..." 
                        className="w-full pl-7 pr-2 py-2 text-[10px] text-gray-500 bg-white border border-gray-200 rounded-lg focus:border-red-800 outline-none transition-all placeholder:text-gray-300 font-bold uppercase" 
                      />
                      <Search size={12} className="absolute left-2.5 top-2.5 text-gray-300 group-focus-within:text-red-800" />
                    </div>
                  </td>
                ))}
                <td></td>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {currentItems.length > 0 ? currentItems.map((template, idx) => (
                <tr key={idx} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-6 py-5 text-[13px] text-gray-600 font-medium">{template.ambito}</td>
                  <td className="px-6 py-5 text-[12px] font-bold text-gray-700 tracking-tight">{template.tipo}</td>
                  <td className="px-6 py-5 text-[13px] text-gray-600 italic underline underline-offset-4 decoration-gray-200">{template.descripcion}</td>
                  <td className="px-6 py-5 text-[13px] font-mono text-gray-500">{template.fecha}</td>
                  <td className="px-6 py-5">
                    <div className="flex items-center justify-end space-x-4 text-gray-300">
                      <button onClick={() => { setSelectedTemplate(template); setIsModalOpen(true); }} className="hover:text-gray-600 p-1.5 transition-all"><Edit2 size={18} /></button>
                      <button onClick={() => { setSelectedTemplate(template); setIsDeleteModalOpen(true); }} className="hover:text-red-800 p-1.5 transition-all"><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={5} className="px-8 py-20 text-center text-gray-300 italic">No hay plantillas que coincidan con los criterios.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* PAGINACIÓN ESTILO IMAGEN */}
        <div className="p-6 flex flex-col items-center space-y-4 border-t border-gray-50 bg-gray-50/30">
          <div className="flex items-center space-x-1">
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 border border-gray-200 rounded-md bg-white hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed shadow-sm transition-all"
            >
              <ChevronLeft size={16} className="text-gray-400" />
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button 
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-10 h-10 border rounded-md font-bold text-xs transition-all ${
                  currentPage === page 
                    ? 'border-red-800 text-red-800 bg-white ring-1 ring-red-800 ring-inset' 
                    : 'border-gray-200 text-gray-400 bg-white hover:bg-gray-50'
                }`}
              >
                {page}
              </button>
            ))}

            <button 
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 border border-gray-200 rounded-md bg-white hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed shadow-sm transition-all"
            >
              <ChevronRight size={16} className="text-gray-400" />
            </button>
          </div>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
            Mostrando registros del {indexOfFirstItem + 1} al {Math.min(indexOfLastItem, totalItems)} de {totalItems}
          </p>
        </div>
      </div>

      <NewTemplateModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={(t) => setTemplates([t, ...templates])} initialData={selectedTemplate} />
      <DeleteTemplateModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={() => setTemplates(prev => prev.filter(p => p.descripcion !== selectedTemplate.descripcion))} templateData={selectedTemplate} />
    </div>
  );
};

// --- TABLAS AUXILIARES ---

interface MasterDataItem {
  id: number;
  descripcion: string;
}

const TablasConfig = () => {
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [masterDataState, setMasterDataState] = useState<Record<string, MasterDataItem[]>>({
    'Tipos de Convenio': TIPOS_CONVENIO.map((t, i) => ({ id: i + 1, descripcion: t })),
    'Centros UCM': CENTROS_UCM.slice(0, 20).map((t, i) => ({ id: i + 1, descripcion: t })),
    'Estados de Tramitación': ['Vigente', 'Sin Vigencia', 'Trámite', 'Desestimado', 'Denunciado', 'Borrador'].map((t, i) => ({ id: i + 1, descripcion: t })),
    'Tipos de Adenda': ['Modificación', 'Vigencia', 'Prórroga', 'Sustitución'].map((t, i) => ({ id: i + 1, descripcion: t })),
    'Responsabilidades': ['Promotor', 'Firmante', 'Tutor', 'Coordinador', 'Administrador'].map((t, i) => ({ id: i + 1, descripcion: t })),
    'Vías de Firma': ['Firma Digital', 'Firma Manuscrita', 'Firma en Sede', 'Correo Postal'].map((t, i) => ({ id: i + 1, descripcion: t })),
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MasterDataItem | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean, item: MasterDataItem } | null>(null);
  const [filterText, setFilterText] = useState('');

  const currentTableData = useMemo(() => {
    if (!selectedTable) return [];
    return masterDataState[selectedTable].filter(t => t.descripcion.toLowerCase().includes(filterText.toLowerCase()));
  }, [selectedTable, masterDataState, filterText]);

  const totalItems = currentTableData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const pagedItems = currentTableData.slice(startIndex, startIndex + itemsPerPage);

  const handleSaveItem = (data: any) => {
    if (!selectedTable) return;
    if (editingItem) {
      setMasterDataState(prev => ({ ...prev, [selectedTable]: prev[selectedTable].map(i => i.id === editingItem.id ? { ...i, descripcion: data.descripcion } : i) }));
    } else {
      const nextId = masterDataState[selectedTable].length > 0 ? Math.max(...masterDataState[selectedTable].map(i => i.id)) + 1 : 1;
      setMasterDataState(prev => ({ ...prev, [selectedTable]: [{ id: nextId, descripcion: data.descripcion }, ...prev[selectedTable]] }));
    }
    setIsModalOpen(false);
  };

  if (selectedTable) {
    return (
      <div className="space-y-6 animate-fadeIn font-sans">
        <div className="flex items-center justify-between">
          <button onClick={() => { setSelectedTable(null); setFilterText(''); setCurrentPage(1); }} className="flex items-center space-x-2 text-gray-400 hover:text-red-800 transition-colors font-bold uppercase text-[10px] tracking-widest">
            <ArrowLeft size={16} /> <span>Volver al Menú de Tablas</span>
          </button>
          <h3 className="text-xl font-black text-gray-800 uppercase tracking-tight">Gestión: {selectedTable}</h3>
          <button onClick={() => { setEditingItem(null); setIsModalOpen(true); }} style={{ backgroundColor: COLORS.ucmMaroon }} className="flex items-center space-x-2 px-6 py-2.5 rounded-lg text-white font-bold shadow-md hover:brightness-110 transition-all text-sm">
            <Plus size={16} /> <span className="uppercase text-[11px] tracking-widest">Añadir Registro</span>
          </button>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-[#f8fafc]">
              <tr className="text-[10px] font-black text-gray-500 uppercase tracking-widest">
                <th className="px-6 py-4 w-24 border-b border-gray-200">ID</th>
                <th className="px-6 py-4 border-b border-gray-200">Descripción / Valor</th>
                <th className="px-6 py-4 w-32 text-center border-b border-gray-200">Acciones</th>
              </tr>
              <tr className="bg-white border-b border-gray-100">
                <td className="px-3 py-2"></td>
                <td className="px-3 py-2"><div className="relative group max-w-md"><input type="text" value={filterText} onChange={(e) => { setFilterText(e.target.value); setCurrentPage(1); }} placeholder="Filtrar por nombre..." className="w-full pl-7 pr-2 py-2 text-[10px] text-gray-500 bg-white border border-gray-200 rounded-lg focus:border-red-800 outline-none transition-all font-bold uppercase shadow-sm" /><Search size={12} className="absolute left-2.5 top-2.5 text-gray-300 group-focus-within:text-red-800" /></div></td>
                <td></td>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {pagedItems.map(item => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-xs font-mono font-bold text-gray-400">#{item.id}</td>
                  <td className="px-6 py-4 text-sm font-bold text-gray-700">{item.descripcion}</td>
                  <td className="px-6 py-4"><div className="flex items-center justify-center space-x-3 text-slate-300"><button onClick={() => { setEditingItem(item); setIsModalOpen(true); }} className="hover:text-green-600 transition-all p-1.5 border border-transparent hover:border-gray-200 rounded-lg"><Edit2 size={16} /></button><button onClick={() => setDeleteConfirm({ isOpen: true, item: item })} className="hover:text-red-800 transition-all p-1.5 border border-transparent hover:border-red-200 rounded-lg"><Trash2 size={16} /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
          <PaginationFooter currentPage={currentPage} totalPages={totalPages} totalItems={totalItems} itemsPerPage={itemsPerPage} indexOfFirstItem={startIndex} indexOfLastItem={startIndex + pagedItems.length} onPageChange={setCurrentPage} onItemsPerPageChange={(val) => { setItemsPerPage(val); setCurrentPage(1); }} />
        </div>
        <MasterDataDetailModal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setEditingItem(null); }} onSave={handleSaveItem} initialData={editingItem} tableName={selectedTable} />
        <DeleteMasterDataModal isOpen={!!deleteConfirm?.isOpen} onClose={() => setDeleteConfirm(null)} onConfirm={() => { setMasterDataState(prev => ({ ...prev, [selectedTable]: prev[selectedTable].filter(i => i.id !== deleteConfirm?.item.id) })); setDeleteConfirm(null); }} data={deleteConfirm?.item || null} tableName={selectedTable} />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn font-sans">
      <h3 className="text-lg font-black text-gray-800 uppercase tracking-tight flex items-center border-b border-gray-100 pb-6">
        <TableProperties size={20} className="mr-2 text-red-800" /> Tablas Auxiliares del Sistema
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.keys(masterDataState).map((tabla, i) => (
          <button key={i} onClick={() => setSelectedTable(tabla)} className="flex items-center justify-between p-6 bg-white border border-gray-100 rounded-3xl hover:border-red-800 hover:shadow-xl hover:translate-y-[-2px] transition-all text-left group shadow-sm">
            <div>
              <span className="text-[10px] font-black text-red-800/40 uppercase tracking-widest">Configuración</span>
              <p className="font-black text-gray-700 mt-1 text-lg leading-tight">{tabla}</p>
              <p className="text-[10px] text-gray-400 mt-1 font-bold uppercase tracking-widest">{masterDataState[tabla].length} Registros almacenados</p>
            </div>
            <div className="bg-gray-50 p-2 rounded-full text-gray-300 group-hover:bg-red-50 group-hover:text-red-800 transition-all"><ChevronRight size={24} strokeWidth={3} /></div>
          </button>
        ))}
      </div>
    </div>
  );
};

// --- COMPONENTE AUXILIAR PAGINACIÓN ---

const PaginationFooter = ({ currentPage, totalPages, totalItems, itemsPerPage, indexOfFirstItem, indexOfLastItem, onPageChange, onItemsPerPageChange }: any) => (
  <div className="p-4 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500 font-bold uppercase tracking-tight">
    <div className="flex items-center space-x-6">
      <div className="flex items-center space-x-2">
        <span>Filas por página:</span>
        <select value={itemsPerPage} onChange={(e) => onItemsPerPageChange(Number(e.target.value))} className="bg-transparent border-b border-gray-300 pb-0.5 outline-none cursor-pointer focus:border-red-800 text-gray-700 font-bold">
          <option value={5}>5</option><option value={10}>10</option><option value={20}>20</option><option value={50}>50</option>
        </select>
      </div>
      <span>Mostrando {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, totalItems)} de {totalItems}</span>
    </div>
    <div className="flex items-center space-x-2">
      <button onClick={() => onPageChange(Math.max(1, currentPage - 1))} disabled={currentPage === 1} className="p-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-30 transition-all shadow-sm"><ChevronLeft size={16} /></button>
      <span className="px-4 text-gray-400">Página <span className="text-gray-700 font-black">{currentPage}</span> de {totalPages}</span>
      <button onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))} disabled={currentPage === totalPages} className="p-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-30 transition-all shadow-sm"><ChevronRight size={16} /></button>
    </div>
  </div>
);

export default ConfigView;
