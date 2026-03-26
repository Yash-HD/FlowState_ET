import { 
  AlertTriangle, 
  Calendar, 
  Fuel, 
  Gauge, 
  TrendingUp, 
  AudioWaveform, 
  Mic 
} from 'lucide-react';

export default function HomeScreen() {
  return (
    <>
      <header className="flex items-center justify-between px-6 pt-12 pb-4 z-30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-cover bg-center border border-white/20 shadow-lg" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAS0aYmrXbwZVSLNIgiH-o9eK2IpI4PodaLWhSsk5UK7aJ79rPG8AEwFWDVqPSh5AULpsN7r_R1SkVym7qOkcjgVyc8ky86hM6hx79Yog3BUd5-RYH3Z3Tcd6yePHlYc0RuOFzIbUQptUrHbFCURLBTFWsT-iGL7_6hwIItiFq7es9HpooC0pDdgzy775s2ukl0Soq_rA_6XAUY2rQmVJEhZYpFx_MxxrzZzBhc7UXV__QxqVKMyOmXyxikjU9rWii4inKuP0i8sz8')" }}></div>
          <div>
            <h1 className="text-white text-lg font-bold leading-tight">Hello, Rahul</h1>
            <p className="text-xs text-slate-400">XUV700 AX7 L • MH-01-AB-1234</p>
          </div>
        </div>
        <div className="flex items-center bg-white/5 rounded-full p-1 border border-white/10">
          <span className="text-[10px] font-medium text-white px-2">EN</span>
          <div className="relative inline-block w-8 h-4 align-middle select-none transition duration-200 ease-in">
            <input className="toggle-checkbox absolute block w-4 h-4 rounded-full bg-white border-4 appearance-none cursor-pointer transition-all duration-300 left-0 checked:left-4 border-slate-700 checked:border-primary" id="toggle" name="toggle" type="checkbox"/>
            <label className="toggle-label block overflow-hidden h-4 rounded-full bg-slate-700 cursor-pointer" htmlFor="toggle"></label>
          </div>
          <span className="text-[10px] font-medium text-slate-400 px-2">HI</span>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-6 pb-32 z-10 no-scrollbar">
        {/* 3D Car Visual */}
        <section className="relative w-full aspect-[4/3] mb-6 animate-float">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent rounded-2xl border border-white/10 overflow-hidden shadow-neon">
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <img 
                className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)] filter brightness-90 contrast-125 sepia-[0.2] hue-rotate-[190deg] saturate-[0.8]" 
                alt="Futuristic wireframe render of a Mahindra SUV side profile" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0dIaDt_6jruTWBnTPu6gl2-BXlLoBBEWe85T2CHrf9EA9PjWxoNeiFoc9HEi-msY9fRF16Wts341qf9r8O8d7ora3ohHu0QpRnXLbY8uuwCDPh1RAaFkkAOcPgqywOkzG326XPIvAHsniGS6KNDrwKy_9B-6JSHLNLO1PleAca0NbIWkNHWvSHnsuGQu0ud8VC1Gn6lveWYFNca9fgJ2zPUukptmoTidO2ZIq3REh8DHyMC31qM8MkX4LvinpChTlQv2I_2jUWsg"
              />
            </div>
            <div className="absolute top-4 right-4 flex flex-col items-end">
              <div className="text-[10px] text-primary font-mono tracking-widest mb-1">HEALTH SCORE</div>
              <div className="text-4xl font-bold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                84<span className="text-lg text-primary">%</span>
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-primary/5 rounded-full blur-3xl animate-pulse-slow -z-10"></div>
          </div>
        </section>

        {/* Alert Card */}
        <section className="mb-6">
          <div className="glass-panel rounded-xl p-5 border-l-4 border-l-accent-amber relative overflow-hidden group hover:bg-white/5 transition-all cursor-pointer">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent-amber/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="text-accent-amber animate-pulse w-5 h-5" />
                <span className="text-xs font-bold text-accent-amber tracking-wider uppercase">Action Required</span>
              </div>
              <span className="text-[10px] text-slate-400">COGNOS AI • 2m ago</span>
            </div>
            <h3 className="text-white font-bold text-lg leading-tight mb-2">Brake Pad Replacement Recommended</h3>
            <p className="text-slate-300 text-sm mb-4">Predictive analysis indicates 18 days of optimal performance remaining based on your driving patterns.</p>
            <div className="flex flex-col gap-3">
              <button className="w-full py-3 px-4 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-md flex items-center justify-center gap-2 transition-all group-hover:border-primary/50 shadow-lg cursor-pointer">
                <Calendar className="text-primary w-4 h-4" />
                <span className="text-sm font-semibold text-white">Book Saturday Morning</span>
              </button>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="grid grid-cols-2 gap-4 mb-24">
          <div className="glass-panel rounded-xl p-4 flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
              <Fuel className="text-slate-400 w-5 h-5" />
              <span className="text-[10px] text-slate-500 uppercase">Range</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">420<span className="text-sm font-normal text-slate-400 ml-1">km</span></div>
              <div className="w-full bg-white/10 h-1 mt-2 rounded-full overflow-hidden">
                <div className="bg-primary w-[75%] h-full"></div>
              </div>
            </div>
          </div>
          <div className="glass-panel rounded-xl p-4 flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
              <Gauge className="text-slate-400 w-5 h-5" />
              <span className="text-[10px] text-slate-500 uppercase">Efficiency</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-emerald-400">14.2<span className="text-sm font-normal text-slate-400 ml-1">km/l</span></div>
              <div className="text-[10px] text-emerald-500 mt-1 flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" /> +2.4% vs last week
              </div>
            </div>
          </div>
        </section>

        {/* Floating Orb & Button */}
        <div className="absolute bottom-[100px] left-1/2 -translate-x-1/2 w-[120px] h-[120px] z-40 pointer-events-none">
          <div className="orb animate-orb-breathe flex items-center justify-center w-full h-full rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.8),rgba(13,127,242,0.8)_20%,rgba(5,5,5,1)_100%)] shadow-[0_0_30px_rgba(13,127,242,0.6),inset_0_0_20px_rgba(13,127,242,1)] relative">
              <AudioWaveform className="w-10 h-10 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
              <div className="absolute inset-0 rounded-full border border-primary/30 animate-pulse-slow"></div>
          </div>
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
            <span className="text-xs font-bold text-white tracking-[0.2em] uppercase opacity-80">VIRA Listening</span>
          </div>
        </div>

        <div className="absolute bottom-24 left-0 right-0 px-6 z-30 flex justify-center pointer-events-none">
          <button className="pointer-events-auto bg-gradient-to-r from-primary to-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-neon hover:shadow-neon-amber transition-all transform hover:scale-105 flex items-center gap-2 cursor-pointer">
            <Mic className="w-5 h-5" />
            Speak to VIRA
          </button>
        </div>
      </div>
    </>
  );
}
