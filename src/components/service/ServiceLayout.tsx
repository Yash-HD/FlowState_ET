import { ReactNode } from 'react';
import { useAuth } from '../../context/AuthContext';
import RoleSwitcher from '../RoleSwitcher';

interface ServiceLayoutProps {
    children: ReactNode;
    activeTab: string;
    onTabChange: (tab: string) => void;
}

const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'schedule', label: 'Schedule', icon: 'calendar_month' },
    { id: 'inventory', label: 'Inventory', icon: 'inventory_2' },
    { id: 'technicians', label: 'Technicians', icon: 'engineering' },
];

export default function ServiceLayout({ children, activeTab, onTabChange }: ServiceLayoutProps) {
    const { user, logout } = useAuth();

    return (
        <div className="flex flex-col h-screen overflow-hidden bg-background-dark text-slate-200 font-sans selection:bg-primary selection:text-white relative">
            {/* Background */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2583&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat opacity-[0.06] z-0 pointer-events-none" />
            <div className="absolute inset-0 bg-background-dark/90 z-0 pointer-events-none" />

            {/* Header */}
            <header className="relative z-20 flex items-center justify-between border-b border-glass-border bg-background-dark/80 backdrop-blur-md px-6 py-3 shrink-0">
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-3 text-primary">
                        <span className="material-symbols-outlined text-3xl">local_shipping</span>
                        <div className="flex flex-col">
                            <h1 className="text-lg font-bold tracking-tight text-white leading-none font-display">Service Ops Commander</h1>
                            <span className="text-[10px] text-slate-400 font-medium tracking-widest uppercase">{user?.metadata?.center || 'AutoCare Delhi'}</span>
                        </div>
                    </div>

                    {/* Search */}
                    <div className="hidden md:flex items-center bg-slate-800/50 rounded-lg px-3 py-1.5 border border-glass-border w-64 focus-within:border-primary/50 transition-colors">
                        <span className="material-symbols-outlined text-slate-400 text-sm">search</span>
                        <input
                            type="text"
                            placeholder="Search VIN, Job Card, or Part..."
                            className="bg-transparent border-none text-sm text-white placeholder-slate-400 w-full focus:outline-none ml-2"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => onTabChange(item.id)}
                                className={`px-3 py-2 rounded-lg transition-all flex items-center gap-2 cursor-pointer ${activeTab === item.id
                                    ? 'text-primary bg-primary/10'
                                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                <span className="material-symbols-outlined text-lg">{item.icon}</span>
                                {item.label}
                            </button>
                        ))}
                    </nav>

                    <div className="h-6 w-px bg-glass-border" />

                    <div className="flex items-center gap-3">
                        <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
                            <span className="material-symbols-outlined">notifications</span>
                            <span className="absolute top-1.5 right-1.5 size-2 bg-accent-danger rounded-full animate-pulse" />
                        </button>
                        <RoleSwitcher />
                        <div className="flex items-center gap-3 pl-2">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold text-white leading-none">{user?.name}</p>
                                <p className="text-xs text-primary mt-0.5">{user?.metadata?.title || 'Center Manager'}</p>
                            </div>
                            {user?.avatar ? (
                                <img
                                    src={user.avatar}
                                    alt="Profile"
                                    className="size-9 rounded-full border-2 border-primary/30 object-cover"
                                />
                            ) : (
                                <div className="size-9 rounded-full border-2 border-primary/30 bg-primary/20 flex items-center justify-center">
                                    <span className="text-xs font-bold text-white">
                                        {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U'}
                                    </span>
                                </div>
                            )}
                        </div>
                        <button onClick={logout} className="text-xs text-slate-400 hover:text-white transition-colors cursor-pointer ml-2">Logout</button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="relative z-10 flex-1 overflow-hidden p-5">
                {children}
            </main>
        </div>
    );
}
