
import React from 'react';
import { LogOut, User, ChevronDown, ArrowRight } from 'lucide-react';
import { COLORS } from '../../constants';
//import { COLORS } from '../constants';

interface HeaderProps {
  isLanding?: boolean;
  onGoToGestion?: () => void;
  onLogout?: () => void;
}

const Header: React.FC<HeaderProps> = ({ isLanding, onGoToGestion, onLogout }) => {
  return (
    <header className="px-8 py-3 flex items-center justify-between bg-white border-b-4 shadow-sm" style={{ borderBottomColor: COLORS.ucmMaroon }}>
      <div className="flex items-center space-x-6">
        {/* Identidad Institucional UCM */}
        <div className="flex items-center">
          <img 
            src="https://www.ucm.es/themes/ucm24/media/img/logo.svg" 
            alt="Universidad Complutense de Madrid" 
            className="h-16 py-1 object-contain"
          />
          
          <div className="h-10 w-px bg-gray-300 mx-5"></div>
          
          <div className="flex flex-col justify-center">
            <h1 className="text-xl font-black text-gray-800 uppercase tracking-tight leading-none">
              Gestión de Convenios
            </h1>
          </div>
        </div>
      </div>

      {/* Acciones de Cabecera */}
      <div className="flex items-center space-x-6">
        {isLanding ? (
          /* Botón Acceso Gestión - Se muestra solo en Inicio */
          <button 
            onClick={onGoToGestion}
            className="flex items-center space-x-2 px-6 py-2.5 bg-[#9d2235] text-white rounded-xl font-black shadow-lg hover:shadow-xl transition-all active:scale-95 text-[11px] uppercase tracking-[0.2em]"
          >
            <span>Acceso Gestión</span>
            <ArrowRight size={16} />
          </button>
        ) : (
          /* Información de Usuario y Botón Salir */
          <>
            <div className="flex items-center bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100 group cursor-pointer hover:bg-white transition-all">
              <div className="w-8 h-8 rounded-md bg-gray-200 flex items-center justify-center text-gray-500 mr-3 border border-gray-300 group-hover:border-red-800 group-hover:text-red-800 transition-colors">
                <User size={18} />
              </div>
              <div className="flex flex-col text-left mr-4">
                <span className="text-xs font-black text-gray-700 uppercase tracking-tighter">Marian Rujas</span>
                <span className="text-[9px] text-gray-400 font-bold uppercase">Administrador</span>
              </div>
              <ChevronDown size={14} className="text-gray-300 group-hover:text-gray-500" />
            </div>

            <button 
              onClick={onLogout}
              className="p-2 text-gray-400 hover:text-red-800 transition-colors group flex items-center space-x-2"
              title="Volver al Buscador Inicial"
            >
              <LogOut size={18} />
              <span className="text-[10px] font-black uppercase tracking-widest hidden lg:block">Salir</span>
            </button>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
