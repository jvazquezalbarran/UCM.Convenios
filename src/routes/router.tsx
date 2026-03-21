import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingSearch from "../components/LandingSearch";
import Dashboard from "../components/Dashboard";
import AdvancedSearch from "../components/AdvancedSearch";
import SearchResults from "../components/SearchResults";

// Props opcionales para LandingSearch
export type LandingSearchProps = {
    onGoToGestion?: () => void;
    onSelectConvenio?: () => void;
};

export default function Router() {
    return (
        <BrowserRouter>
            <Routes>
                {/* LandingSearch ya no requiere props */}
                <Route path="/" element={<LandingSearch />} />

                {/* Dashboard y demás componentes pueden usar placeholders por ahora */}
                <Route
                    path="/gestion"
                    element={<Dashboard
                        onNavigateToConvenio={() => { }}
                        onNavigateToAdvanced={() => { }}
                        onSearch={() => { }}
                    />}
                />

                <Route
                    path="/avanzada"
                    element={<AdvancedSearch onSearch={() => { }} />}
                />

                <Route
                    path="/resultados"
                    element={<SearchResults onSelectConvenio={() => { }} />}
                />
            </Routes>
        </BrowserRouter>
    );
}