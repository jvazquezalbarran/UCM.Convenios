
import React from 'react';
//import { COLORS, SIDEBAR_ITEMS } from '../constants';
//import { SidebarSection, AuditLog } from '../types';
import { ArrowLeft, Save, HelpCircle, FileText, History } from 'lucide-react';
import DatosGenerales from './sections/DatosGenerales';
import AlarmasSection from './sections/AlarmasSection';
import AdendasSection from './sections/AdendasSection';
import GestionEconomica from './sections/GestionEconomica';
import AsientosSection from './sections/AsientosSection';
import ContactosSection from './sections/ContactosSection';
import ComisionMixtaSection from './sections/ComisionMixtaSection';
import VinculacionesSection from './sections/VinculacionesSection';
import { SIDEBAR_ITEMS, COLORS } from '../../constants';
import { SidebarSection, AuditLog } from '../../types';

interface Props {
  activeSection: SidebarSection;
  onSectionChange: (section: SidebarSection) => void;
  onBack: () => void;
  onNavigateToResumen: () => void;
  onNavigateToAuditoria: () => void;
  onAddLog: (accion: AuditLog['accion'], campo: string, valorAnterior: string, valorNuevo: string) => void;
}

const ConvenioDetail: React.FC<Props> = ({ 
  activeSection, 
  onSectionChange, 
  onBack, 
  onNavigateToResumen,
  onNavigateToAuditoria,
  onAddLog
}) => {
  const renderSection = () => {
    switch (activeSection) {
      case 'datos_generales': 
        return <DatosGenerales onAddLog={onAddLog} />;
      case 'alarmas': 
        return <AlarmasSection onNavigateToSection={onSectionChange} onAddLog={onAddLog} />;
      case 'asientos': 
        return <AsientosSection onAddLog={onAddLog} />;
      case 'adendas': 
        return <AdendasSection onAddLog={onAddLog} />;
      case 'gestion_economica': 
        return <GestionEconomica onAddLog={onAddLog} />;
      case 'contactos': 
        return <ContactosSection onAddLog={onAddLog} />;
      case 'comision_mixta': 
        return <ComisionMixtaSection onAddLog={onAddLog} />;
      case 'vinculaciones': 
        return <VinculacionesSection onAddLog={onAddLog} />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-64 text-gray-300 border-2 border-dashed border-gray-100 rounded-xl m-8">
            <HelpCircle size={48} className="mb-4" />
            <p className="text-lg font-medium italic">Sección "{activeSection}" no implementada en este prototipo</p>
          </div>
        );
    }
  };

  const handleGlobalSave = () => {
    // Simulación de guardado global para datos generales si estamos en esa sección
    if (activeSection === 'datos_generales') {
      onAddLog('MODIFICACION', 'Ficha Convenio', 'Estado previo', 'Cambios guardados exitosamente');
      alert('Se han guardado los cambios del convenio y se ha registrado en auditoría.');
    }
  };

  return (
    <div className="flex h-full min-h-[calc(100vh-160px)] animate-fadeIn">
      {/* Sidebar Navigation */}
      <aside className="w-72 bg-gray-50 border-r border-gray-200 py-8 flex flex-col">
        <div className="px-6 mb-8">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Secciones</h3>
          <nav className="space-y-1">
            {SIDEBAR_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => onSectionChange(item.id as SidebarSection)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
                  activeSection === item.id
                    ? `bg-white shadow-sm ring-1 ring-gray-200`
                    : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'
                }`}
                style={{ 
                  color: activeSection === item.id ? COLORS.ucmMaroon : undefined,
                  borderLeft: activeSection === item.id ? `4px solid ${COLORS.ucmMaroon}` : '4px solid transparent',
                  paddingLeft: activeSection === item.id ? '12px' : '16px'
                }}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between bg-white">
          <div className="flex items-center space-x-4">
            <h2 className="text-2xl font-bold text-gray-800">Detalle Convenio</h2>
          </div>
          
          <div className="flex space-x-3">
            <button 
              onClick={onNavigateToResumen}
              className="flex items-center space-x-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-bold text-gray-600 hover:bg-gray-50 transition-colors"
            >
              <FileText size={16} />
              <span>Resumen</span>
            </button>
            <button 
                onClick={onNavigateToAuditoria}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-bold text-gray-600 hover:bg-gray-50 transition-colors"
            >
              <History size={16} />
              <span>Auditoría</span>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-white">
          {renderSection()}
        </div>

        {/* Action Sticky Bar */}
        <div className="px-8 py-6 border-t border-gray-100 bg-gray-50/50 flex items-center justify-between">
          <button 
            onClick={onBack}
            className="flex items-center space-x-2 px-5 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-full font-bold shadow-md transition-all active:scale-95 text-[13px]"
          >
            <ArrowLeft size={16} />
            <span>Volver</span>
          </button>

          <div className="flex space-x-4">
            {activeSection !== 'alarmas' && 
             activeSection !== 'asientos' && 
             activeSection !== 'adendas' && 
             activeSection !== 'gestion_economica' && 
             activeSection !== 'contactos' && 
             activeSection !== 'comision_mixta' && (
              <button 
                onClick={handleGlobalSave}
                className="flex items-center space-x-2 px-7 py-2 text-white rounded-full font-bold shadow-lg transition-all hover:scale-105 active:scale-95 text-[13px]"
                style={{ backgroundColor: COLORS.ucmMaroon }}
              >
                <span className="bg-white/20 rounded-full p-0.5">
                  <Save size={14} />
                </span>
                <span>Guardar</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConvenioDetail;
