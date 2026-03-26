export default function Inventory() {
  return (
    <div className="grid grid-cols-12 gap-6 h-full">
      {/* Left Column: Forecast (Span 4) */}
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
        
        <div className="p-5 overflow-y-auto custom-scrollbar flex-1 space-y-6">
          <div className="text-xs text-slate-400 leading-relaxed mb-4">
            Based on scheduled service appointments and vehicle telemetry data.
            <div className="flex items-center gap-2 mt-2">
              <div className="h-1 flex-1 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-[94%]"></div>
              </div>
              <span className="text-slate-500 font-mono">Model Accuracy: 94%</span>
            </div>
          </div>

          {[
            { name: 'Brake Pad Sets (Front)', sku: 'BP-FR-202X', count: 45, reason: 'Upcoming: 22 Services next week', insight: 'Telemetry indicates 15 fleet vehicles reaching wear threshold within 10 days.', color: 'yellow', icon: 'sensors' },
            { name: 'Synth. Oil Filter (5W-30)', sku: 'OF-SYN-530', count: 120, reason: 'Upcoming: Seasonal Maint. spike', insight: null, color: 'primary', deficit: true },
            { name: 'Cabin Air Filter (HEPA)', sku: 'CAF-HP-001', count: 30, reason: 'Driver: High Pollen Season', insight: 'Demand typically rises 200% in April based on 3y history.', color: 'cyan', icon: 'trending_up' },
          ].map((item, idx) => (
            <div key={idx} className={`bg-slate-800/40 border-l-4 border-${item.color === 'primary' ? 'primary' : item.color === 'cyan' ? 'cyan-400' : 'yellow-500'} rounded-r-lg p-4 relative group hover:bg-slate-800/60 transition-colors`}>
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
              <div className="flex items-center gap-2 mb-3 text-xs text-slate-300">
                <span className={`material-symbols-outlined text-base text-${item.color === 'primary' ? 'blue-400' : item.color === 'cyan' ? 'cyan-400' : 'blue-400'}`}>{item.color === 'cyan' ? 'sunny' : 'calendar_month'}</span>
                <span dangerouslySetInnerHTML={{ __html: item.reason.replace(/(22 Services|Seasonal Maint\.|High Pollen Season)/, '<strong class="text-white">$1</strong>') }}></span>
              </div>
              
              {item.insight && (
                <div className="bg-slate-900/50 rounded p-2 flex gap-2 items-start border border-glass-border">
                  <span className={`material-symbols-outlined text-${item.color === 'cyan' ? 'cyan-400' : 'yellow-500'} text-sm mt-0.5`}>{item.icon}</span>
                  <p className="text-[10px] text-slate-400 leading-snug" dangerouslySetInnerHTML={{ __html: item.insight.replace(/(15 fleet vehicles)/, '<span class="text-yellow-500 font-medium">$1</span>') }}></p>
                </div>
              )}

              {item.deficit && (
                <div className="relative pt-2">
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-slate-400">Current Stock: 40</span>
                    <span className="text-primary font-bold">Deficit: -80</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[33%]"></div>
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
              <span className="material-symbols-outlined text-emerald-400">inventory_2</span>
              Inventory Oracle
            </h2>
            <div className="hidden sm:flex bg-slate-800/50 rounded-lg p-1 border border-glass-border">
              <button className="px-3 py-1 text-xs font-medium text-white bg-slate-700 rounded shadow-sm">All Parts</button>
              <button className="px-3 py-1 text-xs font-medium text-slate-400 hover:text-white transition-colors">Low Stock</button>
              <button className="px-3 py-1 text-xs font-medium text-slate-400 hover:text-white transition-colors">Out of Stock</button>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button className="flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors px-3 py-2">
              <span className="material-symbols-outlined text-base">download</span>
              Export
            </button>
            <button className="bg-primary hover:bg-primary-dark text-white text-xs font-bold px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
              <span className="material-symbols-outlined text-base">add</span>
              Add New Part
            </button>
          </div>
        </div>

        <div className="grid grid-cols-12 px-6 py-3 border-b border-glass-border bg-slate-800/20 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
          <div className="col-span-4">Part Name & SKU</div>
          <div className="col-span-2 text-center">Current Stock</div>
          <div className="col-span-2 text-center">Reorder Level</div>
          <div className="col-span-2 text-center">Status</div>
          <div className="col-span-1 text-right">Unit Price</div>
          <div className="col-span-1 text-right">Action</div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {[
            { name: 'Radiator Assembly Type-C', sku: 'RAD-C-2024', stock: 12, reorder: 20, status: 'LOW STOCK', statusColor: 'red', price: '$145.00', icon: 'settings' },
            { name: 'Control Arm - Front Left', sku: 'SUS-FL-002', stock: 45, reorder: 40, status: 'NEAR LOW', statusColor: 'yellow', price: '$89.50', icon: 'build' },
            { name: 'Headlamp Unit LED Matrix', sku: 'LGT-MTX-V2', stock: 850, reorder: 100, status: 'IN STOCK', statusColor: 'emerald', price: '$320.00', icon: 'lightbulb' },
            { name: 'Spark Plug (Iridium)', sku: 'IGN-SP-IR01', stock: 0, reorder: 200, status: 'OUT OF STOCK', statusColor: 'slate', price: '$12.99', icon: 'directions_car' },
            { name: 'Wiper Fluid Concentrate', sku: 'FLD-WIP-CON', stock: 240, reorder: 50, status: 'IN STOCK', statusColor: 'emerald', price: '$4.50', icon: 'water_drop' },
            { name: 'Brake Disc (Rear)', sku: 'BRK-DS-R22', stock: 18, reorder: 25, status: 'NEAR LOW', statusColor: 'yellow', price: '$78.00', icon: 'handyman' },
          ].map((item, idx) => (
            <div key={idx} className="grid grid-cols-12 px-6 py-4 border-b border-glass-border items-center hover:bg-slate-800/30 transition-colors group">
              <div className="col-span-4 flex items-center gap-3">
                <div className="size-10 rounded bg-slate-700/50 flex items-center justify-center border border-slate-600/30">
                  <span className="material-symbols-outlined text-slate-400">{item.icon}</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{item.name}</p>
                  <p className="text-[10px] text-slate-500 font-mono mt-0.5">SKU: {item.sku}</p>
                </div>
              </div>
              <div className="col-span-2 text-center">
                <p className={`text-lg font-bold font-display ${item.statusColor === 'red' ? 'text-accent-red' : item.statusColor === 'yellow' ? 'text-yellow-500' : item.statusColor === 'emerald' ? 'text-emerald-400' : 'text-slate-400'}`}>{item.stock}</p>
                <p className="text-[10px] text-slate-500">Units</p>
              </div>
              <div className="col-span-2 text-center text-sm text-slate-400">{item.reorder}</div>
              <div className="col-span-2 text-center">
                <span className={`inline-block px-2 py-1 rounded text-[10px] font-bold tracking-wide
                  ${item.statusColor === 'red' ? 'bg-accent-red/10 border border-accent-red/30 text-accent-red' : 
                    item.statusColor === 'yellow' ? 'bg-yellow-500/10 border border-yellow-500/30 text-yellow-500' : 
                    item.statusColor === 'emerald' ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' : 
                    'bg-slate-600/20 border border-slate-600/30 text-slate-400'}
                `}>{item.status}</span>
              </div>
              <div className="col-span-1 text-right text-sm text-slate-200 font-mono">{item.price}</div>
              <div className="col-span-1 text-right">
                <button className="text-slate-500 hover:text-white transition-colors">
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
