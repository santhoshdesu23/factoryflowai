import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend
} from 'recharts';
import { 
  Package, 
  Workflow, 
  AlertOctagon, 
  TrendingUp, 
  Heart,
  AlertTriangle,
  CheckCircle,
  Clock,
  ArrowUpRight,
  TrendingDown
} from 'lucide-react';

export default function DashboardView({ stats, alerts, activeDisruption }) {
  // Chart 1: Production Timeline (Area chart of hourly units output)
  const productionTimelineData = [
    { name: '08:00', Target: 100, Actual: 98 },
    { name: '10:00', Target: 120, Actual: 115 },
    { name: '12:00', Target: 140, Actual: stats.efficiency < 80 ? 95 : 138 },
    { name: '14:00', Target: 130, Actual: stats.efficiency < 80 ? 80 : 125 },
    { name: '16:00', Target: 150, Actual: stats.efficiency < 80 ? 70 : 145 },
    { name: '18:00', Target: 160, Actual: stats.efficiency < 80 ? 65 : 155 },
  ];

  // Chart 2: Machine Utilization (%)
  const machineUtilizationData = [
    { name: 'Machine A', Utilization: stats.machinesRunning >= 4 ? 82 : stats.machinesRunning === 3 ? 0 : 45 },
    { name: 'Machine B', Utilization: stats.efficiency < 80 ? 96 : 78 },
    { name: 'Machine C', Utilization: stats.efficiency < 80 ? 92 : 64 },
    { name: 'Machine D', Utilization: 45 },
  ];

  // Chart 3: Order Status (Donut Chart)
  // Adjust segments based on current delay stats
  const orderStatusData = [
    { name: 'On Schedule', value: stats.activeOrders - stats.delayedOrders, color: '#3b82f6' },
    { name: 'Delayed', value: stats.delayedOrders, color: '#ef4444' },
    { name: 'Complete (Today)', value: 12, color: '#10b981' },
  ];

  // Chart 4: Daily Output (Weekly Comparison)
  const dailyOutputData = [
    { name: 'Mon', Output: 720 },
    { name: 'Tue', Output: 750 },
    { name: 'Wed', Output: stats.efficiency < 85 ? 610 : 790 },
    { name: 'Thu', Output: stats.efficiency < 85 ? 580 : 810 },
    { name: 'Fri', Output: 820 },
    { name: 'Sat', Output: 450 },
  ];

  const kpis = [
    { 
      title: 'Active Orders', 
      value: stats.activeOrders, 
      change: '+4 vs yesterday', 
      isPositive: true, 
      icon: Package, 
      colorClass: 'text-blue-400 bg-blue-500/10 border-blue-500/20' 
    },
    { 
      title: 'Machines Running', 
      value: `${stats.machinesRunning}/4`, 
      change: stats.machinesRunning === 4 ? 'Optimal load' : '1 offline', 
      isPositive: stats.machinesRunning === 4, 
      icon: Workflow, 
      colorClass: stats.machinesRunning === 4 ? 'text-green-400 bg-green-500/10 border-green-500/20' : 'text-red-400 bg-red-500/10 border-red-500/20' 
    },
    { 
      title: 'Delayed Orders', 
      value: stats.delayedOrders, 
      change: stats.delayedOrders > 0 ? `+${stats.delayedOrders} alerts pending` : 'All green', 
      isPositive: stats.delayedOrders === 0, 
      icon: AlertOctagon, 
      colorClass: stats.delayedOrders > 0 ? 'text-red-400 bg-red-500/10 border-red-500/25 animate-pulse glow-red' : 'text-slate-400 bg-slate-500/10 border-slate-500/20' 
    },
    { 
      title: 'Production Efficiency', 
      value: `${stats.efficiency}%`, 
      change: stats.efficiency >= 90 ? '+2.4% shift avg' : `${(92 - stats.efficiency).toFixed(1)}% drop`, 
      isPositive: stats.efficiency >= 90, 
      icon: TrendingUp, 
      colorClass: stats.efficiency >= 90 ? 'text-purple-400 bg-purple-500/10 border-purple-500/20' : 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20' 
    },
    { 
      title: 'AI Health Score', 
      value: `${stats.healthScore}%`, 
      change: stats.healthScore > 90 ? 'System stable' : 'Intervention suggested', 
      isPositive: stats.healthScore > 90, 
      icon: Heart, 
      colorClass: stats.healthScore > 90 ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' : 'text-rose-500 bg-rose-500/10 border-rose-500/20' 
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-300 via-indigo-100 to-purple-300 bg-clip-text text-transparent">
            Control Room Dashboard
          </h1>
          <p className="text-xs text-slate-400 mt-1 uppercase font-semibold tracking-wider">
            Realtime Telemetry & AI Agent Supervisor
          </p>
        </div>
        
        {/* Status banner */}
        {activeDisruption ? (
          <div className="flex items-center gap-3 px-4 py-2 border border-red-500/30 bg-red-950/20 rounded-xl animate-pulse">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span>
            <div className="text-xs">
              <span className="font-bold text-red-400">Live Disruption Active: </span>
              <span className="text-slate-300">{activeDisruption.title}</span>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3 px-4 py-2 border border-green-500/20 bg-green-950/10 rounded-xl">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            <div className="text-xs">
              <span className="font-bold text-green-400">Factory Flow Status: </span>
              <span className="text-slate-300">Optimal Output Stream</span>
            </div>
          </div>
        )}
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div key={idx} className="glass-panel glass-panel-hover rounded-2xl p-5 border border-white/5 relative overflow-hidden flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">{kpi.title}</span>
                <span className={`p-1.5 rounded-lg border ${kpi.colorClass}`}>
                  <Icon className="w-4 h-4" />
                </span>
              </div>
              <div className="mt-4">
                <span className="text-2xl md:text-3xl font-extrabold text-slate-100 tracking-tight">{kpi.value}</span>
                <div className="flex items-center gap-1.5 mt-1.5">
                  {kpi.isPositive ? (
                    <TrendingUp className="w-3 h-3 text-green-400" />
                  ) : (
                    <TrendingDown className="w-3 h-3 text-red-400" />
                  )}
                  <span className={`text-[10px] font-semibold text-slate-400`}>
                    {kpi.change}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Chart 1: Production Timeline */}
        <div className="glass-panel rounded-2xl p-5 border border-white/5 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-slate-200">Production Timeline (Units/Hr)</h3>
            <span className="text-[10px] font-medium bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded">Hourly Stream</span>
          </div>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={productionTimelineData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111226', borderColor: '#3b82f640', borderRadius: '12px' }}
                  labelStyle={{ color: '#94a3b8', fontSize: '11px', fontWeight: 'bold' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
                <Area type="monotone" dataKey="Actual" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorActual)" />
                <Area type="monotone" dataKey="Target" stroke="#8b5cf6" strokeWidth={1} strokeDasharray="4 4" fillOpacity={1} fill="url(#colorTarget)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Machine Utilization */}
        <div className="glass-panel rounded-2xl p-5 border border-white/5 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-slate-200">Machine Utilization Rate (%)</h3>
            <span className="text-[10px] font-medium bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded">Telemetries</span>
          </div>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={machineUtilizationData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111226', borderColor: '#3b82f640', borderRadius: '12px' }}
                  labelStyle={{ color: '#94a3b8', fontSize: '11px', fontWeight: 'bold' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Bar dataKey="Utilization" radius={[6, 6, 0, 0]}>
                  {machineUtilizationData.map((entry, index) => {
                    // machine failure color highlights
                    const isFailed = entry.Utilization === 0;
                    return (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={isFailed ? '#ef4444' : entry.Utilization > 85 ? 'url(#purpleGrad)' : 'url(#blueGrad)'} 
                      />
                    );
                  })}
                </Bar>
                <defs>
                  <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity={0.6} />
                  </linearGradient>
                  <linearGradient id="purpleGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity={0.6} />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Order Status Donut */}
        <div className="glass-panel rounded-2xl p-5 border border-white/5 flex flex-col">
          <h3 className="text-sm font-bold text-slate-200 mb-4">Active Order Allocation</h3>
          <div className="h-[220px] w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={orderStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {orderStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111226', borderColor: '#3b82f640', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '12px', color: '#f8fafc' }}
                />
                <Legend formatter={(value) => <span className="text-xs text-slate-400">{value}</span>} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Daily Output */}
        <div className="glass-panel rounded-2xl p-5 border border-white/5 flex flex-col">
          <h3 className="text-sm font-bold text-slate-200 mb-4">Daily Manufactured Units (Avg)</h3>
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyOutputData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111226', borderColor: '#3b82f640', borderRadius: '12px' }}
                  labelStyle={{ color: '#94a3b8', fontSize: '11px', fontWeight: 'bold' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Bar dataKey="Output" fill="url(#violetGrad)" radius={[4, 4, 0, 0]} />
                <defs>
                  <linearGradient id="violetGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4f46e5" />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity={0.5} />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Alerts Panel */}
      <div className="glass-panel rounded-2xl p-5 border border-white/5">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-purple-400" />
            <h3 className="text-sm font-bold text-slate-200">Recent AI Analytical Operations</h3>
          </div>
          <span className="text-[10px] text-slate-400 font-semibold px-2 py-0.5 bg-slate-900 border border-slate-800 rounded">
            Live Stream
          </span>
        </div>
        <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
          {alerts.map((alert) => {
            const isDanger = alert.type === 'critical';
            return (
              <div 
                key={alert.id} 
                className={`p-3.5 rounded-xl border flex items-center justify-between gap-4 transition-all hover:bg-white/[0.01] ${
                  isDanger 
                    ? 'bg-red-500/[0.03] border-red-500/20' 
                    : alert.type === 'success' 
                    ? 'bg-green-500/[0.03] border-green-500/20' 
                    : 'bg-blue-500/[0.03] border-blue-500/20'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`p-1.5 rounded-lg border ${
                    isDanger 
                      ? 'text-red-400 bg-red-500/10 border-red-500/10' 
                      : alert.type === 'success'
                      ? 'text-green-400 bg-green-500/10 border-green-500/10'
                      : 'text-blue-400 bg-blue-500/10 border-blue-500/10'
                  }`}>
                    {isDanger ? <AlertOctagon className="w-4 h-4" /> : alert.type === 'success' ? <CheckCircle className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-slate-200">{alert.message}</p>
                    <span className="text-[9px] text-slate-500 font-medium block mt-0.5">{alert.time}</span>
                  </div>
                </div>
                {alert.actionLabel && (
                  <button className="flex items-center gap-1 text-[10px] font-bold text-purple-400 hover:text-purple-300 bg-purple-500/5 hover:bg-purple-500/10 border border-purple-500/20 rounded-lg px-2.5 py-1.5 transition-all">
                    <span>{alert.actionLabel}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
