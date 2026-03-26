import { 
  Warehouse, 
  Clock, 
  MapPin, 
  Lightbulb, 
  Download, 
  AudioWaveform,
  ArrowLeft
} from 'lucide-react';

export default function ServiceScreen() {
  return (
    <>
      <header className="flex items-center justify-between px-6 pt-12 pb-4 z-30">
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 rounded-full bg-white/5 border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer">
            <ArrowLeft className="text-white w-5 h-5" />
          </button>
          <div>
            <h1 className="text-white text-lg font-bold leading-tight">Service History</h1>
            <p className="text-xs text-slate-400">Maintenance & Appointments</p>
          </div>
        </div>
        <div className="w-10 h-10 rounded-full bg-cover bg-center border border-white/20 shadow-lg" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAS0aYmrXbwZVSLNIgiH-o9eK2IpI4PodaLWhSsk5UK7aJ79rPG8AEwFWDVqPSh5AULpsN7r_R1SkVym7qOkcjgVyc8ky86hM6hx79Yog3BUd5-RYH3Z3Tcd6yePHlYc0RuOFzIbUQptUrHbFCURLBTFWsT-iGL7_6hwIItiFq7es9HpooC0pDdgzy775s2ukl0Soq_rA_6XAUY2rQmVJEhZYpFx_MxxrzZzBhc7UXV__QxqVKMyOmXyxikjU9rWii4inKuP0i8sz8')" }}></div>
      </header>

      <div className="flex-1 overflow-y-auto px-6 pb-40 z-10 no-scrollbar space-y-6">
        {/* Current Service */}
        <section className="animate-float">
          <div className="glass-panel rounded-2xl p-5 border-l-4 border-l-primary relative overflow-hidden">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-white font-bold text-lg">Current Service</h2>
              <span className="bg-primary/20 text-primary text-[10px] font-bold px-2 py-1 rounded-full border border-primary/30 animate-pulse">LIVE</span>
            </div>
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-1">
                <Warehouse className="text-slate-400 w-4 h-4" />
                <span className="text-sm text-slate-200">Pune Mahindra Service Center</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="text-slate-400 w-4 h-4" />
                <span className="text-xs text-slate-400">Est. Completion: Today, 05:00 PM</span>
              </div>
            </div>
            <div className="relative pl-2">
              <div className="flex flex-col gap-6 relative z-10">
                <div className="flex gap-4 step-completed group">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981] transition-all"></div>
                    <div className="w-0.5 h-full bg-emerald-500/50 my-1"></div>
                  </div>
                  <div className="pb-1">
                    <p className="text-xs font-bold text-emerald-400">Vehicle Received</p>
                    <p className="text-[10px] text-slate-500">10:30 AM</p>
                  </div>
                </div>
                <div className="flex gap-4 step-active group">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_rgba(13,127,242,0.8)] animate-pulse"></div>
                    <div className="w-0.5 h-full bg-slate-700 my-1"></div>
                  </div>
                  <div className="pb-1">
                    <p className="text-xs font-bold text-primary">Inspection in Progress</p>
                    <p className="text-[10px] text-slate-400">Currently checking brake pads...</p>
                  </div>
                </div>
                <div className="flex gap-4 opacity-50">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-slate-700 border border-slate-600"></div>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400">Wash & Clean</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Upcoming Service */}
        <section>
          <div className="glass-panel rounded-2xl p-5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-[10px] text-primary font-mono tracking-widest uppercase mb-1 block">UPCOMING</span>
                <h3 className="text-white font-bold text-xl">General Service</h3>
              </div>
              <div className="bg-white/5 rounded-lg p-2 text-center border border-white/10 backdrop-blur-sm">
                <div className="text-[10px] text-slate-400 uppercase">NOV</div>
                <div className="text-lg font-bold text-white">25</div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Clock className="text-primary w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm text-white font-medium">Saturday, 09:00 AM</p>
                  <p className="text-xs text-slate-400">Duration: ~4 Hours</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-primary w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm text-white font-medium">Pune Mahindra Service</p>
                  <p className="text-xs text-slate-400">Wakad, Pune - 411057</p>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-white/10 flex gap-3">
              <button className="flex-1 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-white transition-all cursor-pointer">Reschedule</button>
              <button className="flex-1 py-2 rounded-lg bg-primary/20 hover:bg-primary/30 border border-primary/30 text-xs font-medium text-primary transition-all cursor-pointer">Get Directions</button>
            </div>
          </div>
        </section>

        {/* Cognos Insight */}
        <section>
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl p-4 border border-white/5 flex items-center gap-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:20px_20px] opacity-10 pointer-events-none"></div>
            <div className="w-10 h-10 rounded-full bg-accent-amber/10 flex items-center justify-center flex-shrink-0 border border-accent-amber/20">
              <Lightbulb className="text-accent-amber animate-pulse w-5 h-5" />
            </div>
            <div className="flex-1 z-10">
              <div className="flex justify-between items-center mb-1">
                <h4 className="text-sm font-bold text-white">Cognos Insight</h4>
                <span className="text-[10px] text-slate-500">AI PREDICTION</span>
              </div>
              <p className="text-xs text-slate-300">Based on your usage, next major service estimated in <span className="text-white font-bold">4,200 km</span> (approx. 3 months).</p>
            </div>
          </div>
        </section>

        {/* Past Services */}
        <section>
          <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
            <span>Past Services</span>
            <span className="text-xs font-normal text-slate-500 bg-white/5 px-2 py-0.5 rounded-full">Total: 4</span>
          </h3>
          <div className="space-y-4">
            <div className="glass-panel rounded-xl p-4 hover:bg-white/5 transition-colors cursor-pointer group">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="text-white font-bold text-sm">Periodic Maintenance</h4>
                  <p className="text-xs text-slate-400">12 Aug 2023 • 10,000 km Service</p>
                </div>
                <span className="text-sm font-bold text-emerald-400">₹4,250</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="text-[10px] bg-white/5 border border-white/10 px-2 py-1 rounded text-slate-300">Oil Filter Replaced</span>
                <span className="text-[10px] bg-white/5 border border-white/10 px-2 py-1 rounded text-slate-300">Wheel Alignment</span>
                <span className="text-[10px] bg-white/5 border border-white/10 px-2 py-1 rounded text-slate-300">Software Update</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-white/5">
                <div className="flex items-center gap-1 text-primary text-xs font-medium">
                  <Download className="w-3.5 h-3.5" />
                  <span>Invoice</span>
                </div>
                <span className="text-[10px] text-slate-500 group-hover:text-white transition-colors">View Details &gt;</span>
              </div>
            </div>
            <div className="glass-panel rounded-xl p-4 hover:bg-white/5 transition-colors cursor-pointer group">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="text-white font-bold text-sm">General Checkup</h4>
                  <p className="text-xs text-slate-400">15 Mar 2023 • Pre-Monsoon Check</p>
                </div>
                <span className="text-sm font-bold text-emerald-400">₹850</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="text-[10px] bg-white/5 border border-white/10 px-2 py-1 rounded text-slate-300">Wiper Blades</span>
                <span className="text-[10px] bg-white/5 border border-white/10 px-2 py-1 rounded text-slate-300">Fluid Top-up</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-white/5">
                <div className="flex items-center gap-1 text-primary text-xs font-medium">
                  <Download className="w-3.5 h-3.5" />
                  <span>Invoice</span>
                </div>
                <span className="text-[10px] text-slate-500 group-hover:text-white transition-colors">View Details &gt;</span>
              </div>
            </div>
          </div>
        </section>

        {/* Floating Orb */}
        <div className="absolute bottom-[100px] left-1/2 -translate-x-1/2 w-[120px] h-[120px] z-40 pointer-events-none">
          <div className="orb animate-orb-breathe flex items-center justify-center w-full h-full rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.8),rgba(13,127,242,0.8)_20%,rgba(5,5,5,1)_100%)] shadow-[0_0_30px_rgba(13,127,242,0.6),inset_0_0_20px_rgba(13,127,242,1)] relative">
              <AudioWaveform className="w-10 h-10 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
              <div className="absolute inset-0 rounded-full border border-primary/30 animate-pulse-slow"></div>
          </div>
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
            <span className="text-xs font-bold text-white tracking-[0.2em] uppercase opacity-80">Ask VIRA</span>
          </div>
        </div>
      </div>
    </>
  );
}
