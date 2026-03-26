import { useEffect, useState } from 'react';
import { Warehouse, Clock, MapPin, Lightbulb, Download } from 'lucide-react';
import { fetchAppointments } from '../../lib/api';

interface ServiceScreenProps {
    vin: string;
}

export default function ServiceScreen({ vin }: ServiceScreenProps) {
    const [appointments, setAppointments] = useState<any[]>([]);

    const loadAppointments = () => {
        fetchAppointments({ vin }).then((d) => setAppointments(d.appointments || []));
    };

    useEffect(() => {
        loadAppointments();
    }, [vin]);

    // Re-fetch when VIRA creates a new appointment
    useEffect(() => {
        const handler = () => loadAppointments();
        window.addEventListener('vira-appointment-created', handler);
        return () => window.removeEventListener('vira-appointment-created', handler);
    }, [vin]);

    const current = appointments.find((a) => a.status === 'in_progress');
    const upcoming = appointments.filter((a) => a.status === 'scheduled');
    const completed = appointments.filter((a) => a.status === 'completed');

    return (
        <>
            <header className="flex items-center justify-between px-6 pt-6 pb-4 z-30">
                <div>
                    <h1 className="text-white text-lg font-bold leading-tight">Service History</h1>
                    <p className="text-xs text-slate-400">Maintenance & Appointments</p>
                </div>
            </header>

            <div className="flex-1 overflow-y-auto px-6 pb-32 z-10 scrollbar-hide space-y-6">
                {/* Current Service */}
                {current && (
                    <section>
                        <div className="glass-panel rounded-2xl p-5 border-l-4 border-l-primary relative overflow-hidden">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-white font-bold text-lg">Current Service</h2>
                                <span className="bg-primary/20 text-primary text-[10px] font-bold px-2 py-1 rounded-full border border-primary/30 animate-pulse">LIVE</span>
                            </div>
                            <div className="mb-4">
                                <div className="flex items-center gap-3 mb-1">
                                    <Warehouse className="text-slate-400 w-4 h-4" />
                                    <span className="text-sm text-slate-200">{current.service_center}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Clock className="text-slate-400 w-4 h-4" />
                                    <span className="text-xs text-slate-400">Est. Duration: {current.estimated_duration_min} min</span>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <h4 className="text-xs text-slate-400 uppercase tracking-wider">Services</h4>
                                {current.services.map((s: string, i: number) => (
                                    <div key={i} className="text-sm text-white bg-white/5 rounded-lg px-3 py-2 border border-white/5">{s}</div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* Upcoming Appointments */}
                {upcoming.length > 0 && (
                    <section>
                        <h3 className="text-white font-bold text-base mb-3 flex items-center gap-2">
                            Upcoming
                            <span className="text-xs font-normal text-primary bg-primary/10 px-2 py-0.5 rounded-full">{upcoming.length}</span>
                        </h3>
                        <div className="space-y-3">
                            {upcoming.map((apt) => (
                                <div key={apt.id} className="glass-panel rounded-2xl p-5 relative overflow-hidden">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <span className="text-[10px] text-primary font-mono tracking-widest uppercase mb-1 block">{apt.type.toUpperCase()}</span>
                                            <h3 className="text-white font-bold text-lg">{apt.services?.[0] || 'Service'}</h3>
                                        </div>
                                        <div className="bg-white/5 rounded-lg p-2 text-center border border-white/10">
                                            <div className="text-[10px] text-slate-400 uppercase">{new Date(apt.scheduled_date).toLocaleDateString('en', { month: 'short' })}</div>
                                            <div className="text-lg font-bold text-white">{new Date(apt.scheduled_date).getDate()}</div>
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="flex items-start gap-3">
                                            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                                                <Clock className="text-primary w-4 h-4" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-white font-medium">{apt.scheduled_time}</p>
                                                <p className="text-xs text-slate-400">Est. {apt.estimated_duration_min} min</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                                                <MapPin className="text-primary w-4 h-4" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-white font-medium">{apt.service_center}</p>
                                                <p className="text-xs text-slate-400">Booked by {apt.created_by}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Predicted Cost section */}
                                    <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                                        <div>
                                            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold mb-1">Predicted Cost</p>
                                            <p className="text-sm font-bold text-emerald-400 flex items-center gap-1">
                                                ₹{((apt.estimated_duration_min || 45) * 45).toLocaleString('en-IN')}
                                                <span className="text-[10px] text-slate-500 font-normal">est.</span>
                                            </p>
                                        </div>
                                        <div className="bg-emerald-500/10 text-emerald-500 px-3 py-1.5 rounded-lg border border-emerald-500/20 text-xs font-semibold">
                                            Pay at Center
                                        </div>
                                    </div>

                                    {apt.notes && (
                                        <div className="mt-3 pt-3 border-t border-white/5">
                                            <div className="flex items-center gap-2 mb-1">
                                                <Lightbulb className="text-accent-amber w-3 h-3" />
                                                <span className="text-[10px] text-slate-500">AI NOTE</span>
                                            </div>
                                            <p className="text-xs text-slate-300">{apt.notes}</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Completed */}
                {completed.length > 0 && (
                    <section>
                        <h3 className="text-white font-bold text-base mb-3 flex items-center gap-2">
                            Completed
                            <span className="text-xs font-normal text-slate-500 bg-white/5 px-2 py-0.5 rounded-full">{completed.length}</span>
                        </h3>
                        <div className="space-y-3">
                            {completed.map((apt) => (
                                <div key={apt.id} className="glass-panel rounded-xl p-4 hover:bg-white/5 transition-colors cursor-pointer">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h4 className="text-white font-bold text-sm">{apt.services?.[0] || 'Service'}</h4>
                                            <p className="text-xs text-slate-400">{apt.scheduled_date} • {apt.service_center}</p>
                                        </div>
                                        <span className="text-sm font-bold text-emerald-400">✓</span>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {apt.services?.map((s: string, i: number) => (
                                            <span key={i} className="text-[10px] bg-white/5 border border-white/10 px-2 py-1 rounded text-slate-300">{s}</span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Empty state */}
                {appointments.length === 0 && (
                    <div className="text-center py-16">
                        <span className="material-symbols-outlined text-slate-600 text-5xl mb-3">event_busy</span>
                        <p className="text-slate-400 text-sm">No service history yet</p>
                    </div>
                )}
            </div>
        </>
    );
}
