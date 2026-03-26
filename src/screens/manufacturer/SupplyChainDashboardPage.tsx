import { useEffect, useState } from 'react';
import { X, ShieldAlert, FileText } from 'lucide-react';
import { fetchFleetEvents, fetchInventory, fetchAppointments, fetchLogisticsAnalytics } from '../../lib/api';

export default function SupplyChainDashboardPage() {
    const [events, setEvents] = useState<any[]>([]);
    const [inventory, setInventory] = useState<any[]>([]);
    const [appointments, setAppointments] = useState<any[]>([]);
    const [logisticsAnalytics, setLogisticsAnalytics] = useState<any>(null);
    const [approvedOrders, setApprovedOrders] = useState<Set<string>>(new Set());
    const [dismissedOrders, setDismissedOrders] = useState<Set<string>>(new Set());
    const [showVendorHoldModal, setShowVendorHoldModal] = useState(false);
    const [showAnalysisModal, setShowAnalysisModal] = useState(false);

    useEffect(() => {
        fetchFleetEvents().then((d) => setEvents(d.events || []));
        fetchInventory().then((d) => setInventory(d.parts || []));
        fetchAppointments().then((d) => setAppointments(d.appointments || []));
        fetchLogisticsAnalytics().then((d) => setLogisticsAnalytics(d));
    }, []);

    const lowStockParts = inventory.filter((p) => p.stock_level <= p.min_stock);
    const totalPartsInTransit = inventory.reduce((sum, p) => sum + (p.stock_level || 0), 0);
    const scheduledAppts = appointments.filter((a) => a.status === 'scheduled');

    // Generate procurement orders from events
    const procurementOrders = events
        .filter((e) => e.severity === 'critical' || e.severity === 'warning')
        .map((e, i) => ({
            id: `AI-${990 + i}`,
            title: e.title?.split(' — ')[0] || e.title,
            priority: e.severity === 'critical' ? 'Urgent' : 'High',
            destination: `${e.region} Hub`,
            confidence: Math.round(e.confidence * 100),
            description: e.description?.slice(0, 60) + '...',
            severity: e.severity,
        }));

    const handleApprove = (id: string) => {
        setApprovedOrders(prev => new Set(prev).add(id));
    };

    const handleDismiss = (id: string) => {
        setDismissedOrders(prev => new Set(prev).add(id));
    };

    const visibleOrders = procurementOrders.filter(o => !dismissedOrders.has(o.id));

    return (
        <>
            {/* Top KPI Row */}
            <div className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="glass-panel rounded-xl p-4 flex items-center justify-between relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="text-slate-400 text-xs font-medium uppercase tracking-wide mb-1">In-Transit Parts</p>
                        <h3 className="text-2xl font-display font-bold text-white">{totalPartsInTransit.toLocaleString()} <span className="text-sm font-normal text-slate-400 ml-1">units</span></h3>
                        <div className="flex items-center gap-1 mt-2 text-emerald-400 text-xs">
                            <span className="material-symbols-outlined text-[14px]">trending_up</span>
                            <span>+{inventory.length} SKUs tracked</span>
                        </div>
                    </div>
                    <div className="size-12 bg-primary/20 rounded-lg flex items-center justify-center text-primary relative z-10">
                        <span className="material-symbols-outlined">local_shipping</span>
                    </div>
                    <div className="absolute -right-4 -bottom-4 size-24 bg-primary/10 rounded-full blur-2xl" />
                </div>
                <div className="glass-panel rounded-xl p-4 flex items-center justify-between relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="text-slate-400 text-xs font-medium uppercase tracking-wide mb-1">Stockout Risk Level</p>
                        <h3 className={`text-2xl font-display font-bold ${lowStockParts.length > 3 ? 'text-red-500' : lowStockParts.length > 1 ? 'text-yellow-500' : 'text-emerald-400'}`}>
                            {lowStockParts.length > 3 ? 'High' : lowStockParts.length > 1 ? 'Medium' : 'Low'}
                            <span className="text-sm font-normal text-slate-400 ml-1">Parts at risk: {lowStockParts.length}</span>
                        </h3>
                        <div className="flex items-center gap-1 mt-2 text-red-400 text-xs">
                            <span className="material-symbols-outlined text-[14px]">warning</span>
                            <span>{lowStockParts.length > 0 ? `${lowStockParts[0]?.name} Critical` : 'All healthy'}</span>
                        </div>
                    </div>
                    <div className="size-12 bg-yellow-500/20 rounded-lg flex items-center justify-center text-yellow-500 relative z-10">
                        <span className="material-symbols-outlined">inventory_2</span>
                    </div>
                    <div className="absolute -right-4 -bottom-4 size-24 bg-yellow-500/10 rounded-full blur-2xl" />
                </div>
                <div className="glass-panel rounded-xl p-4 flex items-center justify-between relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="text-slate-400 text-xs font-medium uppercase tracking-wide mb-1">Logistics Cost Efficiency</p>
                        <h3 className="text-2xl font-display font-bold text-white">
                            {logisticsAnalytics ? `${logisticsAnalytics.optimization_pct}%` : '—'}
                            <span className="text-sm font-normal text-slate-400 ml-1">Optimization</span>
                        </h3>
                        <div className="flex items-center gap-1 mt-2 text-emerald-400 text-xs">
                            <span className="material-symbols-outlined text-[14px]">savings</span>
                            <span>{logisticsAnalytics ? `₹${(logisticsAnalytics.savings_inr / 1000).toFixed(1)}k saved this month` : 'Calculating...'}</span>
                        </div>
                    </div>
                    <div className="size-12 bg-emerald-500/20 rounded-lg flex items-center justify-center text-emerald-500 relative z-10">
                        <span className="material-symbols-outlined">price_check</span>
                    </div>
                    <div className="absolute -right-4 -bottom-4 size-24 bg-emerald-500/10 rounded-full blur-2xl" />
                </div>
            </div>

            {/* Main Content Row */}
            <div className="col-span-12 grid grid-cols-12 gap-4 min-h-0 flex-1">
                {/* Left: Predictive Procurement (Span 3) */}
                <aside className="col-span-12 lg:col-span-3 glass-panel rounded-xl flex flex-col overflow-hidden min-h-0">
                    <div className="p-4 border-b border-glass-border flex items-center justify-between bg-slate-900/30">
                        <h3 className="font-display font-semibold text-white flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">psychology</span>
                            Predictive Procurement
                        </h3>
                        <span className="text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20">AI LIVE</span>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {visibleOrders.map((order) => {
                            const isUrgent = order.priority === 'Urgent';
                            const isApproved = approvedOrders.has(order.id);
                            return (
                                <div key={order.id} className={`bg-slate-800/40 border-l-2 border-y border-r border-glass-border p-3 rounded hover:bg-slate-800/60 transition-colors cursor-pointer group
                                    ${isUrgent ? 'border-l-red-500' : 'border-l-yellow-500'}`}>
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-xs font-mono text-slate-400">Order #{order.id}</span>
                                        <span className={`text-xs font-bold flex items-center gap-1 px-1.5 py-0.5 rounded
                                            ${isUrgent ? 'bg-red-500/10 text-red-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
                                            <span className="material-symbols-outlined text-[14px]">{isUrgent ? 'bolt' : 'schedule'}</span> {order.priority}
                                        </span>
                                    </div>
                                    <h4 className="text-sm font-medium text-slate-200 mb-1">{order.title}</h4>
                                    <p className="text-xs text-slate-400 mb-2">Dispatch to <span className="text-white font-semibold">{order.destination}</span></p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <div className="flex-1 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                            <div className={`h-full ${isUrgent ? 'bg-red-500' : 'bg-yellow-500'}`}
                                                style={{ width: `${order.confidence}%` }} />
                                        </div>
                                        <span className={`text-[10px] font-bold ${isUrgent ? 'text-red-500' : 'text-yellow-500'}`}>{order.confidence}% Confidence</span>
                                    </div>
                                    {isUrgent && (
                                        <div className="mt-3 flex gap-2">
                                            {isApproved ? (
                                                <div className="flex-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs py-1.5 rounded text-center font-bold flex items-center justify-center gap-1">
                                                    <span className="material-symbols-outlined text-[14px]">check_circle</span>
                                                    Approved
                                                </div>
                                            ) : (
                                                <>
                                                    <button onClick={() => handleApprove(order.id)} className="flex-1 bg-primary hover:bg-primary/80 text-white text-xs py-1.5 rounded transition-colors cursor-pointer">Approve</button>
                                                    <button onClick={() => handleDismiss(order.id)} className="px-2 border border-glass-border hover:bg-white/5 text-slate-400 rounded transition-colors cursor-pointer">
                                                        <span className="material-symbols-outlined text-[16px]">close</span>
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </aside>

                {/* Center: Logistics Map + Inventory (Span 6) */}
                <section className="col-span-12 lg:col-span-6 flex flex-col gap-4 min-h-0 relative">
                    {/* Logistics Map */}
                    <div className="glass-panel rounded-xl flex-1 relative overflow-hidden group border border-glass-border">
                        <div className="absolute top-4 left-4 z-10 flex flex-col gap-1 pointer-events-none">
                            <h1 className="text-xl font-display font-bold text-white tracking-tight">Live Logistics Map</h1>
                            <p className="text-xs text-slate-300">Tracking <span className="text-primary font-bold">{scheduledAppts.length + events.length} Active Shipments</span> across India</p>
                        </div>

                        {/* Map visualization */}
                        <div className="absolute inset-0 bg-[#0a0c10]">
                            <div className="absolute inset-0 opacity-30"
                                style={{
                                    backgroundImage: 'radial-gradient(circle at 30% 40%, rgba(13,127,242,0.3) 0%, transparent 50%), radial-gradient(circle at 45% 75%, rgba(245,158,11,0.2) 0%, transparent 40%)',
                                }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent opacity-90" />
                        </div>

                        {/* Map markers */}
                        <div className="absolute inset-0 z-0">
                            <div className="absolute top-[45%] left-[30%] group/marker cursor-pointer">
                                <div className="relative flex items-center justify-center">
                                    <div className="size-6 bg-primary/30 rounded-full blur-md absolute animate-pulse" />
                                    <div className="size-3 bg-primary border-2 border-white rounded-full relative z-10" />
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 px-2 py-1 rounded border border-glass-border whitespace-nowrap opacity-0 group-hover/marker:opacity-100 transition-opacity pointer-events-none">
                                        <span className="text-[10px] text-white font-bold">Chakan Mfg Hub</span>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute top-[30%] left-[25%] cursor-pointer">
                                <div className="relative flex items-center justify-center">
                                    <div className="size-8 bg-red-500/20 rounded-full blur-md absolute animate-pulse" />
                                    <div className="size-2 bg-red-500 rounded-full relative z-10" />
                                </div>
                            </div>
                            <div className="absolute top-[75%] left-[45%] cursor-pointer">
                                <div className="relative flex items-center justify-center">
                                    <div className="size-8 bg-yellow-500/20 rounded-full blur-md absolute" />
                                    <div className="size-2 bg-yellow-500 rounded-full relative z-10" />
                                </div>
                            </div>

                            {/* Transit card */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-800/90 backdrop-blur border border-primary/30 rounded-lg p-3 shadow-2xl z-20 flex gap-3 max-w-xs">
                                <div className="size-10 bg-primary/20 rounded flex items-center justify-center shrink-0">
                                    <span className="material-symbols-outlined text-primary">local_shipping</span>
                                </div>
                                <div>
                                    <div className="text-[10px] font-bold text-primary uppercase tracking-wider mb-0.5">In Transit • On Time</div>
                                    <div className="text-sm font-bold text-white">Truck #DL-04-8822</div>
                                    <div className="text-xs text-slate-400 mt-0.5">Carrying engine cooling units → Rajasthan Hub. ETA: 4h 30m</div>
                                </div>
                            </div>
                        </div>

                        {/* Bottom stats */}
                        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-background-dark to-transparent p-4 flex gap-4 z-10">
                            <div className="bg-black/60 backdrop-blur border border-white/10 rounded-lg px-4 py-2 flex-1">
                                <div className="text-[10px] text-slate-400 uppercase">Avg Delivery Time</div>
                                <div className="text-lg font-bold text-white font-display">18h 42m</div>
                            </div>
                            <div className="bg-black/60 backdrop-blur border border-white/10 rounded-lg px-4 py-2 flex-1">
                                <div className="text-[10px] text-slate-400 uppercase">Network Load</div>
                                <div className="text-lg font-bold text-emerald-400 font-display">Optimal</div>
                            </div>
                        </div>
                    </div>

                    {/* Inventory Oracle Table */}
                    <div className="h-48 glass-panel rounded-xl flex flex-col overflow-hidden">
                        <div className="p-3 border-b border-glass-border flex items-center justify-between bg-slate-900/50">
                            <h3 className="font-display font-semibold text-white text-sm flex items-center gap-2">
                                <span className="material-symbols-outlined text-yellow-500 text-[18px]">table_view</span>
                                Inventory Oracle
                            </h3>
                            <div className="flex gap-2">
                                <button className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded hover:bg-white/5 transition-colors cursor-pointer">Export CSV</button>
                                <button className="text-xs text-primary hover:text-white px-2 py-1 rounded bg-primary/10 transition-colors cursor-pointer">Restock All Critical</button>
                            </div>
                        </div>
                        <div className="flex-1 overflow-auto">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-slate-800/80 sticky top-0 z-10 text-xs font-semibold text-slate-400 uppercase">
                                    <tr>
                                        <th className="p-3 border-b border-glass-border">Part Name</th>
                                        <th className="p-3 border-b border-glass-border">SKU</th>
                                        <th className="p-3 border-b border-glass-border">Category</th>
                                        <th className="p-3 border-b border-glass-border text-right">Stock</th>
                                        <th className="p-3 border-b border-glass-border text-center">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm divide-y divide-glass-border">
                                    {inventory.slice(0, 5).map((part) => {
                                        const isCritical = part.stock_level <= part.min_stock * 0.5;
                                        const isLow = part.stock_level <= part.min_stock;
                                        const status = isCritical ? 'CRITICAL' : isLow ? 'LOW' : 'HEALTHY';
                                        const statusColor = isCritical ? 'red' : isLow ? 'yellow' : 'emerald';
                                        return (
                                            <tr key={part.id} className="hover:bg-white/5 transition-colors">
                                                <td className="p-3 text-white font-medium">{part.name}</td>
                                                <td className="p-3 text-slate-400 font-mono text-xs">{part.sku}</td>
                                                <td className="p-3 text-slate-300">{part.category}</td>
                                                <td className={`p-3 text-right font-mono font-bold ${statusColor === 'red' ? 'text-red-500' : statusColor === 'yellow' ? 'text-yellow-500' : 'text-emerald-400'}`}>{part.stock_level}</td>
                                                <td className="p-3 text-center">
                                                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium border
                                                        ${statusColor === 'red' ? 'bg-red-500/20 text-red-500 border-red-500/20' : statusColor === 'yellow' ? 'bg-yellow-500/20 text-yellow-500 border-yellow-500/20' : 'bg-emerald-500/20 text-emerald-400 border-emerald-400/20'}`}>{status}</span>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/* Right: AI Quality Control & CAPA (Span 3) */}
                <aside className="col-span-12 lg:col-span-3 glass-panel rounded-xl flex flex-col overflow-hidden min-h-0">
                    <div className="p-4 border-b border-glass-border flex items-center justify-between bg-red-500/10">
                        <h3 className="font-display font-semibold text-white flex items-center gap-2">
                            <span className="material-symbols-outlined text-red-500">warning</span>
                            AI CAPA Alerts
                        </h3>
                        <span className="text-[10px] font-mono text-red-400 border border-red-500/20 px-2 py-0.5 rounded bg-red-500/10">1 ACTIVE</span>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {/* CRITICAL CAPA REPORT */}
                        <div className="bg-red-950/40 border border-red-500/30 rounded-lg p-3 relative overflow-hidden group hover:border-red-500/60 transition-colors">
                            <div className="absolute top-0 right-0 w-16 h-16 bg-red-500/10 rounded-bl-full -z-10 blur-xl" />
                            <div className="flex justify-between items-start mb-2">
                                <span className="text-[10px] font-bold text-red-400 tracking-wider">CAPA-2026-089</span>
                                <span className="text-[10px] bg-red-500 px-1.5 py-0.5 rounded font-bold text-white shadow-[0_0_8px_rgba(239,68,68,0.8)]">CRITICAL</span>
                            </div>
                            <h4 className="text-sm font-bold text-white mb-1">Premature Brake Pad Wear</h4>
                            <p className="text-xs text-slate-300 mb-3 leading-relaxed">
                                <span className="font-semibold text-red-400">RCA:</span> NLP analysis of 42 mechanic feedback logs this week indicates 80% premature delamination on ceramic part <span className="font-mono text-white bg-white/10 px-1 rounded">#BP-CER-X7</span> below 10,000 km.
                            </p>

                            <div className="bg-black/40 rounded p-2 mb-3 border border-white/5">
                                <div className="text-[10px] text-slate-400 mb-1">Impacted Supplier</div>
                                <div className="text-xs font-bold text-white flex items-center justify-between">
                                    Global Friction <span className="text-red-400 flex items-center"><span className="material-symbols-outlined text-[14px]">trending_up</span> Defect Rate: 4.2%</span>
                                </div>
                            </div>

                            <button
                                onClick={() => setShowVendorHoldModal(true)}
                                className="w-full bg-red-500 hover:bg-red-600 text-white text-xs py-2 rounded font-bold transition-all shadow-[0_0_10px_rgba(239,68,68,0.4)] hover:shadow-[0_0_15px_rgba(239,68,68,0.6)] cursor-pointer">
                                Issue Vendor Hold
                            </button>
                        </div>

                        {/* Normal Supplier */}
                        <div className="bg-slate-800/40 border border-glass-border rounded-lg p-3 hover:bg-slate-800/60 transition-colors">
                            <div className="flex justify-between items-start mb-2">
                                <span className="text-[10px] font-bold text-slate-400 tracking-wider">CAPA-2026-088</span>
                                <span className="text-[10px] bg-yellow-500/20 border border-yellow-500/30 px-1.5 py-0.5 rounded font-bold text-yellow-500">MONITORING</span>
                            </div>
                            <h4 className="text-sm font-bold text-white mb-1">Sensor Calibration Drift</h4>
                            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
                                Minor drift noted on O2 sensors (TechStar Electronics) across 15 vehicles in Northern region.
                            </p>
                            <button
                                onClick={() => setShowAnalysisModal(true)}
                                className="w-full bg-slate-700 hover:bg-slate-600 text-white text-xs py-1.5 rounded transition-colors cursor-pointer border border-glass-border">
                                View Analysis
                            </button>
                        </div>
                    </div>
                </aside>
            </div>

            {/* Vendor Hold Modal */}
            {showVendorHoldModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                    <div className="bg-slate-900 border border-red-500/30 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="bg-red-500/10 p-4 border-b border-red-500/20 flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <ShieldAlert className="text-red-500 w-5 h-5" />
                                <h3 className="text-red-500 font-bold text-lg">Confirm Vendor Hold</h3>
                            </div>
                            <button onClick={() => setShowVendorHoldModal(false)} className="text-slate-400 hover:text-white transition-colors cursor-pointer">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6">
                            <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                                You are about to issue a formal vendor hold for <strong className="text-white">Global Friction</strong> regarding part <code className="bg-slate-800 px-1 rounded text-red-300">#BP-CER-X7</code>.
                            </p>
                            <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700 mb-6">
                                <div className="text-xs text-slate-400 mb-1">Impact</div>
                                <div className="text-sm font-medium text-white">Halts all future procurement and triggers automated recall alert for 42 impacted vehicles.</div>
                            </div>
                            <div className="flex gap-3">
                                <button onClick={() => setShowVendorHoldModal(false)} className="flex-1 px-4 py-2 border border-slate-600 text-slate-300 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer text-sm font-medium">
                                    Cancel
                                </button>
                                <button
                                    onClick={() => {
                                        setShowVendorHoldModal(false);
                                    }}
                                    className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors cursor-pointer shadow-[0_0_15px_rgba(239,68,68,0.5)] font-bold text-sm">
                                    Enforce Hold
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Analysis Modal */}
            {showAnalysisModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                    <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="bg-slate-800/80 p-4 border-b border-slate-700 flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <FileText className="text-primary w-5 h-5" />
                                <h3 className="text-white font-bold text-lg">Root Cause Analysis</h3>
                            </div>
                            <button onClick={() => setShowAnalysisModal(false)} className="text-slate-400 hover:text-white transition-colors cursor-pointer">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6">
                            <div className="flex items-center gap-3 mb-4 border-b border-slate-800 pb-4">
                                <div className="px-2 py-1 bg-yellow-500/20 border border-yellow-500/30 text-yellow-500 text-xs font-bold rounded">CAPA-2026-088</div>
                                <h4 className="text-white font-medium">Sensor Calibration Drift</h4>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <h5 className="text-xs text-slate-400 uppercase tracking-wider mb-1">AI Findings</h5>
                                    <p className="text-sm text-slate-300 leading-relaxed">
                                        Telemetry data from 15 XUV700 units in the Northern region indicates an abnormal voltage drift (+0.42V) in the O2 sensors manufactured by TechStar Electronics.
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                                        <div className="text-xs text-slate-400 mb-1">Affected Vehicles</div>
                                        <div className="text-lg font-bold text-white">15</div>
                                    </div>
                                    <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                                        <div className="text-xs text-slate-400 mb-1">Severity Trend</div>
                                        <div className="text-lg font-bold text-yellow-500 flex items-center gap-1">
                                            <span className="material-symbols-outlined text-[18px]">trending_flat</span>
                                            Stable
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h5 className="text-xs text-slate-400 uppercase tracking-wider mb-1">Recommendation</h5>
                                    <div className="bg-primary/10 border border-primary/20 p-3 rounded-lg text-sm text-primary">
                                        Continue monitoring for 30 days. No immediate recall required. Consider QA check for next batch delivery.
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end">
                                <button onClick={() => setShowAnalysisModal(false)} className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors cursor-pointer text-sm font-medium">
                                    Close Report
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
