import React from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { NAV_ITEMS } from './constants';
import LandingSearch from './src/components/LandingSearch';
import Dashboard from './src/components/Dashboard';
import AdvancedSearch from './src/components/AdvancedSearch';
import SearchResults from './src/components/SearchResults';
import ConvenioDetail from './src/components/ConvenioDetail';
import ReportsView from './src/components/ReportsView';
import ConfigView from './src/components/ConfigView';
import Header from './src/components/Header';
import AuditoriaSection from './src/components/sections/AuditoriaSection';
import DocumentosSection from './src/components/sections/DocumentosSection';
import ResumenSection from './src/components/sections/ResumenSection';
import { useConvenioStore } from './src/store/useConvenioStore';

const App: React.FC = () => {
    return (
        <BrowserRouter>
            <AppContent />
        </BrowserRouter>
    );
};

const AppContent: React.FC = () => {
    const navigate = useNavigate();

    const {
        currentSidebar,
        auditLogs,
        handleGoToConvenio,
        addAuditLog,
    } = useConvenioStore();

    const goToResumen = () => navigate('/resumen');
    const goToDocuments = () => navigate('/documentos');
    const goToAuditoria = () => navigate('/auditoria');

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Header
                isLanding={window.location.pathname === '/'}
                onGoToGestion={() => navigate('/gestion')}
                onLogout={() => navigate('/')}
            />

            {window.location.pathname !== '/' && (
                <nav className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 flex justify-center space-x-1">
                        {NAV_ITEMS.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => navigate(`/${item.id}`)}
                                className={`flex items-center space-x-2 py-4 px-8 border-b-4 transition-all duration-300 ${window.location.pathname.includes(item.id)
                                        ? 'border-[#9d2235] text-[#9d2235] bg-red-50/20'
                                        : 'border-transparent text-gray-500 hover:text-[#9d2235] hover:bg-gray-50'
                                    }`}
                            >
                                <span className="text-gray-400 group-hover:text-[#9d2235]">
                                    {item.icon}
                                </span>
                                <span className="text-[11px] font-black tracking-[0.2em] uppercase">
                                    {item.label}
                                </span>
                            </button>
                        ))}
                    </div>
                </nav>
            )}

            <main className="flex-1 overflow-y-auto">
                <div className="max-w-[1400px] mx-auto pb-12">
                    <Routes>
                        <Route
                            path="/"
                            element={
                                <LandingSearch
                                    onGoToGestion={() => navigate('/gestion')}
                                    onSelectConvenio={() =>
                                        handleGoToConvenio('datos_generales')
                                    }
                                />
                            }
                        />

                        <Route
                            path="/gestion"
                            element={
                                <Dashboard
                                    onNavigateToConvenio={(section) =>
                                        handleGoToConvenio(section)
                                    }
                                    onNavigateToAdvanced={() => navigate('/avanzada')}
                                    onSearch={() => navigate('/resultados')}
                                />
                            }
                        />

                        <Route
                            path="/avanzada"
                            element={
                                <AdvancedSearch
                                    onSearch={() => navigate('/resultados')}
                                />
                            }
                        />

                        <Route
                            path="/resultados"
                            element={
                                <SearchResults
                                    onSelectConvenio={() =>
                                        handleGoToConvenio('datos_generales')
                                    }
                                />
                            }
                        />

                        <Route
                            path="/convenio"
                            element={
                                <ConvenioDetail
                                    activeSection={currentSidebar}
                                    onSectionChange={() => { }}
                                    onBack={() => navigate('/resultados')}
                                    onNavigateToResumen={goToResumen}
                                    onNavigateToAuditoria={goToAuditoria}
                                    onAddLog={addAuditLog}
                                />
                            }
                        />

                        <Route path="/informes" element={<ReportsView />} />
                        <Route path="/configurar" element={<ConfigView />} />

                        <Route
                            path="/resumen"
                            element={
                                <ResumenSection
                                    onBackToDetails={() =>
                                        handleGoToConvenio('datos_generales')
                                    }
                                    onGoToDocuments={goToDocuments}
                                />
                            }
                        />

                        <Route
                            path="/documentos"
                            element={
                                <DocumentosSection
                                    onBackToResumen={goToResumen}
                                />
                            }
                        />

                        <Route
                            path="/auditoria"
                            element={
                                <AuditoriaSection
                                    logs={auditLogs}
                                    onBack={() =>
                                        handleGoToConvenio(currentSidebar)
                                    }
                                />
                            }
                        />

                        <Route
                            path="*"
                            element={
                                <div className="p-20 text-center text-gray-400">
                                    Ruta no encontrada
                                </div>
                            }
                        />
                    </Routes>
                </div>
            </main>

            <footer className="py-8 border-t border-gray-200 bg-white">
                <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 text-gray-400">
                    <p className="text-[10px] font-bold uppercase tracking-widest">
                        © 2025 Gestión de Convenios • Universidad Complutense de Madrid
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default App;