import { useState } from 'react';
import Navigation from './components/Navigation';
import HomeScreen from './screens/Home';
import MyCarScreen from './screens/MyCar';
import ServiceScreen from './screens/Service';
import ProfileScreen from './screens/Profile';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen />;
      case 'mycar':
        return <MyCarScreen />;
      case 'service':
        return <ServiceScreen />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="bg-black flex items-center justify-center min-h-screen font-sans">
      <div className="mobile-container w-full h-full max-w-[480px] h-[100vh] bg-[radial-gradient(circle_at_top_center,#1a2333_0%,#050505_60%)] relative overflow-hidden flex flex-col border-x border-white/10 shadow-2xl">
        {/* Background Effects */}
        <div className="absolute inset-0 wireframe-overlay opacity-30 pointer-events-none z-0"></div>
        <div className="absolute top-[-10%] left-[-20%] w-[400px] h-[400px] bg-primary/20 rounded-full blur-[100px] pointer-events-none z-0"></div>
        <div className="absolute bottom-[-10%] right-[-20%] w-[300px] h-[300px] bg-accent-amber/10 rounded-full blur-[80px] pointer-events-none z-0"></div>

        {/* Screen Content */}
        {renderScreen()}

        {/* Navigation */}
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  );
}
