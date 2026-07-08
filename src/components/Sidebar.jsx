import React from 'react';
import { 
  LayoutDashboard, 
  Package, 
  Calendar, 
  AlertTriangle, 
  FileText, 
  LogOut, 
  Cpu,
  Activity
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, onLogout, healthScore = 98 }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'Production Orders', icon: Package },
    { id: 'schedule', label: 'Schedule Timeline', icon: Calendar },
    { id: 'simulator', label: 'Disruption AI', icon: AlertTriangle },
    { id: 'reports', label: 'PDF Reports', icon: FileText },
  ];

  return (
    <aside className="w-64 fixed inset-y-0 left-0 bg-[rgba(12,13,33,0.7)] backdrop-blur-xl border-r border-white/[0.06] flex flex-col z-20">
      {/* Brand Header */}
      <div className="h-20 flex items-center px-6 border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-tr from-blue-500 to-purple-600 rounded-xl border border-purple-400/20 shadow-md">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-slate-100 text-lg leading-tight">FactoryFlow AI</h2>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold bg-slate-900 border border-slate-700/30 px-1.5 py-0.5 rounded">Control Room</span>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 py-6 px-4 space-y-1.5">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive 
                  ? 'bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-purple-500/30 text-white shadow-lg shadow-purple-500/5 glow-purple'
                  : 'text-slate-400 border border-transparent hover:text-slate-200 hover:bg-white/[0.03]'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-purple-400' : 'text-slate-400'}`} />
              <span>{item.label}</span>
              {item.id === 'simulator' && (
                <span className="ml-auto w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Health Info Block */}
      <div className="px-6 py-4 border-t border-white/[0.06] bg-slate-950/40">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
            <Activity className="w-3.5 h-3.5 text-green-400 animate-pulse" />
            <span>AI ENGINE STATUS</span>
          </div>
          <span className={`text-xs font-bold ${healthScore > 90 ? 'text-green-400' : healthScore > 75 ? 'text-yellow-400' : 'text-red-400'}`}>
            {healthScore}%
          </span>
        </div>
        
        {/* Simple Progress Bar */}
        <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all duration-500 ${
              healthScore > 90 ? 'bg-green-500' : healthScore > 75 ? 'bg-yellow-500' : 'bg-red-500'
            }`} 
            style={{ width: `${healthScore}%` }}
          ></div>
        </div>
        <p className="text-[10px] text-slate-500 mt-1 leading-tight">
          Monitoring {healthScore > 90 ? '124 telemetry nodes active' : 'Critical disruptions detected'}
        </p>
      </div>

      {/* Logout Row */}
      <div className="p-4 border-t border-white/[0.06] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img 
            src="https://images.unsplash.com/photo-1544717297-fa95b6ee9643?q=80&w=100&auto=format&fit=crop" 
            alt="Operator profile"
            className="w-10 h-10 rounded-full border border-slate-700 object-cover"
          />
          <div>
            <h4 className="text-xs font-semibold text-slate-200">S. Santhosh</h4>
            <span className="text-[10px] text-slate-400">Factory Manager</span>
          </div>
        </div>

        <button 
          onClick={onLogout}
          className="p-2 text-slate-400 hover:text-red-400 rounded-lg hover:bg-slate-900 border border-slate-800/50 transition-colors"
          title="Sign Out"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
}
