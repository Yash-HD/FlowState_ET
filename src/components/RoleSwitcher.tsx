import { useAuth } from '../context/AuthContext';
import { ROLE_CONFIG, type UserRole } from '../types/user';
import { useState } from 'react';

export default function RoleSwitcher() {
    const { user, switchRole, isLoading } = useAuth();
    const [isOpen, setIsOpen] = useState(false);

    if (!user) return null;

    const otherRoles = (Object.keys(ROLE_CONFIG) as UserRole[]).filter(r => r !== user.role);

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-dark/50 border border-glass-border hover:border-white/15 transition-all text-xs cursor-pointer"
            >
                <span className="material-symbols-outlined text-[16px] text-primary">swap_horiz</span>
                <span className="text-slate-300 hidden sm:inline">Switch Role</span>
            </button>

            {isOpen && (
                <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
                    <div className="absolute right-0 top-full mt-2 w-56 glass-panel rounded-xl p-2 z-50 shadow-2xl">
                        <div className="text-[10px] text-slate-500 uppercase tracking-wider px-3 py-2 font-semibold">
                            Switch Dashboard
                        </div>
                        {otherRoles.map((role) => {
                            const config = ROLE_CONFIG[role];
                            return (
                                <button
                                    key={role}
                                    onClick={() => {
                                        switchRole(role);
                                        setIsOpen(false);
                                    }}
                                    disabled={isLoading}
                                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors text-left cursor-pointer"
                                >
                                    <span className="material-symbols-outlined text-[18px]" style={{ color: config.color }}>
                                        {config.icon}
                                    </span>
                                    <div>
                                        <div className="text-xs font-medium text-white">{config.label}</div>
                                        <div className="text-[10px] text-slate-500">{config.desc.split('—')[0].trim()}</div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </>
            )}
        </div>
    );
}
