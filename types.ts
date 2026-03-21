
export type ViewType = 'inicio' | 'avanzada' | 'resultados' | 'convenio' | 'informes' | 'configurar' | 'resumen' | 'documentos' | 'auditoria' | 'gestion';

export type SidebarSection = 
  | 'datos_generales' 
  | 'alarmas' 
  | 'asientos' 
  | 'adendas' 
  | 'gestion_economica' 
  | 'contactos' 
  | 'comision_mixta' 
  | 'vinculaciones';

export interface Convenio {
  id: string;
  objeto: string;
  entidad: string;
  estado: string;
  tipo: string;
  fechaCreacion?: string;
  fechaFirma?: string;
  fechaBOE?: string;
  vigenciaInicio?: string;
  vigenciaFin?: string;
}

export interface Alarma {
  id: string;
  tipo: string;
  prioridad: 'Alta' | 'Media' | 'Baja';
  estado: string;
  descripcion: string;
  fechaAlerta: string;
}

export interface Adenda {
  id: string;
  tipo: string;
  objeto: string;
  fechaFirma: string;
}

export interface AuditLog {
  id: number;
  fecha: string;
  usuario: string;
  accion: 'CREACION' | 'MODIFICACION' | 'ELIMINACION' | 'EXPORTACION';
  campo: string;
  valorAnterior: string;
  valorNuevo: string;
}
