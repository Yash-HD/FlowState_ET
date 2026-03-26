import React from 'react';
import Layout from '../components/Layout';

export default function SupplyChainDashboard() {
  return (
    <Layout title="Supply Chain Suite" icon="local_shipping" mainClassName="grid-rows-[auto_1fr]">
      <div className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-panel rounded-xl p-4 flex items-center justify-between relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wide mb-1">In-Transit Parts</p>
            <h3 className="text-2xl font-display font-bold text-white">24,892 <span className="text-sm font-normal text-slate-400 ml-1">units</span></h3>
            <div className="flex items-center gap-1 mt-2 text-accent-success text-xs">
              <span className="material-symbols-outlined text-[14px]">trending_up</span>
              <span>+12% vs last week</span>
            </div>
          </div>
          <div className="size-12 bg-primary/20 rounded-lg flex items-center justify-center text-primary relative z-10">
            <span className="material-symbols-outlined">local_shipping</span>
          </div>
          <div className="absolute -right-4 -bottom-4 size-24 bg-primary/10 rounded-full blur-2xl"></div>
        </div>
        <div className="glass-panel rounded-xl p-4 flex items-center justify-between relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wide mb-1">Stockout Risk Level</p>
            <h3 className="text-2xl font-display font-bold text-accent-warning">Medium <span className="text-sm font-normal text-slate-400 ml-1">Hubs at risk: 3</span></h3>
            <div className="flex items-center gap-1 mt-2 text-accent-danger text-xs">
              <span className="material-symbols-outlined text-[14px]">warning</span>
              <span>South Zone Critical</span>
            </div>
          </div>
          <div className="size-12 bg-accent-warning/20 rounded-lg flex items-center justify-center text-accent-warning relative z-10">
            <span className="material-symbols-outlined">inventory_2</span>
          </div>
          <div className="absolute -right-4 -bottom-4 size-24 bg-accent-warning/10 rounded-full blur-2xl"></div>
        </div>
        <div className="glass-panel rounded-xl p-4 flex items-center justify-between relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wide mb-1">Logistics Cost Efficiency</p>
            <h3 className="text-2xl font-display font-bold text-white">94.2% <span className="text-sm font-normal text-slate-400 ml-1">Optimization</span></h3>
            <div className="flex items-center gap-1 mt-2 text-accent-success text-xs">
              <span className="material-symbols-outlined text-[14px]">savings</span>
              <span>$42k saved this month</span>
            </div>
          </div>
          <div className="size-12 bg-accent-success/20 rounded-lg flex items-center justify-center text-accent-success relative z-10">
            <span className="material-symbols-outlined">price_check</span>
          </div>
          <div className="absolute -right-4 -bottom-4 size-24 bg-accent-success/10 rounded-full blur-2xl"></div>
        </div>
      </div>
      <div className="col-span-12 grid grid-cols-12 gap-4 min-h-0 flex-1">
        <aside className="col-span-12 lg:col-span-3 glass-panel rounded-xl flex flex-col overflow-hidden min-h-0">
          <div className="p-4 border-b border-border-dark flex items-center justify-between bg-surface-dark/30">
            <h3 className="font-display font-semibold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">psychology</span>
              Predictive Procurement
            </h3>
            <span className="text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20">AI LIVE</span>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            <div className="bg-surface-dark/40 border-l-2 border-l-accent-danger border-y border-r border-border-dark p-3 rounded hover:bg-surface-dark/60 transition-colors cursor-pointer group">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-mono text-slate-400">Order #AI-992</span>
                <span className="text-xs font-bold text-accent-danger flex items-center gap-1 bg-accent-danger/10 px-1.5 py-0.5 rounded">
                  <span className="material-symbols-outlined text-[14px]">bolt</span> Urgent
                </span>
              </div>
              <h4 className="text-sm font-medium text-slate-200 mb-1">Engine Cooling Units (200)</h4>
              <p className="text-xs text-slate-400 mb-2">Dispatch to <span className="text-white font-semibold">Rajasthan Hub</span>. Predicted failure spike in 48h.</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex-1 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-accent-danger h-full w-[94%]"></div>
                </div>
                <span className="text-[10px] text-accent-danger font-bold">94% Confidence</span>
              </div>
              <div className="mt-3 flex gap-2">
                <button className="flex-1 bg-primary hover:bg-primary-dark text-white text-xs py-1.5 rounded transition-colors">Approve</button>
                <button className="px-2 border border-border-dark hover:bg-white/5 text-slate-400 rounded transition-colors"><span className="material-symbols-outlined text-[16px]">close</span></button>
              </div>
            </div>
            <div className="bg-surface-dark/40 border-l-2 border-l-accent-warning border-y border-r border-border-dark p-3 rounded hover:bg-surface-dark/60 transition-colors cursor-pointer group">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-mono text-slate-400">Order #AI-993</span>
                <span className="text-xs font-bold text-accent-warning flex items-center gap-1 bg-accent-warning/10 px-1.5 py-0.5 rounded">
                  <span className="material-symbols-outlined text-[14px]">schedule</span> High
                </span>
              </div>
              <h4 className="text-sm font-medium text-slate-200 mb-1">Brake Caliper Assembly (500)</h4>
              <div className="flex items-center gap-1 mb-2">
                <span className="material-symbols-outlined text-[14px] text-slate-500">arrow_right_alt</span>
                <span className="text-xs text-white font-semibold">Chennai Service Cluster</span>
              </div>
              <p className="text-xs text-slate-500 mb-2">Preventative stock-up for seasonal demand.</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex-1 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-accent-warning h-full w-[78%]"></div>
                </div>
                <span className="text-[10px] text-accent-warning font-bold">78% Confidence</span>
              </div>
              <div className="mt-3 flex gap-2">
                <button className="flex-1 bg-slate-700 hover:bg-slate-600 text-white text-xs py-1.5 rounded transition-colors">Review</button>
              </div>
            </div>
            <div className="bg-surface-dark/40 border-l-2 border-l-primary border-y border-r border-border-dark p-3 rounded hover:bg-surface-dark/60 transition-colors cursor-pointer group">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-mono text-slate-400">Order #AI-994</span>
                <span className="text-xs font-bold text-primary flex items-center gap-1 bg-primary/10 px-1.5 py-0.5 rounded">
                  <span className="material-symbols-outlined text-[14px]">low_priority</span> Medium
                </span>
              </div>
              <h4 className="text-sm font-medium text-slate-200 mb-1">Infotainment Modules (50)</h4>
              <div className="flex items-center gap-1 mb-2">
                <span className="material-symbols-outlined text-[14px] text-slate-500">arrow_right_alt</span>
                <span className="text-xs text-white font-semibold">Pune Hub</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex-1 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-primary h-full w-[65%]"></div>
                </div>
                <span className="text-[10px] text-primary font-bold">65% Confidence</span>
              </div>
            </div>
          </div>
        </aside>
        <section className="col-span-12 lg:col-span-6 flex flex-col gap-4 min-h-0 relative">
          <div className="glass-panel rounded-xl flex-1 relative overflow-hidden group border border-border-dark">
            <div className="absolute top-4 left-4 z-10 flex flex-col gap-1 pointer-events-none">
              <h1 className="text-xl font-display font-bold text-white tracking-tight shadow-black drop-shadow-md">Live Logistics Map</h1>
              <p className="text-xs text-slate-300">Tracking <span className="text-primary font-bold">14 Active Shipments</span> across India</p>
            </div>
            <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
              <button className="size-8 bg-surface-dark/80 backdrop-blur text-white border border-border-dark rounded hover:bg-surface-dark transition-colors flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">layers</span>
              </button>
              <button className="size-8 bg-surface-dark/80 backdrop-blur text-white border border-border-dark rounded hover:bg-surface-dark transition-colors flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">near_me</span>
              </button>
            </div>
            <div className="absolute inset-0 bg-[#0a0c10]">
              <img className="w-full h-full object-cover opacity-60 mix-blend-luminosity scale-105" data-alt="Dark 3D styled map of India focused on logistics routes" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnWpBpNZK3gN2UOyi4K7QC3-YeERvCIugwG8DRWBbyooue0bDAfYxSztO9QOIvkbm1tZBSlKDWENWwfYjus2_cu-lVEewoMPpd0SJWLbPGl_TcHksSwO6z1LCiFyCMGHfPq0KnARdlHb9vDo2yxp4OUQHfGg97PPDmeFxOKhE9Fu0YsM_N5Yh-qkhXQi7Dpof14seATfkWWRsgSGXaM7PmCEQGYoMbAR9Kw7zFobMty34GS8Nu6zmioCYstro80ZtPBzRbRQa1slU" />
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent opacity-90"></div>
            </div>
            <div className="absolute inset-0 z-0">
              <div className="absolute top-[45%] left-[30%] group/marker cursor-pointer">
                <div className="relative flex items-center justify-center">
                  <div className="size-6 bg-primary/30 rounded-full blur-md absolute animate-pulse"></div>
                  <div className="size-3 bg-primary border-2 border-white rounded-full relative z-10"></div>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-surface-dark px-2 py-1 rounded border border-border-dark whitespace-nowrap opacity-0 group-hover/marker:opacity-100 transition-opacity pointer-events-none">
                    <span className="text-[10px] text-white font-bold">Chakan Mfg Hub</span>
                  </div>
                </div>
              </div>
              <div className="absolute top-[30%] left-[25%] group/marker cursor-pointer">
                <div className="relative flex items-center justify-center">
                  <div className="size-8 bg-accent-danger/20 rounded-full blur-md absolute pulse-marker"></div>
                  <div className="size-2 bg-accent-danger rounded-full relative z-10"></div>
                  <svg className="absolute top-2 left-2 w-32 h-32 overflow-visible pointer-events-none" style={{ transform: 'rotate(120deg)' }}>
                    <path d="M0,0 Q20,40 60,60" fill="none" stroke="#ef4444" strokeWidth="1.5" style={{ opacity: 0.6, strokeDasharray: '4 4' }}></path>
                    <circle cx="30" cy="20" fill="#ef4444" r="2">
                      <animate attributeName="cx" dur="2s" repeatCount="indefinite" values="0;20;60"></animate>
                      <animate attributeName="cy" dur="2s" repeatCount="indefinite" values="0;40;60"></animate>
                    </circle>
                  </svg>
                </div>
              </div>
              <div className="absolute top-[75%] left-[45%] group/marker cursor-pointer">
                <div className="relative flex items-center justify-center">
                  <div className="size-8 bg-accent-warning/20 rounded-full blur-md absolute"></div>
                  <div className="size-2 bg-accent-warning rounded-full relative z-10"></div>
                  <svg className="absolute bottom-2 right-2 w-40 h-40 overflow-visible pointer-events-none" style={{ transform: 'rotate(-10deg) translate(-100%, -100%)' }}>
                    <path d="M0,0 Q40,40 100,80" fill="none" stroke="#0d7ff2" strokeWidth="1.5" style={{ opacity: 0.5 }}></path>
                    <circle fill="#fff" r="2">
                      <animateMotion dur="3s" path="M0,0 Q40,40 100,80" repeatCount="indefinite"></animateMotion>
                    </circle>
                  </svg>
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-surface-dark/90 backdrop-blur border border-primary/30 rounded-lg p-3 shadow-2xl z-20 flex gap-3 max-w-xs">
                <div className="size-10 bg-primary/20 rounded flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary">local_shipping</span>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-primary uppercase tracking-wider mb-0.5">In Transit • On Time</div>
                  <div className="text-sm font-bold text-white">Truck #DL-04-8822</div>
                  <div className="text-xs text-slate-400 mt-0.5">Carrying 200 Engine Cooling Units. ETA: 4h 30m to Rajasthan.</div>
                </div>
              </div>
            </div>
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-background-dark to-transparent p-4 flex gap-4 z-10">
              <div className="bg-black/60 backdrop-blur border border-white/10 rounded-lg px-4 py-2 flex-1">
                <div className="text-[10px] text-slate-400 uppercase">Avg Delivery Time</div>
                <div className="text-lg font-bold text-white font-display">18h 42m</div>
              </div>
              <div className="bg-black/60 backdrop-blur border border-white/10 rounded-lg px-4 py-2 flex-1">
                <div className="text-[10px] text-slate-400 uppercase">Network Load</div>
                <div className="text-lg font-bold text-accent-success font-display">Optimal</div>
              </div>
            </div>
          </div>
          <div className="h-48 glass-panel rounded-xl flex flex-col overflow-hidden">
            <div className="p-3 border-b border-border-dark flex items-center justify-between bg-surface-dark/50">
              <h3 className="font-display font-semibold text-white text-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-accent-warning text-[18px]">table_view</span>
                Inventory Oracle
              </h3>
              <div className="flex gap-2">
                <button className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded hover:bg-white/5 transition-colors">Export CSV</button>
                <button className="text-xs text-primary hover:text-primary-dark px-2 py-1 rounded bg-primary/10 transition-colors">Restock All Critical</button>
              </div>
            </div>
            <div className="flex-1 overflow-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-surface-dark/80 sticky top-0 z-10 text-xs font-semibold text-slate-400 uppercase">
                  <tr>
                    <th className="p-3 border-b border-border-dark">Part Name</th>
                    <th className="p-3 border-b border-border-dark">SKU</th>
                    <th className="p-3 border-b border-border-dark">Region</th>
                    <th className="p-3 border-b border-border-dark text-right">Stock Level</th>
                    <th className="p-3 border-b border-border-dark text-center">Status</th>
                    <th className="p-3 border-b border-border-dark">Trend</th>
                  </tr>
                </thead>
                <tbody className="text-sm divide-y divide-border-dark">
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="p-3 text-white font-medium">Radiator Assembly Type-C</td>
                    <td className="p-3 text-slate-400 font-mono text-xs">RAD-C-2024</td>
                    <td className="p-3 text-slate-300">North (RJ)</td>
                    <td className="p-3 text-right font-mono text-accent-danger font-bold">12</td>
                    <td className="p-3 text-center">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-accent-danger/20 text-accent-danger border border-accent-danger/20">CRITICAL</span>
                    </td>
                    <td className="p-3">
                      <div className="w-16 h-8 relative">
                        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 50">
                          <path d="M0,40 L20,35 L40,45 L60,20 L80,25 L100,5" fill="none" stroke="#ef4444" strokeWidth="2"></path>
                        </svg>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="p-3 text-white font-medium">Control Arm - Front Left</td>
                    <td className="p-3 text-slate-400 font-mono text-xs">SUS-FL-002</td>
                    <td className="p-3 text-slate-300">South (TN)</td>
                    <td className="p-3 text-right font-mono text-accent-warning">45</td>
                    <td className="p-3 text-center">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-accent-warning/20 text-accent-warning border border-accent-warning/20">LOW</span>
                    </td>
                    <td className="p-3">
                      <div className="w-16 h-8 relative">
                        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 50">
                          <path d="M0,30 L20,30 L40,35 L60,25 L80,20 L100,15" fill="none" stroke="#f59e0b" strokeWidth="2"></path>
                        </svg>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="p-3 text-white font-medium">Headlamp Unit LED Matrix</td>
                    <td className="p-3 text-slate-400 font-mono text-xs">LGT-MTX-V2</td>
                    <td className="p-3 text-slate-300">West (MH)</td>
                    <td className="p-3 text-right font-mono text-accent-success">850</td>
                    <td className="p-3 text-center">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-accent-success/20 text-accent-success border border-accent-success/20">HEALTHY</span>
                    </td>
                    <td className="p-3">
                      <div className="w-16 h-8 relative">
                        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 50">
                          <path d="M0,25 L20,25 L40,25 L60,25 L80,25 L100,25" fill="none" stroke="#10b981" strokeWidth="2"></path>
                        </svg>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <aside className="col-span-12 lg:col-span-3 glass-panel rounded-xl flex flex-col overflow-hidden min-h-0">
          <div className="p-4 border-b border-border-dark flex items-center justify-between">
            <h3 className="font-display font-semibold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-slate-400">handshake</span>
              Supplier Performance
            </h3>
            <button className="text-primary hover:text-white transition-colors">
              <span className="material-symbols-outlined">filter_list</span>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="bg-surface-dark/40 border border-border-dark rounded-lg p-3">
              <div className="flex items-center gap-3 mb-3">
                <div className="size-8 rounded bg-white/10 flex items-center justify-center text-xs font-bold text-white">
                  AP
                </div>
                <div>
                  <h4 className="text-sm font-medium text-white">Apex Precision Ltd.</h4>
                  <p className="text-[10px] text-slate-400">Components: Engine, Transmission</p>
                </div>
                <div className="ml-auto text-right">
                  <div className="text-xs font-bold text-accent-success">A+</div>
                  <div className="text-[10px] text-slate-500">Score</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="bg-slate-800/50 rounded p-2">
                  <div className="text-[10px] text-slate-400">Lead Time</div>
                  <div className="text-sm font-bold text-white">12 Days</div>
                </div>
                <div className="bg-slate-800/50 rounded p-2">
                  <div className="text-[10px] text-slate-400">Defect Rate</div>
                  <div className="text-sm font-bold text-accent-success">0.02%</div>
                </div>
              </div>
            </div>
            <div className="bg-surface-dark/40 border border-border-dark rounded-lg p-3">
              <div className="flex items-center gap-3 mb-3">
                <div className="size-8 rounded bg-white/10 flex items-center justify-center text-xs font-bold text-white">
                  TS
                </div>
                <div>
                  <h4 className="text-sm font-medium text-white">TechStar Electronics</h4>
                  <p className="text-[10px] text-slate-400">Components: Sensors, ECUs</p>
                </div>
                <div className="ml-auto text-right">
                  <div className="text-xs font-bold text-accent-warning">B-</div>
                  <div className="text-[10px] text-slate-500">Score</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="bg-slate-800/50 rounded p-2 border border-accent-warning/30">
                  <div className="text-[10px] text-slate-400">Lead Time</div>
                  <div className="text-sm font-bold text-accent-warning">28 Days</div>
                </div>
                <div className="bg-slate-800/50 rounded p-2">
                  <div className="text-[10px] text-slate-400">Defect Rate</div>
                  <div className="text-sm font-bold text-white">1.1%</div>
                </div>
              </div>
            </div>
            <div className="bg-surface-dark/40 border border-border-dark rounded-lg p-3">
              <div className="flex items-center gap-3 mb-3">
                <div className="size-8 rounded bg-white/10 flex items-center justify-center text-xs font-bold text-white">
                  GF
                </div>
                <div>
                  <h4 className="text-sm font-medium text-white">Global Friction</h4>
                  <p className="text-[10px] text-slate-400">Components: Brakes, Suspension</p>
                </div>
                <div className="ml-auto text-right">
                  <div className="text-xs font-bold text-accent-success">A</div>
                  <div className="text-[10px] text-slate-500">Score</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="bg-slate-800/50 rounded p-2">
                  <div className="text-[10px] text-slate-400">Lead Time</div>
                  <div className="text-sm font-bold text-white">5 Days</div>
                </div>
                <div className="bg-slate-800/50 rounded p-2">
                  <div className="text-[10px] text-slate-400">Defect Rate</div>
                  <div className="text-sm font-bold text-white">0.5%</div>
                </div>
              </div>
            </div>
          </div>
          <div className="p-4 border-t border-border-dark bg-surface-dark/30">
            <button className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded border border-border-dark transition-colors flex items-center justify-center gap-2">
              Manage Suppliers
            </button>
          </div>
        </aside>
      </div>
    </Layout>
  );
}
