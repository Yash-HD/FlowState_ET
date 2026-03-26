import { 
  Fingerprint, 
  Settings, 
  ShieldCheck, 
  BookOpen, 
  AudioWaveform, 
  Search,
  ArrowLeft,
  Bell
} from 'lucide-react';

export default function MyCarScreen() {
  return (
    <>
      <header className="flex items-center justify-between px-6 pt-12 pb-4 z-30">
        <div className="flex items-center gap-3">
          <button className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors cursor-pointer">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="text-white text-lg font-bold leading-tight">My Car</h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors cursor-pointer">
            <Bell className="w-4 h-4" />
          </button>
          <div className="w-8 h-8 rounded-full bg-cover bg-center border border-white/20 shadow-lg" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAS0aYmrXbwZVSLNIgiH-o9eK2IpI4PodaLWhSsk5UK7aJ79rPG8AEwFWDVqPSh5AULpsN7r_R1SkVym7qOkcjgVyc8ky86hM6hx79Yog3BUd5-RYH3Z3Tcd6yePHlYc0RuOFzIbUQptUrHbFCURLBTFWsT-iGL7_6hwIItiFq7es9HpooC0pDdgzy775s2ukl0Soq_rA_6XAUY2rQmVJEhZYpFx_MxxrzZzBhc7UXV__QxqVKMyOmXyxikjU9rWii4inKuP0i8sz8')" }}></div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-6 pb-40 z-10 no-scrollbar flex flex-col gap-6">
        {/* Car Hero */}
        <section className="relative w-full aspect-[16/9] animate-float">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent rounded-2xl border border-white/10 overflow-hidden shadow-neon">
            <div className="absolute inset-0 flex items-center justify-center p-2">
              <img 
                alt="Mahindra XUV700 Side Profile" 
                className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)] filter brightness-90 contrast-125 sepia-[0.2] hue-rotate-[190deg] saturate-[0.8]" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0dIaDt_6jruTWBnTPu6gl2-BXlLoBBEWe85T2CHrf9EA9PjWxoNeiFoc9HEi-msY9fRF16Wts341qf9r8O8d7ora3ohHu0QpRnXLbY8uuwCDPh1RAaFkkAOcPgqywOkzG326XPIvAHsniGS6KNDrwKy_9B-6JSHLNLO1PleAca0NbIWkNHWvSHnsuGQu0ud8VC1Gn6lveWYFNca9fgJ2zPUukptmoTidO2ZIq3REh8DHyMC31qM8MkX4LvinpChTlQv2I_2jUWsg"
              />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="text-2xl font-bold text-white tracking-tight">XUV700 AX7 L</h2>
                  <p className="text-sm text-primary font-mono tracking-wider">MH-01-AB-1234</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wide">Purchased</span>
                  <p className="text-xs text-white font-medium">12 Oct 2023</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Details Grid */}
        <section className="grid grid-cols-2 gap-4">
          <div className="glass-panel rounded-xl p-4 flex flex-col gap-2 hover:bg-white/5 transition-colors duration-300">
            <span className="text-[10px] text-slate-400 uppercase tracking-wide">Chassis Number</span>
            <span className="text-xs text-white font-mono truncate">MA1J2MX700L8921</span>
            <Fingerprint className="text-slate-600 w-5 h-5 self-end mt-auto" />
          </div>
          <div className="glass-panel rounded-xl p-4 flex flex-col gap-2 hover:bg-white/5 transition-colors duration-300">
            <span className="text-[10px] text-slate-400 uppercase tracking-wide">Engine No</span>
            <span className="text-xs text-white font-mono truncate">E7749219002</span>
            <Settings className="text-slate-600 w-5 h-5 self-end mt-auto" />
          </div>
          <div className="glass-panel rounded-xl p-4 flex flex-col gap-2 border-emerald-500/20 hover:border-emerald-500/40 transition-colors duration-300">
            <div className="flex justify-between items-start">
              <span className="text-[10px] text-slate-400 uppercase tracking-wide">Insurance</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>
            <span className="text-sm text-emerald-400 font-medium">Active</span>
            <span className="text-[10px] text-slate-500">Valid till Oct 2024</span>
          </div>
          <div className="glass-panel rounded-xl p-4 flex flex-col gap-2 border-primary/20 hover:border-primary/40 transition-colors duration-300">
            <div className="flex justify-between items-start">
              <span className="text-[10px] text-slate-400 uppercase tracking-wide">Warranty</span>
              <ShieldCheck className="text-primary w-4 h-4" />
            </div>
            <span className="text-sm text-white font-medium">Standard</span>
            <span className="text-[10px] text-primary">3 years remaining</span>
          </div>
        </section>

        {/* Interactive Manual */}
        <section className="mt-2">
          <div className="glass-panel rounded-xl p-6 relative overflow-hidden group cursor-pointer border border-primary/30 hover:border-primary/60 transition-all hover:scale-[1.02] shadow-neon">
            <div className="absolute -right-6 -top-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/30 transition-all"></div>
            <div className="flex items-center gap-5 relative z-10">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-black border border-primary/30 flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(13,127,242,0.4)] group-hover:shadow-[0_0_30px_rgba(13,127,242,0.6)] transition-all">
                <BookOpen className="text-primary w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold text-base">Interactive Owner's Manual</h3>
                <p className="text-sm text-slate-300 mt-1 leading-snug">Ask VIRA any questions about your car's features, dashboard lights, or maintenance.</p>
              </div>
              <AudioWaveform className="text-primary w-6 h-6 animate-pulse" />
            </div>
          </div>
        </section>

        {/* Floating Search Orb */}
        <div className="absolute bottom-[100px] left-1/2 -translate-x-1/2 w-[120px] h-[120px] z-40 pointer-events-auto cursor-pointer group">
          <div className="orb animate-orb-breathe flex items-center justify-center w-full h-full rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.8),rgba(13,127,242,0.8)_20%,rgba(5,5,5,1)_100%)] shadow-[0_0_30px_rgba(13,127,242,0.6),inset_0_0_20px_rgba(13,127,242,1)] relative">
              <Search className="w-10 h-10 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
              <div className="absolute inset-0 rounded-full border border-primary/30 animate-ping-slow"></div>
              <div className="absolute inset-[-10px] rounded-full border border-primary/10 animate-pulse-slow delay-75"></div>
          </div>
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-center w-48">
            <span className="text-[10px] font-bold text-primary tracking-[0.1em] uppercase block animate-pulse">Ready to search manual</span>
          </div>
        </div>
      </div>
    </>
  );
}
