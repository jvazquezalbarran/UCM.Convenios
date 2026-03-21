
import React, { useState, useEffect, useRef } from 'react';
import { X, ChevronDown, Search, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { COLORS } from '../../constants';
//import { COLORS } from '../constants';

interface InternalEntityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (entity: any) => void;
  convenioInfo: {
    id: string;
    objeto: string;
    entidad: string;
  };
}

const TIPO_ENTIDAD_OPTIONS = [
  { id: 0, label: 'Cualquiera' },
  { id: 1, label: 'SIN CLASIFICAR' },
  { id: 17, label: 'DEPARTAMENTO' },
  { id: 18, label: 'BIBLIOTECA' },
  { id: 21, label: 'FACULTAD' },
  { id: 22, label: 'ESCUELA UNIVERSITARIA' },
  { id: 23, label: 'CENTRO DE ASISTENCIA A LA INVESTIGACIÓN' },
  { id: 24, label: 'INSTITUTO UNIVERSITARIO' },
  { id: 25, label: 'ESCUELA DE ESPECIALIZACIÓN PROFESIONAL' },
  { id: 26, label: 'HOSPITAL UNIVERSITARIO' },
  { id: 27, label: 'COLEGIO MAYOR' },
  { id: 28, label: 'COLEGIO UNIVERSITARIO' },
  { id: 29, label: 'ESCUELA ADSCRITA' },
  { id: 30, label: 'CENTRO DE ESTUDIOS SUPERIORES' },
  { id: 31, label: 'UNIDAD/SERVICIO' },
  { id: 32, label: 'ÓRGANOS DE GOBIERGO' },
];

const CAMPO_CIENTIFICO_OPTIONS = [
  { id: 0, label: 'Cualquiera' },
  { id: 1, label: 'Ciencias Sociales' },
  { id: 2, label: 'Ciencias de la Salud' },
  { id: 3, label: 'Ciencias Experimentales' },
  { id: 4, label: 'Humanidades' },
];

const BASE_ENTITIES_RAW = [
  { tId: 1, desc: 'Archivo General y Protección de Datos', cId: 0 },
  { tId: 1, desc: 'Centro de Estudios Sobre Migraciones y Racismo (CEMIRA)', cId: 0 },
  { tId: 1, desc: 'Centro de Excelencia de Estudios Europeos Jean Monnet ', cId: 1 },
  { tId: 1, desc: 'Centro de Orientacion, Informacion y Empleo (COIE)', cId: 0 },
  { tId: 1, desc: 'Centro de Proceso de Datos', cId: 0 },
  { tId: 1, desc: 'Consorcio Urbanístico de la Ciudad Universitaria de Madrid', cId: 0 },
  { tId: 1, desc: 'Direccion Financiera', cId: 0 },
  { tId: 1, desc: 'Editorial Complutense S.A.', cId: 0 },
  { tId: 1, desc: 'Encuentros Complutense', cId: 0 },
  { tId: 1, desc: 'Escuela Complutense Latinoamericana', cId: 1 },
  { tId: 1, desc: 'Fundación General de la Universidad Complutense de Madrid', cId: 0 },
  { tId: 1, desc: 'Fundación Sociosanitaria de Castilla La Mancha', cId: 0 },
  { tId: 1, desc: 'Gabinete de Comunicación', cId: 0 },
  { tId: 1, desc: 'Gestión Educativa Consultores S L', cId: 0 },
  { tId: 1, desc: 'Inspección de Servicios', cId: 0 },
  { tId: 1, desc: 'Instituto del Teatro de Madrid', cId: 1 },
  { tId: 1, desc: 'La Casa del Estudiante', cId: 0 },
  { tId: 1, desc: 'Museo de Antropología Médica y Forense', cId: 1 },
  { tId: 1, desc: 'Museo Pedagógico de Arte Infantil (MUPAI)', cId: 4 },
  { tId: 1, desc: 'Oficina Complutense de Emprendimiento - Centro de Emprendimiento Compluemprende ', cId: 0 },
  { tId: 1, desc: 'Oficina Europea de I+D', cId: 0 },
  { tId: 1, desc: 'Oficina Técnica de Gerencia', cId: 0 },
  { tId: 1, desc: 'Plataforma Digital UCM', cId: 1 },
  { tId: 1, desc: 'Sección de Gestión de Convenios', cId: 0 },
  { tId: 1, desc: 'Unidad de Cultura Científica', cId: 0 },
  { tId: 1, desc: 'Unidad de Igualdad', cId: 4 },
  { tId: 1, desc: 'Unidad de Tramitación de Convenios (CAMBIO DE DENOMINACION - MAYO 2006)', cId: 0 },
  { tId: 1, desc: 'Universidad Complutense de Madrid', cId: 0 },
  { tId: 1, desc: 'Universidad para Mayores', cId: 0 },
  { tId: 1, desc: 'Vicerrector de Política Científica, Investigación y Doctorado', cId: 0 },
  { tId: 17, desc: 'Álgebra', cId: 0 },
  { tId: 17, desc: 'Análisis Geográfico Regional y Geografía Física', cId: 0 },
  { tId: 17, desc: 'Análisis Matemático', cId: 0 },
  { tId: 17, desc: 'Anatomía Patológica', cId: 0 },
  { tId: 17, desc: 'Anatomía y Anatomía Patológica Comparada (Anatomía y Embriología)', cId: 0 },
  { tId: 17, desc: 'Anatomía y Embriología Humana I', cId: 0 },
  { tId: 17, desc: 'Anatomía y Embriología Humana II', cId: 0 },
  { tId: 17, desc: 'Antropología Social', cId: 0 },
  { tId: 17, desc: 'ARQUITECTURA DE COMPUTADORES Y AUTOMATICA (ARQUITECTURA Y TECNOLOGIA DE COMPUTADORES E INGENIERIA DE SISTEMAS Y AUTOMATICA)', cId: 0 },
  { tId: 17, desc: 'Biblioteconomía y Documentación', cId: 0 },
  { tId: 17, desc: 'Biología Celular', cId: 0 },
  { tId: 17, desc: 'Biología Celular (Morfología Microscópica)', cId: 0 },
  { tId: 17, desc: 'Biología Vegetal I (Botánica y Fisiología Vegetal)', cId: 0 },
  { tId: 17, desc: 'Biología Vegetal II', cId: 0 },
  { tId: 17, desc: 'Bioquímica y Biología Molecular I', cId: 0 },
  { tId: 17, desc: 'Bioquímica y Biología Molecular II', cId: 0 },
  { tId: 17, desc: 'Bioquímica y Biología Molecular III', cId: 0 },
  { tId: 17, desc: 'Bioquímica y Biología Molecular IV', cId: 0 },
  { tId: 17, desc: 'Ciencia de los Materiales e Ingeniería Metalúrgica', cId: 0 },
  { tId: 17, desc: 'Ciencia Política y de la Administración I', cId: 0 },
  { tId: 17, desc: 'Ciencia Política y de la Administración II', cId: 0 },
  { tId: 17, desc: 'CIENCIA POLITICA Y DE LA ADMINISTRACION III (TEORIAS Y FORMAS POLITICAS Y GEOGRAFIA HUMANA)', cId: 0 },
  { tId: 17, desc: 'Ciencias y Técnicas Historiográficas y de Arqueología', cId: 0 },
  { tId: 17, desc: 'Cirugía', cId: 0 },
  { tId: 17, desc: 'Comercialización e Investigación de Mercados', cId: 0 },
  { tId: 17, desc: 'Comunicación Audiovisual y Publicidad  II', cId: 0 },
  { tId: 17, desc: 'Cristalografía y Mineralogía', cId: 0 },
  { tId: 17, desc: 'Departamento de Anatomía y Embriología Humana II', cId: 2 },
  { tId: 17, desc: 'Departamento de Comunicación Audiovisual y Publicidad II', cId: 1 },
  { tId: 17, desc: 'Derecho Administrativo', cId: 0 },
  { tId: 17, desc: 'Derecho Civil', cId: 0 },
  { tId: 17, desc: 'Derecho Constitucional', cId: 0 },
  { tId: 17, desc: 'Derecho del Trabajo y de la Seguridad Social', cId: 0 },
  { tId: 17, desc: 'Derecho Eclesiástico del Estado', cId: 0 },
  { tId: 17, desc: 'Derecho Financiero y Tributario', cId: 0 },
  { tId: 17, desc: 'Derecho Internacional Público y Derecho Internacional Privado', cId: 0 },
  { tId: 17, desc: 'Derecho Internacional Público y Relaciones Internacionales (Estudios Internacionales)', cId: 0 },
  { tId: 17, desc: 'Derecho Mercantil', cId: 0 },
  { tId: 17, desc: 'Derecho Penal', cId: 0 },
  { tId: 17, desc: 'Derecho Procesal', cId: 0 },
  { tId: 17, desc: 'Derecho Romano', cId: 0 },
  { tId: 17, desc: 'Dibujo I (Dibujo y Grabado)', cId: 0 },
  { tId: 17, desc: 'Dibujo II (Diseño e Imagen)', cId: 0 },
  { tId: 17, desc: 'Didáctica de la Expresión Plástica', cId: 0 },
  { tId: 17, desc: 'Didáctica de la Lengua y Literatura (Español, Francés e Inglés)', cId: 0 },
  { tId: 17, desc: 'Didáctica de las Ciencias Experimentales (Física, Química, Biología y Geología)', cId: 0 },
  { tId: 17, desc: 'Didáctica de las Ciencias Sociales (Geografía, Historia, Historia del Arte)', cId: 0 },
  { tId: 17, desc: 'Didáctica de las Matemáticas', cId: 0 },
  { tId: 17, desc: 'Didáctica y Organización Escolar', cId: 0 },
  { tId: 17, desc: 'Ecología', cId: 0 },
  { tId: 17, desc: 'Economía Aplicada I (Economía Internacional y Desarrollo)', cId: 0 },
  { tId: 17, desc: 'Economía Aplicada II (Estructura Económica y Economía Industrial)', cId: 1 },
  { tId: 17, desc: 'Economía Aplicada III (Política Económica)', cId: 0 },
  { tId: 17, desc: 'Economía Aplicada IV (Economía Política y Hacienda Pública)', cId: 0 },
  { tId: 17, desc: 'Economía Aplicada V', cId: 0 },
  { tId: 17, desc: 'Economía Aplicada VI (Hacienda Pública y Sistema Fiscal)', cId: 0 },
  { tId: 17, desc: 'Economía Financiera y Contabilidad I (Economía Financiera y Actuarial)', cId: 0 },
  { tId: 17, desc: 'Economía Financiera y Contabilidad II (Contabilidad)', cId: 0 },
  { tId: 17, desc: 'Economía Financiera y Contabilidad III (Economía y Administración Financiera de la Empresa)', cId: 0 },
  { tId: 17, desc: 'Edafología', cId: 0 },
  { tId: 17, desc: 'Escultura', cId: 0 },
  { tId: 17, desc: 'Estadística e Investigación Operativa ', cId: 0 },
  { tId: 17, desc: 'Estadística e Investigación Operativa II (Métodos de Decisión)', cId: 0 },
  { tId: 17, desc: 'Estadística e Investigación Operativa III', cId: 0 },
  { tId: 17, desc: 'Estomatología I (Prótesis Bucofacial)', cId: 0 },
  { tId: 17, desc: 'Estomatología II (Odontología Conservadora)', cId: 0 },
  { tId: 17, desc: 'Estomatología III (Medicina y Cirugía Buco-Facial)', cId: 0 },
  { tId: 17, desc: 'Estomatología IV (Profilaxis, Odontopediatría y Ortodoncia)', cId: 0 },
  { tId: 17, desc: 'Estratigrafía', cId: 0 },
  { tId: 17, desc: 'Estudios Árabes e Islámicos', cId: 0 },
  { tId: 17, desc: 'Estudios Hebreos y Arameos', cId: 0 },
  { tId: 17, desc: 'Expresión Musical y Corporal', cId: 0 },
  { tId: 17, desc: 'Farmacia y Tecnología Farmacéutica', cId: 0 },
  { tId: 17, desc: 'Farmacología', cId: 0 },
  { tId: 17, desc: 'Farmacología (Farmacognosia y Farmacología Experimental)', cId: 0 },
  { tId: 17, desc: 'Filología Alemana', cId: 0 },
  { tId: 17, desc: 'Filología Española I (Lengua Española, Teoría de la Literatura y Lingüística General)', cId: 0 },
  { tId: 17, desc: 'Filología Española II (Literatura Española)', cId: 0 },
  { tId: 17, desc: 'Filología Española III (Lengua y Literatura)', cId: 0 },
  { tId: 17, desc: 'Filología Española IV (Bibliografía Española y Literatura Hispanoamericana)', cId: 0 },
  { tId: 17, desc: 'Filología Francesa', cId: 0 },
  { tId: 17, desc: 'Filología Griega y Lingüística Indoeuropea', cId: 0 },
  { tId: 17, desc: 'Filología Inglesa I (Lengua y Lingüística Inglesa)', cId: 0 },
  { tId: 17, desc: 'Filología Inglesa II (Literatura de los Países de Lengua Inglesa)', cId: 0 },
  { tId: 17, desc: 'Filología Italiana', cId: 0 },
  { tId: 17, desc: 'Filología Latina', cId: 0 },
  { tId: 17, desc: 'Filología Románica, Filología Eslava y Lingüística General', cId: 0 },
  { tId: 17, desc: 'Filosofía del Derecho, Moral y Política I', cId: 0 },
  { tId: 17, desc: 'Filosofía del Derecho, Moral y Política II (Ética y Sociología)', cId: 0 },
  { tId: 17, desc: 'Filosofía I (Metafísica y Teoría del Conocimiento)', cId: 0 },
  { tId: 17, desc: 'Filosofía III (Hermenéutica y Filosofía de la Historia)', cId: 0 },
  { tId: 17, desc: 'Filosofía IV(Teoría del Conocimiento e Historia  del Pensamiento)', cId: 0 },
  { tId: 17, desc: 'Física Aplicada I (Termología)', cId: 0 },
  { tId: 17, desc: 'Física Aplicada III (Electricidad y Electrónica)', cId: 0 },
  { tId: 17, desc: 'Física Atómica, Molecular y Nuclear', cId: 0 },
  { tId: 17, desc: 'Física de la Tierra Astronomía y Astrofísica II (Astrofísica y Ciencias de la Atmósfera)', cId: 0 },
  { tId: 17, desc: 'Física de la Tierra, Astronomía y Astrofísica  I (Geofísica y Meteorología) (Astronomía y Geodesia)', cId: 0 },
  { tId: 17, desc: 'Física de Materiales', cId: 0 },
  { tId: 17, desc: 'Física Teórica I', cId: 0 },
  { tId: 17, desc: 'Física Teórica II (Métodos Matemáticos de la Física)', cId: 0 },
  { tId: 17, desc: 'Fisiología', cId: 0 },
  { tId: 17, desc: 'Fisiología (Fisiología Animal II)', cId: 0 },
  { tId: 17, desc: 'Fisiología (Fisiología Animal)', cId: 0 },
  { tId: 17, desc: 'Fundamentos del Análisis Económico I (Análisis Económico)', cId: 0 },
  { tId: 17, desc: 'Fundamentos del Análisis Económico II (Economyía Cuantitativa)', cId: 0 },
  { tId: 17, desc: 'Genética', cId: 0 },
  { tId: 17, desc: 'Geodinámica', cId: 0 },
  { tId: 17, desc: 'Geografía Humana', cId: 0 },
  { tId: 17, desc: 'Geometría y Topología', cId: 0 },
  { tId: 17, desc: 'Hª   Pensamiento y de los Movimientos Sociales y Políticos ', cId: 0 },
  { tId: 17, desc: 'Historia   Arte II (Moderno)', cId: 0 },
  { tId: 17, desc: 'Historia Antigua', cId: 0 },
  { tId: 17, desc: 'Historia Arte I (Medieval)', cId: 0 },
  { tId: 17, desc: 'Historia Contemporánea', cId: 0 },
  { tId: 17, desc: 'Historia de América I', cId: 0 },
  { tId: 17, desc: 'Historia de América II (Antropología de América)', cId: 0 },
  { tId: 17, desc: 'Historia de la Comunicación Social', cId: 0 },
  { tId: 17, desc: 'Historia del Arte III (Contemporáneo)', cId: 0 },
  { tId: 17, desc: 'Historia del Derecho y de las Instituciones', cId: 0 },
  { tId: 17, desc: 'Historia e Instituciones Económicas ', cId: 0 },
  { tId: 17, desc: 'Historia e Instituciones Económicas II (Historia Económica)', cId: 0 },
  { tId: 17, desc: 'Historia Medieval', cId: 0 },
  { tId: 17, desc: 'Historia Moderna', cId: 0 },
  { tId: 17, desc: 'Ingeniería Química', cId: 0 },
  { tId: 17, desc: 'Lógica y Filosofía de la Ciencia', cId: 0 },
  { tId: 17, desc: 'Matemática Aplicada', cId: 0 },
  { tId: 17, desc: 'Matemática Aplicada (Biomatemática)', cId: 0 },
  { tId: 17, desc: 'Medicina', cId: 0 },
  { tId: 17, desc: 'Medicina Física y de Rehabilitación. Hidrología Médica', cId: 0 },
  { tId: 17, desc: 'Medicina II (Dermatología)', cId: 0 },
  { tId: 17, desc: 'Medicina Preventiva y Salud Pública (Historia de la Ciencia)', cId: 0 },
  { tId: 17, desc: 'Medicina y Cirugía Animal', cId: 0 },
  { tId: 17, desc: 'Metodología de las Ciencias del   Comportamiento', cId: 0 },
  { tId: 17, desc: 'Métodos de Investigación y Diagnóstico en Educación', cId: 0 },
  { tId: 17, desc: 'Microbiología I', cId: 0 },
  { tId: 17, desc: 'Microbiología II', cId: 0 },
  { tId: 17, desc: 'Microbiología III', cId: 0 },
  { tId: 17, desc: 'Nutrición y Bromatología I (Nutrición)', cId: 0 },
  { tId: 17, desc: 'Nutrición y Bromatología II (Bromatología )', cId: 0 },
  { tId: 17, desc: 'Nutrición, Bromatología y Tecnología de los Alimentos', cId: 0 },
  { tId: 17, desc: 'Obstetricia y Ginecología', cId: 0 },
  { tId: 17, desc: 'Oftalmología y Otorrinolaringología', cId: 0 },
  { tId: 17, desc: 'Óptica', cId: 0 },
  { tId: 17, desc: 'Organización de Empresas', cId: 0 },
  { tId: 17, desc: 'Paleontología', cId: 0 },
  { tId: 17, desc: 'Parasitología', cId: 0 },
  { tId: 17, desc: 'Pediatría', cId: 0 },
  { tId: 17, desc: 'Periodismo I (Análisis del Mensaje Informativo)', cId: 0 },
  { tId: 17, desc: 'Periodismo II (Estructura y Tecnología de la Información)', cId: 0 },
  { tId: 17, desc: 'Periodismo III (Teoría General de la Información)', cId: 0 },
  { tId: 17, desc: 'Periodismo IV (Empresa Informativa)', cId: 0 },
  { tId: 17, desc: 'PERSONALIDAD, EVALUACION Y TRATAMIENTOS PSICOLOGICOS I (PERSONALIDAD, EVALUACION Y PSICOLOGIA CLINICA)', cId: 0 },
  { tId: 17, desc: 'PERSONALIDAD, EVALUACION Y TRATAMIENTOS PSICOLOGICOS II (PSICOLOGIA DIFERENCIAL Y PSICOLOGIA DEL TRABAJO)', cId: 0 },
  { tId: 17, desc: 'Petrología y Geoquímica', cId: 0 },
  { tId: 17, desc: 'Pintura (Pintura y Restauración)', cId: 0 },
  { tId: 17, desc: 'Prehistoria', cId: 0 },
  { tId: 17, desc: 'Producción Animal', cId: 0 },
  { tId: 17, desc: 'Psicobiología', cId: 0 },
  { tId: 17, desc: 'Psicología Básica I (Procesos Básicos)', cId: 0 },
  { tId: 17, desc: 'Psicología Básica II (Procesos Cognitivos)', cId: 0 },
  { tId: 17, desc: 'Psicología Social', cId: 0 },
  { tId: 17, desc: 'Psiocología Evolutiva y de la Educación', cId: 0 },
  { tId: 17, desc: 'Psiquiatría', cId: 0 },
  { tId: 17, desc: 'Química Analítica', cId: 0 },
  { tId: 17, desc: 'Química Física I', cId: 0 },
  { tId: 17, desc: 'Química Física II (Físico-Química Farmacéutica)', cId: 0 },
  { tId: 17, desc: 'Química Inorgánica I', cId: 0 },
  { tId: 17, desc: 'Química Inorgánica y Bioinorgánica', cId: 0 },
  { tId: 17, desc: 'Química Orgánica I', cId: 0 },
  { tId: 17, desc: 'Química Orgánica y Farmacéutica', cId: 0 },
  { tId: 17, desc: 'Radiología y Medicina Física (Radiología)', cId: 0 },
  { tId: 17, desc: 'Sanidad Animal', cId: 0 },
  { tId: 17, desc: 'SISTEMAS INFORMATICOS Y PROGRAMACION (LENGUAJES Y SISTEMAS INFORMATICOS Y CIENCIA DE LA COMPUTACION E INGENIERIA ARTIFICIAL)', cId: 0 },
  { tId: 17, desc: 'Sociología  I (Cambio Social)', cId: 0 },
  { tId: 17, desc: 'Sociología II (Ecología Humana y Población)', cId: 1 },
  { tId: 17, desc: 'Sociología III (Estructura Social) (Sociología de la Educación)', cId: 0 },
  { tId: 17, desc: 'Sociología IV (Métodos de la Investigación y Teoría de la Comunicación)', cId: 0 },
  { tId: 17, desc: 'Sociología V (Teoría Sociológica)', cId: 0 },
  { tId: 17, desc: 'Sociología VI (Opinión Pública y Cultura de Masas)', cId: 0 },
  { tId: 17, desc: 'Teoría e Historia de la Educación', cId: 0 },
  { tId: 17, desc: 'Toxicología y Farmacología', cId: 0 },
  { tId: 17, desc: 'Toxicología y Legislación Sanitaria', cId: 0 },
  { tId: 17, desc: 'Trabajo Social y Servicios Sociales', cId: 0 },
  { tId: 17, desc: 'Zoología y Antropología Física', cId: 0 },
  { tId: 18, desc: 'Biblioteca Histórica Marqués de Valdecilla', cId: 4 },
  { tId: 18, desc: 'Biblioteca UCM', cId: 0 },
  { tId: 21, desc: 'Departamento de Física de la Tierra, Astronomía y Astrofísica II', cId: 0 },
  { tId: 21, desc: 'FACULTAD DE BELLAS ARTES', cId: 4 },
  { tId: 21, desc: 'Facultad de CC. Económicas y Empresariales', cId: 1 },
  { tId: 21, desc: 'FACULTAD DE CIENCIAS BIOLOGICAS', cId: 3 },
  { tId: 21, desc: 'FACULTAD DE CIENCIAS DE LA DOCUMENTACIÓN', cId: 4 },
  { tId: 21, desc: 'FACULTAD DE CIENCIAS DE LA INFORMACION', cId: 1 },
  { tId: 21, desc: 'FACULTAD DE CIENCIAS FISICAS', cId: 3 },
  { tId: 21, desc: 'FACULTAD DE CIENCIAS GEOLOGICAS', cId: 3 },
  { tId: 21, desc: 'FACULTAD DE CIENCIAS MATEMATICAS', cId: 3 },
  { tId: 21, desc: 'FACULTAD DE CIENCIAS POLITICAS Y SOCIOLOGIA', cId: 1 },
  { tId: 21, desc: 'FACULTAD DE CIENCIAS QUIMICAS', cId: 3 },
  { tId: 21, desc: 'Facultad de Comercio y Turismo', cId: 1 },
  { tId: 21, desc: 'FACULTAD DE DERECHO', cId: 1 },
  { tId: 21, desc: 'FACULTAD DE EDUCACION-CENTRO DE FORMACIÓN DEL PROFESORADO', cId: 4 },
  { tId: 21, desc: 'FACULTAD DE ENFERMERÍA, FISIOTERAPIA Y PODOLOGÍA', cId: 2 },
  { tId: 21, desc: 'FACULTAD DE ESTUDIOS ESTADÍSTICOS', cId: 3 },
  { tId: 21, desc: 'FACULTAD DE FARMACIA', cId: 2 },
  { tId: 21, desc: 'FACULTAD DE FILOLOGIA', cId: 4 },
  { tId: 21, desc: 'FACULTAD DE FILOSOFÍA', cId: 4 },
  { tId: 21, desc: 'FACULTAD DE GEOGRAFIA E HISTORIA', cId: 4 },
  { tId: 21, desc: 'FACULTAD DE INFORMATICA', cId: 3 },
  { tId: 21, desc: 'FACULTAD DE MEDICINA', cId: 2 },
  { tId: 21, desc: 'FACULTAD DE ODONTOLOGIA', cId: 2 },
  { tId: 21, desc: 'FACULTAD DE OPTICA Y OPTOMETRÍA', cId: 3 },
  { tId: 21, desc: 'FACULTAD DE PSICOLOGÍA', cId: 1 },
  { tId: 21, desc: 'FACULTAD DE TRABAJO SOCIAL', cId: 1 },
  { tId: 21, desc: 'FACULTAD DE VETERINARIA', cId: 2 },
  { tId: 22, desc: 'E.U. DE BIBLIOTECONOMÍA Y DOCUMENTACIÓN', cId: 4 },
  { tId: 23, desc: 'Centro de Vigilancia Sanitaria - VISAVET', cId: 2 },
  { tId: 23, desc: 'Grupo de Investigación Complutense AEGORA', cId: 3 },
  { tId: 24, desc: 'Euro Mediterranean University Institute EMUI', cId: 0 },
  { tId: 24, desc: 'ICTS Bioimagen Complutense', cId: 2 },
  { tId: 24, desc: 'INS.UNIV. DE ESTADISTICA E INVESTIGACION OPERATIVA', cId: 0 },
  { tId: 24, desc: 'Instituto Complutense de Análisis Económico ', cId: 0 },
  { tId: 24, desc: 'INSTITUTO COMPLUTENSE DE CIENCIAS DE LA ADMINISTRACIÓN', cId: 0 },
  { tId: 24, desc: 'Instituto Complutense de Ciencias Musicales', cId: 1 },
  { tId: 24, desc: 'Instituto Complutense de Estudios Internacionales (ICEI)', cId: 1 },
  { tId: 24, desc: 'Instituto Complutense de Investigaciones Feministas', cId: 1 },
  { tId: 24, desc: 'Instituto Complutense de Mediación y Gestión de Conflictos', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE ANÁLISIS INDISTRIAL Y FINANCIERO', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE ASRTONOMÍA Y GEODESIA', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE BIOQUÍMICA', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE CIENCIA Y TECNOLOGÍA DE LA CARNE', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE CIENCIAS AMBIENTALES', cId: 3 },
  { tId: 24, desc: 'Instituto de Ciencias de la Administración', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE CIENCIAS DE LA EDUCACIÓN', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE CIENCIAS DE LAS RELIGIONES', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE CIENCIAS MORFOFUNCIONALES Y DEPORT.', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE COMUNICACIÓN INSTITUC. Y EMPRESARIAL', cId: 1 },
  { tId: 24, desc: 'INSTITUTO DE COMUNICACIÓN REDIOFÓNICA', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE CRIMINOLOGIA', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE DERECHO COMPARADO', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE DERECHO PARLAMENTARIO', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE DERECHOS HUMANOS', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE DROGODEPENDENCIAS', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE ECONOMÍA DE MERCADO', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE EMBRIOLOGÍA', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE ESTUDIOS BIOFUNCIONALES', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE ESTUDIOS BURSÁTILES', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE ESTUDIOS HIST. Y HOSPITAL ORDEN DE MALTA', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE FARMACIA INDUSTRIAL', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE FARMACOLOGÍA Y TOXICOLOGÍA', cId: 0 },
  { tId: 24, desc: 'Instituto de Física de Partículas y del Cosmos IPARCOS', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE GEOLOGÍA ECONÓMICA', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE HISTORIA Y CULTURA DE MADRID', cId: 0 },
  { tId: 24, desc: 'Instituto de Innovación en Oganización y Desarrollo Social ', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE INVEST. P. PROPIO', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE INVESTIGACIÓN DE EMPRESA', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE LENGUAS MODERNAS Y TRADUCTORES', cId: 0 },
  { tId: 24, desc: 'Instituto de Magnetismo Aplicado', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE MAGNETISMO APLICADO ', cId: 3 },
  { tId: 24, desc: 'Instituto de Matemática Interdisciplinar', cId: 3 },
  { tId: 24, desc: 'INSTITUTO DE METODOL. E HISTORIA DE LAS CC. JJ.', cId: 0 },
  { tId: 24, desc: 'INSTITUTO DE TECNOLOGÍA DEL CONOCIMIENTO', cId: 0 },
  { tId: 24, desc: 'INSTITUTO EST. POLÍTICOS AMÉRICA LATINA Y AFRICA - IEPALA', cId: 0 },
  { tId: 24, desc: 'INSTITUTO EUROFORUM - EL ESCORIAL', cId: 0 },
  { tId: 24, desc: 'INSTITUTO OFTALMOLOGÍA ', cId: 0 },
  { tId: 24, desc: 'INSTITUTO ORTEGA Y GASSET', cId: 4 },
  { tId: 24, desc: 'INSTITUTO PLURIDISCIPLINAR', cId: 0 },
  { tId: 24, desc: 'INSTITUTO SEMINARIO MENÉNDEZ PIDAL', cId: 0 },
  { tId: 24, desc: 'INSTITUTO UNIV. DE EVALUACION SANITARIA', cId: 0 },
  { tId: 24, desc: 'INSTITUTO UNIV. OLIMPICO DE CIENCIAS DEL DEPORTE', cId: 0 },
  { tId: 24, desc: 'Instituto Universitario de Derecho Europeo e Integración Regional (IDEIR)', cId: 1 },
  { tId: 24, desc: 'INSTITUTO UNIVERSITARIO DE DESARROLLO Y COOPERACIÓN ELIMINAR', cId: 0 },
  { tId: 24, desc: 'INSTITUTODE BROMATOLOGÍA Y NUTRICIÓN', cId: 0 },
  { tId: 24, desc: 'IU  Estudios Jurídicos Críticos', cId: 1 },
  { tId: 24, desc: 'IU de Oftalmología Ramón Castroviejo', cId: 2 },
  { tId: 25, desc: 'E.P. de  Medicina de la Educación Física y del Deporte ', cId: 0 },
  { tId: 25, desc: 'ESCUELA DE ESTUDIOS COOPERATIVOS', cId: 0 },
  { tId: 25, desc: 'ESCUELA PROFESIONAL DE ANALISIS CLINICOS', cId: 0 },
  { tId: 25, desc: 'ESCUELA PROFESIONAL DE CIENCIAS DE LA SALUD', cId: 0 },
  { tId: 25, desc: 'ESCUELA PROFESIONAL DE MEDICINA DEL TRABAJO', cId: 2 },
  { tId: 25, desc: 'ESCUELA PROFESIONAL DE MEDICINA LEGAL Y FORENSE', cId: 0 },
  { tId: 25, desc: 'ESCUELA PROFESIONAL DE PRÁCTICA JURÍDICA', cId: 0 },
  { tId: 25, desc: 'ESCUELA PROFESIONAL DE RELACIONES LABORALES', cId: 1 },
  { tId: 25, desc: 'ESCUELA PROFESIONAL HIDROLOGÍA MÉDICA E HIDROTERAPIA', cId: 0 },
  { tId: 26, desc: 'HOSP. UNIVER. 12 DE OCTUBRE', cId: 0 },
  { tId: 26, desc: 'HOSP. UNIVER. DE LA DEFENSA', cId: 0 },
  { tId: 26, desc: 'HOSP. UNIVER. DEL AIRE', cId: 0 },
  { tId: 26, desc: 'HOSP. UNIVER. GÓMEZ ULLA', cId: 0 },
  { tId: 26, desc: 'HOSP. UNIVER. GREGORIO MARAÑÓN', cId: 0 },
  { tId: 26, desc: 'HOSP. UNIVER. SAN CARLOS', cId: 0 },
  { tId: 26, desc: 'Hospital Clínico Veterinario', cId: 3 },
  { tId: 27, desc: 'CMU Antonio de Nebrija', cId: 1 },
  { tId: 27, desc: 'CMU Diego de Covarrubias', cId: 1 },
  { tId: 27, desc: 'CMU Santa Teresa de Jesús', cId: 1 },
  { tId: 27, desc: 'Colegio Mayor Guadalupe', cId: 0 },
  { tId: 27, desc: 'Colegio Mayor Universitario Colombiano Miguel Antonio Caro', cId: 0 },
  { tId: 28, desc: 'CMU.  Cardenal Cisneros de Madrid', cId: 0 },
  { tId: 28, desc: 'COLEG. UNIVERSIT. DE CIUDAD REAL', cId: 0 },
  { tId: 28, desc: 'COLEG. UNIVERSIT. DE ESTUDIOS FUNANCIEROS. CUNEF', cId: 0 },
  { tId: 28, desc: 'COLEG. UNIVERSIT. SAN ILDEFONSO, TOLEDO', cId: 0 },
  { tId: 28, desc: 'COLEG. UNIVERSIT. SAN PABLO', cId: 0 },
  { tId: 29, desc: 'E.U. PROFESORADO ', cId: 0 },
  { tId: 30, desc: 'Centro Complutense para la Enseñanza del Español ', cId: 1 },
  { tId: 30, desc: 'Centro de Estudios Superiores CEES', cId: 0 },
  { tId: 30, desc: 'Centro de Estudios Superiores Felipe II', cId: 0 },
  { tId: 30, desc: 'Centro de Estudios Superiores Villanueva', cId: 0 },
  { tId: 30, desc: 'Escuela de Gobierno (antes CS Estudios de Gestión, Análisis y Evaluación)', cId: 0 },
  { tId: 30, desc: 'Instituto Universitario de Desarrollo y Cooperación', cId: 0 },
  { tId: 30, desc: 'Real Colegio Universitario de Estudios Superiores María Cristina', cId: 0 },
  { tId: 31, desc: 'Acción Social', cId: 0 },
  { tId: 31, desc: 'Asesoría Jurídica', cId: 0 },
  { tId: 31, desc: 'Centro de Donación de Cuerpos y Salas de Disección', cId: 0 },
  { tId: 31, desc: 'Centro de Formación Permanente', cId: 0 },
  { tId: 31, desc: 'Delegación del Rector para la Promoción de la Cultura Preventiva', cId: 0 },
  { tId: 31, desc: 'Dirección de los Servicios Informáticos', cId: 3 },
  { tId: 31, desc: 'Dirección de Obras Mantenimiento', cId: 0 },
  { tId: 31, desc: 'Dirección de Procedimientos y Administración Electrónica', cId: 0 },
  { tId: 31, desc: 'Escuela de Doctorado', cId: 0 },
  { tId: 31, desc: 'Museo Pedagógico TExtil', cId: 0 },
  { tId: 31, desc: 'Oficialia Mayor', cId: 0 },
  { tId: 31, desc: 'Oficina de Aprendizaje-Servicio', cId: 0 },
  { tId: 31, desc: 'Oficina de Integración de Personas con Diversidad', cId: 0 },
  { tId: 31, desc: 'OFICINA DE PRÁCTICAS Y EMPLEO', cId: 0 },
  { tId: 31, desc: 'Oficina de Transferencia de resultados de Investigación', cId: 0 },
  { tId: 31, desc: 'Sección de Cooperación al Desarrollo', cId: 0 },
  { tId: 31, desc: 'Sección de Cooperación al Desarrollo y Voluntariado', cId: 0 },
  { tId: 31, desc: 'Servicio de Caja', cId: 0 },
  { tId: 31, desc: 'Servicio de Cooperación y Voluntariado', cId: 0 },
  { tId: 31, desc: 'Servicio de Coordinación y Apoyo a la Investigación', cId: 0 },
  { tId: 31, desc: 'Servicio de Departamentos y Centros', cId: 0 },
  { tId: 31, desc: 'Servicio de Estudios', cId: 0 },
  { tId: 31, desc: 'Servicio de Investigación', cId: 0 },
  { tId: 31, desc: 'Servicio de Personal Investigador', cId: 0 },
  { tId: 31, desc: 'Servicio de Tesorería', cId: 0 },
  { tId: 31, desc: 'Unidad de Contabilidad', cId: 0 },
  { tId: 31, desc: 'Unidad de Formación Continua', cId: 0 },
  { tId: 31, desc: 'Unidad de Gestión de Actividades Deportivas ', cId: 0 },
  { tId: 31, desc: 'Unidad de Igualdad de Género', cId: 1 },
  { tId: 31, desc: 'Unidad de Prevención de Riesgos Laborales', cId: 0 },
  { tId: 31, desc: 'Unidad Técnica de Cultura', cId: 0 },
  { tId: 32, desc: 'Consejo Social', cId: 0 },
  { tId: 32, desc: 'Delegación del Rector para la Diversidad e Inclusión', cId: 0 },
  { tId: 32, desc: 'Delegación del Rector para las Políticas Sociales', cId: 0 },
  { tId: 32, desc: 'Gabinete del Rector', cId: 0 },
  { tId: 32, desc: 'Gerencia', cId: 0 },
  { tId: 32, desc: 'Secretaría General', cId: 0 },
  { tId: 32, desc: 'Unidad de Apoyo a la Diversidad e Inclusión', cId: 0 },
  { tId: 32, desc: 'Vicegerencia de Asuntos Generales', cId: 0 },
  { tId: 32, desc: 'Vicegerencia de Sistemas de Información Económico - Financiera', cId: 0 },
  { tId: 32, desc: 'Vicerrectora de Extensión Universitaria', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado Atención a la Comunidad Universitaria', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Asuntos Económicos ', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Atención a la Comunidad Universitaria. Secretaría', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Comunicación', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Cultura, Deporte y Extensión Universitaria (CAMBIÓ DE DENOMINACIÓN)', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Cultura, Deporte y Política Social (CAMBIO DE DENOMINACIÓN)', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Desarrollo y Calidad de la Docencia (CAMBIÓ DE DENOMINACIÓN)', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Doctorado y Titulaciones Propias (CAMBIÓ DE DENOMINACIÓN)', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Espacio Europeo de Educación Superior (CAMBIÓ DE DENOMINACIÓN)', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Estudiantes', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Estudios', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Estudios de Grado', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Extensión Universitaria, Cultura y Deporte (RD 16/2015)', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Formación Permanente, Empleabilidad y Emprendimiento', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Gestión Económica (CAMBIÓ DE DENOMINACIÓN)', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Infraestructuras (CAMBIÓ DE DENOMINACIÓN)', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Infraestructuras y Patrimonio Inmobiliario (CAMBIO DE DENOMINACIóN)', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Innovación', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Innovación y Espacio Europeo de Educación Superior (CAMBIO DE DENOMINACION)', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Innovación, Organización y Calidad (CAMBIO DE DENOMINACION)', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Investigación', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Investigación y Transferencia (DR. 19/2019)', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Ordenación Académica ', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Ordenación Académica e Investigación (CAMBIO DE DENOMINACION)', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Planificación Económica y Gestión de Recursos (DR 16/2015)', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Planificación y Evaluación Institucional (DR 16/2015)', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Planificación, Coordinación y Relaciones Institucionales (Cambio de denominación)', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Política Académica y Profesorado (DR 16/2015)', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Política de Empleo y Formación Continua (CAMBIO DE DENOMINACION)', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Política Económica', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Posgrado y Formación Continua ', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Relaciones Institucionales y Gabinete del Rector', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Relaciones Internacionales', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Relaciones Internacionales y Cooperación (DR 16/2015)', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Tecnología y Sostenibilidad', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado de Transferencia del Concimiento y Emprendimiento (DR 16/2015)', cId: 0 },
  { tId: 32, desc: 'Vicerrectorado la Calidad (DR 16/2015)', cId: 0 }
];

const BASE_ENTITIES = BASE_ENTITIES_RAW.map((item, index) => {
  const tipoLabel = TIPO_ENTIDAD_OPTIONS.find(opt => opt.id === item.tId)?.label || 'SIN CLASIFICAR';
  return {
    id: index + 1,
    tipoId: item.tId,
    tipo: tipoLabel,
    descripcion: item.desc,
    campoId: item.cId
  };
});

const InternalEntityModal: React.FC<InternalEntityModalProps> = ({
  isOpen,
  onClose,
  onAdd,
  convenioInfo
}) => {
  const [searchDesc, setSearchDesc] = useState('');
  const [searchTipo, setSearchTipo] = useState('0'); // Default "Cualquiera"
  const [searchCampo, setSearchCampo] = useState('0'); // Default "Cualquiera"
  const [results, setResults] = useState<any[]>([]);
  const [selectedEntityId, setSelectedEntityId] = useState<number | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Estados de paginación
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Resetear filtros y resultados al abrir
  useEffect(() => {
    if (isOpen) {
      setSearchDesc('');
      setSearchTipo('0');
      setSearchCampo('0');
      setResults([]);
      setSelectedEntityId(null);
      setCurrentPage(1);
      setHasSearched(false);
    }
  }, [isOpen]);

  const handleSearch = () => {
    const filtered = BASE_ENTITIES.filter(entity => {
      const matchDesc = entity.descripcion.toLowerCase().includes(searchDesc.toLowerCase());
      // Filtrado por tipo: cualquiera (0) o el ID seleccionado
      const matchTipo = searchTipo === '0' || entity.tipoId.toString() === searchTipo;
      // Filtrado por campo científico solo si se especifica uno distinto de "Cualquiera" (0)
      const matchCampo = searchCampo === '0' || entity.campoId.toString() === searchCampo;
      return matchDesc && matchTipo && matchCampo;
    });
    setResults(filtered);
    setSelectedEntityId(null);
    setCurrentPage(1); // Volver a la primera página tras una búsqueda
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

  // Lógica de paginación
  const totalItems = results.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedResults = results.slice(startIndex, startIndex + itemsPerPage);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fadeIn p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-6xl overflow-hidden animate-scaleIn relative border border-gray-100 flex flex-col max-h-[95vh]">
        
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-800 hover:text-gray-600 transition-colors z-10">
          <X size={24} />
        </button>

        <div className="p-10 space-y-6 overflow-y-auto">
          <h2 className="text-2xl font-black text-gray-800 tracking-tight">
            Nueva Entidad Interna
          </h2>

          {/* Contexto superior (Gris) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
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

          {/* Caja de Búsqueda */}
          <div className="bg-gray-50/30 border border-gray-200 rounded-2xl p-6 shadow-sm relative">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-12">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block mb-2 ml-1">Descripción</label>
                <input 
                  type="text"
                  value={searchDesc}
                  onChange={(e) => setSearchDesc(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  className="w-full border border-gray-200 bg-white rounded-xl p-3 focus:outline-none focus:border-red-800 transition-all text-sm font-medium text-gray-500 shadow-sm"
                  placeholder="Escriba el nombre de la facultad, departamento o unidad..."
                />
              </div>
              <div className="md:col-span-4">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block mb-2 ml-1">Tipo</label>
                <div className="relative border border-gray-200 bg-white rounded-xl px-4 py-2 focus-within:border-red-800 transition-all shadow-sm">
                  <select 
                    value={searchTipo}
                    onChange={(e) => setSearchTipo(e.target.value)}
                    className="w-full bg-transparent appearance-none focus:outline-none text-sm font-medium text-gray-600 py-1"
                  >
                    {TIPO_ENTIDAD_OPTIONS.map(opt => (
                      <option key={opt.id} value={opt.id}>{opt.label}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" size={16} />
                </div>
              </div>
              <div className="md:col-span-4">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block mb-2 ml-1">Campo Científico</label>
                <div className="relative border border-gray-200 bg-white rounded-xl px-4 py-2 focus-within:border-red-800 transition-all shadow-sm">
                  <select 
                    value={searchCampo}
                    onChange={(e) => setSearchCampo(e.target.value)}
                    className="w-full bg-transparent appearance-none focus:outline-none text-sm font-medium text-gray-600 py-1"
                  >
                    {CAMPO_CIENTIFICO_OPTIONS.map(opt => (
                      <option key={opt.id} value={opt.id}>{opt.label}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" size={16} />
                </div>
              </div>
            </div>
            
            <button 
              onClick={handleSearch}
              className="absolute bottom-6 right-6 flex items-center space-x-2 px-8 py-2.5 rounded-full text-white font-black text-[11px] uppercase tracking-widest shadow-lg hover:brightness-110 active:scale-95 transition-all"
              style={{ backgroundColor: COLORS.ucmMaroon }}
            >
              <span>BUSCAR</span>
              <Search size={16} />
            </button>
          </div>

          {/* Resultados */}
          <div className="space-y-4">
            <h3 className="text-sm font-black text-gray-800 uppercase tracking-tight ml-1">Resultados de la búsqueda</h3>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden min-h-[200px]">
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
                          <p className="italic text-sm font-medium">Realice una búsqueda para mostrar las entidades internas disponibles.</p>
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
                        <td className="p-4 text-[13px] text-gray-600">{item.tipo}</td>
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
          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-50">
            <button onClick={onClose} className="px-8 py-3 bg-gray-100 border border-gray-200 rounded-xl font-black text-gray-500 hover:bg-gray-200 transition-all text-[11px] uppercase tracking-widest">
              Cancelar
            </button>
            <button 
              onClick={handleAdd}
              disabled={!selectedEntityId}
              style={{ backgroundColor: selectedEntityId ? COLORS.ucmMaroon : undefined }}
              className={`px-10 py-3 text-white rounded-xl font-black shadow-lg transition-all text-[11px] uppercase tracking-widest ${
                !selectedEntityId ? 'bg-gray-300 cursor-not-allowed' : 'hover:brightness-110 active:scale-95'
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

export default InternalEntityModal;
