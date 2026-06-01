import React, { useState } from 'react';
import { 
  TrendingUp, Users, ShieldCheck, DollarSign, 
  Layers, School, Bell, ArrowUpRight, CheckCircle2,
  Calendar, FileText, Settings, Sparkles, Navigation
} from 'lucide-react';

export default function ErpMockup({ isDarkMode = false }: { isDarkMode?: boolean }) {
  const [activeTab, setActiveTab] = useState<'finance' | 'students' | 'communication'>('finance');
  const [selectedMonth, setSelectedMonth] = useState<string>('May');

  const financialData = {
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    collected: [24000, 31000, 29000, 35000, 42000, 38000],
    pending: [4000, 3200, 5000, 2100, 1500, 2800],
  };

  const studentAttendance = [
    { class: 'Grade 12-A', students: 32, attendance: 98 },
    { class: 'Grade 11-B', students: 28, attendance: 96 },
    { class: 'Grade 10-C', students: 34, attendance: 92 },
    { class: 'Grade 9-A', students: 30, attendance: 95 },
  ];

  return (
    <div id="erp-mockup-wrapper" className="relative group w-full">
      {/* Dynamic ambient accent glow */}
      <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-400 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-all duration-700"></div>
      
      {/* Main Mockup Chassis */}
      <div id="erp-mockup-container" className="relative w-full rounded-2xl border border-slate-200/80 bg-white shadow-2xl overflow-hidden transition-all duration-500 hover:shadow-cyan-500/5 hover:translate-y-[-4px]">
        
        {/* Browser Top Bar Accent */}
        <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-slate-100">
          <div className="flex gap-2">
            <span className="w-3 h-3 rounded-full bg-red-400"></span>
            <span className="w-3 h-3 rounded-full bg-amber-400"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
          </div>
          <div className="flex items-center gap-1.5 px-4 py-1 text-xs text-slate-400 bg-white border border-slate-100 rounded-md font-mono w-2/3 max-w-[340px] justify-center shadow-inner">
            <ShieldCheck className="w-3 h-3 text-emerald-500" />
            <span>gridaan-erp.org/dashboard/st-jude-academy</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 text-[10px] uppercase font-mono font-bold text-blue-600 bg-blue-50 border border-blue-100 rounded">
              ENTERPRISE v4.8
            </span>
          </div>
        </div>

        {/* Dashboard Frame Grid */}
        <div className="grid grid-cols-12 min-h-[460px] max-h-[620px]">
          
          {/* Dashboard Left Navigation Rail */}
          <div className="col-span-3 bg-slate-900 border-r border-slate-800 p-4 text-slate-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-6 px-1">
                <div className="bg-gradient-to-tr from-blue-600 to-cyan-400 p-1.5 rounded-lg text-white">
                  <School className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white tracking-wide font-display">ST. JUDE PARISH</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Director Executive Portal</p>
                </div>
              </div>

              {/* ERP App Segment Switcher */}
              <div className="space-y-1">
                <button 
                  onClick={() => setActiveTab('finance')}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                    activeTab === 'finance'
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                      : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    <span>Financial Controls</span>
                  </div>
                  <span className={`w-1.5 h-1.5 rounded-full ${activeTab === 'finance' ? 'bg-cyan-300' : 'bg-transparent'}`}></span>
                </button>

                <button 
                  onClick={() => setActiveTab('students')}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                    activeTab === 'students'
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                      : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>Academic & Attendance</span>
                  </div>
                  <span className={`w-1.5 h-1.5 rounded-full ${activeTab === 'students' ? 'bg-cyan-300' : 'bg-transparent'}`}></span>
                </button>

                <button 
                  onClick={() => setActiveTab('communication')}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                    activeTab === 'communication'
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                      : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4" />
                    <span>School Communicator</span>
                  </div>
                  <span className={`w-1.5 h-1.5 rounded-full ${activeTab === 'communication' ? 'bg-cyan-300' : 'bg-transparent'}`}></span>
                </button>
              </div>
            </div>

            {/* Quick Director Quick Stats block inside sidebar */}
            <div className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[9px] text-slate-400 uppercase font-mono">INTEGRATION SYNC</span>
                <span className="text-[9px] text-emerald-400 font-medium">99.9% LIVE</span>
              </div>
              <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 w-[94%] rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Dashboard Main Panel Viewroom */}
          <div className="col-span-9 bg-slate-50 p-6 overflow-y-auto flex flex-col justify-between">
            {/* Top row metadata */}
            <div className="flex items-center justify-between mb-4 border-b border-slate-200/60 pb-3">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-indigo font-mono">Academic Session 2026</span>
                <h3 className="text-base font-bold text-slate-800 font-display">
                  {activeTab === 'finance' && 'Autonomous Fee & Ledger Intelligence'}
                  {activeTab === 'students' && 'Academic Performance & Presence'}
                  {activeTab === 'communication' && 'Broadcasting & Parent Portal Hub'}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 rounded bg-white text-xs text-slate-500 border border-slate-200 font-medium font-mono flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  Today, June 1
                </span>
                <div className="bg-blue-100 text-blue-800 font-bold px-2 py-1 rounded text-xs">
                  A+ Status
                </div>
              </div>
            </div>

            {/* Quick Metrics Ribbons */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                <p className="text-[10px] text-slate-400 uppercase font-bold">Consolidated Collection Rate</p>
                <div className="flex items-baseline justify-between mt-1">
                  <h4 className="text-lg font-bold text-blue-600 font-display">97.4%</h4>
                  <span className="text-[9px] text-emerald-600 bg-emerald-50 px-1 rounded flex items-center">
                    +2.1% MoM
                  </span>
                </div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                <p className="text-[10px] text-slate-400 uppercase font-bold">Digital Presence Index</p>
                <div className="flex items-baseline justify-between mt-1">
                  <h4 className="text-lg font-bold text-cyan-600 font-display">95.8%</h4>
                  <span className="text-[9px] text-cyan-600 bg-cyan-50 px-1 rounded">High Accuracy</span>
                </div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                <p className="text-[10px] text-slate-400 uppercase font-bold">Outstanding Receivables</p>
                <div className="flex items-baseline justify-between mt-1">
                  <h4 className="text-lg font-bold text-amber-600 font-display">$12,400</h4>
                  <span className="text-[9px] text-emerald-600 bg-emerald-50 px-1 rounded">84% Auto-Reminded</span>
                </div>
              </div>
            </div>

            {/* MAIN PORTLET CONTAINER */}
            <div className="bg-white rounded-xl border border-slate-200/60 shadow-sm p-4 flex-1">
              
              {/* TAB 1: FINANCIAL */}
              {activeTab === 'finance' && (
                <div className="h-full flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Fee Collection Ledger (CY26)</h4>
                      <p className="text-[11px] text-slate-500">Completely automated invoice receipts and payment channel tracking</p>
                    </div>
                    <div className="flex gap-1">
                      {['Mar', 'Apr', 'May'].map(m => (
                        <button
                          key={m}
                          onClick={() => setSelectedMonth(m)}
                          className={`px-2 py-0.5 text-[10px] font-bold rounded border transition-colors ${
                            selectedMonth === m
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Simulated SVG Graph rendering accurate metrics */}
                  <div className="grid grid-cols-6 gap-2 items-end h-[110px] border-b border-slate-200 pb-2">
                    {financialData.months.map((m, idx) => {
                      const isSelected = m === selectedMonth;
                      const colHeight = (financialData.collected[idx] / 50000) * 100;
                      const pendHeight = (financialData.pending[idx] / 50000) * 100;
                      return (
                        <div key={m} className="flex flex-col items-center group/bar cursor-pointer">
                          <div className="w-full flex justify-center gap-1 items-end h-20">
                            {/* Collected column */}
                            <div 
                              style={{ height: `${colHeight}%` }}
                              className={`w-3.5 rounded-t-sm transition-all duration-500 ${
                                isSelected ? 'bg-blue-600' : 'bg-slate-300 group-hover/bar:bg-slate-400'
                              }`}
                            ></div>
                            {/* Outstanding column */}
                            <div 
                              style={{ height: `${pendHeight}%` }}
                              className={`w-2 rounded-t-sm transition-all duration-500 ${
                                isSelected ? 'bg-cyan-400' : 'bg-rose-300'
                              }`}
                            ></div>
                          </div>
                          <span className={`text-[10px] mt-1.5 font-bold ${
                            isSelected ? 'text-blue-600' : 'text-slate-400'
                          }`}>
                            {m}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Financial KPI Ledger Info Box */}
                  <div className="mt-3 flex items-center justify-between text-xs bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <div>
                        <span className="font-bold text-slate-700">Auto-Reminders Active: </span>
                        <span className="text-slate-500">12 outstanding payments for {selectedMonth} notified today.</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-blue-600 font-bold underline bg-white py-1 px-2 rounded hover:text-blue-800">
                      View Audited Report
                    </span>
                  </div>
                </div>
              )}

              {/* TAB 2: STUDENTS */}
              {activeTab === 'students' && (
                <div className="h-full flex flex-col justify-between">
                  <div className="mb-2">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Live Classroom Registrar</h4>
                    <p className="text-[11px] text-slate-500">Daily dynamic attendance registration with instant parent mobile sync</p>
                  </div>

                  <div className="divide-y divide-slate-100 font-sans">
                    {studentAttendance.map((row) => (
                      <div key={row.class} className="flex items-center justify-between py-2 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>
                          <span className="font-semibold text-slate-800">{row.class}</span>
                        </div>
                        <div className="flex items-center gap-6">
                          <span className="text-slate-500">{row.students} Registered Pupils</span>
                          <div className="flex items-center gap-1.5">
                            <div className="w-20 bg-slate-100 h-2 rounded-full overflow-hidden">
                              <div 
                                style={{ width: `${row.attendance}%` }}
                                className={`h-full rounded-full ${
                                  row.attendance >= 96 ? 'bg-emerald-500' : 'bg-amber-500'
                                }`}
                              ></div>
                            </div>
                            <span className="font-mono font-bold text-slate-700">{row.attendance}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-2 bg-blue-50/60 p-2.5 rounded-lg border border-blue-100 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-blue-800">
                      <Sparkles className="w-4 h-4 text-cyan-500 animate-pulse" />
                      <span>Smart analytics projection predicts <strong>97.2% overall attendance</strong> this quarter.</span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: COMMUNICATION */}
              {activeTab === 'communication' && (
                <div className="h-full flex flex-col justify-between">
                  <div className="mb-2">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Instant Broadcast & Portal Monitor</h4>
                    <p className="text-[11px] text-slate-500">Consolidated outbound parent channels, SMS alerts, and newsletter statistics</p>
                  </div>

                  <div className="space-y-2">
                    <div className="border border-slate-100 hover:border-blue-200 bg-slate-50/50 p-2.5 rounded-lg flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="bg-blue-600 text-white p-1 rounded">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div>
                          <h5 className="text-xs font-bold text-slate-800">Quarterly Examination Results Publication</h5>
                          <p className="text-[10px] text-slate-400">Pushed to 482 parents via App Inboxes, Emails, & SMS</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-bold">Pushed 2h ago</span>
                    </div>

                    <div className="border border-slate-100 hover:border-blue-200 bg-slate-50/50 p-2.5 rounded-lg flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="bg-amber-500 text-white p-1 rounded">
                          <Bell className="w-4 h-4" />
                        </div>
                        <div>
                          <h5 className="text-xs font-bold text-slate-800">Campus Annual Sports Gala Announcement</h5>
                          <p className="text-[10px] text-slate-400">Scheduled for parents' custom calendars sync</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded font-bold">Scheduled</span>
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-400 mt-2 flex items-center gap-1 font-mono justify-end">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Parent App Read Rate: 91.8% within initial 30 minutes</span>
                  </div>
                </div>
              )}

            </div>

            {/* Quick interactive note */}
            <p className="text-[10.5px] text-slate-400 text-center uppercase tracking-widest mt-1.5 font-bold font-mono">
              ★ Interactive Live simulator — Click left tabs to explore dashboard controls
            </p>

          </div>

        </div>

      </div>
    </div>
  );
}
