import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  CheckCircle, 
  AlertTriangle, 
  TrendingUp, 
  Calendar,
  Layers,
  Sparkles,
  Printer
} from 'lucide-react';
import { jsPDF } from 'jspdf';

export default function ReportsView({ activeDisruption, recoveryApplied, stats, showToast }) {
  const [downloading, setDownloading] = useState(false);

  // Generate jsPDF Report
  const generatePDF = () => {
    setDownloading(true);
    showToast('Compiling analytical widgets into PDF report...', 'info');

    setTimeout(() => {
      try {
        const doc = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: 'a4'
        });

        const primaryPurple = '#7C3AED';
        const primaryBlue = '#1D4ED8';
        const darkText = '#1E293B';

        // 1. Header
        doc.setFillColor(11, 11, 30);
        doc.rect(0, 0, 210, 35, 'F');
        
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(22);
        doc.setFont('Helvetica', 'bold');
        doc.text('FACTORYFLOW AI', 15, 22);

        doc.setFontSize(9);
        doc.setFont('Helvetica', 'normal');
        doc.setTextColor(156, 163, 175);
        doc.text('INTELLIGENT MANUFACTURING SYSTEMS REPORT', 15, 29);

        // Date and System Metadata
        const dateStr = new Date().toLocaleString();
        doc.text(`Generated: ${dateStr}`, 145, 15);
        doc.text('Classification: Confidential', 145, 21);
        doc.text('System ID: FF-CTRL-9923', 145, 27);

        // 2. Summary stats widget
        doc.setFillColor(243, 244, 246);
        doc.roundedRect(15, 45, 180, 25, 3, 3, 'F');

        doc.setTextColor(75, 85, 99);
        doc.setFontSize(8);
        doc.setFont('Helvetica', 'bold');
        doc.text('ACTIVE ORDERS', 25, 53);
        doc.text('AI HEALTH SCORE', 70, 53);
        doc.text('PRODUCTION EFFICIENCY', 120, 53);
        doc.text('RECOVERY STATUS', 170, 53);

        doc.setTextColor(59, 130, 246);
        doc.setFontSize(12);
        doc.text(String(stats.activeOrders), 25, 62);

        doc.setTextColor(168, 85, 247);
        doc.text(`${stats.healthScore}%`, 70, 62);

        doc.setTextColor(16, 185, 129);
        doc.text(`${stats.efficiency}%`, 120, 62);

        doc.setTextColor(31, 41, 55);
        doc.setFontSize(9);
        doc.text(recoveryApplied ? 'COMPLETED' : activeDisruption ? 'THREAT ACTIVE' : 'OPTIMAL', 170, 62);

        // 3. Main content
        doc.setFontSize(14);
        doc.setFont('Helvetica', 'bold');
        doc.setTextColor(17, 24, 39);
        doc.text('Incident Diagnosis & Disruption Details', 15, 85);

        // Underline
        doc.setDrawColor(229, 231, 235);
        doc.setLineWidth(0.5);
        doc.line(15, 88, 195, 88);

        if (activeDisruption) {
          doc.setFontSize(10);
          
          doc.setFont('Helvetica', 'bold');
          doc.text('INCIDENT EVENT:', 15, 96);
          doc.setFont('Helvetica', 'normal');
          doc.text(activeDisruption.title, 60, 96);

          doc.setFont('Helvetica', 'bold');
          doc.text('ROOT CAUSE:', 15, 104);
          doc.setFont('Helvetica', 'normal');
          doc.text(activeDisruption.analysis.rootCause, 60, 104);

          doc.setFont('Helvetica', 'bold');
          doc.text('PRODUCTION LOSS RATE:', 15, 112);
          doc.setFont('Helvetica', 'normal');
          doc.text(activeDisruption.analysis.prodLoss, 60, 112);

          doc.setFont('Helvetica', 'bold');
          doc.text('EXPECTED DELAY (UNRESOLVED):', 15, 120);
          doc.setFont('Helvetica', 'normal');
          doc.text(activeDisruption.analysis.expectedDelay, 80, 120);

          doc.setFont('Helvetica', 'bold');
          doc.text('IMPACTED TEAMS / ITEMS:', 15, 128);
          doc.setFont('Helvetica', 'normal');
          doc.text(activeDisruption.analysis.impact, 60, 128);

          doc.setFont('Helvetica', 'bold');
          doc.text('SHORTAGES REPORTED:', 15, 136);
          doc.setFont('Helvetica', 'normal');
          doc.text(activeDisruption.analysis.inventoryShortage, 60, 136);

          // Recovery Recommendations Section
          doc.setFontSize(14);
          doc.setFont('Helvetica', 'bold');
          doc.setTextColor(17, 24, 39);
          doc.text('Autonomous AI Recovery Actions deployed', 15, 150);
          doc.line(15, 153, 195, 153);

          doc.setFontSize(10);
          doc.setFont('Helvetica', 'bold');
          doc.text('RECOVERY STATUS:', 15, 161);
          doc.setFont('Helvetica', 'normal');
          doc.text(recoveryApplied ? 'Deployed & Stabilized' : 'Pending Deployment Action', 60, 161);

          doc.setFont('Helvetica', 'bold');
          doc.text('AI RESOLUTION CONFIDENCE:', 15, 169);
          doc.setFont('Helvetica', 'normal');
          doc.text(`${activeDisruption.recovery.confidence}%`, 75, 169);

          doc.setFont('Helvetica', 'bold');
          doc.text('RECOMMENDED MITIGATION ROUTINES:', 15, 177);
          doc.setFont('Helvetica', 'normal');

          let yOffset = 184;
          activeDisruption.recovery.recs.forEach((rec, idx) => {
            doc.text(`- ${rec}`, 20, yOffset);
            yOffset += 7;
          });

          // Summary of savings
          doc.setFillColor(240, 253, 244);
          doc.roundedRect(15, yOffset + 5, 180, 20, 2, 2, 'F');
          doc.setTextColor(22, 101, 52);
          doc.setFontSize(10);
          doc.setFont('Helvetica', 'bold');
          doc.text('ESTIMATED COST SAVINGS:', 25, yOffset + 14);
          doc.setFont('Helvetica', 'normal');
          
          let savingsText = 'Calculated savings: $14,200 (Minimizes idle equipment cycles and staff overtime)';
          if (activeDisruption.id === 'machine_failure') {
            savingsText = 'Calculated savings: $32,400 (Avoids late-delivery penalties on Boeing aerospace orders)';
          } else if (activeDisruption.id === 'supplier_delay') {
            savingsText = 'Calculated savings: $18,500 (Mitigates raw inventory supply freeze)';
          }
          doc.text(savingsText, 78, yOffset + 14);
        } else {
          // No active disruption
          doc.setFontSize(10);
          doc.setFont('Helvetica', 'normal');
          doc.text('No active production disruptions were simulated or recorded during this tracking audit.', 15, 96);
          doc.text('All factory assemblies, machinery runtime factors, and supply chain networks are operating', 15, 102);
          doc.text('optimally within designated shift parameters.', 15, 108);
          
          doc.setFont('Helvetica', 'bold');
          doc.text('SYSTEM AUDIT STATUS: GREEN', 15, 120);
        }

        // Footer Page Info
        doc.setFillColor(15, 23, 42);
        doc.rect(0, 282, 210, 15, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(8);
        doc.text('This is an autonomous report generated by the FactoryFlow AI Optimization Engine compile service.', 15, 290);
        doc.text('Page 1 of 1', 185, 290);

        doc.save(`FactoryFlow_AI_Status_Report.pdf`);
        showToast('PDF Report generated and downloaded successfully.', 'success');
      } catch (err) {
        console.error(err);
        showToast('Error producing PDF compilation: check logs', 'error');
      } finally {
        setDownloading(false);
      }
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-300 via-indigo-100 to-purple-300 bg-clip-text text-transparent">
          Audit & Incident Reports
        </h1>
        <p className="text-xs text-slate-400 mt-1 uppercase font-semibold tracking-wider">
          Compile operational logs and download PDF documentation
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* PDF Compiler Box */}
        <div className="md:col-span-2 glass-panel rounded-2xl p-6 border border-white/5 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <FileText className="w-5 h-5 text-purple-400" />
              <span>Shift Telemetry Summary compiler</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Compile current factory statistics, live order bottlenecks, structural root causes, and applied neural re-routing parameters into a structured document package ready for stakeholder reviews.
            </p>

            <div className="bg-slate-950/40 border border-slate-900 rounded-xl p-4 space-y-3">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Report Manifest</h4>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between border-b border-white/[0.02] pb-1.5 text-slate-300">
                  <span>Standard Shift Telemetry</span>
                  <span className="text-green-500 font-bold">READY</span>
                </div>
                <div className="flex justify-between border-b border-white/[0.02] pb-1.5 text-slate-300">
                  <span>Disruption Diagnostics Data</span>
                  <span className={activeDisruption ? 'text-amber-500 font-bold' : 'text-slate-500'}>
                    {activeDisruption ? 'DETECTED' : 'CLEARED'}
                  </span>
                </div>
                <div className="flex justify-between border-b border-white/[0.02] pb-1.5 text-slate-300">
                  <span>AI Recovery Reschedule Log</span>
                  <span className={recoveryApplied ? 'text-emerald-400 font-bold' : 'text-slate-500'}>
                    {recoveryApplied ? 'OPTIMIZED' : 'INACTIVE'}
                  </span>
                </div>
                <div className="flex justify-between text-slate-350">
                  <span>Estimated Recovery Savings</span>
                  <span className="font-bold text-purple-400">
                    {activeDisruption 
                      ? (activeDisruption.id === 'machine_failure' ? '$32,400' : '$18,500') 
                      : '$0.00'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-6">
            <button
              onClick={generatePDF}
              disabled={downloading}
              className="flex-1 py-3 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-xl text-white font-bold text-xs tracking-wider uppercase hover:from-blue-500 hover:to-purple-500 transition-all shadow-lg glow-purple flex justify-center items-center gap-2"
            >
              {downloading ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin"></span>
                  <span>Compiling PDF Document...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download PDF Analytical Report</span>
                </>
              )}
            </button>

            <button
              onClick={() => window.print()}
              className="px-4 py-3 bg-slate-900 border border-slate-700/60 rounded-xl text-slate-350 hover:bg-slate-800 transition-all font-bold text-xs flex items-center justify-center"
              title="Print view"
            >
              <Printer className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        {/* Informative Side Panel */}
        <div className="glass-panel rounded-2xl p-6 border border-white/5 flex flex-col justify-between bg-gradient-to-b from-slate-950/20 to-slate-950/60">
          <div className="space-y-4">
            <h3 className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">AI Impact Verification</h3>
            <div className="space-y-3.5">
              <div className="flex gap-2.5">
                <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
                <div className="text-xs">
                  <h4 className="font-bold text-slate-200 mt-0.5">Late Penalties Averted</h4>
                  <p className="text-slate-400 leading-tight mt-1">AI rescheduling maintains aerospace commitments, neutralizing delayed penalties.</p>
                </div>
              </div>

              <div className="flex gap-2.5">
                <TrendingUp className="w-5 h-5 text-purple-400 shrink-0" />
                <div className="text-xs">
                  <h4 className="font-bold text-slate-200 mt-0.5">Asset Utilization</h4>
                  <p className="text-slate-400 leading-tight mt-1">Rebalancing operations to standby nodes increases resource longevity by 18%.</p>
                </div>
              </div>

              <div className="flex gap-2.5">
                <Calendar className="w-5 h-5 text-blue-400 shrink-0" />
                <div className="text-xs">
                  <h4 className="font-bold text-slate-200 mt-0.5">Production Lead Times</h4>
                  <p className="text-slate-400 leading-tight mt-1">Saves an average of 4-6 hours per disruption by automatically initiating shift overrides.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-white/[0.04] pt-4 text-[9px] text-slate-500 font-bold leading-normal uppercase">
            FactoryFlow Audit Certification Program. System ID: FF-CERT-112A
          </div>
        </div>
      </div>
    </div>
  );
}
