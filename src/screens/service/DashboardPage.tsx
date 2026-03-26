import { useEffect, useState } from 'react';
import { fetchAppointments, fetchInventory, fetchTechnicians } from '../../lib/api';
import LoadingSkeleton from '../../components/shared/LoadingSkeleton';
import TechAssistantPanel from '../../components/service/TechAssistantPanel';

export default function DashboardPage() {
    const [appointments, setAppointments] = useState<any[]>([]);
    const [inventory, setInventory] = useState<any[]>([]);
    const [technicians, setTechnicians] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeJob, setActiveJob] = useState<any>(null);

    useEffect(() => {
        setLoading(true);
        Promise.all([
            fetchAppointments().then((d) => setAppointments(d.appointments || [])),
            fetchInventory().then((d) => setInventory(d.parts || [])),
            fetchTechnicians().then((d) => setTechnicians(d.technicians || [])),
        ]).finally(() => setLoading(false));
    }, []);

    if (loading) return <LoadingSkeleton variant="full-page" />;

    const todayAppts = appointments.filter((a) => a.status === 'scheduled' || a.status === 'in_progress');
    const lowStock = inventory.filter((i) => i.stock_level <= i.min_stock);
    const activeTechs = technicians.filter((t) => t.status === 'busy' || t.status === 'available');
    const utilization = technicians.length ? Math.round((activeTechs.length / technicians.length) * 100) : 0;

    return (
        <div className="grid grid-cols-12 gap-5 h-full">
            {/* Left Column: Metrics & Timeline (Span 9) */}
            <div className="col-span-12 lg:col-span-9 flex flex-col gap-5 h-full overflow-hidden">
                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 shrink-0">
                    <div className="glass-panel rounded-xl p-5 relative overflow-hidden group hover:bg-slate-800/40 transition-all">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Today's Appointments</p>
                                <h3 className="text-3xl font-bold text-white mt-1 font-display">{todayAppts.length} <span className="text-lg text-slate-500 font-normal">/ 50 Cap</span></h3>
                            </div>
                            <div className="size-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined">calendar_month</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <span className="flex items-center text-emerald-400 font-medium">
                                <span className="material-symbols-outlined text-base mr-1">trending_up</span> +8
                            </span>
                            <span className="text-slate-400">Incoming via VIRA</span>
                        </div>
                        <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-transparent" style={{ width: `${Math.min(todayAppts.length * 2, 100)}%` }} />
                    </div>

                    <div className="glass-panel rounded-xl p-5 relative overflow-hidden group hover:bg-slate-800/40 transition-all">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Parts Availability</p>
                                <h3 className="text-3xl font-bold text-white mt-1 font-display">{inventory.length ? Math.round(((inventory.length - lowStock.length) / inventory.length) * 100) : 0}%</h3>
                            </div>
                            <div className="size-10 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                                <span className="material-symbols-outlined">inventory_2</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <span className="text-slate-400">Inventory Oracle Status:</span>
                            <span className="text-emerald-400 font-medium flex items-center gap-1">
                                <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" /> Active
                            </span>
                        </div>
                        <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-emerald-500 to-transparent" style={{ width: `${inventory.length ? Math.round(((inventory.length - lowStock.length) / inventory.length) * 100) : 0}%` }} />
                    </div>

                    <div className="glass-panel rounded-xl p-5 relative overflow-hidden group hover:bg-slate-800/40 transition-all">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Tech Utilization</p>
                                <h3 className="text-3xl font-bold text-white mt-1 font-display">{utilization}%</h3>
                            </div>
                            <div className="size-10 rounded-lg bg-orange-500/20 flex items-center justify-center text-orange-400">
                                <span className="material-symbols-outlined">engineering</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <span className="text-slate-400">{activeTechs.length} of {technicians.length} active</span>
                        </div>
                        <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-orange-500 to-transparent" style={{ width: `${utilization}%` }} />
                    </div>
                </div>

                {/* Live Bay Operations */}
                <div className="glass-panel rounded-xl flex-1 flex flex-col overflow-hidden min-h-0">
                    <div className="p-4 border-b border-glass-border flex justify-between items-center bg-slate-900/30">
                        <h2 className="text-lg font-bold text-white flex items-center gap-2 font-display">
                            <span className="material-symbols-outlined text-primary">view_timeline</span> Live Bay Operations
                        </h2>
                        <div className="flex gap-2">
                            <div className="flex items-center gap-2 px-3 py-1 rounded bg-slate-800/50 border border-glass-border">
                                <span className="size-2 rounded-full bg-emerald-500" />
                                <span className="text-xs text-slate-300">Active</span>
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1 rounded bg-slate-800/50 border border-glass-border">
                                <span className="size-2 rounded-full bg-primary animate-pulse" />
                                <span className="text-xs text-slate-300">Incoming</span>
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1 rounded bg-slate-800/50 border border-glass-border">
                                <span className="size-2 rounded-full bg-accent-danger" />
                                <span className="text-xs text-slate-300">Delayed</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 overflow-auto relative p-4">
                        <div className="flex ml-36 mb-4 sticky top-0 bg-[#181b21] z-10 py-2 border-b border-glass-border">
                            {['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00'].map((time) => (
                                <div key={time} className="flex-1 text-xs text-slate-500 text-center border-l border-slate-800">{time}</div>
                            ))}
                        </div>

                        {(() => {
                            const latestBooking = appointments
                                .filter((a) => a.status === 'scheduled')
                                .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())[0];

                            let dynamicStart = 0;
                            let dynamicWidth = 0;
                            if (latestBooking && latestBooking.scheduled_time) {
                                // Timeline headers are 09:00 to 15:00 (6 hours total = 360 mins)
                                const [hours, minutes] = latestBooking.scheduled_time.split(':').map(Number);
                                const timeInMinutes = (hours * 60 + minutes) - (9 * 60); // minutes since 09:00
                                const totalTimelineMinutes = 6 * 60; // 6 hours

                                // Map 0-360 minutes to 0-100% of the timeline width
                                dynamicStart = Math.max(0, Math.min(100, (timeInMinutes / totalTimelineMinutes) * 100));

                                const duration = latestBooking.estimated_duration_min || 60; // default 1 hour
                                const calculatedWidth = (duration / totalTimelineMinutes) * 100;

                                // Prevent overflow: start + width cannot exceed 100%
                                dynamicWidth = Math.min(calculatedWidth, 100 - dynamicStart);
                            }

                            // Dynamic Technician Assignment based on Expertise
                            let assignedTech = 'Auto-Assign';
                            if (latestBooking && technicians.length > 0) {
                                const serviceString = (latestBooking.services || []).join(' ').toLowerCase();
                                const isTwoWheeler = latestBooking.model?.toLowerCase().includes('hero') ||
                                    latestBooking.model?.toLowerCase().includes('splendor') ||
                                    latestBooking.model?.toLowerCase().includes('xpulse');

                                const availableTechs = technicians.filter((t: any) => t.status !== 'busy');
                                let bestMatch = availableTechs[0];

                                if (availableTechs.length > 0) {
                                    if (isTwoWheeler) {
                                        bestMatch = availableTechs.find((t: any) => t.specialization?.includes('Two-Wheeler')) || bestMatch;
                                    } else if (serviceString.includes('brake') || serviceString.includes('suspension') || serviceString.includes('pad')) {
                                        bestMatch = availableTechs.find((t: any) => t.specialization?.includes('Brake')) || bestMatch;
                                    } else if (serviceString.includes('engine') || serviceString.includes('oil') || serviceString.includes('coolant')) {
                                        bestMatch = availableTechs.find((t: any) => t.specialization?.includes('Engine')) || bestMatch;
                                    } else if (serviceString.includes('battery') || serviceString.includes('wire') || serviceString.includes('diagnostic')) {
                                        bestMatch = availableTechs.find((t: any) => t.specialization?.includes('Electrical') || t.specialization?.includes('Diagnostic')) || bestMatch;
                                    }

                                    if (bestMatch) assignedTech = bestMatch.name + ` (${bestMatch.specialization})`;
                                }
                            }

                            const staticBays: any[] = [
                                { id: 'APT-002', vin: 'VIN004MAHSCOR01C', owner_name: 'Neeraj Kumar', bay: 'Bay 01', type: 'Lift', tech: technicians[0]?.name || 'Rahul M.', vehicle: 'XUV700', color: 'emerald', start: 5, width: 35, status: 'In Progress' },
                                { id: 'APT-003', vin: 'VIN006MAHBOLR01D', owner_name: 'Sunil Yadav', bay: 'Bay 02', type: 'Pit', tech: technicians[1]?.name || 'Amit K.', vehicle: 'Splendor+', color: 'emerald', start: 0, width: 15, status: 'Done — Oil Change' },
                                { id: 'APT-004', vin: 'VIN003HEROXPLS01', owner_name: 'Priya Singh', bay: 'Bay 03', type: 'Lift', tech: technicians[2]?.name || 'Sarah J.', vehicle: 'Thar 4x4', color: 'red', start: 15, width: 40, status: 'Brake Pad Delay • Waiting Parts' },
                            ];

                            if (latestBooking) {
                                staticBays.push({ id: latestBooking.id, vin: latestBooking.vin, owner_name: latestBooking.owner_name, bay: 'Bay 04', type: 'Wash', tech: assignedTech, vehicle: latestBooking.model?.split(' ').pop() || latestBooking.model || 'Vehicle', color: 'primary', start: dynamicStart, width: dynamicWidth || 25, status: `Incoming — ${latestBooking.services?.[0] || 'New Booking'}`, dashed: true });
                            } else {
                                staticBays.push({ bay: 'Bay 04', type: 'Wash', tech: '—', vehicle: '', color: '', start: 0, width: 0, status: 'Available', empty: true });
                            }

                            staticBays.push({ bay: 'Bay 05', type: 'Elec', tech: technicians[3]?.name || 'Vikram S.', vehicle: 'XUV400 EV', color: 'emerald', start: 10, width: 60, status: 'Battery Diagnostics' });

                            return staticBays.map((row: any) => (
                                <div key={row.bay} className="flex items-center mb-5 group relative">
                                    <div className="w-36 shrink-0 pr-4">
                                        <div className="flex items-center justify-between">
                                            <span className="font-bold text-sm text-white">{row.bay}</span>
                                            <span className="text-[10px] px-1.5 py-0.5 bg-slate-700/50 rounded text-slate-300 uppercase">{row.type}</span>
                                        </div>
                                        <p className="text-xs text-slate-500 mt-1">Tech: {row.tech}</p>
                                    </div>
                                    <div className="flex-1 h-12 bg-slate-800/30 rounded-lg relative border border-slate-700/30">
                                        {row.empty ? (
                                            <></>
                                        ) : (
                                            <div
                                                onClick={() => setActiveJob(row)}
                                                className={`absolute top-1 bottom-1 rounded flex items-center px-3 cursor-pointer transition-colors
                      ${row.color === 'emerald' ? 'bg-emerald-500/20 border border-emerald-500/50 hover:bg-emerald-500/30' : ''}
                      ${row.color === 'primary' ? 'bg-primary/20 border border-primary/50 hover:bg-primary/30' : ''}
                      ${row.color === 'red' ? 'bg-red-500/20 border border-red-500/50 hover:bg-red-500/30 border-l-4' : ''}
                      ${row.dashed ? 'border-dashed border-2 opacity-70' : ''}
                    `}
                                                style={{ left: `${row.start}%`, width: `${row.width}%` }}
                                            >
                                                <div className="overflow-hidden">
                                                    <p className="text-xs font-bold text-white truncate">{row.vehicle}</p>
                                                    <p className={`text-[10px] truncate
                        ${row.color === 'emerald' ? 'text-emerald-300' : ''}
                        ${row.color === 'primary' ? 'text-blue-300' : ''}
                        ${row.color === 'red' ? 'text-red-300' : ''}
                      `}>{row.status}</p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ));
                        })()}

                        <div className="absolute top-0 bottom-0 left-[38%] w-px bg-red-500 z-20 pointer-events-none">
                            <div className="absolute -top-1 -translate-x-1/2 bg-red-500 text-white text-[10px] font-bold px-1 rounded">Now</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Column: Sidebar (Span 3) */}
            <div className="col-span-12 lg:col-span-3 flex flex-col gap-5 h-full overflow-hidden">
                {/* Inventory Oracle Panel */}
                <div className="glass-panel rounded-xl flex flex-col h-1/2 overflow-hidden">
                    <div className="p-4 border-b border-glass-border bg-slate-900/30 flex justify-between items-center">
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 font-display">
                            <span className="material-symbols-outlined text-primary text-lg">psychology</span> Inventory Oracle
                        </h3>
                    </div>
                    <div className="p-4 space-y-3 overflow-y-auto flex-1">
                        {lowStock.length > 0 ? lowStock.slice(0, 5).map((item) => (
                            <div key={item.id} className={`p-3 bg-slate-800/50 rounded-lg border-l-2 hover:bg-slate-700/50 transition-colors cursor-pointer ${item.stock_level === 0 ? 'border-red-500' : 'border-yellow-500'}`}>
                                <div className="flex justify-between items-start">
                                    <p className="text-xs font-bold text-white">{item.name}</p>
                                    <span className={`text-[10px] px-1.5 py-0.5 rounded ${item.stock_level === 0 ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                                        {item.stock_level === 0 ? 'Out of Stock' : 'Low Stock'}
                                    </span>
                                </div>
                                <p className="text-xs text-slate-400 mt-1">Stock: {item.stock_level} / Min: {item.min_stock}</p>
                            </div>
                        )) : (
                            <p className="text-xs text-slate-500">All inventory levels healthy</p>
                        )}
                    </div>
                </div>

                {/* Agent Activity Log */}
                <div className="glass-panel rounded-xl flex-1 flex flex-col overflow-hidden min-h-0">
                    <div className="p-4 border-b border-glass-border bg-slate-900/30">
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 font-display">
                            <span className="material-symbols-outlined text-primary text-lg">smart_toy</span> Agent Activity
                        </h3>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {[
                            { agent: 'NEXUS AI', action: 'Confirmed booking for XUV700 via VIRA.', time: '10:42 AM', color: 'primary' },
                            { agent: 'Concierge', action: 'Optimized Bay 4 schedule — reduced idle by 30m.', time: '10:30 AM', color: 'indigo' },
                            { agent: 'System Alert', action: 'Brake pad stock below threshold for Bay 3.', time: '09:55 AM', color: 'orange' },
                            { agent: 'NEXUS AI', action: 'Sent service reminders to 15 owners.', time: '09:00 AM', color: 'primary' },
                        ].map((log, idx) => (
                            <div key={idx} className="flex gap-3 relative">
                                {idx < 3 && <div className="absolute left-[9px] top-6 bottom-[-20px] w-px bg-slate-800" />}
                                <div className="size-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0 border border-primary/40 z-10">
                                    <span className="material-symbols-outlined text-[10px] text-primary">auto_awesome</span>
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-primary mb-0.5">{log.agent}</p>
                                    <p className="text-xs text-slate-300">{log.action}</p>
                                    <p className="text-[10px] text-slate-500 mt-1">{log.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="p-4 border-t border-glass-border bg-slate-900/30">
                        <div className="flex items-center gap-2">
                            <input
                                type="text"
                                placeholder="Ask NEXUS..."
                                className="flex-1 bg-slate-800/50 border-none rounded text-xs text-white placeholder-slate-500 focus:ring-1 focus:ring-primary h-8 focus:outline-none px-3"
                            />
                            <button className="bg-primary hover:bg-primary/80 text-white rounded p-1.5 transition-colors cursor-pointer">
                                <span className="material-symbols-outlined text-sm">send</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* In-Service AI Assistant Panel — only rendered when a job is clicked */}
            {activeJob && (
                <TechAssistantPanel
                    isOpen={true}
                    onClose={() => setActiveJob(null)}
                    jobContext={activeJob}
                />
            )}

        </div>
    );
}
