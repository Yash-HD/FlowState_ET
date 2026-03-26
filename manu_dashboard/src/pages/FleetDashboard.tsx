import React from 'react';
import Layout from '../components/Layout';

export default function FleetDashboard() {
  return (
    <Layout title="Fleet Intelligence Suite" icon="hub">
      <aside className="col-span-12 lg:col-span-3 glass-panel rounded-xl flex flex-col overflow-hidden min-h-0">
        <div className="p-4 border-b border-border-dark flex items-center justify-between">
          <h3 className="font-display font-semibold text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-accent-info">batch_prediction</span>
            Predictive Insights
          </h3>
          <span className="text-xs bg-accent-info/10 text-accent-info px-2 py-0.5 rounded border border-accent-info/20">AI Active</span>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <div className="bg-surface-dark/40 border-l-2 border-l-accent-danger border-y border-r border-border-dark p-3 rounded hover:bg-surface-dark/60 transition-colors cursor-pointer group">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-mono text-slate-400">Batch #882</span>
              <span className="text-xs font-bold text-accent-danger flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">warning</span> Critical
              </span>
            </div>
            <h4 className="text-sm font-medium text-slate-200 mb-1">Engine Cooling System</h4>
            <p className="text-xs text-slate-500 mb-3">High probability of failure in <span className="text-white font-bold">15 days</span> based on thermal sensor drift.</p>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-accent-danger h-full w-[92%]"></div>
            </div>
            <div className="flex justify-between mt-1.5">
              <span className="text-[10px] text-slate-500">Confidence Score</span>
              <span className="text-[10px] text-slate-300 font-mono">92%</span>
            </div>
          </div>
          <div className="bg-surface-dark/40 border-l-2 border-l-accent-warning border-y border-r border-border-dark p-3 rounded hover:bg-surface-dark/60 transition-colors cursor-pointer group">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-mono text-slate-400">VIN Group 4A-Z</span>
              <span className="text-xs font-bold text-accent-warning flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">priority_high</span> Warning
              </span>
            </div>
            <h4 className="text-sm font-medium text-slate-200 mb-1">Transmission Fluid Pressure</h4>
            <p className="text-xs text-slate-500 mb-3">Micro-leaks detected in pre-production batch. Warranty risk rising.</p>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-accent-warning h-full w-[65%]"></div>
            </div>
            <div className="flex justify-between mt-1.5">
              <span className="text-[10px] text-slate-500">Confidence Score</span>
              <span className="text-[10px] text-slate-300 font-mono">65%</span>
            </div>
          </div>
          <div className="bg-surface-dark/40 border-l-2 border-l-primary border-y border-r border-border-dark p-3 rounded hover:bg-surface-dark/60 transition-colors cursor-pointer group">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-mono text-slate-400">OTA Update v2.4</span>
              <span className="text-xs font-bold text-primary flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">info</span> Watch
              </span>
            </div>
            <h4 className="text-sm font-medium text-slate-200 mb-1">Infotainment Latency</h4>
            <p className="text-xs text-slate-500 mb-3">User reports correlating with high cabin temp in southern zones.</p>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-primary h-full w-[34%]"></div>
            </div>
            <div className="flex justify-between mt-1.5">
              <span className="text-[10px] text-slate-500">Confidence Score</span>
              <span className="text-[10px] text-slate-300 font-mono">34%</span>
            </div>
          </div>
        </div>
        <div className="p-4 border-t border-border-dark bg-surface-dark/30">
          <button className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded border border-border-dark transition-colors flex items-center justify-center gap-2">
            View All Predictions
            <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
          </button>
        </div>
      </aside>
      <section className="col-span-12 lg:col-span-6 flex flex-col gap-4 min-h-0 relative">
        <div className="glass-panel rounded-xl flex-1 relative overflow-hidden group">
          <div className="absolute top-4 left-4 z-10 flex flex-col gap-1">
            <h1 className="text-2xl font-display font-bold text-white tracking-tight">Fleet Overview: India Region</h1>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-xs text-slate-300 bg-black/40 backdrop-blur px-2 py-1 rounded border border-white/10">
                <span className="size-2 rounded-full bg-accent-success animate-pulse"></span>
                12,450 Units Active
              </span>
              <span className="flex items-center gap-1.5 text-xs text-slate-300 bg-black/40 backdrop-blur px-2 py-1 rounded border border-white/10">
                <span className="material-symbols-outlined text-[14px] text-accent-danger">thermostat</span>
                Avg Temp 34°C
              </span>
            </div>
          </div>
          <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
            <button className="size-9 bg-surface-dark/80 backdrop-blur text-white border border-border-dark rounded hover:bg-surface-dark transition-colors flex items-center justify-center">
              <span className="material-symbols-outlined">layers</span>
            </button>
            <button className="size-9 bg-surface-dark/80 backdrop-blur text-white border border-border-dark rounded hover:bg-surface-dark transition-colors flex items-center justify-center">
              <span className="material-symbols-outlined">add</span>
            </button>
            <button className="size-9 bg-surface-dark/80 backdrop-blur text-white border border-border-dark rounded hover:bg-surface-dark transition-colors flex items-center justify-center">
              <span className="material-symbols-outlined">remove</span>
            </button>
          </div>
          <div className="absolute inset-0 bg-background-dark">
            <img className="w-full h-full object-cover opacity-40 mix-blend-luminosity scale-110 group-hover:scale-105 transition-transform duration-[2s]" data-alt="Dark stylized satellite map of India with glowing data points" data-location="India" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnWpBpNZK3gN2UOyi4K7QC3-YeERvCIugwG8DRWBbyooue0bDAfYxSztO9QOIvkbm1tZBSlKDWENWwfYjus2_cu-lVEewoMPpd0SJWLbPGl_TcHksSwO6z1LCiFyCMGHfPq0KnARdlHb9vDo2yxp4OUQHfGg97PPDmeFxOKhE9Fu0YsM_N5Yh-qkhXQi7Dpof14seATfkWWRsgSGXaM7PmCEQGYoMbAR9Kw7zFobMty34GS8Nu6zmioCYstro80ZtPBzRbRQa1slU" />
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-radial from-transparent to-background-dark opacity-80"></div>
          </div>
          <div className="absolute top-[35%] left-[30%] z-0">
            <div className="relative flex items-center justify-center">
              <div className="size-32 bg-accent-danger/20 rounded-full blur-xl absolute animate-pulse"></div>
              <div className="size-4 bg-accent-danger rounded-full relative z-10 map-overlay-point"></div>
              <div className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 w-48 bg-surface-dark/90 backdrop-blur border border-accent-danger/30 rounded p-3 shadow-2xl z-20">
                <div className="text-[10px] font-bold text-accent-danger uppercase tracking-wider mb-1">Critical Cluster</div>
                <div className="text-sm font-bold text-white">Rajasthan Region</div>
                <div className="text-xs text-slate-400 mt-1">Batch #882 cooling failures. 42 incidents reported this week.</div>
              </div>
              <div className="absolute top-full left-1/2 h-12 w-px bg-gradient-to-b from-accent-danger to-transparent"></div>
            </div>
          </div>
          <div className="absolute top-[55%] left-[35%] z-0">
            <div className="relative flex items-center justify-center">
              <div className="size-20 bg-accent-warning/20 rounded-full blur-xl absolute"></div>
              <div className="size-3 bg-accent-warning rounded-full relative z-10"></div>
            </div>
          </div>
          <div className="absolute top-[75%] left-[40%] z-0">
            <div className="relative flex items-center justify-center">
              <div className="size-24 bg-primary/20 rounded-full blur-xl absolute"></div>
              <div className="size-3 bg-primary rounded-full relative z-10"></div>
            </div>
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex gap-4 z-10">
            <div className="bg-black/60 backdrop-blur border border-white/10 rounded-lg p-3 flex-1 flex items-center gap-3">
              <div className="size-10 rounded bg-blue-500/20 flex items-center justify-center text-blue-400">
                <span className="material-symbols-outlined">trending_up</span>
              </div>
              <div>
                <div className="text-xs text-slate-400">Total Distance (24h)</div>
                <div className="text-lg font-bold text-white font-display">1.2M km</div>
              </div>
            </div>
            <div className="bg-black/60 backdrop-blur border border-white/10 rounded-lg p-3 flex-1 flex items-center gap-3">
              <div className="size-10 rounded bg-green-500/20 flex items-center justify-center text-green-400">
                <span className="material-symbols-outlined">check_circle</span>
              </div>
              <div>
                <div className="text-xs text-slate-400">Fleet Health</div>
                <div className="text-lg font-bold text-white font-display">94.2%</div>
              </div>
            </div>
            <div className="bg-black/60 backdrop-blur border border-white/10 rounded-lg p-3 flex-1 flex items-center gap-3">
              <div className="size-10 rounded bg-red-500/20 flex items-center justify-center text-red-400">
                <span className="material-symbols-outlined">build</span>
              </div>
              <div>
                <div className="text-xs text-slate-400">Active Faults</div>
                <div className="text-lg font-bold text-white font-display">128</div>
              </div>
            </div>
          </div>
        </div>
        <div className="h-48 glass-panel rounded-xl p-4 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-display font-semibold text-white text-sm">Maintenance Cost Analysis (Q3)</h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-primary"></span>
                <span className="text-xs text-slate-400">Planned Savings</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-slate-600"></span>
                <span className="text-xs text-slate-400">Reactive Costs</span>
              </div>
            </div>
          </div>
          <div className="flex-1 w-full relative flex items-end justify-between px-2 gap-2">
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
              <div className="w-full h-px bg-border-dark"></div>
              <div className="w-full h-px bg-border-dark"></div>
              <div className="w-full h-px bg-border-dark"></div>
              <div className="w-full h-px bg-border-dark"></div>
            </div>
            <div className="w-full flex flex-col justify-end h-full gap-1 group relative">
              <div className="h-[40%] bg-slate-700/50 rounded-t w-full relative"></div>
              <div className="h-[30%] bg-primary/80 rounded-t w-full relative"></div>
              <div className="text-[10px] text-slate-500 text-center mt-1">Jul</div>
            </div>
            <div className="w-full flex flex-col justify-end h-full gap-1 group relative">
              <div className="h-[35%] bg-slate-700/50 rounded-t w-full"></div>
              <div className="h-[45%] bg-primary/80 rounded-t w-full"></div>
              <div className="text-[10px] text-slate-500 text-center mt-1">Aug</div>
            </div>
            <div className="w-full flex flex-col justify-end h-full gap-1 group relative">
              <div className="h-[25%] bg-slate-700/50 rounded-t w-full"></div>
              <div className="h-[60%] bg-primary/80 rounded-t w-full"></div>
              <div className="text-[10px] text-slate-500 text-center mt-1">Sep</div>
            </div>
            <div className="w-full flex flex-col justify-end h-full gap-1 group relative">
              <div className="h-[20%] bg-slate-700/50 rounded-t w-full"></div>
              <div className="h-[75%] bg-primary/80 rounded-t w-full"></div>
              <div className="text-[10px] text-slate-500 text-center mt-1">Oct</div>
            </div>
            <div className="absolute top-2 right-12 bg-surface-dark/90 border border-primary/30 p-2 rounded shadow-lg backdrop-blur">
              <p className="text-xs text-slate-400">Net Savings</p>
              <p className="text-xl font-bold text-primary font-display">$1.2M</p>
            </div>
          </div>
        </div>
      </section>
      <aside className="col-span-12 lg:col-span-3 glass-panel rounded-xl flex flex-col overflow-hidden min-h-0">
        <div className="p-4 border-b border-border-dark flex items-center justify-between">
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
              <div className="bg-surface-dark/40 border border-border-dark rounded p-3">
                <div className="flex justify-between mb-2">
                  <span className="bg-blue-500/20 text-blue-400 text-[10px] font-bold px-1.5 py-0.5 rounded">#CAPA-2024-A</span>
                  <span className="text-xs text-slate-400">Updated 2h ago</span>
                </div>
                <h4 className="text-sm text-slate-200 font-medium leading-tight mb-2">Rear Brake Caliper Recall - Zone 4</h4>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span>Deployment</span>
                  <span>80%</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full w-[80%]"></div>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <img className="size-5 rounded-full border border-border-dark" data-alt="Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYbEYcl2PTHYZOP-BOz5vp9PJtWzqBABeddj_LWK0vKRpzhxFaosgTB_E6riveveaQU93VI69z7XC8kqa5U0wDHhszbWZ87G03-tC9z00_L9KhhuvcgTJQcriYJ3bo_-rlrY7LJ-9nZcDZk4OQOQVTjnFizJvTUzBIFqw3uksHgE32QBfQeCS1zmB8P6JZECU9ue9CVoH3cWYvwB_xCpWRjXOmPOmpR6w29oveK5Fsk7xJQC4FoXG4r6FwS1JwkvUjLgCszK5dUTg" />
                  <img className="size-5 rounded-full border border-border-dark -ml-3" data-alt="Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdhZ4mxo8pE_VRqsjj4mTPZiKEK0nzGOL1M7d43gvntQwaOaLKwsb2nJY2kZYJmLpMi6LshT9WUAx0a2opzntaotX4vTOpyvGXRmctpsPXJFFDkgkgicrAQOsD7pahGLu9nNagFyTJ16vlFP896cIulyCwBUoIfLhjLStPJbTRkEU-deQGoknOjZTcOBQz-UYe23NHbtuPwrsXSOSp_j2BFd-hDjeLGiGMrH5bcaqAbxsDtnydv3gW7y03ncCge_UUyFUuHB5VZ9Q" />
                  <span className="text-[10px] text-slate-500">+3 assigned</span>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Pending Approval</h5>
            <div className="space-y-3">
              <div className="bg-surface-dark/40 border border-border-dark rounded p-3 opacity-80 hover:opacity-100 transition-opacity">
                <div className="flex justify-between mb-2">
                  <span className="bg-purple-500/20 text-purple-400 text-[10px] font-bold px-1.5 py-0.5 rounded">#CAPA-2024-B</span>
                  <span className="text-xs text-slate-400">1d ago</span>
                </div>
                <h4 className="text-sm text-slate-200 font-medium leading-tight mb-2">HVAC Firmware Patch</h4>
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-[16px] text-yellow-500">pending</span>
                  <span className="text-xs text-slate-400">Waiting for QA Sign-off</span>
                </div>
              </div>
              <div className="bg-surface-dark/40 border border-border-dark rounded p-3 opacity-80 hover:opacity-100 transition-opacity">
                <div className="flex justify-between mb-2">
                  <span className="bg-slate-500/20 text-slate-400 text-[10px] font-bold px-1.5 py-0.5 rounded">#CAPA-2024-C</span>
                  <span className="text-xs text-slate-400">3d ago</span>
                </div>
                <h4 className="text-sm text-slate-200 font-medium leading-tight mb-2">Paint Adhesion Investigation</h4>
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-[16px] text-red-500">priority_high</span>
                  <span className="text-xs text-slate-400">Supplier Response Required</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </Layout>
  );
}
