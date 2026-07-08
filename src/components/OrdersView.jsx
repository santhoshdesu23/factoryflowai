import React, { useState } from 'react';
import { 
  Plus, 
  Upload, 
  Search, 
  ArrowUpDown, 
  FileSpreadsheet, 
  AlertCircle,
  X,
  Sparkles
} from 'lucide-react';

export default function OrdersView({ orders, setOrders, showToast }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newOrder, setNewOrder] = useState({
    customer: '',
    product: '',
    quantity: '',
    deadline: '',
    priority: 'Medium',
  });

  const productsList = ['Turbine Blade', 'Li-Ion Assembly', 'Turbogenerator', 'PL Controller', 'Jet Engine Ring', 'Silicon Wafer'];
  const customersList = ['AeroSpace Corp', 'Tesla Motors', 'General Electric', 'Siemens Energy', 'Boeing Inc', 'Intel Labs', 'Lockheed Martin', 'Apple Operations'];

  // Handle order insertion
  const handleAddOrder = (e) => {
    e.preventDefault();
    if (!newOrder.customer || !newOrder.product || !newOrder.quantity || !newOrder.deadline) {
      showToast('Validation Error: Please fill in all fields.', 'error');
      return;
    }

    const orderIdNumeric = 100 + orders.length + 1;
    const machines = ['Machine A', 'Machine B', 'Machine C', 'Machine D'];
    // Random assign
    const randomMachine = machines[Math.floor(Math.random() * machines.length)];

    const createdOrder = {
      id: `#ORD-${orderIdNumeric}`,
      customer: newOrder.customer,
      product: newOrder.product,
      quantity: parseInt(newOrder.quantity),
      deadline: newOrder.deadline,
      priority: newOrder.priority,
      status: 'On Schedule',
      machine: randomMachine
    };

    setOrders(prev => [createdOrder, ...prev]);
    showToast(`Order ${createdOrder.id} successfully registered & scheduled on ${randomMachine}`, 'success');
    setIsAddModalOpen(false);
    setNewOrder({
      customer: '',
      product: '',
      quantity: '',
      deadline: '',
      priority: 'Medium',
    });
  };

  // CSV Simulation
  const handleCSVUpload = () => {
    showToast('Reading file: batch_orders_import.csv...', 'info');
    setTimeout(() => {
      const parsedOrders = [
        {
          id: '#ORD-107',
          customer: 'Lockheed Martin',
          product: 'F-35 Actuator Pin',
          quantity: 75,
          deadline: '2026-07-14',
          priority: 'High',
          status: 'On Schedule',
          machine: 'Machine A'
        },
        {
          id: '#ORD-108',
          customer: 'Apple Operations',
          product: 'M4 Core Case',
          quantity: 1000,
          deadline: '2026-07-20',
          priority: 'Medium',
          status: 'On Schedule',
          machine: 'Machine C'
        }
      ];

      setOrders(prev => [...parsedOrders, ...prev]);
      showToast('Successfully imported 2 bulk orders. AI auto-assigned scheduling queues.', 'success');
    }, 1200);
  };

  // Filtering orders
  const filteredOrders = orders.filter(
    (order) =>
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.machine.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header operations row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-300 via-indigo-100 to-purple-300 bg-clip-text text-transparent">
            Production Orders Database
          </h1>
          <p className="text-xs text-slate-400 mt-1 uppercase font-semibold tracking-wider">
            Monitor and Inject Production Requirements
          </p>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleCSVUpload}
            className="flex items-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-700/60 rounded-xl text-slate-200 text-xs font-semibold tracking-wide transition-all shadow-md"
          >
            <Upload className="w-4 h-4 text-blue-400" />
            <span>Upload CSV</span>
          </button>
          
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-xl text-white text-xs font-bold tracking-wide transition-all shadow-lg glow-purple"
          >
            <Plus className="w-4 h-4" />
            <span>Add Order</span>
          </button>
        </div>
      </div>

      {/* Main Grid Card */}
      <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
        {/* Search header area */}
        <div className="p-4 border-b border-white/[0.06] flex items-center justify-between gap-4 bg-slate-950/20">
          <div className="relative flex-1 max-w-sm">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search ID, customer, product, or machine..."
              className="block w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            />
          </div>
          <span className="text-xs text-slate-400 font-semibold bg-slate-900 border border-slate-850 px-3 py-1.5 rounded-lg">
            Total Records: {filteredOrders.length}
          </span>
        </div>

        {/* Database Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.06] bg-slate-900/40 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-4 px-6">Order ID</th>
                <th className="py-4 px-6">Customer</th>
                <th className="py-4 px-6">Product</th>
                <th className="py-4 px-6">Qty</th>
                <th className="py-4 px-6">Deadline</th>
                <th className="py-4 px-6">Assigned Machine</th>
                <th className="py-4 px-6">Priority</th>
                <th className="py-4 px-6 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04] text-xs font-medium text-slate-350">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => {
                  const isCritical = order.priority === 'Critical';
                  const isHigh = order.priority === 'High';
                  const isDelayed = order.status === 'Delayed';
                  const isRecovered = order.status === 'Recovered';

                  return (
                    <tr 
                      key={order.id} 
                      className={`hover:bg-white/[0.01] transition-all ${
                        isDelayed ? 'bg-red-500/[0.02]' : isRecovered ? 'bg-green-500/[0.02]' : ''
                      }`}
                    >
                      <td className="py-4 px-6 font-bold text-slate-100">{order.id}</td>
                      <td className="py-4 px-6 text-slate-250 font-semibold">{order.customer}</td>
                      <td className="py-4 px-6 text-slate-300">{order.product}</td>
                      <td className="py-4 px-6 text-slate-400">{order.quantity}</td>
                      <td className="py-4 px-6 text-slate-400">{order.deadline}</td>
                      <td className="py-4 px-6">
                        <span className="px-2 py-1 bg-slate-900 border border-slate-800 rounded-md text-[10px] font-semibold text-slate-300">
                          {order.machine}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          isCritical 
                            ? 'bg-red-500/10 border border-red-500/20 text-red-400'
                            : isHigh 
                            ? 'bg-amber-500/10 border border-amber-500/20 text-amber-400'
                            : order.priority === 'Medium'
                            ? 'bg-blue-500/10 border border-blue-500/20 text-blue-400'
                            : 'bg-slate-500/10 border border-slate-700 text-slate-400'
                        }`}>
                          {order.priority}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          isDelayed 
                            ? 'bg-red-500/10 text-red-500 animate-pulse'
                            : isRecovered 
                            ? 'bg-green-500/10 text-green-400 font-extrabold'
                            : 'bg-blue-500/10 text-blue-400'
                        }`}>
                          {isDelayed && <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span>}
                          {isRecovered && <Sparkles className="w-2.5 h-2.5 text-green-400" />}
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="8" className="py-12 px-6 text-center text-slate-500 font-medium text-xs">
                    <AlertCircle className="w-6 h-6 mx-auto text-slate-600 mb-2" />
                    No orders matching search query discovered inside database.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Order Dialog Popup */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md glass-panel rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
            
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-white/[0.06] bg-slate-900/20">
              <h3 className="font-bold text-slate-100 flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-purple-400" />
                <span>Register Production Job</span>
              </h3>
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-200 p-1 rounded-lg hover:bg-white/[0.05]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form body */}
            <form onSubmit={handleAddOrder} className="p-6 space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1.5">
                  Customer Account
                </label>
                <select
                  required
                  value={newOrder.customer}
                  onChange={(e) => setNewOrder(prev => ({ ...prev, customer: e.target.value }))}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500"
                >
                  <option value="">-- Choose Customer --</option>
                  {customersList.map((c, i) => <option key={i} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1.5">
                  Target Product
                </label>
                <select
                  required
                  value={newOrder.product}
                  onChange={(e) => setNewOrder(prev => ({ ...prev, product: e.target.value }))}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500"
                >
                  <option value="">-- Select Assembly Product --</option>
                  {productsList.map((p, i) => <option key={i} value={p}>{p}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1.5">
                    Quantity
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={newOrder.quantity}
                    onChange={(e) => setNewOrder(prev => ({ ...prev, quantity: e.target.value }))}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500"
                    placeholder="e.g. 150"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1.5">
                    Deadline Date
                  </label>
                  <input
                    type="date"
                    required
                    value={newOrder.deadline}
                    onChange={(e) => setNewOrder(prev => ({ ...prev, deadline: e.target.value }))}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1.5">
                  Scheduling Priority
                </label>
                <div className="flex gap-2">
                  {['Low', 'Medium', 'High', 'Critical'].map((pri) => (
                    <button
                      key={pri}
                      type="button"
                      onClick={() => setNewOrder(prev => ({ ...prev, priority: pri }))}
                      className={`flex-1 py-2 border rounded-xl text-[10px] font-bold tracking-wide transition-all ${
                        newOrder.priority === pri 
                          ? 'bg-purple-600 border-purple-500 text-white shadow-md glow-purple' 
                          : 'bg-slate-900 border-slate-850 hover:bg-slate-800 text-slate-400'
                      }`}
                    >
                      {pri}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl font-bold text-white text-xs tracking-wider uppercase hover:from-blue-500 hover:to-purple-500 transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-center"
              >
                Insert Plan & Schedule Job
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
