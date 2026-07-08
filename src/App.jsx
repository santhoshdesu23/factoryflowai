import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import OrdersView from './components/OrdersView';
import ScheduleView from './components/ScheduleView';
import SimulatorView from './components/SimulatorView';
import ReportsView from './components/ReportsView';
import LoginView from './components/LoginView';
import AIChat from './components/AIChat';
import confetti from 'canvas-confetti';
import { Bell, RefreshCw, Sparkles, X, Activity } from 'lucide-react';

const INITIAL_ORDERS = [
  { id: '#ORD-101', customer: 'AeroSpace Corp', product: 'Turbine Blade', quantity: 50, deadline: '2026-07-09', priority: 'Critical', status: 'On Schedule', machine: 'Machine A' },
  { id: '#ORD-102', customer: 'Tesla Motors', product: 'Li-Ion Assembly', quantity: 120, deadline: '2026-07-10', priority: 'High', status: 'On Schedule', machine: 'Machine B' },
  { id: '#ORD-103', customer: 'General Electric', product: 'Turbogenerator', quantity: 30, deadline: '2026-07-08', priority: 'Medium', status: 'On Schedule', machine: 'Machine C' },
  { id: '#ORD-104', customer: 'Siemens Energy', product: 'PL Controller', quantity: 200, deadline: '2026-07-11', priority: 'Low', status: 'On Schedule', machine: 'Machine B' },
  { id: '#ORD-105', customer: 'Boeing Inc', product: 'Jet Engine Ring', quantity: 15, deadline: '2026-07-15', priority: 'Critical', status: 'On Schedule', machine: 'Machine A' },
  { id: '#ORD-106', customer: 'Intel Labs', product: 'Silicon Wafer', quantity: 500, deadline: '2026-07-12', priority: 'High', status: 'On Schedule', machine: 'Machine D' }
];

const INITIAL_ALERTS = [
  { id: 1, type: 'info', message: 'Production Schedule compiled successfully for morning shift.', time: '08:00 AM' },
  { id: 2, type: 'success', message: 'Machine D completed wafer batch queue 3 hours early.', time: '08:32 AM' },
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);
  const [activeDisruption, setActiveDisruption] = useState(null);
  const [recoveryApplied, setRecoveryApplied] = useState(false);
  const [loadingDisruption, setLoadingDisruption] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Factory Stats
  const [stats, setStats] = useState({
    activeOrders: INITIAL_ORDERS.length,
    machinesRunning: 4,
    delayedOrders: 0,
    efficiency: 92,
    healthScore: 98
  });

  // Keep track of total active orders count
  useEffect(() => {
    setStats(prev => ({
      ...prev,
      activeOrders: orders.length
    }));
  }, [orders]);

  // Toast Dispatcher Helper
  const showToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Simulate Disruption Flow
  const simulateDisruption = (disruption) => {
    setActiveDisruption(null);
    setRecoveryApplied(false);
    setLoadingDisruption(true);
    showToast(`Simulating event streams: "${disruption.title}" ...`, 'info');

    // Simulate 2 seconds AI analysis time
    setTimeout(() => {
      setLoadingDisruption(false);
      setActiveDisruption(disruption);
      
      // Update factory metrics depending on simulated failure
      let machinesRunning = 4;
      let delayedOrders = 0;
      let efficiency = 92;
      let healthScore = 98;

      // Deep copy orders to adjust individual statuses
      const updatedOrders = orders.map(o => {
        // Reset any past state
        let status = 'On Schedule';
        let machine = o.machine;

        if (disruption.id === 'machine_failure') {
          machinesRunning = 3;
          delayedOrders = 2;
          efficiency = 71;
          healthScore = 64;
          if (o.id === '#ORD-101' || o.id === '#ORD-105') {
            status = 'Delayed';
          }
        } 
        else if (disruption.id === 'supplier_delay') {
          delayedOrders = 1;
          efficiency = 82;
          healthScore = 78;
          if (o.id === '#ORD-102') {
            status = 'Delayed';
          }
        } 
        else if (disruption.id === 'urgent_order') {
          delayedOrders = 0;
          efficiency = 88;
          healthScore = 90;
          // Orders delayed due to premium bottleneck shifts
        } 
        else if (disruption.id === 'worker_absent') {
          delayedOrders = 1;
          efficiency = 87;
          healthScore = 85;
          if (o.id === '#ORD-104') {
            status = 'Delayed';
          }
        } 
        else if (disruption.id === 'material_shortage') {
          delayedOrders = 1;
          efficiency = 78;
          healthScore = 74;
          if (o.id === '#ORD-106') {
            status = 'Delayed';
          }
        } 
        else if (disruption.id === 'power_outage') {
          machinesRunning = 0;
          delayedOrders = 6;
          efficiency = 0;
          healthScore = 12;
          status = 'Delayed';
        }

        return { ...o, status, machine };
      });

      setOrders(updatedOrders);
      setStats({
        activeOrders: updatedOrders.length,
        machinesRunning,
        delayedOrders,
        efficiency,
        healthScore
      });

      // Add to notifications stream
      const newAlert = {
        id: Date.now(),
        type: 'critical',
        message: `🚨 AI Incident Telemetry Alert: ${disruption.title} detected. Root Cause: ${disruption.analysis.rootCause}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actionLabel: 'Check Planner'
      };
      setAlerts(prev => [newAlert, ...prev]);
      showToast(`Warning: ${disruption.title} declared. AI Resolution online.`, 'error');

    }, 2000);
  };

  // Deploy Recovery Routing Plan
  const applyRecovery = () => {
    if (!activeDisruption) return;

    // Trigger Success Confetti Animation
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 }
    });

    setRecoveryApplied(true);

    // AI optimization values
    const updatedOrders = orders.map(o => {
      let status = o.status;
      let machine = o.machine;

      if (activeDisruption.id === 'machine_failure') {
        // Reroute from Machine A to Machine C or D
        if (o.id === '#ORD-101') {
          machine = 'Machine C';
          status = 'Recovered';
        }
        if (o.id === '#ORD-105') {
          machine = 'Machine D';
          status = 'Recovered';
        }
      } 
      else if (activeDisruption.id === 'supplier_delay') {
        if (o.id === '#ORD-102') {
          status = 'Recovered';
        }
      } 
      else if (activeDisruption.id === 'worker_absent') {
        if (o.id === '#ORD-104') {
          status = 'Recovered';
        }
      } 
      else if (activeDisruption.id === 'material_shortage') {
        if (o.id === '#ORD-106') {
          status = 'Recovered';
        }
      } 
      else if (activeDisruption.id === 'power_outage') {
        // Standby generators online, machines restart
        status = 'Recovered';
      }

      return { ...o, status, machine };
    });

    setOrders(updatedOrders);
    setStats(prev => ({
      ...prev,
      machinesRunning: activeDisruption.id === 'power_outage' ? 4 : prev.machinesRunning + 1 > 4 ? 4 : prev.machinesRunning + 1,
      delayedOrders: 0,
      efficiency: 94,
      healthScore: 98
    }));

    // Add success notification
    const newAlert = {
      id: Date.now(),
      type: 'success',
      message: `✨ AI Optimization Deployed: Rerouting jobs to backup nodes completed in 12ms. Expected savings: ${
        activeDisruption.id === 'machine_failure' ? '$32,400' : '$18,500'
      }`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setAlerts(prev => [newAlert, ...prev]);
    showToast('AI Recovery Plan deployed. Schedule normalized of delays!', 'success');
  };

  // User tab router switch
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView stats={stats} alerts={alerts} activeDisruption={activeDisruption} />;
      case 'orders':
        return <OrdersView orders={orders} setOrders={setOrders} showToast={showToast} />;
      case 'schedule':
        return (
          <ScheduleView 
            orders={orders} 
            activeDisruption={activeDisruption} 
            recoveryApplied={recoveryApplied} 
          />
        );
      case 'simulator':
        return (
          <SimulatorView 
            activeDisruption={activeDisruption} 
            simulateDisruption={simulateDisruption} 
            loading={loadingDisruption} 
            recoveryApplied={recoveryApplied} 
            applyRecovery={applyRecovery} 
          />
        );
      case 'reports':
        return (
          <ReportsView 
            activeDisruption={activeDisruption} 
            recoveryApplied={recoveryApplied} 
            stats={stats} 
            showToast={showToast} 
          />
        );
      default:
        return <DashboardView stats={stats} alerts={alerts} activeDisruption={activeDisruption} />;
    }
  };

  if (!isLoggedIn) {
    return <LoginView onLogin={() => {
      setIsLoggedIn(true);
      showToast('Welcome, Operator: control room access token unlocked.', 'success');
    }} />;
  }

  return (
    <div className="min-h-screen pl-64 text-slate-100 flex flex-col relative">
      {/* Sidebar navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={() => {
          setIsLoggedIn(false);
          setActiveTab('dashboard');
          setActiveDisruption(null);
          setRecoveryApplied(false);
          setOrders(INITIAL_ORDERS);
        }} 
        healthScore={stats.healthScore} 
      />

      {/* Top Navbar */}
      <header className="h-20 border-b border-white/[0.06] bg-[rgba(12,13,33,0.4)] backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Activity className="text-purple-500 w-5 h-5 animate-pulse" />
          <div className="text-xs uppercase font-extrabold tracking-widest text-slate-400">
            Node Status: <span className="text-green-400">ONLINE</span>
          </div>
        </div>

        {/* Action Widgets */}
        <div className="flex items-center gap-4">
          {/* Active warnings notifier icon */}
          {stats.delayedOrders > 0 && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-red-500/10 border border-red-500/25 text-red-500 rounded-lg text-[10px] font-bold animate-pulse">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping"></span>
              <span>{stats.delayedOrders} FAULTS DELAYING QUEUES</span>
            </div>
          )}

          {/* Quick Refresh simulation */}
          <button 
            onClick={() => {
              setActiveDisruption(null);
              setRecoveryApplied(false);
              setOrders(INITIAL_ORDERS);
              setStats({
                activeOrders: INITIAL_ORDERS.length,
                machinesRunning: 4,
                delayedOrders: 0,
                efficiency: 92,
                healthScore: 98
              });
              setAlerts(INITIAL_ALERTS);
              showToast('System variables reset to default optimal shifts.', 'info');
            }}
            className="p-2 border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 rounded-xl transition-all"
            title="Reset system simulator variables"
          >
            <RefreshCw className="w-4 h-4 text-purple-400" />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-8 overflow-y-auto pb-24">
        {renderContent()}
      </main>

      {/* Floating AI Chat Assistant */}
      <AIChat 
        disruption={activeDisruption} 
        recoveryApplied={recoveryApplied} 
        stats={stats} 
        triggerRecovery={applyRecovery} 
      />

      {/* Toast Notification Container */}
      <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-2 max-w-sm">
        {toasts.map(t => (
          <div 
            key={t.id} 
            className={`p-4 rounded-xl border flex items-center justify-between shadow-2xl gap-3 animate-slideIn ${
              t.type === 'success' 
                ? 'bg-green-950/20 border-green-500/30 text-green-400' 
                : t.type === 'error' 
                ? 'bg-red-950/20 border-red-500/30 text-red-400' 
                : 'bg-indigo-950/20 border-indigo-500/30 text-indigo-300'
            }`}
          >
            <span className="text-xs font-semibold">{t.message}</span>
            <button 
              onClick={() => setToasts(prev => prev.filter(item => item.id !== t.id))}
              className="text-slate-450 hover:text-slate-250"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
