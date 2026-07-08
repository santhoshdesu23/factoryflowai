import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Cpu, BrainCircuit, ArrowUpRight } from 'lucide-react';

export default function AIChat({ disruption, recoveryApplied, stats, triggerRecovery }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: "Hello! I am FlowAssist, your AI Manufacturing Agent. I continuously analyze sensor streams, order queues, and machine performance. How can I assist you with scheduling or disruptions today?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const predefinedQuestions = [
    { text: "Why is production delayed?", tag: "delay_check" },
    { text: "Which machine is overloaded?", tag: "overload_check" },
    { text: "How can we finish today's production?", tag: "strategy" },
    { text: "Generate recovery plan", tag: "recovery" }
  ];

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSend = (textToSend) => {
    if (!textToSend.trim()) return;

    const userMsg = {
      id: messages.length + 1,
      sender: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');

    // Generate smart response based on text and current app state
    setTimeout(() => {
      let responseText = "";
      const lower = textToSend.toLowerCase();

      if (lower.includes("delay") || lower.includes("why is production")) {
        if (disruption) {
          responseText = `Active disruption identified: **${disruption.title}**.\\n\\n**Root Cause:** ${disruption.analysis.rootCause}\\n**Impact:** ${disruption.analysis.impact}. \\n\\nCurrent stats show production speed down by **${disruption.analysis.prodLoss}**. I recommend applying the optimized recovery schedule in **Disruption AI** tab.`;
        } else if (stats.delayedOrders > 0) {
          responseText = `We currently have **${stats.delayedOrders} delayed orders** registered. System efficiency is steady at ${stats.efficiency}%. No critical incidents have been declared.`;
        } else {
          responseText = "All production systems are running on schedule. Order timelines are green, and AI Health Score is currently at " + stats.healthScore + "%.";
        }
      } 
      else if (lower.includes("overload") || lower.includes("machine")) {
        if (disruption && disruption.title.includes("Machine Failure")) {
          responseText = "Machine A is reported Offline. In our active routing list, **Machine B** and **Machine C** are absorbing overflow orders, leading to 96% and 92% high load queues respectively.";
        } else {
          responseText = "Currently, Machine utilization stands at:\\n- **Machine A:** 82% (High load)\\n- **Machine B:** 78% (Balanced)\\n- **Machine C:** 64% (Available headroom)\\n- **Machine D:** 45% (Idle, prime candidate for load balancing)";
        }
      } 
      else if (lower.includes("finish") || lower.includes("today's production") || lower.includes("how can we")) {
        if (disruption) {
          responseText = `To meet deadlines despite the **${disruption.title}**, you should implement the AI Recovery Plan:\\n1. reroute scheduled orders to secondary machines.\\n2. Increase worker shifts by 2 hours or pull in Supplier Beta.\\n\\nThis will restore health indicators immediately. Click 'Generate recovery plan' below.`;
        } else {
          responseText = "Schedule holds green. Maintain current load levels. To optimize energy usage-rates by 8%, we could run high-power assemblies on Machine D during evening off-peak tariff rates.";
        }
      } 
      else if (lower.includes("recovery") || lower.includes("plan")) {
        if (disruption) {
          if (recoveryApplied) {
            responseText = "Recovery actions have successfully been deployed: Orders rerouted, schedules auto-updated, and delayed tasks reduced. Ready for next monitoring cycle!";
          } else {
            responseText = `I have calculated an optimal recovery plan for **${disruption.title}** (Recovery Confidence: **${disruption.recovery.confidence}%**).\\n\\n**AI Recommendations:**\\n- ${disruption.recovery.recs.join('\\n- ')}\\n\\nWould you like me to trigger this recovery plan updates right now?`;
            // Add a special item to messages
          }
        } else {
          responseText = "There are no active disruptions. All machines are green. No recovery plans needed at this moment.";
        }
      } 
      else {
        responseText = "I've analyzed your query. Operating telemetry shows stable operations. If you're planning simulations, please click the **Disruption AI** tab to kick off event streams.";
      }

      setMessages(prev => [...prev, {
        id: prev.length + 1,
        sender: 'ai',
        text: responseText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isRecoveryTrigger: (lower.includes("recovery") || lower.includes("plan")) && disruption && !recoveryApplied
      }]);
    }, 1000);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 p-4 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 text-white shadow-xl hover:scale-110 active:scale-95 transition-all outline-none border border-purple-400/20 z-30 glow-purple flex justify-center items-center"
      >
        {isOpen ? <X className="w-6 h-6 animate-pulse" /> : <MessageSquare className="w-6 h-6" />}
        {!isOpen && stats.healthScore < 90 && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-[10px] items-center justify-center font-bold font-sans">!</span>
          </span>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-2.5rem)] h-[500px] rounded-2xl glass-panel border border-white/10 shadow-2xl flex flex-col z-40 transition-all overflow-hidden flex flex-col">
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-blue-900/60 to-purple-900/60 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-slate-900 border border-purple-500/30 rounded-lg">
                <BrainCircuit className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-100 flex items-center gap-1.5">
                  FlowAssist AI
                </h3>
                <span className="text-[10px] text-green-400 flex items-center gap-1">
                  <span className="inline-block w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                  Active Factory Agent
                </span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-slate-200 p-1 rounded-md hover:bg-white/[0.05]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages list */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-none'
                      : 'bg-slate-900/80 border border-slate-700/50 text-slate-200 rounded-bl-none'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>

                  {/* Special Recovery Button triggers */}
                  {msg.isRecoveryTrigger && (
                    <button
                      onClick={() => {
                        triggerRecovery();
                        setMessages(prev => [...prev, {
                          id: prev.length + 1,
                          sender: 'ai',
                          text: "⚡ Running optimization algorithms... Rerouting schedules now!",
                          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                        }]);
                      }}
                      className="mt-3 flex items-center justify-between gap-2 px-3 py-1.5 bg-purple-600 border border-purple-500 rounded-lg text-white font-semibold hover:bg-purple-500 transition-colors w-full"
                    >
                      <span>Deploy AI Recovery Recommendations</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <span className="text-[9px] text-slate-500 mt-1 px-1">{msg.time}</span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Predefined Questions */}
          <div className="p-3 border-t border-white/[0.06] bg-slate-950/20">
            <p className="text-[10px] text-slate-400 font-semibold mb-2 uppercase tracking-wide">Suggested Queries</p>
            <div className="flex flex-wrap gap-1.5">
              {predefinedQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q.text)}
                  className="text-[10px] bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-purple-500/40 text-slate-300 rounded-lg px-2 py-1 transition-all"
                >
                  {q.text}
                </button>
              ))}
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(inputValue);
            }}
            className="p-3 border-t border-white/[0.06] bg-slate-950/40 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask for production statistics..."
              className="flex-1 bg-slate-900 border border-slate-700/50 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            />
            <button
              type="submit"
              className="p-2 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-xl hover:scale-105 transition-all text-white border border-purple-400/20"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
