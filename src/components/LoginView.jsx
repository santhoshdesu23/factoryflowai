import React, { useState } from 'react';
import { ShieldCheck, Cpu, Lock, User, RefreshCw } from 'lucide-react';

export default function LoginView({ onLogin }) {
  const [username, setUsername] = useState('manager@factoryflow.ai');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      onLogin();
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-dark-bg bg-grid-pattern px-4 overflow-hidden">
      {/* Decorative Gradient Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md z-10">
        {/* Branding header */}
        <div className="flex flex-col items-center mb-8">
          <div className="p-3 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-2xl shadow-lg border border-purple-400/20 glow-purple mb-3">
            <Cpu className="w-10 h-10 text-white animate-pulse" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-indigo-200 to-purple-400 bg-clip-text text-transparent">
            FactoryFlow AI
          </h1>
          <p className="text-sm text-slate-400 mt-2 font-medium">
            Intelligent Agent Autonomous Manufacturing
          </p>
        </div>

        {/* Login Card */}
        <div className="glass-panel rounded-2xl shadow-xl border border-white/10 p-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>

          <h2 className="text-2xl font-bold text-slate-100 mb-6 text-center">
            Sign In to Control Room
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Work Email
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <User className="h-5 w-5" />
                </span>
                <input
                  type="email"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 bg-slate-900/60 border border-slate-700/50 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500 transition-all font-medium"
                  placeholder="manager@factoryflow.ai"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Security Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <Lock className="h-5 w-5" />
                </span>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 bg-slate-900/60 border border-slate-700/50 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500 transition-all font-medium"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Quick Demo Credentials Info */}
            <div className="bg-purple-950/20 border border-purple-500/10 rounded-xl p-3 text-xs text-purple-300">
              <span className="font-semibold block mb-1">Demo Credentials Activated:</span>
              Use any credentials or pre-populated ones for hackathon review.
            </div>

            <button
              type="submit"
              disabled={loading}
              className="relative w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl font-semibold text-white shadow-lg overflow-hidden group hover:from-blue-500 hover:to-purple-500 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <RefreshCw className="w-5 h-5 animate-spin mr-2" />
                  Decrypting Security Token...
                </span>
              ) : (
                <span className="flex items-center justify-center tracking-wider">
                  <ShieldCheck className="w-5 h-5 mr-2" />
                  ACCESS CONTROL ROOM
                </span>
              )}
            </button>
          </form>
        </div>

        {/* Footer info */}
        <p className="text-center text-xs text-slate-500 mt-8">
          Powered by Enterprise Intelligent Manufacturing Agents. v2.4.0-AI
        </p>
      </div>
    </div>
  );
}
