import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ROLE_CONFIG, type UserRole } from '../types/user';
import { resetDemo } from '../lib/api';

export default function LoginPage() {
    const { login, isLoading } = useAuth();
    const [hoveredRole, setHoveredRole] = useState<UserRole | null>(null);
    const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
    const [resetStatus, setResetStatus] = useState<string | null>(null);

    const handleLogin = (role: UserRole) => {
        setSelectedRole(role);
        login(role);
    };

    const roles: UserRole[] = ['owner', 'service_manager', 'manufacturer', 'nexus_admin'];

    return (
        <div className="min-h-screen bg-background-dark flex items-center justify-center p-6 relative overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-primary/5 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-accent-info/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
                <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-accent-success/5 rounded-full blur-[80px]" />
            </div>

            {/* Grid pattern */}
            <div className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                    backgroundSize: '60px 60px'
                }}
            />

            <div className="relative z-10 w-full max-w-lg">
                {/* Header */}
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 border border-primary/20 rounded-2xl mb-5">
                        <span className="material-symbols-outlined text-primary text-3xl">hub</span>
                    </div>
                    <h1 className="text-3xl font-display font-bold text-white tracking-tight mb-2">
                        PROGNOS-AI
                    </h1>
                    <p className="text-sm text-slate-400 max-w-sm mx-auto leading-relaxed">
                        Agentic Predictive Vehicle Maintenance Platform
                    </p>
                    <div className="flex items-center justify-center gap-3 mt-4">
                        <span className="text-[10px] text-slate-500 uppercase tracking-widest font-medium">Powered by</span>
                        <span className="text-xs text-slate-400 font-display font-semibold">Multi-Agent AI</span>
                    </div>
                </div>

                {/* Role Selection */}
                <div className="text-center mb-4">
                    <p className="text-xs text-slate-400">Select your dashboard to continue</p>
                </div>

                {/* Role Cards */}
                <div className="space-y-3">
                    {roles.map((role) => {
                        const config = ROLE_CONFIG[role];
                        const isHovered = hoveredRole === role;
                        const isSelected = selectedRole === role;

                        return (
                            <button
                                key={role}
                                onClick={() => handleLogin(role)}
                                onMouseEnter={() => setHoveredRole(role)}
                                onMouseLeave={() => setHoveredRole(null)}
                                disabled={isLoading}
                                className={`
                      w-full flex items-center gap-4 p-5 rounded-xl border transition-all duration-300 cursor-pointer
                      ${isSelected
                                        ? 'bg-primary/10 border-primary/40 scale-[0.98]'
                                        : isHovered
                                            ? 'bg-surface-dark/80 border-white/15 translate-x-1'
                                            : 'bg-surface-dark/40 border-glass-border hover:border-white/15'
                                    }
                      ${isLoading && !isSelected ? 'opacity-50 pointer-events-none' : ''}
                    `}
                            >
                                {/* Icon */}
                                <div
                                    className={`
                        w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 shrink-0
                        ${isHovered || isSelected ? 'scale-110' : ''}
                      `}
                                    style={{
                                        backgroundColor: `${config.color}15`,
                                        color: config.color,
                                    }}
                                >
                                    {isSelected && isLoading ? (
                                        <div className="w-5 h-5 border-2 rounded-full animate-spin" style={{ borderColor: `${config.color}30`, borderTopColor: config.color }} />
                                    ) : (
                                        <span className="material-symbols-outlined">{config.icon}</span>
                                    )}
                                </div>

                                {/* Content */}
                                <div className="flex-1 text-left min-w-0">
                                    <div className="flex items-center gap-2 mb-0.5">
                                        <span className="text-sm font-semibold text-white">{config.label}</span>
                                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-slate-500 font-mono">
                                            {role === 'owner' ? 'VIRA' : role === 'service_manager' ? 'OPS' : 'FLEET'}
                                        </span>
                                    </div>
                                    <div className="text-xs text-slate-400 truncate">{config.desc}</div>
                                </div>

                                {/* Arrow */}
                                <span
                                    className={`
                        material-symbols-outlined transition-all duration-300 shrink-0
                        ${isHovered ? 'text-white translate-x-1' : 'text-slate-600'}
                      `}
                                >
                                    arrow_forward
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Agent Status */}
                <div className="mt-8 glass-panel rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-3">
                        <span className="w-2 h-2 rounded-full bg-accent-success animate-pulse" />
                        <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">System Status</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                        {[
                            { label: 'NEXUS', status: 'Active', color: '#10b981' },
                            { label: 'LangGraph', status: '12 Agents', color: '#0d7ff2' },
                            { label: 'Ollama', status: 'Local', color: '#f59e0b' },
                        ].map(({ label, status, color }) => (
                            <div key={label} className="text-center">
                                <div className="text-[10px] text-slate-500 mb-1">{label}</div>
                                <div className="text-xs font-mono font-semibold" style={{ color }}>{status}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-6 flex flex-col items-center gap-3">
                    <button
                        onClick={async () => {
                            setResetStatus('resetting');
                            try {
                                await resetDemo();
                                setResetStatus('done');
                                setTimeout(() => setResetStatus(null), 2000);
                            } catch {
                                setResetStatus('error');
                                setTimeout(() => setResetStatus(null), 2000);
                            }
                        }}
                        disabled={resetStatus === 'resetting'}
                        className="px-5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-glass-border text-xs text-slate-400 hover:text-white transition-all cursor-pointer flex items-center gap-2 disabled:opacity-50"
                    >
                        {resetStatus === 'resetting' ? (
                            <><div className="w-3 h-3 border-2 border-slate-500 border-t-white rounded-full animate-spin" /> Resetting...</>
                        ) : resetStatus === 'done' ? (
                            <span className="text-emerald-400">✓ Demo Reset!</span>
                        ) : resetStatus === 'error' ? (
                            <span className="text-accent-danger">✗ Reset Failed</span>
                        ) : (
                            <><span className="material-symbols-outlined text-sm">restart_alt</span> Reset Demo</>
                        )}
                    </button>
                    <p className="text-[10px] text-slate-600">
                        PROGNOS-AI — Enterprise Predictive Maintenance
                    </p>
                </div>
            </div>
        </div>
    );
}
