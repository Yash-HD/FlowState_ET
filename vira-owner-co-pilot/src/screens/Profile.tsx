import { 
  Edit2, 
  Phone, 
  Languages, 
  ShieldAlert, 
  ChevronRight, 
  LogOut,
  Settings
} from 'lucide-react';

export default function ProfileScreen() {
  return (
    <>
      <header className="flex items-center justify-between px-6 pt-12 pb-6 z-30">
        <h1 className="text-xl font-bold text-white tracking-wide">Profile & Settings</h1>
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors cursor-pointer">
          <Settings className="w-5 h-5" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto px-6 pb-32 z-10 no-scrollbar space-y-8">
        {/* Profile Header */}
        <section className="flex flex-col items-center justify-center pt-4">
          <div className="relative mb-4">
            <div className="w-28 h-28 rounded-full bg-cover bg-center border-2 border-primary/50 shadow-neon p-1">
              <div className="w-full h-full rounded-full bg-cover bg-center overflow-hidden" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAS0aYmrXbwZVSLNIgiH-o9eK2IpI4PodaLWhSsk5UK7aJ79rPG8AEwFWDVqPSh5AULpsN7r_R1SkVym7qOkcjgVyc8ky86hM6hx79Yog3BUd5-RYH3Z3Tcd6yePHlYc0RuOFzIbUQptUrHbFCURLBTFWsT-iGL7_6hwIItiFq7es9HpooC0pDdgzy775s2ukl0Soq_rA_6XAUY2rQmVJEhZYpFx_MxxrzZzBhc7UXV__QxqVKMyOmXyxikjU9rWii4inKuP0i8sz8')" }}></div>
            </div>
            <div className="absolute bottom-1 right-1 bg-primary text-white rounded-full p-1.5 border border-black shadow-lg cursor-pointer">
              <Edit2 className="w-3 h-3" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-white mb-1">Rahul Sharma</h2>
          <p className="text-slate-400 text-sm font-light">rahul.sharma@example.com</p>
        </section>

        {/* Settings List */}
        <section className="glass-panel rounded-2xl p-0 overflow-hidden">
          <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between group cursor-pointer hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">Phone Number</p>
                <p className="text-white text-sm">+91 98765 43210</p>
              </div>
            </div>
            <ChevronRight className="text-slate-600 w-5 h-5" />
          </div>
          <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between group cursor-pointer hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Languages className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">Language</p>
                <p className="text-white text-sm">English / Hindi</p>
              </div>
            </div>
            <ChevronRight className="text-slate-600 w-5 h-5" />
          </div>
          <div className="px-5 py-4 flex items-center justify-between group cursor-pointer hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">Emergency Contact</p>
                <p className="text-white text-sm">Priya Sharma (Wife)</p>
              </div>
            </div>
            <ChevronRight className="text-slate-600 w-5 h-5" />
          </div>
        </section>

        {/* Registered Vehicle */}
        <section>
          <h3 className="text-sm font-semibold text-slate-400 mb-3 px-1 uppercase tracking-wider">Registered Vehicle</h3>
          <div className="glass-panel rounded-xl p-4 flex items-center gap-4 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-16 h-16 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center overflow-hidden shrink-0 relative">
              <img 
                alt="Car Thumbnail" 
                className="w-full h-full object-cover opacity-80 mix-blend-overlay" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0dIaDt_6jruTWBnTPu6gl2-BXlLoBBEWe85T2CHrf9EA9PjWxoNeiFoc9HEi-msY9fRF16Wts341qf9r8O8d7ora3ohHu0QpRnXLbY8uuwCDPh1RAaFkkAOcPgqywOkzG326XPIvAHsniGS6KNDrwKy_9B-6JSHLNLO1PleAca0NbIWkNHWvSHnsuGQu0ud8VC1Gn6lveWYFNca9fgJ2zPUukptmoTidO2ZIq3REh8DHyMC31qM8MkX4LvinpChTlQv2I_2jUWsg"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h4 className="text-white font-bold">Mahindra XUV700</h4>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-500/20 text-green-400 border border-green-500/20">ACTIVE</span>
              </div>
              <p className="text-slate-400 text-xs font-mono">MH-01-AB-1234 • AX7 L</p>
            </div>
          </div>
        </section>

        <div className="pt-4">
          <button className="w-full py-4 rounded-xl border border-red-500/30 bg-red-500/5 hover:bg-red-500/10 text-red-400 font-medium tracking-wide flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-neon-red backdrop-blur-sm cursor-pointer">
            <LogOut className="w-5 h-5" />
            Log Out
          </button>
          <p className="text-center text-slate-600 text-[10px] mt-4">VIRA App Version 2.4.0 (Build 892)</p>
        </div>
      </div>
    </>
  );
}
