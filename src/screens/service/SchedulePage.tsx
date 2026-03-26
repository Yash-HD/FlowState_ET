import { useEffect, useState } from 'react';
import { fetchAppointments, fetchTechnicians } from '../../lib/api';

export default function SchedulePage() {
    const [appointments, setAppointments] = useState<any[]>([]);
    const [technicians, setTechnicians] = useState<any[]>([]);

    useEffect(() => {
        fetchAppointments().then((d) => setAppointments(d.appointments || []));
        fetchTechnicians().then((d) => setTechnicians(d.technicians || []));
    }, []);

    const scheduled = appointments.filter((a) => a.status === 'scheduled');
    const activeTechs = technicians.filter((t) => t.status === 'active');
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

    return (
        <div className="grid grid-cols-12 grid-rows-[auto_1fr] gap-4 h-full min-h-0">
            {/* Top Stats */}
            <section className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-4 h-min">
                <div className="glass-panel rounded-xl p-4 flex items-center justify-between relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="text-slate-400 text-xs font-medium uppercase tracking-wide mb-1">Today's Total Jobs</p>
                        <h3 className="text-2xl font-display font-bold text-white">{appointments.length} <span className="text-sm font-normal text-slate-400 ml-1">Appointments</span></h3>
                        <div className="flex items-center gap-1 mt-2 text-cyan-400 text-xs">
                            <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                            <span>{scheduled.length} Scheduled / {appointments.length - scheduled.length} Done</span>
                        </div>
                    </div>
                    <div className="size-12 bg-primary/20 rounded-lg flex items-center justify-center text-primary relative z-10">
                        <span className="material-symbols-outlined">directions_car</span>
                    </div>
                    <div className="absolute -right-4 -bottom-4 size-24 bg-primary/10 rounded-full blur-2xl" />
                </div>

                <div className="glass-panel rounded-xl p-4 flex items-center justify-between relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="text-slate-400 text-xs font-medium uppercase tracking-wide mb-1">Technicians Active</p>
                        <h3 className="text-2xl font-display font-bold text-emerald-500">{activeTechs.length} <span className="text-sm font-normal text-slate-400 ml-1">/ {technicians.length}</span></h3>
                        <div className="flex items-center gap-1 mt-2 text-slate-400 text-xs">
                            <span className="material-symbols-outlined text-[14px]">engineering</span>
                            <span>{technicians.length - activeTechs.length} off duty</span>
                        </div>
                    </div>
                    <div className="size-12 bg-emerald-500/20 rounded-lg flex items-center justify-center text-emerald-500 relative z-10">
                        <span className="material-symbols-outlined">person_check</span>
                    </div>
                    <div className="absolute -right-4 -bottom-4 size-24 bg-emerald-500/10 rounded-full blur-2xl" />
                </div>

                <div className="glass-panel rounded-xl p-4 flex items-center justify-between relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="text-slate-400 text-xs font-medium uppercase tracking-wide mb-1">Bay Occupancy</p>
                        <h3 className="text-2xl font-display font-bold text-yellow-500">85% <span className="text-sm font-normal text-slate-400 ml-1">Full</span></h3>
                        <div className="flex items-center gap-1 mt-2 text-yellow-500 text-xs">
                            <span className="material-symbols-outlined text-[14px]">garage</span>
                            <span>3 Bays available</span>
                        </div>
                    </div>
                    <div className="size-12 bg-yellow-500/20 rounded-lg flex items-center justify-center text-yellow-500 relative z-10">
                        <span className="material-symbols-outlined">warehouse</span>
                    </div>
                    <div className="absolute -right-4 -bottom-4 size-24 bg-yellow-500/10 rounded-full blur-2xl" />
                </div>
            </section>

            {/* Main Content */}
            <div className="col-span-12 flex gap-4 min-h-0 overflow-hidden h-full">
                {/* VIRA Urgent Queue */}
                <aside className="w-72 glass-panel rounded-xl flex flex-col shrink-0">
                    <div className="p-4 border-b border-glass-border flex items-center justify-between bg-surface-dark/30">
                        <h3 className="font-display font-semibold text-white flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">smart_toy</span> VIRA Queue
                        </h3>
                        <span className="text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20">{scheduled.length} NEW</span>
                    </div>
                    <div className="flex-1 overflow-y-auto p-3 space-y-3">
                        <p className="text-xs text-slate-500 px-1">Incoming appointments from VIRA</p>
                        {scheduled.slice(0, 6).map((apt) => (
                            <div key={apt.id} className="bg-surface-dark/40 border border-glass-border p-3 rounded-lg hover:bg-surface-dark/60 transition-colors cursor-pointer group relative overflow-hidden">
                                <div className={`absolute top-0 left-0 w-1 h-full ${apt.type === 'emergency' ? 'bg-red-500' : apt.type === 'predictive' ? 'bg-yellow-500' : 'bg-primary'}`} />
                                <div className="flex justify-between items-start mb-2 pl-2">
                                    <span className="text-xs font-bold text-white bg-white/10 px-1.5 py-0.5 rounded">{apt.model}</span>
                                    <span className={`text-[10px] font-bold uppercase border px-1 rounded ${apt.type === 'emergency' ? 'text-red-400 border-red-500/30' :
                                        apt.type === 'predictive' ? 'text-yellow-400 border-yellow-500/30' :
                                            'text-primary border-primary/30'
                                        }`}>{apt.type}</span>
                                </div>
                                <h4 className="text-sm font-medium text-slate-200 mb-1 pl-2">{apt.services?.[0] || 'Service'}</h4>
                                <div className="flex items-center gap-2 mt-2 pl-2 text-xs text-slate-400">
                                    <span className="material-symbols-outlined text-[14px]">timer</span>
                                    <span>Est: {apt.estimated_duration_min}m</span>
                                </div>
                                <div className="flex items-center gap-2 mt-1 pl-2 text-xs text-slate-500">
                                    <span className="material-symbols-outlined text-[14px]">schedule</span>
                                    <span>{apt.scheduled_date} {apt.scheduled_time}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </aside>

                {/* Schedule Grid */}
                <section className="flex-1 glass-panel rounded-xl flex flex-col relative overflow-hidden border border-glass-border">
                    <div className="h-12 border-b border-glass-border flex items-center justify-between px-4 bg-surface-dark/50 shrink-0">
                        <div className="flex items-center gap-4">
                            <span className="text-sm font-medium text-white px-2">{today}</span>
                            <div className="flex bg-surface-dark border border-glass-border rounded-md p-0.5">
                                <button className="px-3 py-1 text-xs font-medium text-white bg-primary rounded shadow-sm">Day</button>
                                <button className="px-3 py-1 text-xs font-medium text-slate-400 hover:text-white transition-colors">Week</button>
                            </div>
                        </div>
                        <button className="flex items-center gap-1.5 bg-primary hover:bg-primary/80 text-white text-xs font-medium px-3 py-1.5 rounded transition-colors cursor-pointer">
                            <span className="material-symbols-outlined text-[16px]">add</span> New Appointment
                        </button>
                    </div>

                    <div className="flex-1 overflow-auto relative flex flex-col">
                        <div className="flex border-b border-glass-border sticky top-0 bg-[#14181f] z-20">
                            <div className="w-32 shrink-0 border-r border-glass-border p-3 text-xs font-medium text-slate-400 bg-[#14181f] z-30 sticky left-0">Technician</div>
                            <div className="flex-1 flex min-w-[800px]">
                                {[8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map((hour) => (
                                    <div key={hour} className="flex-1 border-r border-glass-border/30 p-2 text-xs text-slate-500 text-center">
                                        {hour < 10 ? `0${hour}:00` : `${hour}:00`}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="absolute top-0 bottom-0 left-[45%] w-px bg-red-500 z-10 pointer-events-none shadow-[0_0_8px_rgba(239,68,68,0.6)]">
                            <div className="absolute top-10 -translate-x-1/2 bg-red-500 text-white text-[10px] font-bold px-1 rounded-sm">Now</div>
                        </div>

                        <div className="relative min-w-[800px]">
                            {technicians.slice(0, 5).map((tech, idx) => {
                                const colors = ['blue', 'purple', 'green', 'orange', 'teal'];
                                const color = colors[idx % colors.length];
                                const initials = tech.name?.split(' ').map((w: string) => w[0]).join('').slice(0, 2).toUpperCase() || 'TX';
                                const techAppointments = appointments.filter((a) => a.status === 'in_progress' && a.technician_id === tech.id);

                                return (
                                    <div key={tech.id} className="flex border-b border-glass-border h-20 group hover:bg-white/[0.02]">
                                        <div className="w-32 shrink-0 border-r border-glass-border p-3 sticky left-0 bg-[#14181f] group-hover:bg-[#1a1f26] z-10 flex flex-col justify-center">
                                            <div className="flex items-center gap-2">
                                                <div className={`size-8 rounded-full bg-${color}-500/20 text-${color}-400 flex items-center justify-center text-xs font-bold border border-${color}-500/30`}>{initials}</div>
                                                <div>
                                                    <p className="text-xs font-medium text-white">{tech.name}</p>
                                                    <p className="text-[10px] text-slate-500">{tech.specialization}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex-1 relative">
                                            {techAppointments.map((apt: any) => {
                                                const [hours, mins] = (apt.scheduled_time || "08:00").split(':').map(Number);
                                                const startOffsetMinutes = ((hours * 60) + mins) - (8 * 60);
                                                const leftPercent = Math.max(0, (startOffsetMinutes / 600) * 100);
                                                const widthPercent = (apt.estimated_duration_min / 600) * 100;

                                                return (
                                                    <div
                                                        key={apt.id}
                                                        className={`absolute top-2 bottom-2 rounded-md p-2 cursor-pointer transition-colors shadow-sm overflow-hidden ${apt.type === 'emergency' ? 'bg-red-500/20 border-l-4 border-red-500 hover:bg-red-500/30' :
                                                                apt.type === 'predictive' ? 'bg-yellow-500/20 border-l-4 border-yellow-500 hover:bg-yellow-500/30' :
                                                                    'bg-primary/20 border-l-4 border-primary hover:bg-primary/30'
                                                            }`}
                                                        style={{ left: `${leftPercent}%`, width: `${widthPercent}%` }}
                                                    >
                                                        <span className={`text-[10px] font-bold uppercase truncate block ${apt.type === 'emergency' ? 'text-red-400' :
                                                                apt.type === 'predictive' ? 'text-yellow-400' :
                                                                    'text-primary'
                                                            }`}>{apt.model}</span>
                                                        <span className="text-xs text-white truncate block">{apt.services?.[0] || 'Service Job'}</span>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
