
import React, { useState, useEffect } from 'react';
import { X, ChevronDown, Search, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { COLORS } from '../../constants';

interface ExternalEntityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (entity: any) => void;
  convenioInfo: {
    id: string;
    objeto: string;
    entidad: string;
  };
}

const SECTOR_OPTIONS = [
  { id: 0, label: 'Cualquiera' },
  { id: 9, label: 'HOSPITAL PRIVADO' },
  { id: 15, label: 'ORGANIZACIÓN NO GUBERNAMENTAL' },
  { id: 3, label: 'CENTRO DE ENSEÑANZA SECUNDARIA' },
  { id: 12, label: 'INSTITUCIÓN PÚBLICA COMUNIDAD AUTÓNOMA' },
  { id: 35, label: 'ASOCIACIÓN' },
  { id: 6, label: 'FUNDACIÓN DE HOSPITALES' },
  { id: 7, label: 'FUNDACIÓN' },
  { id: 10, label: 'INSTITUTO DE ENSEÑANZA SECUNDARIA' },
  { id: 4, label: 'COLEGIO PROFESIONAL' },
  { id: 19, label: 'UNIVERSIDAD PÚBLICA' },
  { id: 36, label: 'COLEGIO PRIVADO' },
  { id: 13, label: 'INSTITUCIÓN PÚBLICA ESTATAL' },
  { id: 5, label: 'EMPRESA' },
  { id: 33, label: 'FEDERACIONES' },
  { id: 16, label: 'OTROS' },
  { id: 2, label: 'CENTRO ADSCRITO' },
  { id: 34, label: 'COLEGIO PÚBLICO' },
  { id: 11, label: 'INSTITUTO DE SALUD' },
  { id: 20, label: 'UNIVERSIDAD PRIVADA' },
  { id: 14, label: 'INSTITUCIÓN PÚBLICA LOCAL' },
  { id: 37, label: 'CENTRO PRIVADO' },
  { id: 8, label: 'HOSPITAL PÚBLICO' },
];

const ACTIVIDAD_OPTIONS = [
  { id: 0, label: 'Cualquiera' },
  { id: 1, label: 'Actividades de los Hogares' },
  { id: 2, label: 'Actividades Sanitarias y Veterinarias. Servicio Social' },
  { id: 3, label: 'Administración Pública, Defensa y Seguridad Social obligatoria' },
  { id: 4, label: 'Agricultura, Ganadería, Caza y Selvicultura' },
  { id: 5, label: 'Comercio y Reparaciones' },
  { id: 6, label: 'Construcción' },
  { id: 7, label: 'Educación' },
  { id: 8, label: 'Intermediación Financiera' },
  { id: 9, label: 'Hostelería' },
  { id: 10, label: 'Industrias Extractivas' },
  { id: 11, label: 'Industria Manufacturera' },
  { id: 12, label: 'Actividades Inmobiliarias y de Alquiler. Servicios Empresariales' },
  { id: 13, label: 'Otras Actividades Sociales y Servicios prestados a la CM. Servicios Personales' },
  { id: 14, label: 'Organismos Extraterritoriales' },
  { id: 15, label: 'Pesca' },
  { id: 16, label: 'Producción y Distribucíón de Energia Eléctrica, Gas y Agua' },
  { id: 17, label: 'Transporte, Almacenamiento y Comunicaciones' },
];

const RAW_EXTERNAL_DATA = [
  { sId: 14, sDesc: 'INSTITUCIÓN PÚBLICA LOCAL', desc: 'Ayuntamiento de Torres de la Alameda', aId: 3 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'SELTA ESPAÑA S.A.', aId: 12 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'JUMACHI,S.L.', aId: 7 },
  { sId: 14, sDesc: 'INSTITUCIÓN PÚBLICA LOCAL', desc: 'BIBLIOTECA DEL AYUNTAMIENTO DE TORRES DE LA ALAMEDA', aId: 3 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'TELEFÓNICA TELECOMUNCIACIONES PÚBLICAS S.A.', aId: 17 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'DELFIN TIME,S.L.', aId: 0 },
  { sId: 19, sDesc: 'UNIVERSIDAD PÚBLICA', desc: 'Universidad Autónoma de Madrid', aId: 7 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'MBNA EUROPE BANK LIMITED. SUCURSAL EN ESPAÑA', aId: 8 },
  { sId: 19, sDesc: 'UNIVERSIDAD PÚBLICA', desc: 'Universidad Politécnica de Madrid', aId: 7 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'ZOFIO AUDITORES S.R.L.', aId: 12 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'CREDICO MARKETING ESPAÑA, SL', aId: 8 },
  { sId: 16, sDesc: 'OTROS', desc: 'SOCIEDAD ESTATAL PARA LA ACCIÓN CULTURAL EXTERIOR, SA', aId: 14 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'AUDIOVISUAL ESPAÑOLA 2000 (LA RAZÓN)', aId: 12 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'GE MEDICAL SYSTEMS ESPAÑA, SA', aId: 2 },
  { sId: 15, sDesc: 'ORGANIZACIÓN NO GUBERNAMENTAL', desc: 'Amnistía Internacional', aId: 13 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'PLURAL ENTERTAINMENT', aId: 0 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'FREMAP, MUTUA DE ACCIDENTES DE TRABAJO Y ENFERMEDADES PROFESIONALES', aId: 2 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'GRUPO MGO, SA', aId: 2 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'IBERMUTUAMUR', aId: 2 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'CF Comunicacion S.A.', aId: 17 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'ARTURO PÉREZ JIMÉNEZ', aId: 0 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'IBER COVERPOOL,S.L.', aId: 0 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'GUY CARPENTER & CÍA, S.A.', aId: 0 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'RENAULT FINANCIACIONES, S.A.', aId: 8 },
  { sId: 19, sDesc: 'UNIVERSIDAD PÚBLICA', desc: 'Universidad de Valladolid', aId: 7 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'ALMA BIOINFORMATICS S.A.', aId: 2 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'INSTITUTO MAPFRE DE SEGURIDAD VIAL', aId: 2 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'GRUPO INTERDISCIPLINAR', aId: 0 },
  { sId: 19, sDesc: 'UNIVERSIDAD PÚBLICA', desc: 'Universidad de Castilla La Mancha', aId: 7 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'EUROCONSULT S.A.', aId: 12 },
  { sId: 5, sDesc: 'EMPRESA', desc: '360 GRADOS ACTIVA,S.L.', aId: 0 },
  { sId: 14, sDesc: 'INSTITUCIÓN PÚBLICA LOCAL', desc: 'Institución Ferial de Madrid (IFEMA)', aId: 12 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'GEONOC S.A.', aId: 10 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'CAJA CASTILLA LA MANCHA', aId: 8 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'Ediciones El País, SL', aId: 12 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'La Fábrica S.L.', aId: 13 },
  { sId: 16, sDesc: 'OTROS', desc: 'ASOCIACIÓN CENTRO DE DESARROLLO RURAL ZAFRA-RÍO BODIÓN', aId: 0 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'ACUBO ASESORES EN AUDIOVISUALES AVANZADAS,S.L.', aId: 0 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'CALPARSORO Y LAGAE,S.L.', aId: 0 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'EHE ASESORES NOVA CONSULTING', aId: 0 },
  { sId: 15, sDesc: 'ORGANIZACIÓN NO GUBERNAMENTAL', desc: 'Cruz Roja Española', aId: 2 },
  { sId: 15, sDesc: 'ORGANIZACIÓN NO GUBERNAMENTAL', desc: 'FUNDACIÓN ENTRECULTURAS', aId: 2 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'CENTROS EDUCATIVOS NOVOGL, S.L.', aId: 0 },
  { sId: 15, sDesc: 'ORGANIZACIÓN NO GUBERNAMENTAL', desc: 'ASOCIACIÓN SOMALI MAN - AFESIP', aId: 2 },
  { sId: 14, sDesc: 'INSTITUCIÓN PÚBLICA LOCAL', desc: 'AYUNTAMIENTO DE ALCALÁ DE HENARES', aId: 3 },
  { sId: 14, sDesc: 'INSTITUCIÓN PÚBLICA LOCAL', desc: 'ORGANISMO AUTÓNOMO COLEGIO DEL REY', aId: 2 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'BEYCA,S.L.', aId: 0 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'Consejo de Promoción Turística de México', aId: 0 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'MARITIME & HUNTING,S.L.', aId: 0 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'INDUSTRIAS QUÍMICAS LÖWENBERG,S.L.', aId: 0 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'Contrapunto S.A. ', aId: 12 },
  { sId: 16, sDesc: 'OTROS', desc: 'Arzobispado de Madrid', aId: 2 },
  { sId: 7, sDesc: 'FUNDACIÓN', desc: 'Fundación Instituto Sindical del Trabajo, Ambiente y Salud', aId: 2 },
  { sId: 13, sDesc: 'INSTITUCIÓN PÚBLICA ESTATAL', desc: 'Ministerio de Cultura (antes, Ministerio de Cultura y Deporte)', aId: 3 },
  { sId: 7, sDesc: 'FUNDACIÓN', desc: 'FUNDACIÓN CAROLINA', aId: 7 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'SOCIEDAD IBEROAMERICANA DE AMIGOS DEL LIBRO Y DE LA EDICIÓN (SIALE)', aId: 7 },
  { sId: 16, sDesc: 'OTROS', desc: 'Assitej - España', aId: 12 },
  { sId: 4, sDesc: 'COLEGIO PROFESIONAL', desc: 'Colegio Oficial de Enfermería de Madrid', aId: 2 },
  { sId: 12, sDesc: 'INSTITUCIÓN PÚBLICA COMUNIDAD AUTÓNOMA', desc: 'Agencia Pedro Laín Entralgo de Formación, Investigación y Estudios Sanitarios', aId: 2 },
  { sId: 19, sDesc: 'UNIVERSIDAD PÚBLICA', desc: 'Universidade da Coruña', aId: 7 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'CDA 2 EMPRESA EDITORIAL SA', aId: 7 },
  { sId: 16, sDesc: 'OTROS', desc: 'Partido Socialista Obrero Español', aId: 0 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'ADMINISTRACIÓN DE FINCAS VALERO,S.L.', aId: 0 },
  { sId: 19, sDesc: 'UNIVERSIDAD PÚBLICA', desc: 'Universidad Carlos III de Madrid', aId: 7 },
  { sId: 13, sDesc: 'INSTITUCIÓN PÚBLICA ESTATAL', desc: 'Centro de Investigaciones Energéticas, Medioambientales y Tecnológicas (CIEMAT)', aId: 7 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'HACHETTE FILIPACCHI, SA', aId: 17 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'MATERNA INFORMATION & COMMUNICATIONS SPAIN, S.L.', aId: 0 },
  { sId: 7, sDesc: 'FUNDACIÓN', desc: 'Ateneo Científico, Literario y Artístico de Madrid', aId: 7 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'GALERÍA DE ARTE DIONIS BENNASSAR', aId: 5 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'GALERÍA CATARSIS', aId: 5 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'DOC6 Consultores en Recursos de Información', aId: 12 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'Prensa Española', aId: 12 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'MILLWARD BROWN SPAIN, SA', aId: 12 },
  { sId: 13, sDesc: 'INSTITUCIÓN PÚBLICA ESTATAL', desc: 'Centro de Estudios y Experimentación de Obras Públicas. CEDEX', aId: 3 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'DERIVADOS ASFÁLTICOS NORMALIZADOS SA', aId: 6 },
  { sId: 14, sDesc: 'INSTITUCIÓN PÚBLICA LOCAL', desc: 'Ayuntamiento de San Fernando de Henares', aId: 3 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'UNILEVER ESPAÑA, SA LEVER FABERGÉ', aId: 0 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'LAFARGE ASLAND S.A.', aId: 6 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'AREA COMUNICACIÓN GLOBAL,S.L.', aId: 0 },
  { sId: 20, sDesc: 'UNIVERSIDAD PRIVADA', desc: 'Universidad CEU San Pablo   ', aId: 7 },
  { sId: 7, sDesc: 'FUNDACIÓN', desc: 'Fundación San Pablo CEU', aId: 13 },
  { sId: 12, sDesc: 'INSTITUCIÓN PÚBLICA COMUNIDAD AUTÓNOMA', desc: 'Comunidad de Madrid', aId: 3 },
  { sId: 12, sDesc: 'INSTITUCIÓN PÚBLICA COMUNIDAD AUTÓNOMA', desc: 'Consejería de Políticas Sociales y Familia', aId: 3 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'ZINE CONSULTORES S.L.', aId: 2 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'INFORMATION RESOURCES ESPAÑA, SL', aId: 5 },
  { sId: 14, sDesc: 'INSTITUCIÓN PÚBLICA LOCAL', desc: 'Imprenta Municipal - Artes del Libro', aId: 13 },
  { sId: 14, sDesc: 'INSTITUCIÓN PÚBLICA LOCAL', desc: 'Area de Gobierno de la las Artes, Deportes y Turismo', aId: 13 },
  { sId: 5, sDesc: 'EMPRESA', desc: 'WEBER SHANDWICK IBÉRICA, S.A.U.', aId: 7 },
];

const PROCESSED_DATA = RAW_EXTERNAL_DATA.map((item, index) => ({
  id: index + 1,
  tipo: item.sDesc,
  tipoId: item.sId,
  descripcion: item.desc,
  actividadId: item.aId
}));

const ExternalEntityModal: React.FC<ExternalEntityModalProps> = ({
  isOpen,
  onClose,
  onAdd,
  convenioInfo
}) => {
  const [searchDesc, setSearchDesc] = useState('');
  const [searchSector, setSearchSector] = useState('0');
  const [searchActividad, setSearchActividad] = useState('0');
  const [results, setResults] = useState<any[]>([]);
  const [selectedEntityId, setSelectedEntityId] = useState<number | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  
  // Paginación
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  useEffect(() => {
    if (isOpen) {
      setSearchDesc('');
      setSearchSector('0');
      setSearchActividad('0');
      setResults([]);
      setSelectedEntityId(null);
      setHasSearched(false);
      setCurrentPage(1);
    }
  }, [isOpen]);

  const handleSearch = () => {
    const filtered = PROCESSED_DATA.filter(entity => {
      const matchDesc = entity.descripcion.toLowerCase().includes(searchDesc.toLowerCase());
      const matchSector = searchSector === '0' || entity.tipoId.toString() === searchSector;
      const matchActividad = searchActividad === '0' || entity.actividadId.toString() === searchActividad;
      return matchDesc && matchSector && matchActividad;
    });
    setResults(filtered);
    setSelectedEntityId(null);
    setCurrentPage(1);
    setHasSearched(true);
  };

  const handleAdd = () => {
    const selected = results.find(r => r.id === selectedEntityId);
    if (selected) {
      onAdd({
        contacto: selected.descripcion,
        responsabilidad: '',
        inicio: '',
        fin: ''
      });
      onClose();
    }
  };

  const totalItems = results.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedResults = results.slice(startIndex, startIndex + itemsPerPage);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fadeIn p-4">
      <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-6xl overflow-hidden animate-scaleIn relative border border-gray-100 flex flex-col max-h-[95vh]">
        
        <button onClick={onClose} className="absolute top-8 right-8 text-gray-400 hover:text-gray-600 transition-colors z-10">
          <X size={24} />
        </button>

        <div className="p-10 space-y-8 overflow-y-auto">
          <h2 className="text-2xl font-black text-gray-800 tracking-tight">
            Nueva Entidad Externa
          </h2>

          {/* Contexto superior (Estilo imagen) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-2">
              <label className="text-[11px] font-bold text-gray-500 mb-2 block ml-1 uppercase tracking-widest">Id Convenio</label>
              <div className="bg-gray-200/80 p-3 rounded-xl text-gray-800 font-bold text-sm">
                {convenioInfo.id}
              </div>
            </div>
            <div className="md:col-span-4">
              <label className="text-[11px] font-bold text-gray-500 mb-2 block ml-1 uppercase tracking-widest">Objeto</label>
              <div className="bg-gray-200/80 p-3 rounded-xl text-gray-800 font-bold text-sm truncate">
                {convenioInfo.objeto}
              </div>
            </div>
            <div className="md:col-span-6">
              <label className="text-[11px] font-bold text-gray-500 mb-2 block ml-1 uppercase tracking-widest">Entidad</label>
              <div className="bg-gray-200/80 p-3 rounded-xl text-gray-800 font-bold text-sm truncate">
                {convenioInfo.entidad}
              </div>
            </div>
          </div>

          {/* Caja de Búsqueda Estilo Imagen */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm relative">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
              <div className="md:col-span-12">
                <label className="text-[11px] font-bold text-gray-400 block mb-2 ml-1 uppercase tracking-widest">Descripción</label>
                <input 
                  type="text"
                  value={searchDesc}
                  onChange={(e) => setSearchDesc(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  className="w-full border border-gray-200 bg-white rounded-xl p-3 focus:outline-none focus:border-red-800 transition-all text-sm font-medium text-gray-500 shadow-sm"
                  placeholder="Escriba el nombre de la empresa, institución o asociación..."
                />
              </div>
              <div className="md:col-span-5">
                <label className="text-[11px] font-bold text-gray-400 block mb-2 ml-1 uppercase tracking-widest">Sector</label>
                <div className="relative border border-gray-200 bg-white rounded-xl px-4 py-2 focus-within:border-red-800 transition-all shadow-sm">
                  <select 
                    value={searchSector}
                    onChange={(e) => setSearchSector(e.target.value)}
                    className="w-full bg-transparent appearance-none focus:outline-none text-sm font-medium text-gray-600 py-1"
                  >
                    {SECTOR_OPTIONS.map(opt => (
                      <option key={opt.id} value={opt.id}>{opt.label}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" size={16} />
                </div>
              </div>
              <div className="md:col-span-5">
                <label className="text-[11px] font-bold text-gray-400 block mb-2 ml-1 uppercase tracking-widest">Actividad</label>
                <div className="relative border border-gray-200 bg-white rounded-xl px-4 py-2 focus-within:border-red-800 transition-all shadow-sm">
                  <select 
                    value={searchActividad}
                    onChange={(e) => setSearchActividad(e.target.value)}
                    className="w-full bg-transparent appearance-none focus:outline-none text-sm font-medium text-gray-600 py-1"
                  >
                    {ACTIVIDAD_OPTIONS.map(opt => (
                      <option key={opt.id} value={opt.id}>{opt.label}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" size={16} />
                </div>
              </div>
              
              <div className="md:col-span-2 flex justify-end">
                <button 
                  onClick={handleSearch}
                  className="flex items-center space-x-2 px-6 py-2.5 rounded-full text-white font-black text-[11px] uppercase tracking-widest shadow-lg hover:brightness-110 active:scale-95 transition-all"
                  style={{ backgroundColor: COLORS.ucmMaroon }}
                >
                  <span>BUSCAR</span>
                  <Search size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Resultados de la búsqueda */}
          <div className="space-y-4">
            <h3 className="text-sm font-black text-gray-800 uppercase tracking-tight ml-1">Resultados de la búsqueda</h3>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden min-h-[300px]">
              <table className="w-full text-left">
                <thead className="bg-gray-50/50 border-b border-gray-100">
                  <tr>
                    <th className="p-4 w-12"></th>
                    <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest w-40">Tipo</th>
                    <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Descripción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {!hasSearched ? (
                    <tr>
                      <td colSpan={3} className="p-20 text-center">
                        <div className="flex flex-col items-center justify-center space-y-4 text-gray-300">
                          <Search size={48} strokeWidth={1} className="opacity-20" />
                          <p className="italic text-sm font-medium">Realice una búsqueda para mostrar las entidades externas disponibles.</p>
                        </div>
                      </td>
                    </tr>
                  ) : results.length > 0 ? (
                    paginatedResults.map((item) => (
                      <tr 
                        key={item.id} 
                        className={`hover:bg-red-50/10 transition-colors cursor-pointer ${selectedEntityId === item.id ? 'bg-red-50/30' : ''}`}
                        onClick={() => setSelectedEntityId(item.id)}
                      >
                        <td className="p-4 text-center">
                          <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                            selectedEntityId === item.id ? 'bg-red-800 border-red-800 text-white' : 'bg-white border-gray-300'
                          }`}>
                            {selectedEntityId === item.id && <Check size={14} strokeWidth={4} />}
                          </div>
                        </td>
                        <td className="p-4 text-[13px] text-gray-600 font-bold">{item.tipo}</td>
                        <td className={`p-4 text-[13px] font-medium ${selectedEntityId === item.id ? 'text-red-800' : 'text-gray-700 underline'}`}>
                          {item.descripcion}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={3} className="p-20 text-center text-gray-400 italic text-sm">
                        No se han encontrado resultados que coincidan con los criterios de búsqueda.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
              
              {hasSearched && results.length > 0 && (
                <div className="p-4 bg-white border-t border-gray-100 flex items-center justify-end space-x-8 text-[11px] text-gray-500 font-bold uppercase tracking-tight">
                  <div className="flex items-center space-x-3">
                    <span>Filas por página:</span>
                    <select 
                      value={itemsPerPage}
                      onChange={(e) => {
                        setItemsPerPage(Number(e.target.value));
                        setCurrentPage(1);
                      }}
                      className="bg-transparent border-b border-gray-300 pb-0.5 outline-none cursor-pointer text-gray-700 font-bold"
                    >
                      <option value={5}>5</option>
                      <option value={10}>10</option>
                      <option value={20}>20</option>
                    </select>
                    <ChevronDown size={12} className="-ml-2" />
                  </div>
                  <span>{startIndex + 1}-{Math.min(startIndex + itemsPerPage, totalItems)} de {totalItems}</span>
                  <div className="flex space-x-4">
                    <button 
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                      className={`${currentPage === 1 ? 'text-gray-200 cursor-default' : 'text-gray-400 hover:text-red-800 transition-colors cursor-pointer'}`}
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button 
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      disabled={currentPage === totalPages}
                      className={`${currentPage === totalPages ? 'text-gray-200 cursor-default' : 'text-gray-400 hover:text-red-800 transition-colors cursor-pointer'}`}
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Pie de modal */}
          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-100">
            <button onClick={onClose} className="px-10 py-3 bg-gray-100 border border-gray-200 rounded-xl font-black text-gray-500 hover:bg-gray-200 transition-all text-[11px] uppercase tracking-widest">
              Cancelar
            </button>
            <button 
              onClick={handleAdd}
              disabled={!selectedEntityId}
              style={{ backgroundColor: selectedEntityId ? COLORS.ucmMaroon : undefined }}
              className={`px-12 py-3 text-white rounded-xl font-black shadow-lg transition-all text-[11px] uppercase tracking-widest ${
                !selectedEntityId ? 'bg-gray-300 cursor-not-allowed opacity-50' : 'hover:brightness-110 active:scale-95'
              }`}
            >
              Añadir
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExternalEntityModal;
