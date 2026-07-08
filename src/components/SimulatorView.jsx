import React, { useState } from 'react';
import { 
  AlertTriangle, 
  HelpCircle, 
  Cpu, 
  Settings, 
  Truck, 
  UserX, 
  Layers, 
  Zap, 
  Clock, 
  Activity, 
  Sparkles, 
  CheckCircle,
  TrendingDown
} from 'lucide-react';

export default function SimulatorView({ 
  activeDisruption, 
  simulateDisruption, 
  loading, 
  recoveryApplied, 
  applyRecovery 
}) {
  const disruptionTemplates = [
    {
      id: 'machine_failure',
      title: 'Machine Failure',
      icon: Cpu,
      color: 'bg-red-500/10 hover:bg-red-500/20 border-red-500/30 text-red-400 glow-red',
      analysis: {
        rootCause: 'Main spindle thermal runaway on Machine A.',
        impact: '3 critical customer orders bottlenecked.',
        expectedDelay: '14 hours.',
        prodLoss: '25% output decay.',
        inventoryShortage: 'None (Hardware fault).'
      },
      recovery: {
        recs: [
          'Reroute Orders #ORD-101 and #ORD-105 to Machine C queue',
          'Deploy emergency maintenance mechanics',
          'Throttle Machine D output schedule by 10% to balance energy usage'
        ],
        time: '3 Hours',
        confidence: 94
      }
    },
    {
      id: 'supplier_delay',
      title: 'Supplier Delay',
      icon: Truck,
      color: 'bg-amber-500/10 hover:bg-amber-500/20 border-amber-500/30 text-amber-450 glow-blue',
      analysis: {
        rootCause: 'Courier breakdown delayed delivery of microcontrollers by 18 hours.',
        impact: 'Order #ORD-102 assembly halted.',
        expectedDelay: '8 hours.',
        prodLoss: '12% cycle delay.',
        inventoryShortage: 'Steel Sheets and PL Controllers.'
      },
      recovery: {
        recs: [
          'Switch to localized emergency Supplier Beta',
          'Prioritize premium orders for aerospace accounts',
          'Reschedule Assembly Shift B workers'
        ],
        time: '2 Hours',
        confidence: 96
      }
    },
    {
      id: 'urgent_order',
      title: 'Urgent Customer Order',
      icon: Activity,
      color: 'bg-blue-500/10 hover:bg-blue-500/20 border-blue-500/30 text-blue-400',
      analysis: {
        rootCause: 'Boeing Inc issued expedited priority order for 75 Jet Engine Rings.',
        impact: 'Queue congestion across all active cells.',
        expectedDelay: '6 hours on standard orders.',
        prodLoss: '8% target shift deviation.',
        inventoryShortage: 'Titanium Alloys.'
      },
      recovery: {
        recs: [
          'Schedule additional overtime shift for Cell B',
          'Postpone lowpriority inventory prep on Machine D',
          'Direct raw alloy feeds to urgent cell'
        ],
        time: '1 Hour',
        confidence: 98
      }
    },
    {
      id: 'worker_absent',
      title: 'Worker Absent',
      icon: UserX,
      color: 'bg-purple-500/10 hover:bg-purple-500/20 border-purple-500/30 text-purple-400',
      analysis: {
        rootCause: 'Sudden absence of senior technician in Assembly Line 2.',
        impact: 'Line 2 operates at 40% reduced capacity.',
        expectedDelay: '4 hours.',
        prodLoss: '5% efficiency dip.',
        inventoryShortage: 'None.'
      },
      recovery: {
        recs: [
          'Reassign technician from packing center to Assembly Line 2',
          'Engage supervisory autonomous cobots in manual oversight mode',
          'Trigger shift override alerts'
        ],
        time: '45 mins',
        confidence: 91
      }
    },
    {
      id: 'material_shortage',
      title: 'Raw Material Shortage',
      icon: Layers,
      color: 'bg-pink-500/10 hover:bg-pink-500/20 border-pink-500/30 text-pink-400',
      analysis: {
        rootCause: 'Inventory mismatch in stockroom logs for silicon wafers.',
        impact: 'Semiconductor assembly cell stands idle.',
        expectedDelay: '12 hours.',
        prodLoss: '15% wafer output.',
        inventoryShortage: 'Silicon Wafers.'
      },
      recovery: {
        recs: [
          'Expedite parts allocation from Seattle staging warehouse',
          'Halt wafer feed line and cycle clean Machine B',
          'Move staff to support turbine assembly lines'
        ],
        time: '5 Hours',
        confidence: 88
      }
    },
    {
      id: 'power_outage',
      title: 'Power Outage',
      icon: Zap,
      color: 'bg-violet-500/10 hover:bg-violet-500/20 border-violet-500/30 text-violet-400 glow-purple',
      analysis: {
        rootCause: 'Substation lightning surge tripped circuit breaker 4B.',
        impact: 'All active machine schedules immediately paused.',
        expectedDelay: '1.5 hours.',
        prodLoss: '100% momentary shutdown.',
        inventoryShortage: 'None.'
      },
      recovery: {
        recs: [
          'Handoff critical systems to standby diesel generators',
          'Auto-park mechanical spindles to avoid tooling fractures',
          'Initialize phase-restart system in priority order'
        ],
        time: '30 mins',
        confidence: 99
      }
    }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-300 via-indigo-100 to-purple-300 bg-clip-text text-transparent">
          AI Disruption Simulator & Planner
        </h1>
        <p className="text-xs text-slate-400 mt-1 uppercase font-semibold tracking-wider">
          Inject Realtime Industrial Stress Telemetries to Evaluate AI Adaptations
        </p>
      </div>

      {/* Simulator Trigger buttons card */}
      <div className="glass-panel rounded-2xl p-6 border border-white/5">
        <h2 className="text-sm font-bold text-slate-200 mb-4 flex items-center gap-2">
          <Settings className="w-4 h-4 text-purple-400 animate-spin" />
          <span>Inject Simulated Disruption Events</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
          {disruptionTemplates.map((template) => {
            const Icon = template.icon;
            const isActive = activeDisruption?.id === template.id;

            return (
              <button
                key={template.id}
                disabled={loading}
                onClick={() => simulateDisruption(template)}
                className={`p-4 rounded-xl border flex flex-col items-center justify-center text-center gap-2.5 transition-all outline-none font-semibold ${
                  isActive 
                    ? 'bg-gradient-to-tr from-purple-700 to-indigo-700 border-purple-400 text-white glow-purple scale-95'
                    : template.color
                } ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:scale-[1.03] active:scale-95'}`}
              >
                <Icon className="w-6 h-6 shrink-0" />
                <span className="text-[10px] tracking-wide uppercase">{template.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Results Simulation Overlay */}
      {loading ? (
        <div className="glass-panel rounded-2xl p-12 border border-white/5 flex flex-col items-center justify-center text-center space-y-4">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 rounded-full border-4 border-purple-500/20 border-t-purple-500 animate-spin"></div>
            <div className="absolute inset-2 rounded-full border-4 border-blue-500/10 border-b-blue-500 animate-spin" style={{ animationDirection: 'reverse' }}></div>
            <Cpu className="absolute inset-5 w-6 h-6 text-purple-400 animate-pulse" />
          </div>
          <div>
            <h3 className="text-xs uppercase font-extrabold tracking-widest text-slate-400 animate-pulse">Running Neural Optimization Planner...</h3>
            <p className="text-[10px] text-slate-500 mt-1 max-w-[280px]">Scanning machine telemetry, identifying bottleneck propagation, and calculating routing solutions...</p>
          </div>
        </div>
      ) : activeDisruption ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
          {/* Panel 1: AI Disruption Analysis */}
          <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-white/[0.06] bg-red-950/15 flex items-center justify-between">
              <span className="text-xs font-bold text-red-400 uppercase tracking-widest flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-500" />
                <span>AI Disruption Diagnosis Report</span>
              </span>
              <span className="text-[9px] font-black text-red-400 bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded-full uppercase animate-pulse">
                Halt Threat
              </span>
            </div>

            <div className="p-5 flex-1 space-y-4 text-xs">
              <div className="grid grid-cols-3 py-2 border-b border-white/[0.02] items-center">
                <span className="text-slate-400 font-semibold uppercase text-[10px] tracking-wide">Root Cause</span>
                <span className="col-span-2 text-slate-200 font-medium">{activeDisruption.analysis.rootCause}</span>
              </div>
              <div className="grid grid-cols-3 py-2 border-b border-white/[0.02] items-center">
                <span className="text-slate-400 font-semibold uppercase text-[10px] tracking-wide">Incident Impact</span>
                <span className="col-span-2 text-slate-200 font-medium">{activeDisruption.analysis.impact}</span>
              </div>
              <div className="grid grid-cols-3 py-2 border-b border-white/[0.02] items-center text-red-400 font-bold">
                <span className="text-slate-400 font-semibold uppercase text-[10px] tracking-wide">Expected Delay</span>
                <span className="col-span-2 text-red-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {activeDisruption.analysis.expectedDelay}
                </span>
              </div>
              <div className="grid grid-cols-3 py-2 border-b border-white/[0.02] items-center">
                <span className="text-slate-400 font-semibold uppercase text-[10px] tracking-wide">Production Loss</span>
                <span className="col-span-2 text-slate-200 font-medium">{activeDisruption.analysis.prodLoss}</span>
              </div>
              <div className="grid grid-cols-3 py-2 items-center">
                <span className="text-slate-400 font-semibold uppercase text-[10px] tracking-wide">Inventory Shortages</span>
                <span className="col-span-2 text-slate-200 font-medium">{activeDisruption.analysis.inventoryShortage}</span>
              </div>
            </div>
          </div>

          {/* Panel 2: AI Recovery Recommendations */}
          <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-white/[0.06] bg-purple-950/15 flex items-center justify-between">
              <span className="text-xs font-bold text-purple-400 uppercase tracking-widest flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>Autonomous AI Recovery Plan</span>
              </span>
              <span className="text-[9px] font-black text-purple-300 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded-full uppercase">
                Optimized
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between">
              {/* Recommendations list */}
              <div className="space-y-3">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Plan Recommendations</h4>
                <ul className="space-y-2.5">
                  {activeDisruption.recovery.recs.map((rec, id) => (
                    <li key={id} className="flex items-start gap-2.5 text-xs text-slate-300 font-medium">
                      <CheckCircle className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stats & Button Row */}
              <div className="mt-6 pt-5 border-t border-white/[0.06] space-y-4">
                <div className="flex justify-between items-center bg-slate-950/30 border border-slate-900 rounded-xl p-3.5">
                  <div className="text-center flex-1 border-r border-white/5">
                    <span className="text-[10px] text-slate-400 font-semibold block uppercase tracking-wider">Estimated Recovery</span>
                    <span className="text-sm font-extrabold text-blue-400 block mt-0.5">{activeDisruption.recovery.time}</span>
                  </div>
                  <div className="text-center flex-1">
                    <span className="text-[10px] text-slate-400 font-semibold block uppercase tracking-wider">AI Confidence</span>
                    <span className="text-sm font-extrabold text-green-400 block mt-0.5">{activeDisruption.recovery.confidence}%</span>
                  </div>
                </div>

                {recoveryApplied ? (
                  <div className="w-full py-3.5 bg-green-500/[0.08] border border-green-500/20 rounded-xl text-green-400 font-extrabold text-xs tracking-wider uppercase text-center flex items-center justify-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>Recovery Deployed Succesfully</span>
                  </div>
                ) : (
                  <button
                    onClick={applyRecovery}
                    className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-xl font-extrabold text-white text-xs tracking-wider uppercase shadow-xl transition-all hover:shadow-purple-500/10 glow-purple flex justify-center items-center gap-2 animate-bounce"
                  >
                    <Sparkles className="w-4 h-4 text-white" />
                    <span>Deploy AI Recovery Recommendations</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="glass-panel rounded-2xl p-12 border border-white/5 flex flex-col items-center justify-center text-center space-y-3">
          <HelpCircle className="w-8 h-8 text-slate-500" />
          <h3 className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">No Disruption Triggers Active</h3>
          <p className="text-[10px] text-slate-500 max-w-[280px]">Select any stress test incident button above to check how FactoryFlow AI heals bottlenecked production queues.</p>
        </div>
      )}
    </div>
  );
}
