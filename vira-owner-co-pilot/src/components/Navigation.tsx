import { 
  Home, 
  Car, 
  Wrench, 
  User 
} from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function Navigation({ activeTab, onTabChange }: NavigationProps) {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'mycar', icon: Car, label: 'My Car' },
    { id: 'service', icon: Wrench, label: 'Service' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="absolute bottom-0 left-0 right-0 h-20 glass-panel border-t border-white/10 flex justify-between items-center px-8 pb-2 z-20 rounded-t-2xl">
      {navItems.map((item, index) => {
        // Add spacer for the middle orb if needed, though the design has the orb floating above
        // The design shows a gap between My Car and Service for the orb
        const isMiddle = index === 1; 
        
        return (
          <div key={item.id} className="flex items-center">
            <button 
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center gap-1 transition-colors group ${
                activeTab === item.id ? 'text-primary' : 'text-slate-500 hover:text-white'
              }`}
            >
              <item.icon 
                className={`w-6 h-6 ${activeTab === item.id ? 'drop-shadow-[0_0_8px_rgba(13,127,242,0.8)]' : 'group-hover:scale-110 transition-transform'}`} 
                strokeWidth={activeTab === item.id ? 2.5 : 2}
              />
              <span className="text-[10px] font-medium">{item.label}</span>
              {activeTab === item.id && item.id === 'profile' && (
                 <span className="absolute -top-1 right-2 w-2 h-2 bg-primary rounded-full animate-pulse"></span>
              )}
            </button>
            {isMiddle && <div className="w-12"></div>}
          </div>
        );
      })}
    </nav>
  );
}
