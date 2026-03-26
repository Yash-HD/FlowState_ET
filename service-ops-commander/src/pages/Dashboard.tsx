export default function Dashboard() {
  return (
    <div className="grid grid-cols-12 gap-6 h-full">
      {/* Left Column: Metrics & Timeline (Span 9) */}
      <div className="col-span-12 lg:col-span-9 flex flex-col gap-6 h-full overflow-hidden">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 shrink-0">
          {/* Card 1 */}
          <div className="glass-panel rounded-xl p-5 relative overflow-hidden group hover:bg-slate-800/40 transition-all">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Today's Appointments</p>
                <h3 className="text-3xl font-bold text-white mt-1 font-display">42 <span className="text-lg text-slate-500 font-normal">/ 50 Cap</span></h3>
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
            <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-transparent w-[84%]"></div>
          </div>

          {/* Card 2 */}
          <div className="glass-panel rounded-xl p-5 relative overflow-hidden group hover:bg-slate-800/40 transition-all">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Parts Availability</p>
                <h3 className="text-3xl font-bold text-white mt-1 font-display">98%</h3>
              </div>
              <div className="size-10 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                <span className="material-symbols-outlined">inventory_2</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">Inventory Oracle Status:</span>
              <span className="text-emerald-400 font-medium flex items-center gap-1">
                <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Active
              </span>
            </div>
            <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-emerald-500 to-transparent w-[98%]"></div>
          </div>

          {/* Card 3 */}
          <div className="glass-panel rounded-xl p-5 relative overflow-hidden group hover:bg-slate-800/40 transition-all">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Tech Utilization</p>
                <h3 className="text-3xl font-bold text-white mt-1 font-display">85%</h3>
              </div>
              <div className="size-10 rounded-lg bg-orange-500/20 flex items-center justify-center text-orange-400">
                <span className="material-symbols-outlined">engineering</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-orange-400 font-medium">-5%</span>
              <span className="text-slate-400">Idle time vs. yesterday</span>
            </div>
            <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-orange-500 to-transparent w-[85%]"></div>
          </div>
        </div>

        {/* Live Bay Operations */}
        <div className="glass-panel rounded-xl flex-1 flex flex-col overflow-hidden min-h-0">
          <div className="p-5 border-b border-glass-border flex justify-between items-center bg-slate-900/30">
            <h2 className="text-lg font-bold text-white flex items-center gap-2 font-display">
              <span className="material-symbols-outlined text-primary">view_timeline</span>
              Live Bay Operations
            </h2>
            <div className="flex gap-2">
              <div className="flex items-center gap-2 px-3 py-1 rounded bg-slate-800/50 border border-glass-border">
                <span className="size-2 rounded-full bg-emerald-500"></span>
                <span className="text-xs text-slate-300">Active</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 rounded bg-slate-800/50 border border-glass-border">
                <span className="size-2 rounded-full bg-primary animate-pulse"></span>
                <span className="text-xs text-slate-300">Incoming (VIRA)</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 rounded bg-slate-800/50 border border-glass-border">
                <span className="size-2 rounded-full bg-accent-red"></span>
                <span className="text-xs text-slate-300">Delayed</span>
              </div>
            </div>
          </div>
          
          {/* Timeline Body */}
          <div className="flex-1 overflow-auto relative custom-scrollbar p-4">
            {/* Time Headers */}
            <div className="flex ml-36 mb-4 sticky top-0 bg-[#181b21] z-10 py-2 border-b border-glass-border">
              {['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM'].map(time => (
                <div key={time} className="flex-1 text-xs text-slate-500 text-center border-l border-slate-800">{time}</div>
              ))}
            </div>

            {/* Rows */}
            {[
              { bay: 'Bay 01', type: 'Lift', tech: 'Rahul M.', vehicle: 'Mahindra XUV700', status: 'In Progress', color: 'emerald', start: 5, width: 35, icon: 'directions_car' },
              { bay: 'Bay 02', type: 'Pit', tech: 'Amit K.', vehicle: 'Hero Splendor+', status: 'Oil Change', color: 'emerald', start: 0, width: 15, icon: 'two_wheeler' },
              { bay: 'Bay 03', type: 'Lift', tech: 'Sarah J.', vehicle: 'Thar 4x4 (2023)', status: 'Brake Pad Delay • Waiting Parts', color: 'red', start: 15, width: 40, icon: 'warning' },
              { bay: 'Bay 04', type: 'Wash', tech: 'Auto-Assign', vehicle: 'Scorpio-N', status: 'Incoming VIRA Booking', color: 'primary', start: 35, width: 25, icon: 'schedule', dashed: true },
              { bay: 'Bay 05', type: 'Elec', tech: 'Vikram S.', vehicle: 'XUV400 EV', status: 'Battery Diagnostics • Critical', color: 'emerald', start: 10, width: 60, icon: 'electric_bolt' },
            ].map((row, idx) => (
              <div key={row.bay} className="flex items-center mb-6 group relative">
                <div className="w-36 shrink-0 pr-4">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-white">{row.bay}</span>
                    <span className="text-[10px] px-1.5 py-0.5 bg-slate-700/50 rounded text-slate-300 uppercase">{row.type}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Tech: {row.tech}</p>
                </div>
                <div className="flex-1 h-12 bg-slate-800/30 rounded-lg relative border border-slate-700/30">
                  <div 
                    className={`absolute top-1 bottom-1 rounded flex items-center px-3 cursor-pointer transition-colors
                      ${row.color === 'emerald' ? 'bg-emerald-500/20 border border-emerald-500/50 hover:bg-emerald-500/30' : ''}
                      ${row.color === 'primary' ? 'bg-primary/20 border border-primary/50 hover:bg-primary/30' : ''}
                      ${row.color === 'red' ? 'bg-accent-red/20 border border-accent-red/50 hover:bg-accent-red/30 border-l-4' : ''}
                      ${row.dashed ? 'border-dashed border-2 opacity-70' : ''}
                    `}
                    style={{ left: `${row.start}%`, width: `${row.width}%` }}
                  >
                    <span className={`material-symbols-outlined text-base mr-2 
                      ${row.color === 'emerald' ? 'text-emerald-400' : ''}
                      ${row.color === 'primary' ? 'text-primary' : ''}
                      ${row.color === 'red' ? 'text-accent-red' : ''}
                    `}>{row.icon}</span>
                    <div className="overflow-hidden">
                      <p className="text-xs font-bold text-white truncate">{row.vehicle}</p>
                      <p className={`text-[10px] truncate
                        ${row.color === 'emerald' ? 'text-emerald-300' : ''}
                        ${row.color === 'primary' ? 'text-primary' : ''}
                        ${row.color === 'red' ? 'text-red-300' : ''}
                      `}>{row.status}</p>
                    </div>
                  </div>
                  
                  {/* Extra item for Bay 02 */}
                  {row.bay === 'Bay 02' && (
                    <div className="absolute left-[20%] w-[25%] top-1 bottom-1 bg-primary/20 border border-primary/50 rounded flex items-center px-3 hover:bg-primary/30 cursor-pointer transition-colors">
                      <span className="material-symbols-outlined text-primary text-base mr-2">two_wheeler</span>
                      <div className="overflow-hidden">
                        <p className="text-xs font-bold text-white truncate">Hero Xpulse 200</p>
                        <p className="text-[10px] text-primary truncate">VIRA Booking • 10:30 AM</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {/* Current Time Marker */}
            <div className="absolute top-0 bottom-0 left-[28%] w-px bg-accent-red z-20 pointer-events-none">
              <div className="absolute -top-1 -translate-x-1/2 bg-accent-red text-white text-[10px] font-bold px-1 rounded">Current</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Sidebar (Span 3) */}
      <div className="col-span-12 lg:col-span-3 flex flex-col gap-6 h-full overflow-hidden">
        {/* Inventory Oracle Panel */}
        <div className="glass-panel rounded-xl flex flex-col h-1/2 overflow-hidden">
          <div className="p-4 border-b border-glass-border bg-slate-900/30 flex justify-between items-center">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 font-display">
              <span className="material-symbols-outlined text-primary text-lg">psychology</span>
              Inventory Oracle
            </h3>
            <button className="text-xs text-primary hover:text-white">View All</button>
          </div>
          <div className="p-4 space-y-3 overflow-y-auto custom-scrollbar">
            <div className="p-3 bg-slate-800/50 rounded-lg border-l-2 border-accent-red hover:bg-slate-700/50 transition-colors cursor-pointer">
              <div className="flex justify-between items-start">
                <p className="text-xs font-bold text-white">Brake Pads (XUV700)</p>
                <span className="text-[10px] bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded">Critical</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">Stock Low (2 sets left). 3 jobs scheduled today.</p>
              <div className="mt-2 flex items-center gap-1 text-[10px] text-slate-500">
                <span className="material-symbols-outlined text-xs">local_shipping</span>
                <span>In Transit - ETA 2:00 PM</span>
              </div>
            </div>

            <div className="p-3 bg-slate-800/50 rounded-lg border-l-2 border-primary hover:bg-slate-700/50 transition-colors cursor-pointer">
              <div className="flex justify-between items-start">
                <p className="text-xs font-bold text-white">Oil Filter (Splendor+)</p>
                <span className="text-[10px] bg-primary/20 text-primary px-1.5 py-0.5 rounded">Allocated</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">Reserved for Job Card #8821. Tech: Amit K.</p>
            </div>

            <div className="p-3 bg-slate-800/50 rounded-lg border-l-2 border-emerald-500 hover:bg-slate-700/50 transition-colors cursor-pointer">
              <div className="flex justify-between items-start">
                <p className="text-xs font-bold text-white">EV Battery Coolant</p>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded">Auto-Reordered</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">Threshold reached. PO #9910 generated automatically.</p>
            </div>
          </div>
        </div>

        {/* Agent Activity Log */}
        <div className="glass-panel rounded-xl flex-1 flex flex-col overflow-hidden min-h-0">
          <div className="p-4 border-b border-glass-border bg-slate-900/30">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 font-display">
              <span className="material-symbols-outlined text-primary text-lg">smart_toy</span>
              Agent Activity
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {[
              { agent: 'NEXUS AI', action: 'Confirmed booking for RJ-14-5522 via WhatsApp.', time: '10:42 AM', icon: 'auto_awesome', color: 'primary' },
              { agent: 'Concierge Scheduler', action: 'Optimized Bay 4 schedule. Moved wash to 11:30 AM to reduce gap.', time: '10:30 AM', icon: 'calendar_clock', color: 'indigo' },
              { agent: 'System Alert', action: 'Detected delay in Bay 3 (Thar 4x4). Parts unavailable.', time: '09:55 AM', icon: 'warning', color: 'orange' },
              { agent: 'NEXUS AI', action: 'Sent service reminder to 15 owners (Hero Splendor segment).', time: '09:00 AM', icon: 'auto_awesome', color: 'primary', last: true },
            ].map((log, idx) => (
              <div key={idx} className="flex gap-3 relative">
                {!log.last && <div className="absolute left-[9px] top-6 bottom-[-20px] w-px bg-slate-800"></div>}
                <div className={`size-5 rounded-full bg-${log.color}-500/20 flex items-center justify-center shrink-0 border border-${log.color}-500/40 z-10`}>
                  <span className={`material-symbols-outlined text-[10px] text-${log.color}-400`}>{log.icon}</span>
                </div>
                <div>
                  <p className={`text-xs font-bold text-${log.color}-400 mb-0.5`}>{log.agent}</p>
                  <p className="text-xs text-slate-300" dangerouslySetInnerHTML={{ __html: log.action.replace(/(RJ-14-5522)/, '<span class="text-white font-medium">$1</span>') }}></p>
                  <p className="text-[10px] text-slate-500 mt-1">{log.time}</p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Quick Action */}
          <div className="p-4 border-t border-glass-border bg-slate-900/30">
            <div className="flex items-center gap-2">
              <input 
                type="text" 
                placeholder="Ask NEXUS..." 
                className="flex-1 bg-slate-800/50 border-none rounded text-xs text-white placeholder-slate-500 focus:ring-1 focus:ring-primary h-8 focus:outline-none px-3"
              />
              <button className="bg-primary hover:bg-primary-dark text-white rounded p-1.5 transition-colors">
                <span className="material-symbols-outlined text-sm">send</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
