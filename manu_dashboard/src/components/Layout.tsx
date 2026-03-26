import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
  icon: string;
  mainClassName?: string;
}

export default function Layout({ children, title, icon, mainClassName = "grid-rows-[1fr_auto]" }: LayoutProps) {
  const location = useLocation();
  const isOverview = location.pathname === '/';
  const isSupplyChain = location.pathname === '/supply-chain';

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-body antialiased overflow-hidden h-screen flex flex-col">
      <header className="h-16 shrink-0 border-b border-border-dark bg-[#101a23] px-6 flex items-center justify-between z-50 relative">
        {/* ... header content ... */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3 text-white">
            <div className="size-8 bg-primary/20 rounded flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">{icon}</span>
            </div>
            <h2 className="text-white text-lg font-bold font-display tracking-tight">{title}</h2>
          </div>
          <div className="hidden md:flex items-center bg-surface-dark/50 border border-border-dark rounded-lg h-9 w-96 px-3 gap-2">
            <span className="material-symbols-outlined text-slate-500 text-[20px]">search</span>
            <input
              className="bg-transparent border-none outline-none text-sm text-slate-300 w-full placeholder-slate-600 focus:ring-0"
              placeholder={isOverview ? "Search VIN, Batch ID, or Region..." : "Search Part ID, Shipment #, or Hub..."}
              type="text"
            />
            <span className="text-xs text-slate-600 font-mono border border-border-dark px-1.5 rounded">/</span>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <nav className="hidden lg:flex items-center gap-6">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${
                isOverview ? 'text-white border-b-2 border-primary py-5' : 'text-slate-400 hover:text-white'
              }`}
            >
              Overview
            </Link>
            <Link
              to="/supply-chain"
              className={`text-sm font-medium transition-colors ${
                isSupplyChain ? 'text-white border-b-2 border-primary py-5' : 'text-slate-400 hover:text-white'
              }`}
            >
              Supply Chain
            </Link>
          </nav>
          <div className="h-6 w-px bg-border-dark"></div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-1.5 right-1.5 size-2 bg-accent-danger rounded-full ring-2 ring-[#101a23]"></span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-white leading-none">Arjun V.</p>
                <p className="text-xs text-slate-500 mt-1">{isOverview ? "Quality Lead" : "Logistics Lead"}</p>
              </div>
              <img
                alt="User Profile Picture"
                className="size-9 rounded-full border border-border-dark object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCksScVVQUyxcH3D2ageuyZezlG5Y6YyFdkrusyzcOs3pUj9dljrqgotChlzWNJFDLgn1XUAKp6gcbb-L9qcgDztU88vzyPKT6U9Ltg3IXaVPzVpvzL-G5i_ouddz1WJyL_n2iuiLf6aqOiufJDmCHQs2zn-ERxhOsllAEbHbHMvMcFvXq7s1qLW-spIxiuMbxCC8drGlnIfTr5r6_kHcTMaHoceQH8rz7wiI6DbY1iMo3kNyGpbuMcQVNNn3jVzbFIBKsbieYTJIw"
              />
            </div>
          </div>
        </div>
      </header>
      <main className={`flex-1 grid grid-cols-12 gap-4 p-4 min-h-0 relative ${mainClassName}`}>
        {children}
      </main>
    </div>
  );
}
