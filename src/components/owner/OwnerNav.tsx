import { useState } from 'react';
import { Home, Car, Wrench, User } from 'lucide-react';

interface OwnerNavProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
}

const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'mycar', icon: Car, label: 'My Car' },
    { id: 'service', icon: Wrench, label: 'Service' },
    { id: 'profile', icon: User, label: 'Profile' },
];

export default function OwnerNav({ activeTab, onTabChange }: OwnerNavProps) {
    return (
        <nav className="fixed bottom-0 left-0 right-0 h-20 glass-panel border-t border-white/10 flex justify-around items-center px-4 pb-2 z-50 max-w-md mx-auto rounded-t-2xl">
            {navItems.map((item) => (
                <button
                    key={item.id}
                    onClick={() => onTabChange(item.id)}
                    className={`flex flex-col items-center gap-1 transition-all cursor-pointer px-3 py-1 ${activeTab === item.id
                            ? 'text-primary'
                            : 'text-slate-500 hover:text-white'
                        }`}
                >
                    <item.icon
                        className={`w-5 h-5 ${activeTab === item.id
                                ? 'drop-shadow-[0_0_8px_rgba(13,127,242,0.8)]'
                                : ''
                            }`}
                        strokeWidth={activeTab === item.id ? 2.5 : 2}
                    />
                    <span className="text-[10px] font-medium">{item.label}</span>
                    {activeTab === item.id && (
                        <span className="w-1 h-1 rounded-full bg-primary" />
                    )}
                </button>
            ))}
        </nav>
    );
}
