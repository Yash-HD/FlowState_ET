import { useEffect, useState } from 'react';
import { fetchFleetEvents, fetchFleetStats, fetchAppointments, fetchInventory, fetchTechFeedback, fetchMaintenanceAnalytics } from '../../lib/api';
import IndiaMapSVG from '../../components/manufacturer/IndiaMapSVG';
import LoadingSkeleton from '../../components/shared/LoadingSkeleton';

export default function FleetDashboardPage() {
    const [events, setEvents] = useState<any[]>([]);
    const [stats, setStats] = useState<any>(null);
    const [appointments, setAppointments] = useState<any[]>([]);
    const [inventory, setInventory] = useState<any[]>([]);
    const [feedback, setFeedback] = useState<any[]>([]);
    const [analytics, setAnalytics] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        Promise.all([
            fetchFleetEvents().then((d) => setEvents(d.events || [])),
            fetchFleetStats().then((d) => setStats(d)),
            fetchAppointments().then((d) => setAppointments(d.appointments || [])),
            fetchInventory().then((d) => setInventory(d.parts || [])),
            fetchTechFeedback().then((d) => setFeedback(d.feedback || [])).catch(() => setFeedback([])),
            fetchMaintenanceAnalytics().then((d) => setAnalytics(d)),
        ]).finally(() => setLoading(false));
    }, []);

    if (loading) return <LoadingSkeleton variant="full-page" />;

    const criticalEvents = events.filter((e) => e.severity === 'critical');
    const warningEvents = events.filter((e) => e.severity === 'warning');
    const capaEvents = events.filter((e) => e.capa_id);

    // Cost analysis from appointments
    const completedAppts = appointments.filter((a) => a.status === 'completed');
    const totalCost = completedAppts.reduce((sum, a) => sum + (a.estimated_cost || 0), 0);

    return (
        <>
            {/* Left Column: Predictive Insights (Span 3) */}
            <aside className="col-span-12 lg:col-span-3 glass-panel rounded-xl flex flex-col overflow-hidden min-h-0">
                <div className="p-4 border-b border-glass-border flex items-center justify-between">
                    <h3 className="font-display font-semibold text-white flex items-center gap-2">
                        <span className="material-symbols-outlined text-blue-400">batch_prediction</span>
                        Predictive Insights
                    </h3>
                    <span className="text-xs bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">AI Active</span>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {events.map((event) => {
                        const color = event.severity === 'critical' ? 'red' : event.severity === 'warning' ? 'yellow' : 'primary';
                        const label = event.severity === 'critical' ? 'Critical' : event.severity === 'warning' ? 'Warning' : 'Watch';
                        const icon = event.severity === 'critical' ? 'warning' : event.severity === 'warning' ? 'priority_high' : 'info';
                        return (
                            <div key={event.id} className={`bg-slate-800/40 border-l-2 border-y border-r border-glass-border p-3 rounded hover:bg-slate-800/60 transition-colors cursor-pointer group
                                ${color === 'red' ? 'border-l-red-500' : color === 'yellow' ? 'border-l-yellow-500' : 'border-l-primary'}`}>
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-xs font-mono text-slate-400">{event.title?.split(' — ')[1] || event.id}</span>
                                    <span className={`text-xs font-bold flex items-center gap-1 ${color === 'red' ? 'text-red-500' : color === 'yellow' ? 'text-yellow-500' : 'text-primary'}`}>
                                        <span className="material-symbols-outlined text-[14px]">{icon}</span> {label}
                                    </span>
                                </div>
                                <h4 className="text-sm font-medium text-slate-200 mb-1">{event.title?.split(' — ')[0] || event.title}</h4>
                                <p className="text-xs text-slate-500 mb-3">{event.description?.slice(0, 80)}...</p>
                                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                    <div className={`h-full ${color === 'red' ? 'bg-red-500' : color === 'yellow' ? 'bg-yellow-500' : 'bg-primary'}`}
                                        style={{ width: `${Math.round(event.confidence * 100)}%` }} />
                                </div>
                                <div className="flex justify-between mt-1.5">
                                    <span className="text-[10px] text-slate-500">Confidence Score</span>
                                    <span className="text-[10px] text-slate-300 font-mono">{Math.round(event.confidence * 100)}%</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
                <div className="p-4 border-t border-glass-border bg-slate-900/30">
                    <button className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded border border-glass-border transition-colors flex items-center justify-center gap-2 cursor-pointer">
                        View All Predictions
                        <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                    </button>
                </div>
            </aside>

            {/* Center Column: Fleet Map + Cost Chart (Span 6) */}
            <section className="col-span-12 lg:col-span-6 flex flex-col gap-4 min-h-0 relative">
                {/* Fleet Map */}
                <div className="glass-panel rounded-xl flex-1 relative overflow-hidden group">
                    <div className="absolute top-4 left-4 z-10 flex flex-col gap-1">
                        <h1 className="text-2xl font-display font-bold text-white tracking-tight">Fleet Overview: India Region</h1>
                        <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1.5 text-xs text-slate-300 bg-black/40 backdrop-blur px-2 py-1 rounded border border-white/10">
                                <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                                {stats?.total_vehicles?.toLocaleString() || '—'} Units Active
                            </span>
                            <span className="flex items-center gap-1.5 text-xs text-slate-300 bg-black/40 backdrop-blur px-2 py-1 rounded border border-white/10">
                                <span className="material-symbols-outlined text-[14px] text-red-500">thermostat</span>
                                Avg Health {stats?.avg_health_score ? `${stats.avg_health_score.toFixed(1)}%` : '—'}
                            </span>
                        </div>
                    </div>

                    {/* India map SVG with regional health overlays */}
                    <IndiaMapSVG regions={stats?.regions} events={events} />

                    {/* Bottom stats bar */}
                    <div className="absolute bottom-4 left-4 right-4 flex gap-4 z-10">
                        <div className="bg-black/60 backdrop-blur border border-white/10 rounded-lg p-3 flex-1 flex items-center gap-3">
                            <div className="size-10 rounded bg-blue-500/20 flex items-center justify-center text-blue-400">
                                <span className="material-symbols-outlined">health_and_safety</span>
                            </div>
                            <div>
                                <div className="text-xs text-slate-400">Fleet Health</div>
                                <div className="text-lg font-bold text-white font-display">{stats?.avg_health_score ? `${stats.avg_health_score.toFixed(1)}%` : '—'}</div>
                            </div>
                        </div>
                        <div className="bg-black/60 backdrop-blur border border-white/10 rounded-lg p-3 flex-1 flex items-center gap-3">
                            <div className="size-10 rounded bg-red-500/20 flex items-center justify-center text-red-400">
                                <span className="material-symbols-outlined">build</span>
                            </div>
                            <div>
                                <div className="text-xs text-slate-400">Active Faults</div>
                                <div className="text-lg font-bold text-white font-display">{stats?.active_faults || 0}</div>
                            </div>
                        </div>
                        <div className="bg-black/60 backdrop-blur border border-white/10 rounded-lg p-3 flex-1 flex items-center gap-3">
                            <div className="size-10 rounded bg-yellow-500/20 flex items-center justify-center text-yellow-400">
                                <span className="material-symbols-outlined">warning</span>
                            </div>
                            <div>
                                <div className="text-xs text-slate-400">Critical Alerts</div>
                                <div className="text-lg font-bold text-white font-display">{stats?.critical_alerts || 0}</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Cost Analysis Chart */}
                <div className="h-48 glass-panel rounded-xl p-4 flex flex-col">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-display font-semibold text-white text-sm">Maintenance Cost Analysis (Q3)</h3>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <span className="size-2 rounded-full bg-primary" />
                                <span className="text-xs text-slate-400">Planned Savings</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="size-2 rounded-full bg-slate-600" />
                                <span className="text-xs text-slate-400">Reactive Costs</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 w-full relative flex items-end justify-between px-2 gap-2">
                        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                            <div className="w-full h-px bg-glass-border" />
                            <div className="w-full h-px bg-glass-border" />
                            <div className="w-full h-px bg-glass-border" />
                            <div className="w-full h-px bg-glass-border" />
                        </div>
                        {analytics?.chart_data ? analytics.chart_data.map((bar: any) => (
                            <div key={bar.month} className="w-full flex flex-col justify-end h-full gap-1 group relative">
                                <div className="bg-slate-700/50 rounded-t w-full transition-all group-hover:bg-slate-600/50" style={{ height: `${bar.reactive}%` }} title={`Reactive: ${bar.reactive}%`} />
                                <div className="bg-primary/80 rounded-t w-full transition-all group-hover:bg-primary" style={{ height: `${bar.planned}%` }} title={`Planned: ${bar.planned}%`} />
                                <div className="text-[10px] text-slate-500 text-center mt-1">{bar.month}</div>
                            </div>
                        )) : (
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-xs text-slate-500">Loading AI Predictions...</span>
                            </div>
                        )}
                        <div className="absolute top-2 right-12 bg-slate-800/90 border border-primary/30 p-2 rounded shadow-lg backdrop-blur">
                            <p className="text-xs text-slate-400">Net Savings (Q4)</p>
                            <p className="text-xl font-bold text-primary font-display">₹{analytics ? analytics.net_savings_lakhs : '—'}L</p>
                        </div>
                    </div>
                </div>

                {/* Service Feedback Intelligence */}
                <div className="glass-panel rounded-xl p-4 flex flex-col">
                    <div className="flex justify-between items-center mb-3">
                        <h3 className="font-display font-semibold text-white text-sm flex items-center gap-2">
                            <span className="material-symbols-outlined text-emerald-400 text-[18px]">rate_review</span>
                            Service Feedback Intelligence
                        </h3>
                        <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20">
                            {feedback.length} Entries
                        </span>
                    </div>
                    {feedback.length === 0 ? (
                        <div className="flex-1 flex items-center justify-center py-6">
                            <p className="text-xs text-slate-500 italic">No feedback received yet. Submit feedback from the Service or Owner dashboard.</p>
                        </div>
                    ) : (
                        <div className="space-y-2 max-h-40 overflow-y-auto">
                            {feedback.slice().reverse().map((fb: any, idx: number) => {
                                const isPositive = fb.source === 'owner' ? (fb.rating >= 4) : (fb.rating === 1);
                                return (
                                    <div key={idx} className="bg-slate-800/40 border border-glass-border rounded p-3 flex items-start gap-3">
                                        <div className={`size-8 shrink-0 rounded-full flex items-center justify-center ${isPositive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                                            <span className="material-symbols-outlined text-[16px]">{isPositive ? 'thumb_up' : 'thumb_down'}</span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-center mb-1">
                                                <span className="text-xs font-bold text-white">{fb.job_context?.vehicle || fb.vin || 'Vehicle'}</span>
                                                <div className="flex items-center gap-2">
                                                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${fb.source === 'mechanic' ? 'bg-primary/10 text-primary border border-primary/20' : 'bg-purple-500/10 text-purple-400 border border-purple-500/20'}`}>
                                                        {fb.source === 'mechanic' ? 'MECHANIC' : 'OWNER'}
                                                    </span>
                                                    <span className="text-[10px] text-slate-500">{fb.job_context?.bay || ''}</span>
                                                </div>
                                            </div>
                                            <p className="text-[11px] text-slate-400 leading-snug truncate">{fb.comment || 'No comment provided'}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>

            {/* Right Column: CAPA Status (Span 3) */}
            <aside className="col-span-12 lg:col-span-3 glass-panel rounded-xl flex flex-col overflow-hidden min-h-0">
                <div className="p-4 border-b border-glass-border flex items-center justify-between">
                    <h3 className="font-display font-semibold text-white flex items-center gap-2">
                        <span className="material-symbols-outlined text-slate-400">engineering</span>
                        CAPA Status
                    </h3>
                    <button className="text-primary hover:text-white transition-colors">
                        <span className="material-symbols-outlined">add_circle</span>
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    <div>
                        <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">In Progress</h5>
                        <div className="space-y-3">
                            {capaEvents.map((event) => (
                                <div key={event.id} className="bg-slate-800/40 border border-glass-border rounded p-3">
                                    <div className="flex justify-between mb-2">
                                        <span className="bg-blue-500/20 text-blue-400 text-[10px] font-bold px-1.5 py-0.5 rounded">#{event.capa_id}</span>
                                        <span className="text-xs text-slate-400">{event.affected_count} affected</span>
                                    </div>
                                    <h4 className="text-sm text-slate-200 font-medium leading-tight mb-2">{event.title}</h4>
                                    <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                                        <span>Region: {event.region}</span>
                                        <span>{Math.round(event.confidence * 100)}%</span>
                                    </div>
                                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                        <div className="bg-blue-500 h-full" style={{ width: `${Math.round(event.confidence * 100)}%` }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Pending Approval</h5>
                        <div className="space-y-3">
                            {warningEvents.filter(e => !e.capa_id).map((event) => (
                                <div key={event.id} className="bg-slate-800/40 border border-glass-border rounded p-3 opacity-80 hover:opacity-100 transition-opacity">
                                    <div className="flex justify-between mb-2">
                                        <span className="bg-purple-500/20 text-purple-400 text-[10px] font-bold px-1.5 py-0.5 rounded">Pending</span>
                                        <span className="text-xs text-slate-400">{event.region}</span>
                                    </div>
                                    <h4 className="text-sm text-slate-200 font-medium leading-tight mb-2">{event.title}</h4>
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="material-symbols-outlined text-[16px] text-yellow-500">pending</span>
                                        <span className="text-xs text-slate-400">Awaiting CAPA creation</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}
