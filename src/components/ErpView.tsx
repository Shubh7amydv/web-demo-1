import React, { useState } from 'react';
import { 
  Award, Shield, Truck, Calendar, MapPin, 
  Clock, CheckCircle, TrendingUp, Sparkles, User, 
  ArrowRight, Landmark, Sliders, Smartphone, AlertCircle
} from 'lucide-react';

export default function ErpView() {
  const [activeInteractiveDemo, setActiveInteractiveDemo] = useState<'reportCard' | 'busTracker'>('reportCard');

  // Report card state
  const [studentScore, setStudentScore] = useState({
    math: 95,
    science: 92,
    english: 89,
    history: 91,
  });

  const handleScoreChange = (subject: 'math' | 'science' | 'english' | 'history', value: number) => {
    setStudentScore(prev => ({ ...prev, [subject]: Math.max(0, Math.min(100, value)) }));
  };

  const calculatedAverage = Math.round(
    (studentScore.math + studentScore.science + studentScore.english + studentScore.history) / 4
  );

  // Bus tracker location coordinate simulations
  const busRoutes = [
    { name: 'North Route A', status: 'ON TIME', driver: 'Marcus Miller', ETA: '12 mins', dropPct: 82 },
    { name: 'West Route B', status: 'DELAYED (+5m)', driver: 'Sarah Jennings', ETA: '18 mins', dropPct: 65 },
    { name: 'South Highway Circular', status: 'ARRIVED', driver: 'David Sterling', ETA: '0 mins', dropPct: 100 },
  ];

  return (
    <div id="erp-view" className="bg-slate-50 min-h-screen text-slate-800 font-sans pb-20">
      
      {/* HERO SECTION: INTELLIGENCE BEHIND THE INSTITUTION */}
      <section id="erp-hero" className="relative py-20 bg-slate-900 text-white overflow-hidden text-center">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-25"></div>
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-[600px] h-48 bg-gradient-to-r from-blue-700 to-cyan-500 rounded-full blur-[120px] opacity-25"></div>

        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
          <span className="px-3 py-1 bg-blue-900/60 text-cyan-400 border border-blue-800 rounded-full text-xs font-mono font-bold uppercase tracking-widest inline-block">
            Autonomous Enterprise ERP
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-display text-white">
            Intelligence Behind the Institution.
          </h1>
          <p className="text-slate-300 font-light text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Eliminate administrative overload. Gridaan weaves financial, academic, and transit operations and datasets into a single, cohesive, web-based intelligence engine.
          </p>
        </div>
      </section>

      {/* FEATURE DEEP DIVE (THE SALES PITCH) - INTERACTIVE TRIAL BOX */}
      <section id="erp-feature-deep-dive" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-mono text-blue-600 font-bold uppercase tracking-wider">
              Experience the Software
            </span>
            <h2 className="text-3xl font-bold font-display text-slate-900">
              Interactive Administration Portals
            </h2>
            <p className="text-slate-500 text-sm font-light">
              We empower school directors with total control over operations. Select an interactive live demo module below to test drive two of our flagship features.
            </p>

            <div className="flex justify-center gap-2 pt-4">
              <button
                onClick={() => setActiveInteractiveDemo('reportCard')}
                className={`px-4 py-2 text-xs font-mono font-bold uppercase rounded-lg border transition-all ${
                  activeInteractiveDemo === 'reportCard'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                1. Smart Report Card Builder
              </button>
              <button
                onClick={() => setActiveInteractiveDemo('busTracker')}
                className={`px-4 py-2 text-xs font-mono font-bold uppercase rounded-lg border transition-all ${
                  activeInteractiveDemo === 'busTracker'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                2. Automated Smart Bus Tracker
              </button>
            </div>
          </div>

          {/* DYNAMIC SHIELD - ALTERNATING DEMO VIEW AND ADMINISTRATIVE TIME VALUE PROPOSITION */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white p-8 rounded-2xl border border-slate-200/85 shadow-lg">
            
            {/* LEFT COLUMN: INTERACTIVE APP SIMULATION BOX */}
            <div className="lg:col-span-6 bg-slate-900 rounded-xl p-5 border border-slate-800 shadow-inner text-white min-h-[440px] flex flex-col justify-between">
              
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span className="text-[10px] text-slate-400 font-mono tracking-wider uppercase font-bold">
                    {activeInteractiveDemo === 'reportCard' ? 'Module: Auto-Grader V2.0' : 'Module: Fleet Telemetry (Live GPS)'}
                  </span>
                </div>
                <span className="text-[10px] font-mono tracking-widest text-[#06b6d4] bg-cyan-950/80 px-2 py-0.5 border border-cyan-800/40 rounded uppercase font-bold">
                  LIVE SIMULATION
                </span>
              </div>

              {/* SIMULATION 1: SMART REPORT CARD BUILDER */}
              {activeInteractiveDemo === 'reportCard' && (
                <div className="space-y-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-bold font-display text-white mb-1">St Jude Parish - Digital Certificate of Performance</h4>
                    <p className="text-[11px] text-slate-400">Drag sliders below to simulate scoring parameters and observe automatic grade threshold calculation.</p>
                  </div>

                  {/* Slider controls simulating automated calculations */}
                  <div className="space-y-3 bg-slate-800/40 p-4 rounded-xl border border-slate-800">
                    <div>
                      <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                        <span>Advanced Mathematics</span>
                        <span className="font-bold text-white">{studentScore.math}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="40" 
                        max="100" 
                        value={studentScore.math}
                        onChange={(e) => handleScoreChange('math', parseInt(e.target.value))}
                        className="w-full accent-cyan-400 bg-slate-700 h-1 rounded" 
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                        <span>Chemistry & Physics</span>
                        <span className="font-bold text-white">{studentScore.science}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="40" 
                        max="100" 
                        value={studentScore.science}
                        onChange={(e) => handleScoreChange('science', parseInt(e.target.value))}
                        className="w-full accent-cyan-400 bg-slate-700 h-1 rounded" 
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                        <span>Modern English Literature</span>
                        <span className="font-bold text-white">{studentScore.english}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="40" 
                        max="100" 
                        value={studentScore.english}
                        onChange={(e) => handleScoreChange('english', parseInt(e.target.value))}
                        className="w-full accent-cyan-400 bg-slate-700 h-1 rounded" 
                      />
                    </div>
                  </div>

                  {/* Calculated summary results showing automated calculation */}
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] text-slate-500 uppercase font-mono block">CUMULATIVE AVERAGE</span>
                      <span className="text-xl font-bold font-mono text-cyan-400">{calculatedAverage}%</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-500 uppercase font-mono block">OFFICIAL RANK / GRADE</span>
                      <span className="text-base font-bold font-mono text-emerald-400 text-right block">
                        {calculatedAverage >= 95 && 'Distinction (A+)'}
                        {calculatedAverage >= 90 && calculatedAverage < 95 && 'First Class (A)'}
                        {calculatedAverage >= 80 && calculatedAverage < 90 && 'Second Class (B)'}
                        {calculatedAverage < 80 && 'Passing Grade (C)'}
                      </span>
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-400 text-center uppercase tracking-widest font-mono">
                    ✅ Results are auto-encrypted & pushed to parents app immediately.
                  </p>
                </div>
              )}

              {/* SIMULATION 2: SMART BUS TRACKER */}
              {activeInteractiveDemo === 'busTracker' && (
                <div className="space-y-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-bold font-display text-white mb-1">Autonomous Safe Transport Map</h4>
                    <p className="text-[11px] text-slate-400">Simulate direct live tracking on high-priority routes. Parents sync coordinates via real-time satellite maps.</p>
                  </div>

                  {/* Simulated Route Feed list */}
                  <div className="space-y-2">
                    {busRoutes.map((route, i) => (
                      <div key={i} className="p-3 bg-slate-800/40 rounded-lg border border-slate-800/60 flex items-center justify-between text-xs font-mono">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-[#06b6d4]" />
                          <div>
                            <p className="text-white font-bold">{route.name}</p>
                            <p className="text-[9px] text-slate-400">Driver: {route.driver}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            route.status === 'ARRIVED' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                            route.status.includes('DELAYED') ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                            'bg-blue-500/10 text-cyan-400 border border-blue-500/20'
                          }`}>
                            {route.status}
                          </span>
                          <p className="text-[10px] text-slate-300 mt-1">ETA: {route.ETA}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex items-center gap-2.5 text-xs">
                    <Smartphone className="w-5 h-5 text-cyan-400 animate-pulse" />
                    <span className="text-slate-300 font-sans text-[11px]">
                      Trigger SMS Alerts when bus is &lt; 500 meters from home.
                    </span>
                  </div>
                </div>
              )}

            </div>

            {/* RIGHT COLUMN: ADMINISTRATIVE WORK HOURS SAVED VALUE PROPOSITION */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-200 rounded-full text-xs font-mono font-bold text-amber-700">
                <Award className="w-4 h-4" />
                <span>Return on Investment Metrics</span>
              </div>

              {activeInteractiveDemo === 'reportCard' ? (
                <>
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display text-slate-900">
                    Reduce Grading Friction from Days to Microseconds.
                  </h3>
                  <p className="text-slate-600 text-sm font-light leading-relaxed">
                    Normally, calculating semester grades, compiling student report charts, checking for teacher scoring errors, and mailing envelopes takes up to 40 complete administrative hours twice a year. 
                  </p>
                  <p className="text-slate-600 text-sm font-light leading-relaxed">
                    Gridaan’s <strong>Smart Report Module</strong> does this instantly. As teachers input test results, grades are computed based on customizable mathematical variables, ledger accounts compile rankings, and safe, signed digital PDF copy folders are synced live onto parent devices instantly.
                  </p>
                  
                  <div className="border-t border-slate-200/80 pt-4 grid grid-cols-2 gap-4">
                    <div>
                      <h5 className="text-2xl font-bold font-display text-blue-600">92%</h5>
                      <p className="text-xs text-slate-500 uppercase tracking-wide font-mono mt-0.5">Admin Effort Eliminated</p>
                    </div>
                    <div>
                      <h5 className="text-2xl font-bold font-display text-cyan-500">Zero</h5>
                      <p className="text-xs text-slate-500 uppercase tracking-wide font-mono mt-0.5">Paper / Postage Fee</p>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display text-slate-900">
                    Secure Parents' Absolute Peace of Mind.
                  </h3>
                  <p className="text-slate-600 text-sm font-light leading-relaxed">
                    School transit requires absolute reliability. Manually answering phone calls from stressed guardians wondering about delayed arrivals damages a prestigious school's administrative reputation.
                  </p>
                  <p className="text-slate-600 text-sm font-light leading-relaxed">
                    Gridaan’s <strong>GPS Transit Suite</strong> broadcasts real-time satellite bus positions, alerts parents when the vehicle approaches their door, and tracks overall arrival reliability dashboards automatically.
                  </p>
                  
                  <div className="border-t border-slate-200/80 pt-4 grid grid-cols-2 gap-4">
                    <div>
                      <h5 className="text-2xl font-bold font-display text-blue-600">&lt;60s</h5>
                      <p className="text-xs text-slate-500 uppercase tracking-wide font-mono mt-0.5">Average Parent Alert Latency</p>
                    </div>
                    <div>
                      <h5 className="text-2xl font-bold font-display text-cyan-500">100%</h5>
                      <p className="text-xs text-slate-500 uppercase tracking-wide font-mono mt-0.5">Route Integrity Auditing</p>
                    </div>
                  </div>
                </>
              )}

            </div>

          </div>

        </div>
      </section>

      {/* THE DEPLOYMENT BLUEPRINT (OUR WORKING PROCESS) */}
      <section id="erp-deployment-blueprint" className="py-20 bg-slate-900 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider block">
              Direct Implementation Framework
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-display">
              Uncompromising Migration Service
            </h2>
            <p className="text-slate-400 text-sm font-light leading-relaxed">
              Transitioning a school's database is a serious operational maneuver. Gridaan assigns dedicated system architects to guide your institution through onboarding with absolutely zero downtime.
            </p>
          </div>

          {/* SLEEK NUMBERED HORIZONTAL TIMELINE */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            
            {/* Timeline connectors (visible desktop) */}
            <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-[1px] bg-slate-700 z-0"></div>

            {[
              {
                step: '01',
                title: 'Infrastructure Strategy',
                desc: 'Our dedicated architects conduct a complete assessment of your school\'s local files, structural ledgers, and academic schemas.'
              },
              {
                step: '02',
                title: 'Tailored Integration',
                desc: 'We construct your high-fidelity prestige institutional website and build deep programmatic linkages with your core ERP database.'
              },
              {
                step: '03',
                title: 'Migration (Zero Downtime)',
                desc: 'Our data engineers securely transfer academic histories, pupil registries, and outstanding balance collections over an encrypted bridge.'
              },
              {
                step: '04',
                title: 'Staff Onboarding',
                desc: 'We deliver comprehensive training academies for directors, registrars, teachers, and parents to guarantee master workflow adoption.'
              }
            ].map((step, idx) => (
              <div key={idx} className="relative z-10 space-y-4 text-center md:text-left bg-slate-800/40 p-5 rounded-xl border border-slate-800/80">
                <div className="mx-auto md:mx-0 w-14 h-14 rounded-full bg-slate-900 border-2 border-cyan-400 text-cyan-400 font-mono font-bold text-lg flex items-center justify-center shadow-lg shadow-cyan-400/10">
                  {step.step}
                </div>
                <h4 className="text-base font-bold font-display text-white">{step.title}</h4>
                <p className="text-xs text-slate-400 font-light leading-relaxed">{step.desc}</p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* IMPACT METRICS SECTION WITH NEON-TINTED DYNAMIC TYPOGRAPHY */}
      <section id="erp-impact-metrics" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-[400px] h-full bg-cyan-500 rounded-full blur-[140px] opacity-15"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
              
              <div className="md:col-span-6 space-y-4">
                <span className="text-[10px] font-mono uppercase bg-slate-950/40 px-2.5 py-1 rounded inline-block text-cyan-300 font-bold border border-cyan-500/10">
                  PERFORMANCE ASSURANCE
                </span>
                <h3 className="text-3xl font-extrabold font-display leading-tight">
                  Unlocking Unsurpassed Operational Efficiency
                </h3>
                <p className="text-slate-100 font-light text-sm leading-relaxed">
                  Gridaan doesn't simply sell licenses. We design structural financial outcomes and secure precious research time for your educational leaders.
                </p>
              </div>

              {/* Large Neon-tinted Typography Statistics */}
              <div className="md:col-span-6 grid grid-cols-2 gap-6">
                <div className="p-4 bg-slate-950/35 rounded-2xl border border-white/5 space-y-1">
                  <span className="text-3xl sm:text-4xl font-extrabold font-display text-cyan-300 block tracking-tight">
                    99.4%
                  </span>
                  <span className="text-[11px] text-slate-300 font-medium font-mono uppercase block tracking-wider leading-tight">
                    Administrative Accuracy
                  </span>
                </div>

                <div className="p-4 bg-slate-950/35 rounded-2xl border border-white/5 space-y-1">
                  <span className="text-3xl sm:text-4xl font-extrabold font-display text-cyan-300 block tracking-tight">
                    40+ Hrs
                  </span>
                  <span className="text-[11px] text-slate-300 font-medium font-mono uppercase block tracking-wider leading-tight">
                    Saved Weekly per Campus
                  </span>
                </div>

                <div className="p-4 bg-slate-950/35 rounded-2xl border border-white/5 space-y-1">
                  <span className="text-3xl sm:text-4xl font-extrabold font-display text-cyan-300 block tracking-tight">
                    100%
                  </span>
                  <span className="text-[11px] text-slate-300 font-medium font-mono uppercase block tracking-wider leading-tight">
                    Financial Transparency
                  </span>
                </div>

                <div className="p-4 bg-slate-950/35 rounded-2xl border border-white/5 space-y-1">
                  <span className="text-3xl sm:text-4xl font-extrabold font-display text-cyan-300 block tracking-tight">
                    91%
                  </span>
                  <span className="text-[11px] text-slate-300 font-medium font-mono uppercase block tracking-wider leading-tight">
                    Initial Adoption in 30 Days
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
