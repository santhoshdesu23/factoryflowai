import React from 'react';
import { Clock, Info, ShieldAlert, Cpu, Sparkles } from 'lucide-react';

export default function ScheduleView({ orders, activeDisruption, recoveryApplied }) {
  const machines = ['Machine A', 'Machine B', 'Machine C', 'Machine D'];
  
  // Hours structure for Timeline Gantt grid (08:00 to 20:00, 2-hour increments)
  const timeSlots = [
    '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00'
  ];

  // Helper code to map orders to grid schedules depending on recovery application
  // If active disruption is "Machine Failure" (Machine A), Machine A is shut down (0% efficiency, offline)
  // If recovery is NOT applied, orders on Machine A show warnings.
  // If recovery IS applied, Machine A orders are reassigned to Machine C and Machine D
  
  const getMachineJobs = (machine) => {
    // Filter orders assigned to this machine
    let machineOrders = orders.filter(o => o.machine === machine);

    // Let's create visual time offsets for jobs to show as a Gantt chart timeline
    // Machine jobs will get assigned standard slots:
    // Slot 1: [8:00 - 12:00], Slot 2: [12:00 - 16:00], Slot 3: [16:00 - 20:00]
    return machineOrders.map((order, idx) => {
      let durationHours = 4;
      let startOffset = idx * 4; // grid column starts (0 = 8am, 4 = 12pm, 8 = 4pm)
      
      // If there is an active machine failure on Machine A and we haven't applied recovery:
      let isDisrupted = false;
      let isMoved = false;

      if (activeDisruption) {
        if (activeDisruption.id === 'machine_failure' && machine === 'Machine A') {
          isDisrupted = !recoveryApplied;
        }
        if (activeDisruption.id === 'supplier_delay' && order.id === '#ORD-102') {
          isDisrupted = !recoveryApplied;
        }

        // If recovery plan is applied, we showcase some "Moved / Optimized" status symbols
        if (recoveryApplied) {
          if (activeDisruption.id === 'machine_failure') {
            // Machine A orders got shifted to C and D
            if ((machine === 'Machine C' || machine === 'Machine D') && (order.id === '#ORD-101' || order.id === '#ORD-105')) {
              isMoved = true;
            }
          }
          if (activeDisruption.id === 'supplier_delay') {
            // Orders rescheduled
            if (order.id === '#ORD-102') {
              isMoved = true;
            }
          }
        }
      }

      return {
        ...order,
        startCol: startOffset + 2, // offset for label column
        spanCols: durationHours * 2, // span scale in 15min/30min granularity or direct mapping
        timeText: `${8 + startOffset}:00 - ${8 + startOffset + durationHours}:00`,
        isDisrupted,
        isMoved
      };
    });
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-300 via-indigo-100 to-purple-300 bg-clip-text text-transparent">
            Live Production Schedule Timeline
          </h1>
          <p className="text-xs text-slate-400 mt-1 uppercase font-semibold tracking-wider">
            Machine Job Allocations & Load Visualizer (Gantt Grid)
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-3 bg-slate-900/60 border border-slate-800 rounded-xl p-3 text-[10px] font-semibold text-slate-400">
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-blue-600"></span> Normal Queue</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-purple-600 animate-pulse"></span> Critical / High</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-red-500/20 border border-red-500/40"></span> Disrupted / Offline</span>
          {recoveryApplied && (
            <span className="flex items-center gap-1.5 text-green-400"><Sparkles className="w-3 h-3 text-green-400 animate-bounce" /> Optimized Recovery Applied</span>
          )}
        </div>
      </div>

      {/* Gantt scheduler panel */}
      <div className="glass-panel rounded-2xl border border-white/5 p-6 overflow-hidden">
        {/* Timeline Timescale Header */}
        <div className="grid grid-cols-14 border-b border-white/[0.06] pb-3 text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
          <div className="col-span-2">Machines</div>
          {timeSlots.map((ts, idx) => (
            <div key={idx} className="col-span-2 text-center flex items-center justify-center gap-1 border-l border-white/[0.03]">
              <Clock className="w-3 h-3 text-slate-500" />
              <span>{ts}</span>
            </div>
          ))}
        </div>

        {/* Gantt Rows */}
        <div className="divide-y divide-white/[0.04] mt-2">
          {machines.map((machine) => {
            const jobs = getMachineJobs(machine);
            const isMachineOffline = activeDisruption?.id === 'machine_failure' && machine === 'Machine A' && !recoveryApplied;

            return (
              <div key={machine} className="grid grid-cols-14 py-6 relative items-center min-h-[110px]">
                {/* Machine Label Column */}
                <div className="col-span-2 pr-4 flex flex-col justify-center">
                  <span className="text-xs font-bold text-slate-200">{machine}</span>
                  {isMachineOffline ? (
                    <span className="text-[9px] font-black text-red-500 bg-red-950/40 border border-red-850 px-1.5 py-0.5 rounded-md mt-1 flex items-center gap-1.5 animate-pulse w-max">
                      <ShieldAlert className="w-2.5 h-2.5" />
                      CRITICAL FAULT
                    </span>
                  ) : (
                    <span className="text-[9px] font-bold text-slate-400 mt-0.5">
                      {jobs.length} jobs assigned
                    </span>
                  )}
                </div>

                {/* Timeline Grid Content */}
                <div className="col-span-12 h-14 relative flex items-center">
                  {/* Grid Lines Background */}
                  <div className="absolute inset-0 grid grid-cols-6 pointer-events-none">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <div key={i} className="border-l border-white/[0.02] h-full"></div>
                    ))}
                  </div>

                  {/* Jobs Overlay */}
                  {isMachineOffline ? (
                    <div className="absolute inset-x-2 py-3 bg-red-650/10 border border-red-500/20 rounded-xl flex items-center justify-center gap-2">
                      <ShieldAlert className="w-4 h-4 text-red-400 animate-bounce" />
                      <span className="text-[10px] text-red-300 font-extrabold tracking-wide uppercase">
                        AI Diagnosis: Thermal Runaway detected in Rotor. Machine Locked.
                      </span>
                    </div>
                  ) : jobs.length > 0 ? (
                    <div className="relative w-full flex items-center gap-4 px-2">
                      {jobs.map((job) => {
                        const isHighPri = job.priority === 'Critical' || job.priority === 'High';
                        
                        return (
                          <div
                            key={job.id}
                            className={`flex flex-col justify-center p-3 rounded-xl border min-w-[200px] flex-1 max-w-[32%] transition-all ${
                              job.isDisrupted
                                ? 'bg-red-500/10 border-red-500/30 text-red-400 glow-red animate-pulse'
                                : job.isMoved
                                ? 'bg-green-500/15 border-green-500/30 text-green-300 glow-green'
                                : isHighPri
                                ? 'bg-purple-900/40 border-purple-500/30 text-purple-200'
                                : 'bg-blue-950/30 border-blue-500/20 text-slate-200 hover:bg-blue-950/40'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-[10px] font-extrabold tracking-wider">{job.id}</span>
                              <span className={`text-[8px] font-black uppercase px-1 rounded ${
                                job.isDisrupted 
                                  ? 'bg-red-500/20 text-red-400' 
                                  : job.isMoved 
                                  ? 'bg-green-500/25 text-green-300'
                                  : isHighPri 
                                  ? 'bg-purple-600/30 text-purple-400' 
                                  : 'bg-blue-500/20 text-blue-400'
                              }`}>
                                {job.isDisrupted ? 'At Risk' : job.isMoved ? 'AI Rerouted' : job.priority}
                              </span>
                            </div>
                            <h4 className="text-[11px] font-bold truncate leading-tight">{job.product}</h4>
                            <div className="flex items-center justify-between text-[9px] text-slate-400 mt-1">
                              <span className="truncate max-w-[80px]">{job.customer}</span>
                              <span className="flex items-center gap-1 font-semibold">
                                <Clock className="w-2.5 h-2.5" />
                                {job.timeText}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <span className="text-[10px] text-slate-500 italic pl-4">No active schedules. Standby active.</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Explanatory Alert */}
      <div className="p-4 bg-purple-950/20 border border-purple-500/10 rounded-2xl flex gap-3 text-xs text-purple-300/90 leading-relaxed max-w-4xl">
        <Info className="w-5 h-5 text-purple-400 shrink-0 mt-0.5 animate-pulse" />
        <div>
          <span className="font-bold text-slate-100 block mb-1">Interactive Gantt Scheduling Control:</span>
          When you simulate is triggered in the disruption lab, schedules block with real-time hazards. When suggestions are deployed, the AI compiler runs re-route iterations in <b>15ms</b>, saving delayed items by transferring priority products to backup machines (Machines C & D).
        </div>
      </div>
    </div>
  );
}
