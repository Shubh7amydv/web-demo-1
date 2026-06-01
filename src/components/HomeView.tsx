import React from 'react';
import { 
  ArrowRight, ShieldCheck, TrendingUp, DollarSign, 
  Users, BellDot, Sparkles, BookOpen, Laptop,
  Globe, Landmark, Cpu, Layers, HardDrive, Layout, ChevronRight
} from 'lucide-react';
import ErpMockup from './ErpMockup';
import { motion } from 'motion/react';

interface HomeViewProps {
  onNavigateToErp: () => void;
  onNavigateToContact: () => void;
}

export default function HomeView({ onNavigateToErp, onNavigateToContact }: HomeViewProps) {
  return (
    <div id="home-view" className="bg-slate-50 min-h-screen text-slate-800">
      
      {/* SECTION 1: HERO SECTION - THE HOOK & THE CORE OFFERING */}
      <section id="home-hero" className="relative py-16 lg:py-24 overflow-hidden bg-slate-900 text-white">
        {/* Futuristic geometric backdrop lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30"></div>
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-blue-600 rounded-full blur-[140px] opacity-25"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-[160px] opacity-20"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Written Copy Content (Left Column) */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Trust Badge Indicator */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-800/80 border border-slate-700 rounded-full">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span className="text-[10.5px] uppercase font-mono font-bold tracking-widest text-slate-300">
                  Autonomous Academic Infrastructure
                </span>
              </div>

              {/* Bold Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-display text-white leading-[1.1]">
                Automate & Elevate <br />
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
                  Your School's Destiny.
                </span>
              </h1>

              {/* Sophisticated Corporate Subtitle */}
              <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed max-w-xl">
                Gridaan is the elite digital transformation partner trusted by modern School Directors and Trustees. We equip prestigious educational institutions with breathtaking, admissions-hungry websites and flawless ERP administration networks.
              </p>

              {/* Call to Actions & Interactive Trust Stats */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  onClick={onNavigateToContact}
                  className="bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-mono font-bold uppercase tracking-wider text-xs px-8 py-4 rounded-xl shadow-xl shadow-cyan-400/10 transition-all hover:scale-[1.01] active:scale-95 duration-200"
                >
                  Request an ERP Demo
                </button>
                <button
                  onClick={onNavigateToErp}
                  className="border border-slate-700 hover:border-slate-500 bg-slate-800/40 text-white font-mono font-bold uppercase tracking-wider text-xs px-8 py-4 rounded-xl transition-all hover:bg-slate-800 duration-200 flex items-center justify-center gap-1.5"
                >
                  <span>Explore ERP Ecosystem</span>
                  <ArrowRight className="w-4 h-4 text-cyan-400" />
                </button>
              </div>

              {/* Trusted Indicators */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80">
                <div>
                  <h4 className="text-2xl font-bold font-display text-white">40+</h4>
                  <p className="text-[11px] text-slate-400 font-mono uppercase tracking-wider">Hours Saved Weekly</p>
                </div>
                <div>
                  <h4 className="text-2xl font-bold font-display text-white">100%</h4>
                  <p className="text-[11px] text-slate-400 font-mono uppercase tracking-wider">Ledger Accuracy</p>
                </div>
                <div>
                  <h4 className="text-2xl font-bold font-display text-white">A+</h4>
                  <p className="text-[11px] text-slate-400 font-mono uppercase tracking-wider">Prestige Rating</p>
                </div>
              </div>

            </div>

            {/* Premium Live Interactive Mockup (Right Column) */}
            <div className="lg:col-span-6 w-full flex justify-center">
              <ErpMockup />
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: THE GRIDAAN OVERVIEW - PRESTIGE & ENROLLMENTS */}
      <section id="home-overview" className="py-20 bg-white border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual prestige representation */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative p-6 bg-slate-900 rounded-2xl border border-slate-800 text-white overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500 rounded-full blur-[80px] opacity-20"></div>
                
                <span className="text-[10px] uppercase font-mono font-bold text-cyan-400 tracking-widest block mb-2">Prestige Catalyst</span>
                <h4 className="text-xl font-bold font-display text-white mb-3">Boosting Boardroom Reputations</h4>
                <p className="text-xs text-slate-300 leading-relaxed mb-6 font-light">
                  A school’s digital presence determines its enrollment power. We craft custom-engineered institutional websites designed to convey flawless academic prestige and secure higher admissions with premium inquiry funnels.
                </p>

                {/* Simulated Admissions Visual Tracker */}
                <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/60 font-mono space-y-3">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-slate-300">ONLINE ADMISSONS INQUIRIES</span>
                    <span className="text-cyan-400 font-bold">+184% YoY</span>
                  </div>
                  <div className="flex gap-1 h-14 items-end">
                    {[35, 48, 62, 55, 84, 110, 142].map((height, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center">
                        <div 
                          style={{ height: `${(height / 150) * 100}%` }}
                          className={`w-full rounded-t-sm ${i === 6 ? 'bg-cyan-400' : 'bg-blue-600'}`}
                        ></div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between text-[9px] text-slate-400">
                    <span>JAN</span>
                    <span>MAY (LIVE)</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Description & Mission (Right Column) */}
            <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
              <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-50 border border-blue-100 rounded text-[11px] text-blue-700 font-bold uppercase font-mono">
                Breathtaking Aesthetics
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-display text-slate-900">
                Premium Institutional Websites <br />
                That Command Ultimate Prestige.
              </h2>
              
              <p className="text-sm text-slate-600 leading-relaxed font-light">
                Educators do not need generic web layout models. Your school's legacy deserves high-fidelity brand strategy, gorgeous typographic alignment, ultra-responsive prospective parent forms, and immersive high-definition photography wrappers that display your institution's physical beauty online.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="flex gap-3">
                  <div className="bg-blue-100 text-blue-700 p-2.5 rounded-xl h-fit">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 text-sm">Admissions Engine Integration</h5>
                    <p className="text-xs text-slate-500 mt-1">Slick parent registration portals connected directly to dynamic waiting lists.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="bg-blue-100 text-blue-700 p-2.5 rounded-xl h-fit">
                    <Layout className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 text-sm">Retina-Grade Experience</h5>
                    <p className="text-xs text-slate-500 mt-1">Bespoke design components crafted for executive boards, trustees, and tech-savvy parents.</p>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* SECTION 3: THE GRIDAAN ERP SYSTEM - MASSIVE ROI CORE SHOWCASE (50%+ REAL ESTATE) */}
      <section id="erp-advertising-showcase" className="py-24 bg-gradient-to-b from-slate-900 to-slate-950 text-white relative overflow-hidden">
        
        {/* Neon Cyber Glow Accents */}
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-blue-500 rounded-full blur-[160px] opacity-15"></div>
        <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-cyan-400 rounded-full blur-[160px] opacity-15"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Heading focused entirely on ERP */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="px-3 py-1 bg-cyan-900/40 text-cyan-400 border border-cyan-800/60 rounded-full text-xs font-mono font-bold uppercase tracking-widest inline-block">
              FLAGSHIP PRODUCT SHOWCASE
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold font-display leading-tight">
              The Gridaan ERP Suite: <br />
              Autonomous Control Over Your Institution
            </h2>
            <p className="text-slate-400 font-light text-sm max-w-2xl mx-auto">
              Command financial cashflow, track student presence indices, and align teacher-parent channels dynamically. Everything your trustees require to achieve 100% computational organizational accuracy is built inside our unified system.
            </p>
          </div>

          {/* ASYMMETRICAL ROI GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
            
            {/* ROI Point 1: Complete Financial Control (Takes up 7 cols for majestic impact) */}
            <div className="lg:col-span-7 bg-slate-800/40 border border-slate-700/50 p-8 rounded-2xl hover:border-slate-600 transition-all duration-300 flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="bg-blue-500/10 text-cyan-400 p-3 rounded-lg border border-cyan-500/10">
                    <DollarSign className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/80 px-2 py-0.5 border border-cyan-800/40 rounded uppercase font-bold">
                    Automated Treasury Control
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold font-display text-white">
                  1. Complete Financial Control
                </h3>
                
                <p className="text-slate-400 text-sm leading-relaxed font-light">
                  Say goodbye to manually auditing bank receipts and missing payments. Gridaan ERP deploys an autonomous fee collector engine that issues personalized digital invoice links to parents, receives card & banking deposits directly, and auto-corrects ledgers instantly with zero manual delay.
                </p>

                <ul className="text-xs text-slate-300 space-y-2 pt-2">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                    <span>Structured digital recurring invoice generation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                    <span>Automated SMS and App push notices triggered on overdue fees</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                    <span>1-Click audited statements for bank transfers & trustee boards</span>
                  </li>
                </ul>
              </div>

              {/* Dynamic decorative visual asset displaying real-time financial accuracy status */}
              <div className="mt-8 bg-slate-900/80 p-4 rounded-xl border border-slate-800 font-mono text-xs flex justify-between items-center shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="text-slate-300">Automated Billing Status</span>
                </div>
                <span className="text-emerald-400 font-bold font-mono">$184,200 collected with zero transaction friction</span>
              </div>
            </div>

            {/* ROI Point 2: Executive Dashboard (Takes up 5 cols in the asymmetry) */}
            <div className="lg:col-span-5 bg-slate-800/40 border border-slate-700/50 p-8 rounded-2xl hover:border-slate-600 transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="bg-blue-500/10 text-cyan-400 p-3 rounded-lg border border-cyan-500/10">
                    <Cpu className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/80 px-2 py-0.5 border border-cyan-800/40 rounded uppercase font-bold">
                    Executive Control Room
                  </span>
                </div>

                <h3 className="text-2xl font-bold font-display text-white">
                  2. Executive Dashboard
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed font-light">
                  A modern director needs truth at a glance. Our high-fidelity consolidated portal synthesizes real-time attendance trends, fee collections, outstanding tuition debt, classroom metrics, and administrative bottlenecks.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="p-3 bg-slate-900/60 rounded border border-slate-800 flex justify-between items-center text-xs">
                    <span className="text-slate-400">Staff Punctuality Indicator</span>
                    <span className="text-cyan-400 font-bold">99.2%</span>
                  </div>
                  <div className="p-3 bg-slate-900/60 rounded border border-slate-800 flex justify-between items-center text-xs">
                    <span className="text-slate-400">Classroom Space Utility</span>
                    <span className="text-indigo-400 font-bold">Optimal</span>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-[10.5px] font-mono text-slate-500 text-right">
                  Optimized for tablets, widescreen and smartphone formats
                </p>
              </div>
            </div>

            {/* ROI Point 3: Seamless Communication (Sleek full-width wide block across bottom) */}
            <div className="lg:col-span-12 bg-gradient-to-r from-blue-900/40 to-slate-850 border border-slate-700/50 p-8 rounded-2xl hover:border-slate-600 transition-all duration-300">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                
                <div className="md:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-1 bg-cyan-950 text-cyan-400 border border-cyan-800 px-2 py-0.5 rounded text-[11px] font-bold font-mono">
                    Instant Outbound broadcast Channels
                  </div>
                  <h3 className="text-2xl font-bold font-display text-white">
                    3. Seamless Communication Portal
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed font-light">
                    Establish an unshakeable connection between back-office directors, teachers, students, and parents. Broadcast announcements instantly to smartphone applications, send secure individual grading cards instantly, and eliminate miscommunicated calendar events.
                  </p>
                  
                  <div className="flex gap-4 pt-2">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>GDPR & COPPA Compliant</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>Zero Spam Engine Safeguards</span>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-5 bg-slate-900/90 p-5 rounded-xl border border-slate-700 font-mono text-xs text-slate-300 space-y-2">
                  <div className="text-[9px] text-slate-500 uppercase tracking-widest border-b border-slate-800 pb-1.5 mb-2 flex justify-between">
                    <span>PARENT GATEWAY CHANNELS</span>
                    <span className="text-emerald-400 font-bold">// ENCRYPTED</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span>SMS Delivery Guarantee</span>
                    <span className="text-cyan-400 font-bold">100%</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span>Parent Portal Read Latency</span>
                    <span className="text-cyan-400 font-bold">&lt; 12 mins avg</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span>Emergency Broadcast Relay</span>
                    <span className="text-emerald-400 font-bold">Instant (3-way fallback)</span>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Section Secondary CTA */}
          <div className="text-center">
            <button
              onClick={onNavigateToErp}
              className="inline-flex items-center gap-2 group bg-white hover:bg-slate-100 text-slate-900 font-mono font-bold uppercase tracking-wider text-xs px-8 py-4 rounded-xl transition-all hover:scale-[1.01] active:scale-95 duration-200"
            >
              <span>Explore the ERP Ecosystem</span>
              <ChevronRight className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
