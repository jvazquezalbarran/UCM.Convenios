
import React from 'react';
import { 
  Home, 
  Search, 
  FilePlus, 
  BarChart2, 
  Settings, 
  FileText, 
  Bell, 
  FileUp, 
  Database, 
  EuroIcon, 
  Users, 
  Users2, 
  Link 
} from 'lucide-react';

export const COLORS = {
  ucmMaroon: '#9d2235',
  ucmMaroonHover: '#801c2b',
  bgLight: '#f9fafb',
  borderLight: '#e5e7eb',
  textMain: '#111827',
  textMuted: '#6b7280',
};

// Fix: Add missing NAV_ITEMS used in App.tsx
export const NAV_ITEMS = [
  { id: 'gestion', label: 'INICIO', icon: <Home size={18} /> },
  { id: 'avanzada', label: 'AVANZADA', icon: <Search size={18} /> },
  { id: 'convenio', label: 'CONVENIO', icon: <FilePlus size={18} /> },
  { id: 'informes', label: 'INFORMES', icon: <BarChart2 size={18} /> },
  { id: 'configurar', label: 'CONFIGURAR', icon: <Settings size={18} /> },
];

// Fix: Add missing SIDEBAR_ITEMS used in ConvenioDetail.tsx
export const SIDEBAR_ITEMS = [
  { id: 'datos_generales', label: 'Datos Generales', icon: <FileText size={18} /> },
  { id: 'alarmas', label: 'Alarmas', icon: <Bell size={18} /> },
  { id: 'asientos', label: 'Asientos', icon: <FileUp size={18} /> },
  { id: 'adendas', label: 'Adendas', icon: <Database size={18} /> },
  { id: 'gestion_economica', label: 'Gestión Económica', icon: <EuroIcon size={18} /> },
  { id: 'contactos', label: 'Contactos', icon: <Users size={18} /> },
  { id: 'comision_mixta', label: 'Comisión Mixta', icon: <Users2 size={18} /> },
  { id: 'vinculaciones', label: 'Vinculaciones', icon: <Link size={18} /> },
];

export const TIPOS_CONVENIO = [
  "01.- ACUERDO MARCO",
  "02.- bis PRÁCTICAS CURRICULARES NO REMUNERADAS",
  "02.- PRÁCTICAS ACADÉMICAS EXTERNAS (todas las enseñanzas)",
  "03.- VOLUNTARIADO",
  "04.- APRENDIZAJE-SERVICIO",
  "12.- INVESTIGACIÓN"
];

export const CENTROS_UCM = [
  "Universidad Complutense de Madrid",
  "FACULTAD DE DERECHO",
  "FACULTAD DE MEDICINA",
  "FACULTAD DE FILOLOGÍA"
];

export const ENTIDADES_EXTERNAS = [
  "Ayuntamiento de Madrid",
  "Telefónica S.A.",
  "Cruz Roja Española",
  "Google España SL"
];
