import { useEffect, useState } from 'react';
import { Fingerprint, Settings, ShieldCheck, BookOpen, MessageSquareText } from 'lucide-react';
import { fetchVehicle } from '../../lib/api';
import ManualPanel from '../../components/owner/ManualPanel';

interface MyCarScreenProps {
    vin: string;
}

export default function MyCarScreen({ vin }: MyCarScreenProps) {
    const [vehicle, setVehicle] = useState<any>(null);
    const [isManualOpen, setIsManualOpen] = useState(false);

    useEffect(() => {
        fetchVehicle(vin).then(setVehicle);
    }, [vin]);

    return (
        <>
            <header className="flex items-center justify-between px-6 pt-6 pb-4 z-30">
                <h1 className="text-white text-lg font-bold leading-tight">My Car</h1>
            </header>

            <div className="flex-1 overflow-y-auto px-6 pb-32 z-10 scrollbar-hide flex flex-col gap-6">
                {/* Car Hero */}
                <section className="relative w-full aspect-[16/9]">
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent rounded-2xl border border-white/10 overflow-hidden shadow-neon">
                        <div className="absolute inset-0 flex items-center justify-center p-2">
                            <img
                                alt={vehicle?.model || 'Vehicle'}
                                className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)] filter brightness-90 contrast-125 transition-all duration-700"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0dIaDt_6jruTWBnTPu6gl2-BXlLoBBEWe85T2CHrf9EA9PjWxoNeiFoc9HEi-msY9fRF16Wts341qf9r8O8d7ora3ohHu0QpRnXLbY8uuwCDPh1RAaFkkAOcPgqywOkzG326XPIvAHsniGS6KNDrwKy_9B-6JSHLNLO1PleAca0NbIWkNHWvSHnsuGQu0ud8VC1Gn6lveWYFNca9fgJ2zPUukptmoTidO2ZIq3REh8DHyMC31qM8MkX4LvinpChTlQv2I_2jUWsg"
                            />
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                            <div className="flex justify-between items-end">
                                <div>
                                    <h2 className="text-2xl font-bold text-white tracking-tight">{vehicle?.model || '...'}</h2>
                                    <p className="text-sm text-primary font-mono tracking-wider">{vehicle?.vin?.slice(0, 17) || ''}</p>
                                </div>
                                <div className="text-right">
                                    <span className="text-[10px] text-slate-400 uppercase tracking-wide">Year</span>
                                    <p className="text-xs text-white font-medium">{vehicle?.year || ''}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Details Grid */}
                <section className="grid grid-cols-2 gap-4">
                    <div className="glass-panel rounded-xl p-4 flex flex-col gap-2 hover:bg-white/5 transition-colors">
                        <span className="text-[10px] text-slate-400 uppercase tracking-wide">VIN</span>
                        <span className="text-xs text-white font-mono truncate">{vehicle?.vin || '...'}</span>
                        <Fingerprint className="text-slate-600 w-5 h-5 self-end mt-auto" />
                    </div>
                    <div className="glass-panel rounded-xl p-4 flex flex-col gap-2 hover:bg-white/5 transition-colors">
                        <span className="text-[10px] text-slate-400 uppercase tracking-wide">Mileage</span>
                        <span className="text-xs text-white font-mono">{vehicle?.mileage_km?.toLocaleString() || '--'} km</span>
                        <Settings className="text-slate-600 w-5 h-5 self-end mt-auto" />
                    </div>
                    <div className="glass-panel rounded-xl p-4 flex flex-col gap-2 border-emerald-500/20 hover:border-emerald-500/40 transition-colors">
                        <div className="flex justify-between items-start">
                            <span className="text-[10px] text-slate-400 uppercase tracking-wide">Region</span>
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        </div>
                        <span className="text-sm text-emerald-400 font-medium">{vehicle?.region || '--'}</span>
                        <span className="text-[10px] text-slate-500">{vehicle?.service_center || ''}</span>
                    </div>
                    <div className="glass-panel rounded-xl p-4 flex flex-col gap-2 border-primary/20 hover:border-primary/40 transition-colors">
                        <div className="flex justify-between items-start">
                            <span className="text-[10px] text-slate-400 uppercase tracking-wide">Last Service</span>
                            <ShieldCheck className="text-primary w-4 h-4" />
                        </div>
                        <span className="text-sm text-white font-medium">{vehicle?.last_service_date || '--'}</span>
                    </div>
                </section>

                {/* Tire Pressure */}
                {vehicle?.telemetry?.tire_pressure && (
                    <section>
                        <h3 className="text-sm font-semibold text-slate-400 mb-3">Tire Pressure (PSI)</h3>
                        <div className="glass-panel rounded-xl p-4 grid grid-cols-2 gap-4">
                            {[
                                { label: 'Front Left', value: vehicle.telemetry.tire_pressure.fl },
                                { label: 'Front Right', value: vehicle.telemetry.tire_pressure.fr },
                                { label: 'Rear Left', value: vehicle.telemetry.tire_pressure.rl },
                                { label: 'Rear Right', value: vehicle.telemetry.tire_pressure.rr },
                            ].map(({ label, value }) => (
                                <div key={label} className="text-center py-2">
                                    <div className="text-[10px] text-slate-500 mb-1">{label}</div>
                                    <div className={`text-lg font-bold ${value < 29 ? 'text-accent-warning' : 'text-white'}`}>
                                        {value}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Owner Info */}
                <section>
                    <h3 className="text-sm font-semibold text-slate-400 mb-3">Owner Details</h3>
                    <div className="glass-panel rounded-xl p-4 space-y-3">
                        <div className="flex justify-between">
                            <span className="text-xs text-slate-400">Name</span>
                            <span className="text-xs text-white font-medium">{vehicle?.owner_name || '--'}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-xs text-slate-400">Email</span>
                            <span className="text-xs text-white font-medium">{vehicle?.owner_email || '--'}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-xs text-slate-400">Phone</span>
                            <span className="text-xs text-white font-medium">{vehicle?.owner_phone || '--'}</span>
                        </div>
                    </div>
                </section>
            </div>

            {/* Manual Agent Trigger Button */}
            <button
                onClick={() => setIsManualOpen(true)}
                className="fixed bottom-24 right-6 z-40 bg-indigo-500 hover:bg-indigo-600 text-white rounded-full p-4 shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all flex items-center gap-3 group"
            >
                <BookOpen className="w-6 h-6" />
                <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 font-bold text-sm">
                    Ask Manual
                </span>
            </button>

            {/* Slide-over Panel */}
            <ManualPanel
                isOpen={isManualOpen}
                onClose={() => setIsManualOpen(false)}
            />
        </>
    );
}
