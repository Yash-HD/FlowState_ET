import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import RoleSwitcher from './components/RoleSwitcher';
import ErrorBoundary from './components/shared/ErrorBoundary';
import PageTransition from './components/shared/PageTransition';
import LoginPage from './pages/LoginPage';
import OwnerNav from './components/owner/OwnerNav';
import ViraPanel from './components/owner/ViraPanel';
import HomeScreen from './screens/owner/HomeScreen';
import MyCarScreen from './screens/owner/MyCarScreen';
import ServiceScreen from './screens/owner/ServiceScreen';
import ProfileScreen from './screens/owner/ProfileScreen';
import ServiceLayout from './components/service/ServiceLayout';
import DashboardPage from './screens/service/DashboardPage';
import SchedulePage from './screens/service/SchedulePage';
import InventoryPage from './screens/service/InventoryPage';
import TechniciansPage from './screens/service/TechniciansPage';
import ManufacturerLayout from './components/manufacturer/ManufacturerLayout';
import FleetDashboardPage from './screens/manufacturer/FleetDashboardPage';
import SupplyChainDashboardPage from './screens/manufacturer/SupplyChainDashboardPage';
import NexusCommandPage from './screens/nexus/NexusCommandPage';

// Owner Dashboard — Phase 3 (complete)
function OwnerDashboard() {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('home');
    const [viraOpen, setViraOpen] = useState(false);
    const ownerVin = user?.metadata?.vin || 'VIN001MAHXUV700A';

    return (
        <div className="min-h-screen bg-[#0a0d12] flex items-center justify-center p-4">
            {/* Phone Frame */}
            <div className="relative w-full max-w-md h-[90vh] rounded-[2.5rem] border-[3px] border-slate-600/60 bg-background-dark shadow-[0_0_60px_rgba(13,127,242,0.08),0_0_0_1px_rgba(255,255,255,0.05)] overflow-hidden flex flex-col">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-7 bg-[#0a0d12] rounded-b-2xl z-40 border-b border-x border-slate-600/40 flex items-center justify-center">
                    <div className="w-16 h-1 bg-slate-700 rounded-full" />
                </div>
                <div className="flex-1 overflow-y-auto">
                    <AnimatePresence mode="wait">
                        {activeTab === 'home' && (
                            <PageTransition tabKey="home" className="flex-1 flex flex-col">
                                <HomeScreen vin={ownerVin} onOpenVira={() => setViraOpen(true)} />
                            </PageTransition>
                        )}
                        {activeTab === 'mycar' && (
                            <PageTransition tabKey="mycar" className="flex-1 flex flex-col">
                                <MyCarScreen vin={ownerVin} />
                            </PageTransition>
                        )}
                        {activeTab === 'service' && (
                            <PageTransition tabKey="service" className="flex-1 flex flex-col">
                                <ServiceScreen vin={ownerVin} />
                            </PageTransition>
                        )}
                        {activeTab === 'profile' && (
                            <PageTransition tabKey="profile" className="flex-1 flex flex-col">
                                <ProfileScreen vin={ownerVin} />
                            </PageTransition>
                        )}
                    </AnimatePresence>
                </div>
                <OwnerNav activeTab={activeTab} onTabChange={setActiveTab} />
                <ViraPanel isOpen={viraOpen} onClose={() => setViraOpen(false)} vin={ownerVin} />
            </div>
        </div>
    );
}

// Service Center Dashboard — Phase 4 (complete)
function ServiceDashboard() {
    const [activeTab, setActiveTab] = useState('dashboard');

    return (
        <ServiceLayout activeTab={activeTab} onTabChange={setActiveTab}>
            <AnimatePresence mode="wait">
                {activeTab === 'dashboard' && (
                    <PageTransition tabKey="svc-dashboard" className="h-full">
                        <DashboardPage />
                    </PageTransition>
                )}
                {activeTab === 'schedule' && (
                    <PageTransition tabKey="svc-schedule" className="h-full">
                        <SchedulePage />
                    </PageTransition>
                )}
                {activeTab === 'inventory' && (
                    <PageTransition tabKey="svc-inventory" className="h-full">
                        <InventoryPage />
                    </PageTransition>
                )}
                {activeTab === 'technicians' && (
                    <PageTransition tabKey="svc-technicians" className="h-full">
                        <TechniciansPage />
                    </PageTransition>
                )}
            </AnimatePresence>
        </ServiceLayout>
    );
}

// Manufacturer Dashboard — Phase 5 (complete)
function ManufacturerDashboard() {
    const [activeTab, setActiveTab] = useState('overview');

    return (
        <ManufacturerLayout activeTab={activeTab} onTabChange={setActiveTab}>
            <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                    <PageTransition tabKey="mfg-overview" className="col-span-12 grid grid-cols-12 gap-4 min-h-0 h-full">
                        <FleetDashboardPage />
                    </PageTransition>
                )}
                {activeTab === 'supply-chain' && (
                    <PageTransition tabKey="mfg-supply" className="col-span-12 grid grid-cols-12 gap-4 min-h-0 h-full">
                        <SupplyChainDashboardPage />
                    </PageTransition>
                )}
            </AnimatePresence>
        </ManufacturerLayout>
    );
}

function AppRoutes() {
    const { user, isAuthenticated } = useAuth();

    return (
        <Routes>
            <Route
                path="/login"
                element={
                    isAuthenticated && user ? (
                        <Navigate
                            to={
                                user.role === 'owner'
                                    ? '/owner'
                                    : user.role === 'service_manager'
                                        ? '/service'
                                        : user.role === 'nexus_admin'
                                            ? '/nexus'
                                            : '/manufacturer'
                            }
                            replace
                        />
                    ) : (
                        <LoginPage />
                    )
                }
            />

            <Route
                path="/owner/*"
                element={
                    <ProtectedRoute allowedRoles={['owner']}>
                        <OwnerDashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/service/*"
                element={
                    <ProtectedRoute allowedRoles={['service_manager']}>
                        <ServiceDashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/manufacturer/*"
                element={
                    <ProtectedRoute allowedRoles={['manufacturer']}>
                        <ManufacturerDashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/nexus/*"
                element={
                    <ProtectedRoute allowedRoles={['nexus_admin']}>
                        <NexusCommandPage />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/"
                element={
                    isAuthenticated && user ? (
                        <Navigate
                            to={
                                user.role === 'owner'
                                    ? '/owner'
                                    : user.role === 'service_manager'
                                        ? '/service'
                                        : user.role === 'nexus_admin'
                                            ? '/nexus'
                                            : '/manufacturer'
                            }
                            replace
                        />
                    ) : (
                        <Navigate to="/login" replace />
                    )
                }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

export default function App() {
    return (
        <ErrorBoundary>
            <AuthProvider>
                <AppRoutes />
            </AuthProvider>
        </ErrorBoundary>
    );
}
