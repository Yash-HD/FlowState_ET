import { useEffect, useState } from 'react';
import { fetchTechnicians, fetchAppointments } from '../../lib/api';

export default function TechniciansPage() {
    const [technicians, setTechnicians] = useState<any[]>([]);
    const [appointments, setAppointments] = useState<any[]>([]);
    const [toast, setToast] = useState<string | null>(null);
    const loadData = () => {
        fetchTechnicians().then((d) => setTechnicians(d.technicians || []));
        fetchAppointments().then((d) => setAppointments(d.appointments || []));
    };

    useEffect(() => {
        loadData();

        // Listen for new bookings from the connected Vira panel demo flow
        window.addEventListener('vira-appointment-created', loadData);
        window.addEventListener('appointment-updated', loadData); // Also listen for generic updates

        return () => {
            window.removeEventListener('vira-appointment-created', loadData);
            window.removeEventListener('appointment-updated', loadData);
        };
    }, []);

    const completed = appointments.filter((a) => a.status === 'completed');
    const scheduled = appointments.filter((a) => a.status === 'scheduled');

    return (
        <div className="grid grid-cols-12 gap-5 h-full">
            {/* Left Column: Job Queue (Span 3) */}
            <div className="col-span-12 lg:col-span-3 flex flex-col h-full overflow-hidden glass-panel rounded-xl">
                <div className="p-4 border-b border-glass-border bg-slate-900/30 flex justify-between items-center shrink-0">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 font-display">
                        <span className="material-symbols-outlined text-orange-400 text-lg">assignment_late</span> Job Queue
                    </h3>
                    <span className="text-[10px] bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded font-bold uppercase animate-pulse">Live</span>
                </div>

                <div className="p-4 space-y-3 overflow-y-auto flex-1">
                    {scheduled.slice(0, 6).map((apt) => {
                        const tagColor = apt.type === 'emergency' ? 'red' : apt.type === 'predictive' ? 'yellow' : 'primary';
                        return (
                            <div key={apt.id} className={`p-4 bg-slate-800/40 rounded-lg border-l-4 hover:bg-slate-700/40 transition-colors group relative ${tagColor === 'red' ? 'border-red-500' : tagColor === 'yellow' ? 'border-yellow-500' : 'border-primary'
                                }`}>
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-xs text-slate-400">#{apt.id}</span>
                                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${tagColor === 'red' ? 'bg-red-500/20 text-red-400' : tagColor === 'yellow' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-primary/20 text-primary'
                                        }`}>{apt.type}</span>
                                </div>
                                <h4 className="text-sm font-bold text-white mb-1">{apt.services?.[0] || 'Service'}</h4>
                                <p className="text-xs text-slate-300 mb-3">Vehicle: <span className="text-white font-medium">{apt.model} — {apt.vin}</span></p>
                                <div className="flex items-center justify-between mt-2">
                                    <span className="text-[10px] bg-slate-700/50 px-2 py-1 rounded text-slate-400">Est: {apt.estimated_duration_min}m</span>
                                    <button className="text-xs bg-primary/10 hover:bg-primary text-primary hover:text-white px-3 py-1.5 rounded transition-all font-medium cursor-pointer">
                                        Assign
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Main Content: Tech Board & Completed Jobs (Span 9) */}
            <div className="col-span-12 lg:col-span-9 flex flex-col gap-5 h-full overflow-hidden">
                {/* Technician Status Board */}
                <div className="glass-panel rounded-xl flex flex-col overflow-hidden h-3/5">
                    <div className="p-4 border-b border-glass-border bg-slate-900/30 flex justify-between items-center shrink-0">
                        <h2 className="text-lg font-bold text-white flex items-center gap-2 font-display">
                            <span className="material-symbols-outlined text-primary">grid_view</span> Technician Status Board
                        </h2>
                        <div className="flex items-center gap-4 text-xs font-medium">
                            <div className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-red-500 animate-pulse" /> Busy</div>
                            <div className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-emerald-500" /> Available</div>
                            <div className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-orange-500" /> Break</div>
                        </div>
                    </div>

                    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto">
                        {technicians.map((tech) => {
                            const statusColor = tech.status === 'busy' ? 'red' : tech.status === 'available' ? 'emerald' : 'orange';
                            const initials = tech.name.split(' ').map((w: string) => w[0]).join('').slice(0, 2).toUpperCase();
                            return (
                                <div key={tech.id} className="bg-slate-800/30 rounded-lg p-4 border border-glass-border relative overflow-hidden group hover:border-primary/20 transition-all">
                                    <div className={`absolute top-0 left-0 w-1 h-full ${statusColor === 'red' ? 'bg-red-500' : statusColor === 'emerald' ? 'bg-emerald-500' : 'bg-orange-500'}`} />
                                    <div className="flex justify-between items-start mb-4 pl-2">
                                        <div className="flex items-center gap-3">
                                            <div className="size-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-slate-300 relative">
                                                {initials}
                                                <span className={`absolute bottom-0 right-0 size-3 border-2 border-slate-800 rounded-full ${statusColor === 'red' ? 'bg-red-500' : statusColor === 'emerald' ? 'bg-emerald-500' : 'bg-orange-500'
                                                    }`} />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-white leading-none">{tech.name}</h3>
                                                <p className="text-xs text-slate-400 mt-1">{tech.specialization}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            {statusColor === 'emerald' ? (
                                                <span className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-2 py-1 rounded text-[10px] font-bold tracking-widest uppercase">Available</span>
                                            ) : statusColor === 'red' ? (
                                                <>
                                                    <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-0.5">Working</p>
                                                    <p className="text-xs font-mono text-white">Job: {tech.current_job}</p>
                                                </>
                                            ) : (
                                                <span className="bg-orange-500/10 text-orange-500 border border-orange-500/20 px-2 py-1 rounded text-[10px] font-bold tracking-widest uppercase">Off Duty</span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="pl-2 mb-4">
                                        {tech.current_job ? (
                                            <div className="bg-slate-900/50 rounded p-3 border border-slate-700/50">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="material-symbols-outlined text-sm text-slate-400">build</span>
                                                    <span className="text-xs font-bold text-white">Job #{tech.current_job}</span>
                                                </div>
                                                <p className="text-xs text-primary flex items-center gap-1">
                                                    <span className="size-1.5 bg-primary rounded-full" /> In Progress
                                                </p>
                                            </div>
                                        ) : (
                                            <div className="bg-slate-900/20 rounded p-4 border border-dashed border-slate-700 flex flex-col justify-center items-center">
                                                <span className="material-symbols-outlined text-emerald-500/50 mb-1">check_circle</span>
                                                <p className="text-xs text-slate-500">Ready for assignment</p>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex items-end justify-between pl-2 mt-auto">
                                        <div>
                                            <p className="text-[10px] text-slate-500 mb-1">Rating: <span className="text-white">{tech.rating}/5</span></p>
                                            <p className="text-[10px] text-slate-500">YoE: <span className="text-white">{tech.experience_years}y</span></p>
                                        </div>
                                        {statusColor === 'emerald' ? (
                                            <button className="bg-primary hover:bg-primary/80 text-white text-xs px-3 py-1.5 rounded shadow-lg shadow-primary/20 transition-all cursor-pointer">Assign Job</button>
                                        ) : (
                                            <button className="text-xs text-slate-400 hover:text-white underline decoration-slate-600 hover:decoration-white underline-offset-4 cursor-pointer">View Details</button>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Completed Jobs Today */}
                <div className="glass-panel rounded-xl flex-1 flex flex-col overflow-hidden min-h-0">
                    <div className="p-4 border-b border-glass-border bg-slate-900/30 flex justify-between items-center shrink-0">
                        <h2 className="text-lg font-bold text-white flex items-center gap-2 font-display">
                            <span className="material-symbols-outlined text-emerald-400">history</span> Completed Jobs
                        </h2>
                        <span className="text-xs text-slate-500">{completed.length} completed</span>
                    </div>
                    <div className="overflow-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-slate-800/50 sticky top-0 z-10">
                                <tr>
                                    <th className="p-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Vehicle</th>
                                    <th className="p-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Service</th>
                                    <th className="p-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Center</th>
                                    <th className="p-4 text-xs font-medium text-slate-400 uppercase tracking-wider text-right">Date</th>
                                    <th className="p-4 text-xs font-medium text-slate-400 uppercase tracking-wider text-right">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-glass-border">
                                {completed.slice(0, 6).map((apt) => (
                                    <tr key={apt.id} className="hover:bg-slate-700/30 transition-colors">
                                        <td className="p-4 text-sm font-medium text-white">{apt.model}</td>
                                        <td className="p-4 text-sm text-slate-300">{apt.services?.[0] || 'Service'}</td>
                                        <td className="p-4 text-sm text-slate-300">{apt.service_center}</td>
                                        <td className="p-4 text-sm text-slate-300 font-mono text-right">{apt.scheduled_date}</td>
                                        <td className="p-4 text-right">
                                            <div className="flex items-center justify-end">
                                                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">Completed</span>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Toast Notification */}
            {toast && (
                <div className="fixed bottom-10 right-10 z-50 animate-in fade-in slide-in-from-bottom-5">
                    <div className="bg-emerald-500/20 border border-emerald-500/50 backdrop-blur-xl text-emerald-50 px-6 py-3 rounded-full flex items-center gap-3 shadow-2xl shadow-emerald-500/20">
                        <span className="material-symbols-outlined text-emerald-400">check_circle</span>
                        <span className="font-semibold text-sm">{toast}</span>
                    </div>
                </div>
            )}
        </div>
    );
}
