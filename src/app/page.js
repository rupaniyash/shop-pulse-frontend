"use client";
import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, LineChart, Line, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import { LayoutDashboard, ShoppingCart, Users, Settings, Search, Bell, Database, HardDrive, Wrench, Download, Filter, PauseCircle } from 'lucide-react';

const COLORS = ['#0ea5e9', '#8b5cf6', '#f43f5e', '#10b981'];

export default function ShopPulseAdmin() {
  const [data, setData] = useState({ categories: [], transactions: [], sparkline: [], kpis: { gmv: 0, conversion: 0 } });
  const [activeTab, setActiveTab] = useState('Overview');
  const [showNotification, setShowNotification] = useState(false);
  const [isStreaming, setIsStreaming] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/pulse');
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error(err);
      }
    };
    
    fetchData(); // Initial fetch
    
    let interval;
    if (isStreaming) {
      interval = setInterval(fetchData, 2000);
    }
    
    return () => clearInterval(interval);
  }, [isStreaming]);

  const handleActionClick = () => {
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const navItems = [
    { name: 'Overview', icon: LayoutDashboard },
    { name: 'Live Orders', icon: ShoppingCart },
    { name: 'Customers', icon: Users },
    { name: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-[#f8fafc] text-slate-800 font-sans overflow-hidden relative">
      
      {/* Toast Notification */}
      <div className={`absolute top-20 right-8 bg-slate-800 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 transition-all duration-300 z-50 ${showNotification ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}>
        <Bell size={18} className="text-sky-400" />
        <span className="text-sm font-medium">Demo Mode: Action tracked via simulated event bus.</span>
      </div>

      {/* SIDEBAR */}
      <div className="w-64 bg-slate-900 text-slate-300 flex flex-col hidden md:flex shrink-0">
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <Database className="text-sky-400 mr-3" size={24} />
          <span className="text-lg font-bold text-white tracking-wide">ShopPulse</span>
        </div>
        <div className="p-4 space-y-2 flex-1">
          {navItems.map((item) => (
            <div 
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all ${
                activeTab === item.name 
                  ? 'bg-sky-500/10 text-sky-400 font-medium' 
                  : 'hover:bg-slate-800 hover:text-white text-slate-400'
              }`}
            >
              <item.icon size={20} /> {item.name}
            </div>
          ))}
        </div>
        <div className="p-4 border-t border-slate-800 flex items-center justify-between">
          <div className="text-xs text-slate-500 font-mono">Spark Lakehouse v2.4</div>
          <div className={`w-2 h-2 rounded-full ${isStreaming ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></div>
        </div>
      </div>

      {/* MAIN CONTENT WRAPPER */}
      <div className="flex-1 flex flex-col h-full overflow-hidden w-full">
        
        {/* TOP NAV */}
        <div className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 w-full">
          <div className="flex items-center text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1.5 rounded-md">
            <span className={`w-2 h-2 rounded-full mr-2 ${isStreaming ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
            {isStreaming ? 'Simulated Edge Pipeline' : 'Pipeline Paused'}
          </div>
          <div className="flex items-center gap-6 text-slate-400">
            <Search size={20} className="cursor-pointer hover:text-slate-600 transition-colors" onClick={handleActionClick} />
            <Bell size={20} className="cursor-pointer hover:text-slate-600 transition-colors" onClick={handleActionClick} />
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-sm cursor-pointer hover:ring-2 ring-indigo-200 transition-all" onClick={handleActionClick}>
              YR
            </div>
          </div>
        </div>

        {/* DYNAMIC DASHBOARD CONTENT */}
        <div className="flex-1 overflow-y-auto p-8 max-w-7xl mx-auto w-full">
          
          {/* VIEW 1: OVERVIEW */}
          {activeTab === 'Overview' ? (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-between items-end">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">Real-Time Metrics</h1>
                  <p className="text-slate-500 text-sm mt-1">Kafka streaming ingestion active.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* LEFT COLUMN */}
                <div className="lg:col-span-2 space-y-8">
                  {/* KPIs */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                      <div className="text-sm font-semibold text-slate-500 mb-1">Total GMV (Today)</div>
                      <div className="text-3xl font-bold text-slate-900">${Number(data.kpis.gmv).toLocaleString()}</div>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold text-slate-500 mb-1">Order Velocity</div>
                        <div className="text-3xl font-bold text-slate-900">{data.sparkline[data.sparkline.length-1]?.orders || 0} <span className="text-sm text-slate-400 font-normal">/min</span></div>
                      </div>
                      <div className="h-12 w-24">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={data.sparkline}>
                            <Line type="monotone" dataKey="orders" stroke="#0ea5e9" strokeWidth={2} dot={false} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>

                  {/* Overview Data Grid */}
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
                      <h3 className="font-semibold text-slate-800">Recent Transactions</h3>
                      <button onClick={() => setActiveTab('Live Orders')} className="text-sm text-sky-600 font-medium hover:text-sky-700">View All &rarr;</button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead className="text-slate-500 bg-white border-b border-slate-100">
                          <tr>
                            <th className="px-6 py-3 font-medium">Order ID</th>
                            <th className="px-6 py-3 font-medium">Time</th>
                            <th className="px-6 py-3 font-medium">Status</th>
                            <th className="px-6 py-3 font-medium text-right">Amount</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {data.transactions.slice(0, 4).map((tx, i) => (
                            <tr key={i} className="hover:bg-slate-50 transition-colors">
                              <td className="px-6 py-4 font-mono text-indigo-600 font-medium">{tx.id}</td>
                              <td className="px-6 py-4 text-slate-500">{tx.time}</td>
                              <td className="px-6 py-4">
                                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${tx.status === 'Processing' ? 'bg-sky-100 text-sky-700' : tx.status === 'Shipped' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                  {tx.status}
                                </span>
                              </td>
                              <td className="px-6 py-4 font-bold text-slate-900 text-right">${tx.amount}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* RIGHT COLUMN */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col">
                  <h3 className="font-semibold text-slate-800 mb-6">Revenue by Category</h3>
                  <div className="flex-1 min-h-[250px] relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={data.categories} innerRadius={70} outerRadius={100} paddingAngle={2} dataKey="value">
                          {data.categories.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} formatter={(value) => `$${value}`} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">Top Category</span>
                      <span className="text-slate-900 font-bold mt-1">Electronics</span>
                    </div>
                  </div>
                  <div className="mt-4 space-y-3">
                    {data.categories.map((cat, i) => (
                      <div key={i} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }}></div>
                          <span className="text-slate-600">{cat.name}</span>
                        </div>
                        <span className="font-semibold text-slate-900">${cat.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
          ) : activeTab === 'Live Orders' ? (
            
            /* VIEW 2: LIVE ORDERS (The Command Center) */
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 h-full flex flex-col">
              <div className="flex flex-wrap gap-4 justify-between items-end">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                    Order Stream
                    <span className="flex h-3 w-3 relative">
                      {isStreaming && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>}
                      <span className={`relative inline-flex rounded-full h-3 w-3 ${isStreaming ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                    </span>
                  </h1>
                  <p className="text-slate-500 text-sm mt-1">Real-time Kafka topic consumption.</p>
                </div>
                
                {/* Action Toolbar */}
                <div className="flex gap-3">
                  <button 
                    onClick={() => setIsStreaming(!isStreaming)}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium shadow-sm"
                  >
                    <PauseCircle size={16} className={isStreaming ? "text-amber-500" : "text-emerald-500"} />
                    {isStreaming ? 'Pause Stream' : 'Resume Stream'}
                  </button>
                  <button onClick={handleActionClick} className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium shadow-sm">
                    <Filter size={16} /> Filter
                  </button>
                  <button onClick={handleActionClick} className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors text-sm font-medium shadow-sm">
                    <Download size={16} /> Export CSV
                  </button>
                </div>
              </div>

              {/* Full Page Table */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex-1 overflow-hidden flex flex-col">
                <div className="overflow-x-auto flex-1">
                  <table className="w-full text-left text-sm">
                    <thead className="text-slate-500 bg-slate-50 border-b border-slate-200 sticky top-0">
                      <tr>
                        <th className="px-6 py-4 font-semibold">Order ID</th>
                        <th className="px-6 py-4 font-semibold">Timestamp</th>
                        <th className="px-6 py-4 font-semibold">Customer ID</th>
                        <th className="px-6 py-4 font-semibold">Fulfillment Node</th>
                        <th className="px-6 py-4 font-semibold">Status</th>
                        <th className="px-6 py-4 font-semibold text-right">Total Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {data.transactions.map((tx, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors animate-in fade-in duration-300">
                          <td className="px-6 py-4 font-mono text-indigo-600 font-medium">{tx.id}</td>
                          <td className="px-6 py-4 text-slate-500 font-mono text-xs">{new Date().toISOString().split('T')[0]} {tx.time}</td>
                          <td className="px-6 py-4 text-slate-700 flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-500">
                              {tx.user.charAt(4)}
                            </div>
                            {tx.user}
                          </td>
                          <td className="px-6 py-4 text-slate-500">US-West-2</td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1.5 rounded-md text-xs font-medium border ${
                              tx.status === 'Processing' ? 'bg-sky-50 border-sky-100 text-sky-700' : 
                              tx.status === 'Shipped' ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 'bg-amber-50 border-amber-100 text-amber-700'
                            }`}>
                              • {tx.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 font-bold text-slate-900 text-right">${tx.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

          ) : (
            
            /* VIEW 3: EMPTY STATE FOR OTHER TABS */
            <div className="h-full flex flex-col items-center justify-center text-center animate-in fade-in zoom-in-95 duration-300">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6 text-slate-400">
                {activeTab === 'Settings' ? <Wrench size={40} /> : <HardDrive size={40} />}
              </div>
              <h2 className="text-2xl font-bold text-slate-800 mb-2">{activeTab} Module Disconnected</h2>
              <p className="text-slate-500 max-w-md mx-auto">
                This UI component is intentionally disconnected to conserve cloud resources. The Apache Spark Lakehouse backend is currently only streaming to the Overview dashboard.
              </p>
              <button 
                onClick={() => setActiveTab('Overview')}
                className="mt-8 px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium shadow-sm"
              >
                Return to Live Dashboard
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}