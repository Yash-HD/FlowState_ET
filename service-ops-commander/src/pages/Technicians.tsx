export default function Technicians() {
  return (
    <div className="grid grid-cols-12 gap-6 h-full">
      {/* Left Column: Job Queue (Span 3) */}
      <div className="col-span-12 lg:col-span-3 flex flex-col h-full overflow-hidden glass-panel rounded-xl">
        <div className="p-4 border-b border-glass-border bg-slate-900/30 flex justify-between items-center shrink-0">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 font-display">
            <span className="material-symbols-outlined text-orange-400 text-lg">assignment_late</span>
            Job Queue
          </h3>
          <span className="text-[10px] bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded font-bold uppercase animate-pulse">Live</span>
        </div>
        
        <div className="p-4 space-y-3 overflow-y-auto custom-scrollbar flex-1">
          {[
            { id: 'JOB-2291', title: 'Engine Overheat Diag.', vehicle: 'XUV700 - KA05-9988', tag: 'Urgent', tagColor: 'red', est: '3h' },
            { id: 'JOB-2293', title: 'Periodic Maintenance', vehicle: 'Scorpio N - MH12-4455', tag: 'Standard', tagColor: 'yellow', est: '1.5h' },
            { id: 'JOB-2294', title: 'Wiper Motor Check', vehicle: 'Thar - DL01-2211', tag: 'Low', tagColor: 'primary', est: '30m' },
            { id: 'JOB-2298', title: 'Headlight Alignment', vehicle: 'Hero Xpulse - KA01-7722', tag: 'Standard', tagColor: 'yellow', est: '45m' },
          ].map((job, idx) => (
            <div key={idx} className={`p-4 bg-slate-800/40 rounded-lg border-l-4 border-${job.tagColor === 'red' ? 'accent-red' : job.tagColor === 'yellow' ? 'yellow-500' : 'primary'} hover:bg-slate-700/40 transition-colors group relative`}>
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs text-slate-400">#{job.id}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase flex items-center gap-1
                  ${job.tagColor === 'red' ? 'bg-accent-red/20 text-accent-red' : job.tagColor === 'yellow' ? 'bg-yellow-500/20 text-yellow-500' : 'bg-primary/20 text-primary'}
                `}>
                  <span className="material-symbols-outlined text-[10px]">{job.tagColor === 'red' ? 'priority_high' : job.tagColor === 'yellow' ? 'schedule' : 'low_priority'}</span> {job.tag}
                </span>
              </div>
              <h4 className="text-sm font-bold text-white mb-1">{job.title}</h4>
              <p className="text-xs text-slate-300 mb-3">Vehicle: <span className="text-white font-medium">{job.vehicle}</span></p>
              <div className="flex items-center justify-between mt-3">
                <span className="text-[10px] bg-slate-700/50 px-2 py-1 rounded text-slate-400">Est: {job.est}</span>
                <button className="text-xs bg-primary/10 hover:bg-primary text-primary hover:text-white px-3 py-1.5 rounded transition-all font-medium">
                  Assign
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content: Tech Board & Completed Jobs (Span 9) */}
      <div className="col-span-12 lg:col-span-9 flex flex-col gap-6 h-full overflow-hidden">
        {/* Technician Status Board */}
        <div className="glass-panel rounded-xl flex flex-col overflow-hidden h-3/5">
          <div className="p-4 border-b border-glass-border bg-slate-900/30 flex justify-between items-center shrink-0">
            <h2 className="text-lg font-bold text-white flex items-center gap-2 font-display">
              <span className="material-symbols-outlined text-primary">grid_view</span>
              Technician Status Board
            </h2>
            <div className="flex items-center gap-4 text-xs font-medium">
              <div className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-accent-red animate-pulse"></span> Busy</div>
              <div className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-emerald-500"></span> Available</div>
              <div className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-orange-500"></span> Break</div>
              <button className="ml-2 p-1 hover:bg-slate-700/50 rounded text-slate-400"><span className="material-symbols-outlined text-lg">filter_list</span></button>
            </div>
          </div>

          <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto custom-scrollbar">
            {[
              { id: 'SR', name: 'Tech Santosh', role: 'Senior Technician', status: 'Busy', color: 'red', time: '00:45:12', job: { vehicle: 'Mahindra XUV700', plate: 'MH01-1234', task: 'Brake Pad Replacement' }, jobsToday: 6 },
              { id: 'RK', name: 'Tech Rahul', role: 'Electrical Specialist', status: 'Busy', color: 'red', time: '01:12:05', job: { vehicle: 'Scorpio Classic', plate: 'MH14-5566', task: 'Wiring Harness Check' }, jobsToday: 5 },
              { id: 'AJ', name: 'Tech Amit', role: 'General Mechanic', status: 'Available', color: 'emerald', time: null, job: null, jobsToday: 4 },
              { id: 'VS', name: 'Tech Vikram', role: 'Suspension Expert', status: 'Break', color: 'orange', time: '00:15:00', job: null, jobsToday: 4 },
              { id: 'MD', name: 'Tech Manoj', role: 'Junior Mechanic', status: 'Busy', color: 'red', time: '02:30:00', job: { vehicle: 'Bolero Neo', plate: 'KA03-7788', task: 'Clutch Overhaul' }, jobsToday: 3 },
              { id: 'DP', name: 'Tech Deepak', role: 'AC Technician', status: 'Available', color: 'emerald', time: null, job: null, jobsToday: 4 },
            ].map((tech, idx) => (
              <div key={idx} className={`bg-slate-800/30 rounded-lg p-4 border border-glass-border relative overflow-hidden group hover:border-${tech.color === 'red' ? 'accent-red' : tech.color === 'emerald' ? 'emerald-500' : 'orange-500'}/30 transition-all`}>
                <div className={`absolute top-0 left-0 w-1 h-full bg-${tech.color === 'red' ? 'accent-red' : tech.color === 'emerald' ? 'emerald-500' : 'orange-500'}`}></div>
                <div className="flex justify-between items-start mb-4 pl-2">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-slate-300 relative">
                      {tech.id}
                      <span className={`absolute bottom-0 right-0 size-3 border-2 border-slate-800 bg-${tech.color === 'red' ? 'accent-red' : tech.color === 'emerald' ? 'emerald-500' : 'orange-500'} rounded-full`}></span>
                    </div>
                    <div>
                      <h3 className="font-bold text-white leading-none">{tech.name}</h3>
                      <p className="text-xs text-slate-400 mt-1">{tech.role}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    {tech.status === 'Available' ? (
                      <span className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-2 py-1 rounded text-[10px] font-bold tracking-widest uppercase">Available</span>
                    ) : (
                      <>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-0.5">{tech.status === 'Break' ? 'Break Ends In' : 'Time to Free'}</p>
                        <p className="text-xl font-mono text-white tracking-widest">{tech.time}</p>
                      </>
                    )}
                  </div>
                </div>

                <div className="pl-2 mb-4">
                  {tech.status === 'Busy' && tech.job ? (
                    <div className="bg-slate-900/50 rounded p-3 border border-slate-700/50 flex justify-between items-center">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="material-symbols-outlined text-sm text-slate-400">directions_car</span>
                          <span className="text-xs font-bold text-white">{tech.job.vehicle}</span>
                          <span className="text-[10px] bg-slate-700 px-1.5 rounded text-slate-400">{tech.job.plate}</span>
                        </div>
                        <p className="text-xs text-primary flex items-center gap-1">
                          <span className="size-1.5 bg-primary rounded-full"></span> {tech.job.task}
                        </p>
                      </div>
                    </div>
                  ) : tech.status === 'Available' ? (
                    <div className="bg-slate-900/20 rounded p-6 border border-dashed border-slate-700 flex flex-col justify-center items-center h-[74px]">
                      <span className="material-symbols-outlined text-emerald-500/50 mb-1">check_circle</span>
                      <p className="text-xs text-slate-500">Ready for assignment</p>
                    </div>
                  ) : (
                    <div className="bg-slate-900/20 rounded p-6 border border-dashed border-slate-700 flex flex-col justify-center items-center h-[74px]">
                      <span className="material-symbols-outlined text-orange-500/50 mb-1">coffee</span>
                      <p className="text-xs text-slate-500">Lunch Break</p>
                    </div>
                  )}
                </div>

                <div className="flex items-end justify-between pl-2 mt-auto">
                  <div className="w-24">
                    <p className="text-[10px] text-slate-500 mb-1">Jobs Today</p>
                    <div className="h-5 flex items-end gap-0.5">
                       {/* Simple bar chart visualization */}
                       {Array.from({ length: 5 }).map((_, i) => (
                         <div key={i} className={`w-1/5 bg-${tech.color === 'red' ? 'accent-red' : tech.color === 'emerald' ? 'emerald-500' : 'orange-500'}/50 rounded-t-sm`} style={{ height: `${Math.random() * 100}%` }}></div>
                       ))}
                    </div>
                  </div>
                  {tech.status === 'Available' ? (
                    <button className="bg-primary hover:bg-primary-dark text-white text-xs px-3 py-1.5 rounded shadow-lg shadow-primary/20 transition-all">Assign Job</button>
                  ) : (
                    <button className="text-xs text-slate-400 hover:text-white underline decoration-slate-600 hover:decoration-white underline-offset-4">View Details</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Completed Jobs Today */}
        <div className="glass-panel rounded-xl flex-1 flex flex-col overflow-hidden min-h-0">
          <div className="p-4 border-b border-glass-border bg-slate-900/30 flex justify-between items-center shrink-0">
            <h2 className="text-lg font-bold text-white flex items-center gap-2 font-display">
              <span className="material-symbols-outlined text-emerald-400">history</span>
              Completed Jobs Today
            </h2>
            <button className="text-xs text-slate-400 hover:text-white flex items-center gap-1 border border-glass-border rounded px-2 py-1 hover:bg-slate-700/50">
              <span className="material-symbols-outlined text-sm">download</span> Export Report
            </button>
          </div>
          <div className="overflow-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-800/50 sticky top-0 z-10">
                <tr>
                  <th className="p-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Technician</th>
                  <th className="p-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Vehicle</th>
                  <th className="p-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Service Type</th>
                  <th className="p-4 text-xs font-medium text-slate-400 uppercase tracking-wider text-right">Time Taken</th>
                  <th className="p-4 text-xs font-medium text-slate-400 uppercase tracking-wider text-center">Efficiency</th>
                  <th className="p-4 text-xs font-medium text-slate-400 uppercase tracking-wider text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-glass-border">
                {[
                  { tech: 'Tech Santosh', vehicle: 'XUV300 - MH12-9988', service: 'General Service (20k)', time: '01:45:00', eff: '110%', effColor: 'emerald', icon: 'trending_up' },
                  { tech: 'Tech Rahul', vehicle: 'Thar 4x4 - DL01-7722', service: 'Fog Lamp Install', time: '00:45:00', eff: '98%', effColor: 'orange', icon: 'remove' },
                  { tech: 'Tech Deepak', vehicle: 'Splendor+ - RJ45-2231', service: 'Oil Change & Filter', time: '00:25:00', eff: '105%', effColor: 'emerald', icon: 'trending_up' },
                  { tech: 'Tech Amit', vehicle: 'XUV700 - KA05-1122', service: 'Software Update (Adrenox)', time: '00:15:00', eff: '120%', effColor: 'emerald', icon: 'trending_up' },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-700/30 transition-colors">
                    <td className="p-4 text-sm font-medium text-white">{row.tech}</td>
                    <td className="p-4 text-sm text-slate-300">{row.vehicle}</td>
                    <td className="p-4 text-sm text-slate-300">{row.service}</td>
                    <td className="p-4 text-sm text-slate-300 font-mono text-right">{row.time}</td>
                    <td className="p-4 text-sm text-center">
                      <span className={`text-${row.effColor === 'emerald' ? 'emerald-400' : 'orange-400'} font-bold flex items-center justify-center gap-1 text-xs`}>
                        <span className="material-symbols-outlined text-sm">{row.icon}</span> {row.eff}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">Completed</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
