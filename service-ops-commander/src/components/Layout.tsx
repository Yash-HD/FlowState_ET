import { Link, useLocation } from 'react-router-dom';
import { clsx } from 'clsx';
import { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/' },
    { name: 'Schedule', path: '/schedule' },
    { name: 'Inventory', path: '/inventory' },
    { name: 'Technicians', path: '/technicians' },
  ];

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background-dark text-slate-200 font-sans selection:bg-primary selection:text-white relative">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2583&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat opacity-10 z-0 pointer-events-none"></div>
      <div className="absolute inset-0 bg-background-dark/90 z-0 pointer-events-none"></div>

      {/* Header */}
      <header className="relative z-20 flex items-center justify-between border-b border-glass-border bg-background-dark/80 backdrop-blur-md px-6 py-4 shrink-0">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3 text-primary">
            <span className="material-symbols-outlined text-4xl">local_shipping</span>
            <div className="flex flex-col">
              <h1 className="text-xl font-bold tracking-tight text-white leading-none font-display">Service Ops Commander</h1>
              <span className="text-[10px] text-slate-400 font-medium tracking-widest uppercase">Mahindra / Hero MotoCorp</span>
            </div>
          </div>
          
          {/* Search */}
          <div className="hidden md:flex items-center bg-slate-800/50 rounded-lg px-3 py-1.5 border border-glass-border w-64 focus-within:border-primary/50 transition-colors">
            <span className="material-symbols-outlined text-slate-400 text-sm">search</span>
            <input 
              type="text" 
              placeholder="Search VIN, Job Card, or Part..." 
              className="bg-transparent border-none text-sm text-white placeholder-slate-400 focus:ring-0 w-full focus:outline-none ml-2"
            />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={clsx(
                  "transition-colors relative py-1",
                  location.pathname === item.path 
                    ? "text-primary after:absolute after:bottom-[-22px] after:left-0 after:w-full after:h-0.5 after:bg-primary" 
                    : "text-slate-400 hover:text-white"
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="h-6 w-px bg-glass-border"></div>

          <div className="flex items-center gap-3">
            <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-1.5 right-1.5 size-2 bg-accent-red rounded-full animate-pulse"></span>
            </button>
            
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-white leading-none">Priya Sharma</p>
                <p className="text-xs text-primary mt-1">Center Manager</p>
              </div>
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1xGmAOC7HPiPRJn3sqG_9Wc-_dx2dH1FA86QGIXGB-Po1o0_SJvnLzx5TFUqkssKg0z2bk7vRZs0WY22cinaLh6T1P-OthSIsK41UmFS2Ptb8NGXcSDPJ6PX2z2TuRX9HgtwEog7SaFAOSc12nsSkt2g2bGJaoNEWon_sOnrI0kwkNZvGb7nUwpHM5eZAquXG48SbT34tiVGKPbVgicHm5kPZpvUtwPiOal4NUMkrvRM57hkfDSTZHGok11fTnzrVoANU0g06OeU" 
                alt="Profile" 
                className="size-10 rounded-full border-2 border-primary/30 object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 overflow-hidden p-6">
        {children}
      </main>
    </div>
  );
}
