import { create } from 'zustand';
import { ViewType, SidebarSection, AuditLog, Convenio } from '../../types';
import { convenioService } from '../services/convenio.service';
//import { ViewType, SidebarSection, AuditLog, Convenio } from '../../../types';
//import { convenioService } from '../../services/convenio.service';


interface ConvenioState {
    currentView: ViewType;
    currentSidebar: SidebarSection;
    auditLogs: AuditLog[];
    convenios: Convenio[];
    isLoading: boolean;
    error: string | null;

    // Actions
    setCurrentView: (view: ViewType) => void;
    setCurrentSidebar: (sidebar: SidebarSection) => void;
    setAuditLogs: (logs: AuditLog[]) => void;
    addAuditLog: (accion: AuditLog['accion'], campo: string, valorAnterior: string, valorNuevo: string) => void;
    handleGoToConvenio: (section?: SidebarSection) => void;
    fetchConvenios: () => Promise<void>;
}

export const useConvenioStore = create<ConvenioState>((set) => ({
    currentView: 'inicio',
    currentSidebar: 'datos_generales',
    auditLogs: [
        { id: 7, fecha: '25/02/2025 10:45', usuario: 'Marian Rujas', accion: 'MODIFICACION', campo: 'Objeto', valorAnterior: 'Prácticas externas', valorNuevo: 'Prácticas curriculares no remuneradas' },
        { id: 6, fecha: '20/02/2025 09:12', usuario: 'Silvia Izquierdo', accion: 'CREACION', campo: 'Registro Alarma', valorAnterior: '-', valorNuevo: 'Aviso Fin Vigencia' },
        { id: 5, fecha: '15/02/2025 16:30', usuario: 'Marian Rujas', accion: 'MODIFICACION', campo: 'Estado', valorAnterior: 'Vigente', valorNuevo: 'Trámite' },
        { id: 4, fecha: '10/02/2025 11:20', usuario: 'Sistemas', accion: 'ELIMINACION', campo: 'Documento Anexo', valorAnterior: 'borrador_v1.pdf', valorNuevo: '-' },
        { id: 3, fecha: '01/02/2025 08:00', usuario: 'Marian Rujas', accion: 'MODIFICACION', campo: 'Responsable Interno', valorAnterior: 'Lorna (Derecho)', valorNuevo: 'Conchita (OPE)' },
        { id: 2, fecha: '28/01/2025 14:15', usuario: 'Mónica Barrigón', accion: 'MODIFICACION', campo: 'Fecha Firma', valorAnterior: 'Pendiente', valorNuevo: '24/01/2025' },
        { id: 1, fecha: '20/01/2025 12:00', usuario: 'Marian Rujas', accion: 'CREACION', campo: 'Convenio Padre', valorAnterior: '-', valorNuevo: 'Id 26928' },
    ],

    setCurrentView: (view) => set({ currentView: view }),
    setCurrentSidebar: (sidebar) => set({ currentSidebar: sidebar }),
    setAuditLogs: (logs) => set({ auditLogs: logs }),

    addAuditLog: (accion, campo, valorAnterior, valorNuevo) => set((state) => {
        const newLog: AuditLog = {
            id: Date.now(),
            fecha: new Date().toLocaleString('es-ES', {
                day: '2-digit', month: '2-digit', year: 'numeric',
                hour: '2-digit', minute: '2-digit'
            }),
            usuario: 'Marian Rujas',
            accion,
            campo,
            valorAnterior,
            valorNuevo
        };
        return { auditLogs: [newLog, ...state.auditLogs] };
    }),

    handleGoToConvenio: (section = 'datos_generales') => set({
        currentSidebar: section,
        currentView: 'convenio'
    }),

    convenios: [],
    isLoading: false,
    error: null,

    fetchConvenios: async () => {
        const { isLoading } = useConvenioStore.getState();
        if (isLoading) return;

        set({ isLoading: true, error: null });
        try {
            const data = await convenioService.getAll();
            set({ convenios: data, isLoading: false });
        } catch (err: any) {
            set({ error: err.message, isLoading: false });
        }
    },
}));
