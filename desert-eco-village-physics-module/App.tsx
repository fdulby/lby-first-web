import React, { useState } from 'react';
import { LayoutDashboard, Sun, Droplets, Thermometer, Menu } from 'lucide-react';
import { ViewState, NavItem } from './types';
import { DashboardView } from './views/DashboardView';
import EnvironmentView from './views/EnvironmentView';
import EnergyView from './views/EnergyView';
import WaterView from './views/WaterView';

const NAV_ITEMS: NavItem[] = [
  { id: ViewState.DASHBOARD, label: 'Mission Control', icon: <LayoutDashboard size={20} /> },
  { id: ViewState.ENVIRONMENT, label: 'Environment', icon: <Thermometer size={20} /> },
  { id: ViewState.ENERGY, label: 'Energy Storage', icon: <Sun size={20} /> },
  { id: ViewState.WATER, label: 'Water Systems', icon: <Droplets size={20} /> },
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return <DashboardView onChangeView={setCurrentView} />;
      case ViewState.ENVIRONMENT:
        return <EnvironmentView />;
      case ViewState.ENERGY:
        return <EnergyView />;
      case ViewState.WATER:
        return <WaterView />;
      default:
        return <DashboardView onChangeView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen flex font-sans bg-transparent">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-slate-850/95 backdrop-blur-sm text-sand-100 transform transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } shadow-2xl border-r border-sand-900/50`}
      >
        <div className="p-6 border-b border-slate-700/50">
          <h1 className="text-xl font-bold text-sand-400 tracking-tight">Desert Eco-Village</h1>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">Physics Department</p>
        </div>
        <nav className="p-4 space-y-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentView(item.id);
                setIsSidebarOpen(false);
              }}
              className={`w-full flex items-center p-3 rounded-lg transition-all duration-200 ${
                currentView === item.id 
                  ? 'bg-sand-600 text-white shadow-lg translate-x-1' 
                  : 'hover:bg-slate-700/50 text-slate-300 hover:text-sand-200'
              }`}
            >
              <span className="mr-3">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
        
        <div className="absolute bottom-0 w-full p-6 border-t border-slate-700/50">
          <div className="text-xs text-slate-500">
            <p>System Status: <span className="text-green-400">Nominal</span></p>
            <p className="mt-1">Lat: 24.5° N | Long: 46.7° E</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-0 overflow-hidden relative">
        {/* Mobile Header */}
        <header className="lg:hidden bg-white/80 backdrop-blur-md border-b border-sand-200 p-4 flex items-center justify-between shadow-sm z-10">
          <span className="font-bold text-slate-800">Physics Module</span>
          <button onClick={() => setIsSidebarOpen(true)} className="text-slate-600">
            <Menu size={24} />
          </button>
        </header>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-6xl mx-auto">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;