import { useEffect, useState } from 'react';
import { Edit2, Phone, Languages, ShieldAlert, ChevronRight, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { fetchVehicle } from '../../lib/api';
import RoleSwitcher from '../../components/RoleSwitcher';

interface ProfileScreenProps {
    vin: string;
}

export default function ProfileScreen({ vin }: ProfileScreenProps) {
    const { user, logout } = useAuth();
    const [vehicle, setVehicle] = useState<any>(null);

    useEffect(() => {
        fetchVehicle(vin).then(setVehicle);
    }, [vin]);

    return (
        <>
            <header className="flex items-center justify-between px-6 pt-6 pb-6 z-30">
                <h1 className="text-xl font-bold text-white tracking-wide">Profile & Settings</h1>
                <RoleSwitcher />
            </header>

            <div className="flex-1 overflow-y-auto px-6 pb-32 z-10 scrollbar-hide space-y-8">
                {/* Profile Header */}
                <section className="flex flex-col items-center justify-center pt-4">
                    <div className="relative mb-4">
                        <div className="w-28 h-28 rounded-full border-2 border-primary/50 shadow-neon p-1">
                            {user?.avatar ? (
                                <div className="w-full h-full rounded-full bg-cover bg-center overflow-hidden" style={{ backgroundImage: `url('${user.avatar}')` }} />
                            ) : (
                                <div className="w-full h-full rounded-full bg-gradient-to-br from-primary to-blue-900 flex items-center justify-center overflow-hidden shadow-inner">
                                    <span className="text-4xl font-black tracking-widest text-white/90">
                                        {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'RS'}
                                    </span>
                                </div>
                            )}
                        </div>
                        <div className="absolute bottom-1 right-1 bg-primary text-white rounded-full p-1.5 border border-black shadow-lg cursor-pointer">
                            <Edit2 className="w-3 h-3" />
                        </div>
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-1">{user?.name || 'User'}</h2>
                    <p className="text-slate-400 text-sm font-light">{user?.email || ''}</p>
                </section>

                {/* Settings List */}
                <section className="glass-panel rounded-2xl p-0 overflow-hidden">
                    <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between group cursor-pointer hover:bg-white/5 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <Phone className="w-4 h-4" />
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">Phone Number</p>
                                <p className="text-white text-sm">{vehicle?.owner_phone || '+91 98765 43210'}</p>
                            </div>
                        </div>
                        <ChevronRight className="text-slate-600 w-5 h-5" />
                    </div>
                    <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between group cursor-pointer hover:bg-white/5 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <Languages className="w-4 h-4" />
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">Language</p>
                                <p className="text-white text-sm">English / Hindi</p>
                            </div>
                        </div>
                        <ChevronRight className="text-slate-600 w-5 h-5" />
                    </div>
                    <div className="px-5 py-4 flex items-center justify-between group cursor-pointer hover:bg-white/5 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <ShieldAlert className="w-4 h-4" />
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">Emergency Contact</p>
                                <p className="text-white text-sm">Priya Sharma (Wife)</p>
                            </div>
                        </div>
                        <ChevronRight className="text-slate-600 w-5 h-5" />
                    </div>
                </section>

                {/* Registered Vehicle */}
                <section>
                    <h3 className="text-sm font-semibold text-slate-400 mb-3 px-1 uppercase tracking-wider">Registered Vehicle</h3>
                    <div className="glass-panel rounded-xl p-4 flex items-center gap-4 relative overflow-hidden group">
                        <div className="w-16 h-16 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center overflow-hidden shrink-0">
                            <img
                                alt="Car Thumbnail"
                                className="w-full h-full object-cover opacity-80"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0dIaDt_6jruTWBnTPu6gl2-BXlLoBBEWe85T2CHrf9EA9PjWxoNeiFoc9HEi-msY9fRF16Wts341qf9r8O8d7ora3ohHu0QpRnXLbY8uuwCDPh1RAaFkkAOcPgqywOkzG326XPIvAHsniGS6KNDrwKy_9B-6JSHLNLO1PleAca0NbIWkNHWvSHnsuGQu0ud8VC1Gn6lveWYFNca9fgJ2zPUukptmoTidO2ZIq3REh8DHyMC31qM8MkX4LvinpChTlQv2I_2jUWsg"
                            />
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                                <h4 className="text-white font-bold">{vehicle?.model || '...'}</h4>
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-500/20 text-green-400 border border-green-500/20">ACTIVE</span>
                            </div>
                            <p className="text-slate-400 text-xs font-mono">{vehicle?.vin || ''}</p>
                        </div>
                    </div>
                </section>

                <div className="pt-4">
                    <button
                        onClick={logout}
                        className="w-full py-4 rounded-xl border border-red-500/30 bg-red-500/5 hover:bg-red-500/10 text-red-400 font-medium tracking-wide flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                        <LogOut className="w-5 h-5" />
                        Log Out
                    </button>
                    <p className="text-center text-slate-600 text-[10px] mt-4">VIRA App Version 2.4.0 (Build 892)</p>
                </div>
            </div>
        </>
    );
}
