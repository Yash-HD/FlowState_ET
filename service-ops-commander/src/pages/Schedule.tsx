export default function Schedule() {
  return (
    <div className="grid grid-cols-12 grid-rows-[auto_1fr] gap-4 h-full min-h-0">
      {/* Top Stats */}
      <section className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-4 h-min">
        <div className="glass-panel rounded-xl p-4 flex items-center justify-between relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wide mb-1">Today's Total Jobs</p>
            <h3 className="text-2xl font-display font-bold text-white">42 <span className="text-sm font-normal text-slate-400 ml-1">Appointments</span></h3>
            <div className="flex items-center gap-1 mt-2 text-cyan-400 text-xs">
              <span className="material-symbols-outlined text-[14px]">calendar_today</span>
              <span>8 Walk-ins / 34 Scheduled</span>
            </div>
          </div>
          <div className="size-12 bg-primary/20 rounded-lg flex items-center justify-center text-primary relative z-10">
            <span className="material-symbols-outlined">directions_car</span>
          </div>
          <div className="absolute -right-4 -bottom-4 size-24 bg-primary/10 rounded-full blur-2xl"></div>
        </div>

        <div className="glass-panel rounded-xl p-4 flex items-center justify-between relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wide mb-1">Technicians Active</p>
            <h3 className="text-2xl font-display font-bold text-emerald-500">18 <span className="text-sm font-normal text-slate-400 ml-1">/ 20</span></h3>
            <div className="flex items-center gap-1 mt-2 text-slate-400 text-xs">
              <span className="material-symbols-outlined text-[14px]">engineering</span>
              <span>2 on leave</span>
            </div>
          </div>
          <div className="size-12 bg-emerald-500/20 rounded-lg flex items-center justify-center text-emerald-500 relative z-10">
            <span className="material-symbols-outlined">person_check</span>
          </div>
          <div className="absolute -right-4 -bottom-4 size-24 bg-emerald-500/10 rounded-full blur-2xl"></div>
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
          <div className="absolute -right-4 -bottom-4 size-24 bg-yellow-500/10 rounded-full blur-2xl"></div>
        </div>
      </section>

      {/* Main Content */}
      <div className="col-span-12 flex gap-4 min-h-0 overflow-hidden h-full">
        {/* VIRA Urgent Queue */}
        <aside className="w-80 glass-panel rounded-xl flex flex-col shrink-0">
          <div className="p-4 border-b border-glass-border flex items-center justify-between bg-surface-dark/30">
            <h3 className="font-display font-semibold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">smart_toy</span>
              VIRA Urgent Queue
            </h3>
            <span className="text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20">4 NEW</span>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar">
            <p className="text-xs text-slate-500 px-1">Drag and drop to schedule</p>
            
            {[
              { vehicle: 'Mahindra XUV700', issue: 'Engine Overheating', est: '3h 30m', tag: 'Critical', tagColor: 'red', vip: true },
              { vehicle: 'Hero Splendor+', issue: 'Brake Failure', est: '1h 15m', tag: 'High', tagColor: 'yellow', walkin: true },
              { vehicle: 'Mahindra Thar', issue: 'Regular Service (10k)', est: '2h 00m', tag: 'Normal', tagColor: 'primary' },
              { vehicle: 'Hero Glamour', issue: 'Fuel Pump Issue', est: '45m', tag: 'Recall', tagColor: 'red' },
            ].map((item, idx) => (
              <div key={idx} className="bg-surface-dark/40 border border-glass-border p-3 rounded-lg hover:bg-surface-dark/60 transition-colors cursor-move group relative overflow-hidden">
                <div className={`absolute top-0 left-0 w-1 h-full ${item.tagColor === 'red' ? 'bg-accent-red' : item.tagColor === 'yellow' ? 'bg-yellow-500' : 'bg-primary'}`}></div>
                <div className="flex justify-between items-start mb-2 pl-2">
                  <span className="text-xs font-bold text-white bg-white/10 px-1.5 py-0.5 rounded">{item.vehicle}</span>
                  <span className={`text-[10px] font-bold uppercase border px-1 rounded
                    ${item.tagColor === 'red' ? 'text-accent-red border-accent-red/30' : 
                      item.tagColor === 'yellow' ? 'text-yellow-500 border-yellow-500/30' : 
                      'text-primary border-primary/30'}
                  `}>{item.tag}</span>
                </div>
                <h4 className="text-sm font-medium text-slate-200 mb-1 pl-2">{item.issue}</h4>
                <div className="flex items-center gap-2 mt-2 pl-2 text-xs text-slate-400">
                  <span className="material-symbols-outlined text-[14px]">timer</span>
                  <span>Est: {item.est}</span>
                </div>
                <div className="mt-2 pl-2 flex gap-2">
                  {item.vip && <div className="text-[10px] text-primary bg-primary/10 px-1.5 py-0.5 rounded">Client VIP</div>}
                  {item.walkin && <div className="text-[10px] text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded">Walk-in</div>}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Schedule Grid */}
        <section className="flex-1 glass-panel rounded-xl flex flex-col relative overflow-hidden border border-glass-border">
          <div className="h-14 border-b border-glass-border flex items-center justify-between px-4 bg-surface-dark/50 shrink-0">
            <div className="flex items-center gap-4">
              <div className="flex items-center bg-surface-dark border border-glass-border rounded-md p-1">
                <button className="p-1 hover:bg-white/10 rounded"><span className="material-symbols-outlined text-slate-400">chevron_left</span></button>
                <span className="text-sm font-medium text-white px-2">Today, Oct 24</span>
                <button className="p-1 hover:bg-white/10 rounded"><span className="material-symbols-outlined text-slate-400">chevron_right</span></button>
              </div>
              <div className="flex bg-surface-dark border border-glass-border rounded-md p-0.5">
                <button className="px-3 py-1 text-xs font-medium text-white bg-primary rounded shadow-sm">Day</button>
                <button className="px-3 py-1 text-xs font-medium text-slate-400 hover:text-white transition-colors">Week</button>
                <button className="px-3 py-1 text-xs font-medium text-slate-400 hover:text-white transition-colors">Month</button>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="size-2 rounded-full bg-accent-red"></span> Mahindra
                <span className="size-2 rounded-full bg-red-600"></span> Hero
              </div>
              <div className="h-4 w-px bg-glass-border mx-1"></div>
              <button className="flex items-center gap-1.5 bg-primary hover:bg-primary-dark text-white text-xs font-medium px-3 py-1.5 rounded transition-colors">
                <span className="material-symbols-outlined text-[16px]">add</span>
                New Appointment
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto relative flex flex-col custom-scrollbar">
            {/* Header Row */}
            <div className="flex border-b border-glass-border sticky top-0 bg-[#14181f] z-20">
              <div className="w-32 shrink-0 border-r border-glass-border p-3 text-xs font-medium text-slate-400 bg-[#14181f] z-30 sticky left-0">Technician</div>
              <div className="flex-1 flex min-w-[1000px]">
                {[8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18].map(hour => (
                  <div key={hour} className="flex-1 border-r border-glass-border/30 p-2 text-xs text-slate-500 text-center">
                    {hour < 10 ? `0${hour}:00` : `${hour}:00`}
                  </div>
                ))}
              </div>
            </div>

            {/* Current Time Line */}
            <div className="absolute top-0 bottom-0 left-[42%] w-px bg-accent-red z-10 pointer-events-none shadow-[0_0_8px_rgba(239,68,68,0.6)]">
              <div className="absolute top-9 -translate-x-1/2 bg-accent-red text-white text-[10px] font-bold px-1 rounded-sm">11:30</div>
            </div>

            {/* Technician Rows */}
            <div className="relative min-w-[1000px]">
              {[
                { id: 'RK', name: 'Ramesh K.', role: 'Master Tech', color: 'blue', jobs: [
                  { name: 'Scorpio N', task: 'Oil Change & Filter', time: '1h 30m', start: 5, width: 15, brand: 'mahindra' },
                  { name: 'Xpulse 200', task: 'Clutch Assembly', time: '2h 45m', start: 25, width: 25, brand: 'hero' }
                ]},
                { id: 'AJ', name: 'Amit J.', role: 'Senior Tech', color: 'purple', jobs: [
                  { name: 'XUV 300', task: 'Sensor Diagnostics', time: '3h 15m', start: 35, width: 30, brand: 'mahindra', urgent: true, ai: true }
                ]},
                { id: 'VS', name: 'Vijay S.', role: 'Electrical', color: 'green', jobs: [
                  { name: 'Pleasure+', task: 'Battery Check', time: '1h', start: 10, width: 10, brand: 'hero' },
                  { name: 'Bolero', task: 'Wiring Harness', time: '2h', start: 55, width: 20, brand: 'mahindra', ai: true }
                ]},
                { id: 'DK', name: 'Deepak K.', role: 'Junior Tech', color: 'orange', jobs: [
                  { name: 'Passion Pro', task: 'Engine Tuning', time: '2h 30m', start: 65, width: 25, brand: 'hero' }
                ], available: true, availablePos: 30 },
                { id: 'SR', name: 'Suresh R.', role: 'Tyre/Susp', color: 'teal', jobs: [
                  { name: 'Thar 4x4', task: 'Alignment', time: '1h 45m', start: 0, width: 18, brand: 'mahindra' },
                  { name: 'Blocked', task: 'Lunch Break', time: '', start: 20, width: 15, brand: 'mahindra', blocked: true }
                ]},
              ].map((tech, idx) => (
                <div key={tech.id} className="flex border-b border-glass-border h-20 group hover:bg-white/[0.02]">
                  <div className="w-32 shrink-0 border-r border-glass-border p-3 sticky left-0 bg-[#14181f] group-hover:bg-[#1a1f26] z-10 flex flex-col justify-center">
                    <div className="flex items-center gap-2">
                      <div className={`size-8 rounded-full bg-${tech.color}-500/20 text-${tech.color}-400 flex items-center justify-center text-xs font-bold border border-${tech.color}-500/30`}>{tech.id}</div>
                      <div>
                        <p className="text-xs font-medium text-white">{tech.name}</p>
                        <p className="text-[10px] text-slate-500">{tech.role}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 relative">
                    {/* Available Slot Indicator */}
                    {tech.available && (
                      <>
                        <div className="absolute inset-y-0 left-[20%] right-[60%] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImgridIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxwYXRoIGQ9Ik0wIDQwTDQwIDBIMjBMMCAyME00MCA0MEwwIDQwIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30 pointer-events-none"></div>
                        <div className="absolute top-1/2 left-[30%] -translate-y-1/2 -translate-x-1/2 text-[10px] text-slate-600 font-medium bg-black/40 px-2 py-1 rounded border border-white/5">Available Slot</div>
                      </>
                    )}

                    {tech.jobs.map((job, jIdx) => (
                      <div 
                        key={jIdx}
                        className={`absolute top-2 bottom-2 rounded-r-md p-2 cursor-pointer transition-colors shadow-sm
                          ${job.blocked ? 'bg-slate-800/50 border-l-4 border-slate-600 opacity-50 border-dashed' : 
                            job.brand === 'mahindra' ? 'bg-accent-red/20 border-l-4 border-accent-red hover:bg-accent-red/30' : 
                            'bg-red-600/20 border-l-4 border-red-600 hover:bg-red-600/30'}
                          ${job.urgent ? 'ring-1 ring-white/10' : ''}
                        `}
                        style={{ left: `${job.start}%`, width: `${job.width}%` }}
                      >
                        <div className="flex justify-between">
                          <span className={`text-[10px] font-bold uppercase ${job.blocked ? 'text-slate-400' : job.brand === 'mahindra' ? 'text-accent-red' : 'text-red-600'}`}>{job.name}</span>
                          {job.urgent && <span className="text-[10px] bg-yellow-500 text-black px-1 rounded font-bold">URGENT</span>}
                          {job.brand === 'hero' && !job.blocked && <span className="material-symbols-outlined text-[12px] text-red-600">build</span>}
                        </div>
                        <div className={`text-xs font-medium truncate ${job.blocked ? 'text-slate-400' : 'text-white'}`}>{job.task}</div>
                        {!job.blocked && (
                          <div className="mt-1 flex items-center gap-1 text-[10px] text-slate-300">
                            {job.ai ? <span className="material-symbols-outlined text-[10px] text-primary">auto_awesome</span> : <span className="material-symbols-outlined text-[10px]">schedule</span>}
                            {job.ai ? 'AI Est: ' : ''}{job.time}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
