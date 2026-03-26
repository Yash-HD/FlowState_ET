import { useEffect, useState } from 'react';
import { fetchInventory } from '../../lib/api';

export default function InventoryPage() {
    const [inventory, setInventory] = useState<any[]>([]);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchInventory().then((d) => setInventory(d.parts || []));
    }, []);

    const filtered = filter === 'all' ? inventory
        : filter === 'low' ? inventory.filter((i) => i.stock_level > 0 && i.stock_level <= i.min_stock)
            : inventory.filter((i) => i.stock_level === 0);

    return (
        <div className="grid grid-cols-12 gap-5 h-full">
            {/* Left Column: AI Forecast (Span 4) */}
            <div className="col-span-12 lg:col-span-4 flex flex-col h-full overflow-hidden glass-panel rounded-xl">
                <div className="p-5 border-b border-glass-border flex justify-between items-center bg-slate-900/30">
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-blue-400 text-2xl">smart_toy</span>
                        <h2 className="text-lg font-bold text-white font-display">Future Equipment Needs</h2>
                    </div>
                    <div className="px-2 py-1 rounded bg-blue-500/10 border border-blue-500/30 text-[10px] font-bold text-blue-400 uppercase tracking-wide">
                        AI Forecast
                    </div>
                </div>

                <div className="p-5 overflow-y-auto flex-1 space-y-5">
                    <div className="text-xs text-slate-400 leading-relaxed mb-4">
                        Based on scheduled service appointments and vehicle telemetry data.
                        <div className="flex items-center gap-2 mt-2">
                            <div className="h-1 flex-1 bg-slate-700 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 w-[94%]" />
                            </div>
                            <span className="text-slate-500 font-mono">Model Accuracy: 94%</span>
                        </div>
                    </div>

                    {[
                        { name: 'Brake Pad Sets (Front)', sku: 'BP-FR-202X', count: 45, reason: '22 Services next week', color: 'yellow' },
                        { name: 'Synth. Oil Filter (5W-30)', sku: 'OF-SYN-530', count: 120, reason: 'Seasonal maintenance spike', color: 'primary', deficit: true },
                        { name: 'Cabin Air Filter (HEPA)', sku: 'CAF-HP-001', count: 30, reason: 'High Pollen Season', color: 'cyan' },
                    ].map((item, idx) => (
                        <div key={idx} className={`bg-slate-800/40 border-l-4 rounded-r-lg p-4 relative group hover:bg-slate-800/60 transition-colors ${item.color === 'yellow' ? 'border-yellow-500' : item.color === 'primary' ? 'border-primary' : 'border-cyan-400'
                            }`}>
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="text-sm font-bold text-white">{item.name}</h3>
                                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">Part #: {item.sku}</p>
                                </div>
                                <div className="text-right">
                                    <span className="text-2xl font-bold text-white font-display">{item.count}</span>
                                    <p className="text-[10px] text-slate-500">Predicted Need</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-slate-300">
                                <span className="material-symbols-outlined text-base text-blue-400">calendar_month</span>
                                <span>{item.reason}</span>
                            </div>
                            {item.deficit && (
                                <div className="relative pt-2 mt-2">
                                    <div className="flex justify-between text-[10px] mb-1">
                                        <span className="text-slate-400">Current Stock: 40</span>
                                        <span className="text-primary font-bold">Deficit: -80</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
                                        <div className="h-full bg-primary w-[33%]" />
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Column: Inventory List (Span 8) */}
            <div className="col-span-12 lg:col-span-8 flex flex-col h-full overflow-hidden glass-panel rounded-xl">
                <div className="p-5 border-b border-glass-border flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-900/30">
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2 font-display">
                            <span className="material-symbols-outlined text-emerald-400">inventory_2</span> Inventory Oracle
                        </h2>
                        <div className="hidden sm:flex bg-slate-800/50 rounded-lg p-1 border border-glass-border">
                            {[
                                { id: 'all', label: 'All Parts' },
                                { id: 'low', label: 'Low Stock' },
                                { id: 'out', label: 'Out of Stock' },
                            ].map((f) => (
                                <button
                                    key={f.id}
                                    onClick={() => setFilter(f.id)}
                                    className={`px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${filter === f.id ? 'text-white bg-slate-700 shadow-sm' : 'text-slate-400 hover:text-white'}`}
                                >{f.label}</button>
                            ))}
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors px-3 py-2">
                            <span className="material-symbols-outlined text-base">download</span> Export
                        </button>
                        <button className="bg-primary hover:bg-primary/80 text-white text-xs font-bold px-4 py-2 rounded-lg flex items-center gap-2 transition-colors cursor-pointer">
                            <span className="material-symbols-outlined text-base">add</span> Add Part
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-12 px-6 py-3 border-b border-glass-border bg-slate-800/20 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    <div className="col-span-4">Part Name & SKU</div>
                    <div className="col-span-2 text-center">Current Stock</div>
                    <div className="col-span-2 text-center">Reorder Level</div>
                    <div className="col-span-2 text-center">Status</div>
                    <div className="col-span-1 text-right">Unit Price</div>
                    <div className="col-span-1 text-right">Category</div>
                </div>

                <div className="flex-1 overflow-y-auto">
                    {filtered.map((item) => {
                        const statusColor = item.stock_level === 0 ? 'slate' : item.stock_level <= item.min_stock ? 'yellow' : item.stock_level <= item.min_stock * 1.5 ? 'orange' : 'emerald';
                        const statusLabel = item.stock_level === 0 ? 'OUT OF STOCK' : item.stock_level <= item.min_stock ? 'LOW STOCK' : 'IN STOCK';
                        return (
                            <div key={item.id} className="grid grid-cols-12 px-6 py-4 border-b border-glass-border items-center hover:bg-slate-800/30 transition-colors group">
                                <div className="col-span-4 flex items-center gap-3">
                                    <div className="size-10 rounded bg-slate-700/50 flex items-center justify-center border border-slate-600/30">
                                        <span className="material-symbols-outlined text-slate-400">settings</span>
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-white">{item.name}</p>
                                        <p className="text-[10px] text-slate-500 font-mono mt-0.5">SKU: {item.sku}</p>
                                    </div>
                                </div>
                                <div className="col-span-2 text-center">
                                    <p className={`text-lg font-bold font-display ${statusColor === 'emerald' ? 'text-emerald-400' : statusColor === 'yellow' ? 'text-yellow-500' : statusColor === 'orange' ? 'text-orange-400' : 'text-slate-400'}`}>{item.stock_level}</p>
                                    <p className="text-[10px] text-slate-500">Units</p>
                                </div>
                                <div className="col-span-2 text-center text-sm text-slate-400">{item.min_stock}</div>
                                <div className="col-span-2 text-center">
                                    <span className={`inline-block px-2 py-1 rounded text-[10px] font-bold tracking-wide
                    ${statusColor === 'emerald' ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' :
                                            statusColor === 'yellow' ? 'bg-yellow-500/10 border border-yellow-500/30 text-yellow-500' :
                                                statusColor === 'orange' ? 'bg-orange-500/10 border border-orange-500/30 text-orange-400' :
                                                    'bg-slate-600/20 border border-slate-600/30 text-slate-400'}
                  `}>{statusLabel}</span>
                                </div>
                                <div className="col-span-1 text-right text-sm text-slate-200 font-mono">₹{item.unit_cost?.toLocaleString()}</div>
                                <div className="col-span-1 text-right text-xs text-slate-500">{item.category}</div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
