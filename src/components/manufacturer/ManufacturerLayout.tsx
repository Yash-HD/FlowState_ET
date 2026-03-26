import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import RoleSwitcher from '../RoleSwitcher';
import AgentNetworkLog from '../shared/AgentNetworkLog';

interface ManufacturerLayoutProps {
    children: React.ReactNode;
    activeTab: string;
    onTabChange: (tab: string) => void;
}

export default function ManufacturerLayout({ children, activeTab, onTabChange }: ManufacturerLayoutProps) {
    const { user, logout } = useAuth();
    const [showAgentLog, setShowAgentLog] = useState(false);

    const tabs = [
        { id: 'overview', label: 'Overview', icon: 'hub' },
        { id: 'supply-chain', label: 'Supply Chain', icon: 'local_shipping' },
    ];

    return (
        <div className="bg-background-dark text-slate-100 font-body antialiased overflow-hidden h-screen flex flex-col">
            <header className="h-16 shrink-0 border-b border-glass-border bg-[#101a23] px-6 flex items-center justify-between z-50 relative">
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-3 text-white">
                        <div className="size-8 bg-accent-warning/20 rounded flex items-center justify-center text-accent-warning">
                            <span className="material-symbols-outlined">factory</span>
                        </div>
                        <div>
                            <h2 className="text-white text-lg font-bold font-display tracking-tight leading-none">Fleet Intelligence</h2>
                            <p className="text-[10px] text-slate-500 mt-0.5">{user?.metadata?.division || 'Automotive Division'}</p>
                        </div>
                    </div>
                    <div className="hidden md:flex items-center bg-slate-800/50 border border-glass-border rounded-lg h-9 w-96 px-3 gap-2">
                        <span className="material-symbols-outlined text-slate-500 text-[20px]">search</span>
                        <input
                            className="bg-transparent border-none outline-none text-sm text-slate-300 w-full placeholder-slate-600 focus:ring-0"
                            placeholder={activeTab === 'overview' ? 'Search VIN, Batch ID, or Region...' : 'Search Part ID, Shipment #, or Hub...'}
                            type="text"
                        />
                        <span className="text-xs text-slate-600 font-mono border border-glass-border px-1.5 rounded">/</span>
                    </div>
                </div>
                <div className="flex items-center gap-6">
                    <nav className="hidden lg:flex items-center gap-1">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => onTabChange(tab.id)}
                                className={`flex items-center gap-2 px-4 py-5 text-sm font-medium transition-colors cursor-pointer ${activeTab === tab.id
                                    ? 'text-white border-b-2 border-primary'
                                    : 'text-slate-400 hover:text-white'
                                    }`}
                            >
                                <span className="material-symbols-outlined text-[18px]">{tab.icon}</span>
                                {tab.label}
                            </button>
                        ))}
                    </nav>
                    <div className="h-6 w-px bg-glass-border" />
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setShowAgentLog(!showAgentLog)}
                            className={`relative p-2 transition-colors cursor-pointer ${showAgentLog ? 'text-emerald-400' : 'text-slate-400 hover:text-white'}`}
                            title="Agent Network Log"
                        >
                            <span className="material-symbols-outlined">terminal</span>
                            {showAgentLog && <span className="absolute top-1 right-1 size-2 rounded-full bg-emerald-500 animate-pulse" />}
                        </button>
                        <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
                            <span className="material-symbols-outlined">notifications</span>
                            <span className="absolute top-1.5 right-1.5 size-2 bg-accent-danger rounded-full ring-2 ring-[#101a23]" />
                        </button>
                        <RoleSwitcher />
                        <div className="flex items-center gap-3 pl-2">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-medium text-white leading-none">{user?.name || 'Arjun Vikram'}</p>
                                <p className="text-xs text-slate-500 mt-1">{user?.metadata?.title || 'Quality Lead'}</p>
                            </div>
                            <div className="size-9 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 border border-glass-border flex items-center justify-center font-bold text-white text-sm">
                                {(user?.name || 'AV').split(' ').map(w => w[0]).join('').slice(0, 2)}
                            </div>
                        </div>
                        <button onClick={logout} className="text-xs text-slate-400 hover:text-white transition-colors cursor-pointer">Logout</button>
                    </div>
                </div>
            </header>
            <main className={`grid grid-cols-12 gap-4 p-4 min-h-0 relative ${showAgentLog ? 'flex-[2]' : 'flex-1'}`}>
                {children}
            </main>
            {showAgentLog && (
                <div className="h-64 shrink-0 border-t border-glass-border">
                    <AgentNetworkLog />
                </div>
            )}
        </div>
    );
}
