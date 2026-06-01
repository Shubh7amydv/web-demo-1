import React, { useState } from 'react';
import { 
  Mail, Phone, MapPin, Shield, CheckCircle, 
  Sparkles, Send, Landmark, BookOpen, Clock, 
  Linkedin, Twitter, Facebook, ExternalLink, School
} from 'lucide-react';
import { DemoRequest, PageId } from '../types';

interface ContactViewProps {
  setActivePage: (page: PageId) => void;
  onSubmitDemoRequest?: (data: DemoRequest) => void;
}

export default function ContactView({ setActivePage, onSubmitDemoRequest }: ContactViewProps) {
  // Form submission state
  const [formData, setFormData] = useState<DemoRequest>({
    directorName: '',
    schoolName: '',
    phone: '',
    email: '',
    packageType: 'complete',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.directorName || !formData.schoolName || !formData.phone || !formData.email) {
      alert('Please fill out all credentials');
      return;
    }
    
    setIsSubmitting(true);
    // Simulate API registration delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      if (onSubmitDemoRequest) {
        onSubmitDemoRequest(formData);
      }
    }, 1100);
  };

  return (
    <div id="contact-view" className="bg-slate-50 min-h-screen text-slate-800 font-sans">
      
      {/* SECTION 1: VISION STATEMENT */}
      <section id="about-vision" className="py-20 bg-slate-900 text-white relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_120%,#1e293b_0%,#0f172a_100%)]"></div>
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 space-y-6">
          <span className="px-3 py-1 bg-blue-900/40 text-cyan-400 border border-blue-800 rounded-full text-xs font-mono font-bold uppercase tracking-widest inline-block">
            Our Mission & Legacy
          </span>
          
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display text-white italic">
            "To Power the Next Generation of Smart Schools."
          </h2>
          
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full"></div>
          
          <p className="text-slate-300 font-light text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            At Gridaan, we believe that academic institutions are the absolute bedrock of human progress. Yet, educational leaders remain drowning under legacy paperwork. Our purpose is simple: build prestigious front-facing websites and bulletproof ERP backbones that let you focus entirely on your student's future.
          </p>
        </div>
      </section>

      {/* SECTION 2: HIGH-CONVERTING CONNECT FORM & CONTACT HUB */}
      <section id="direct-connect-hub" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* DIRECT CONTACT DETAILS & MAP INTERACTIVE PLACEHOLDER (Left Column) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              
              <div className="space-y-6">
                <span className="text-xs font-mono text-blue-600 font-bold uppercase tracking-wider block">
                  The Closer Connect
                </span>
                <h3 className="text-3xl font-extrabold font-display text-slate-900 leading-tight">
                  Connect Directly <br />
                  with our Elite Partners
                </h3>
                <p className="text-slate-500 text-sm font-light leading-relaxed">
                  Have unique database configurations? Or require custom board-member presentations? Speak to our executive team directly for immediate assistance.
                </p>

                {/* Direct Connect Directory Blocks */}
                <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
                    <div className="bg-blue-100 text-blue-700 p-3 rounded-lg">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-mono font-bold text-slate-400">Institutional Partnerships</p>
                      <a href="mailto:partnership@gridaan.com" className="text-sm font-bold text-slate-800 hover:text-blue-600">
                        partnership@gridaan.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
                    <div className="bg-blue-100 text-blue-700 p-3 rounded-lg">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-mono font-bold text-slate-400">Director Hotline (US Toll-Free)</p>
                      <a href="tel:+18004743226" className="text-sm font-bold text-slate-800 hover:text-blue-600">
                        +1 (800) 474-3226
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
                    <div className="bg-blue-100 text-blue-700 p-3 rounded-lg">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-mono font-bold text-slate-400">Silicon HQ Terminal</p>
                      <p className="text-sm font-bold text-slate-850">
                        500 Innovation Way, Suite 10, San Francisco
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* HIGH FIDELITY MODERN MAP INTEGRATION PLACEHOLDER */}
              <div className="relative border border-slate-200 rounded-2xl overflow-hidden bg-slate-900 h-[240px] flex flex-col justify-between p-4 text-white shadow-md group">
                
                {/* Simulated geographic background design */}
                <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1.5px,transparent_1.5px)] [background-size:16px_16px] opacity-40"></div>
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.95),transparent_60%)]"></div>
                
                {/* Floating GPS Target pin coordinates */}
                <div className="absolute top-[40%] left-[60%] flex flex-col items-center group-hover:scale-105 transition-transform duration-300">
                  <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-[9px] font-mono font-bold uppercase rounded-md px-2 py-1 shadow-lg shadow-cyan-400/10 flex items-center gap-1">
                    <School className="w-3 h-3" />
                    <span>GRIDAAN LABS</span>
                  </div>
                  {/* Radar ripple rings */}
                  <div className="relative w-4 h-4 mt-1 flex items-center justify-center">
                    <div className="absolute inset-0 bg-cyan-400 opacity-75 rounded-full animate-ping"></div>
                    <div className="w-2.5 h-2.5 bg-blue-600 rounded-full border border-white"></div>
                  </div>
                </div>

                {/* Map Info Bar */}
                <div className="relative z-10 flex justify-between items-start">
                  <div>
                    <h5 className="text-xs font-bold font-mono text-cyan-300">GPS COORDINATES</h5>
                    <p className="text-[10px] text-slate-400 font-mono">37.7749° N, 122.4194° W</p>
                  </div>
                  <span className="text-[9.5px] uppercase font-mono font-bold bg-[#06b6d4]/10 text-cyan-400 border border-cyan-500/10 px-2 py-0.5 rounded">
                    ACTIVE BEACON
                  </span>
                </div>

                <div className="relative z-10 text-[10.5px] text-slate-400 border-t border-slate-800 pt-2 flex items-center justify-between font-mono">
                  <span>Interactive Map Placeholder</span>
                  <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                </div>

              </div>

            </div>

            {/* THE CONNECT FORM CONTAINER (Right Column) */}
            <div id="connect-form" className="lg:col-span-7 flex flex-col justify-center">
              
              {/* Glassmorphic border container */}
              <div className="relative overflow-hidden bg-slate-900 border border-slate-800 text-white rounded-3xl p-8 sm:p-10 shadow-2xl relative">
                
                {/* Ambient dynamic radial backdrop */}
                <div className="absolute -top-10 -right-10 w-48 h-48 bg-blue-600 rounded-full blur-[90px] opacity-25"></div>
                
                {!isSubmitted ? (
                  <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                    
                    <div>
                      <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block mb-1 font-bold">
                        Institutional Partnership Form
                      </span>
                      <h4 className="text-2xl font-bold font-display text-white">
                        Book Your Executive Boardroom Demo
                      </h4>
                      <p className="text-slate-400 text-xs font-light mt-1">
                        Complete your details below. A Gridaan technology counselor will arrange a customized digital sandbox demo for your executive trustees.
                      </p>
                    </div>

                    {/* Simple input fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono text-slate-300 font-bold">Director Name</label>
                        <input 
                          type="text" 
                          required
                          placeholder="e.g. Dr. Arthur Pendelton"
                          value={formData.directorName}
                          onChange={(e) => setFormData({...formData, directorName: e.target.value})}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs focus:border-cyan-400 focus:outline-none transition-colors placeholder:text-slate-600 font-sans"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-mono text-slate-300 font-bold">Institution / School Name</label>
                        <input 
                          type="text" 
                          required
                          placeholder="e.g. St. Jude High School"
                          value={formData.schoolName}
                          onChange={(e) => setFormData({...formData, schoolName: e.target.value})}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs focus:border-cyan-400 focus:outline-none transition-colors placeholder:text-slate-600 font-sans"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono text-slate-300 font-bold">Director Direct Phone</label>
                        <input 
                          type="tel" 
                          required
                          placeholder="e.g. +1 (415) 555-0198"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs focus:border-cyan-400 focus:outline-none transition-colors placeholder:text-slate-600 font-sans"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-mono text-slate-300 font-bold">Official Business Email</label>
                        <input 
                          type="email" 
                          required
                          placeholder="e.g. director@stjude.edu"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs focus:border-cyan-400 focus:outline-none transition-colors placeholder:text-slate-600 font-sans"
                        />
                      </div>
                    </div>

                    {/* Customized select chip / toggle segment details */}
                    <div className="space-y-2">
                      <label className="text-xs font-mono text-slate-300 font-bold">I want to upgrade:</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: 'website' as const, label: 'Website Only' },
                          { id: 'erp' as const, label: 'ERP System Only' },
                          { id: 'complete' as const, label: 'Complete Package' },
                        ].map((pkg) => (
                          <button
                            key={pkg.id}
                            type="button"
                            onClick={() => setFormData({...formData, packageType: pkg.id})}
                            className={`px-3 py-3 text-[10.5px] font-mono font-bold uppercase border rounded-xl transition-all ${
                              formData.packageType === pkg.id
                                ? 'bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-500/10'
                                : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                            }`}
                          >
                            {pkg.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Policy reassurance and submit button */}
                    <div className="pt-4 space-y-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-mono font-bold uppercase tracking-wider text-xs py-4 rounded-xl shadow-xl shadow-cyan-400/5 transition-all flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                            <span>Analyzing Sandbox Credentials...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>Request SECURE BOARDROOM DEMO</span>
                          </>
                        )}
                      </button>

                      <p className="text-[10px] text-slate-500 text-center font-mono">
                        🔒 Encrypted data storage. Information is stored in our private sandboxes and never shared.
                      </p>
                    </div>

                  </form>
                ) : (
                  // HIGH FIDELITY THANK YOU PRESENTATION WITH SUBMITTED FORM ENTRIES DISPLAYED
                  <div className="space-y-6 text-center py-8 relative z-10">
                    <div className="mx-auto w-16 h-16 rounded-full bg-emerald-500/10 border-2 border-emerald-500 text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-400/5 animate-bounce">
                      <CheckCircle className="w-8 h-8" />
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-bold">
                        DEMO CREDENTIALS VERIFIED
                      </span>
                      <h4 className="text-2xl font-bold font-display text-white">
                        Thank You, Director {formData.directorName}!
                      </h4>
                      <p className="text-slate-400 text-xs font-light max-w-md mx-auto leading-relaxed">
                        Your strategic request for a customized Gridaan intelligence package has been securely logged. An elite integration counselor will contact your office at <strong>{formData.phone}</strong> and email <strong>{formData.email}</strong> within the hour.
                      </p>
                    </div>

                    <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800 text-left font-mono text-xs space-y-1.5 max-w-sm mx-auto">
                      <p className="text-[10px] text-slate-500 uppercase pb-1 border-b border-slate-900">Summary Submission Statement</p>
                      <p className="text-slate-300"><span className="text-slate-500">Institution:</span> {formData.schoolName}</p>
                      <p className="text-slate-300"><span className="text-slate-500">Target Segment:</span> {formData.packageType.toUpperCase()} DIGITAL PLAN</p>
                      <p className="text-slate-350"><span className="text-slate-500">Integrity Sync:</span> SECURE (CYBER-SHIELDED)</p>
                    </div>

                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-xs text-slate-400 hover:text-white font-mono underline hover:no-underline"
                    >
                      Submit another consultation request
                    </button>
                  </div>
                )}

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer id="brand-footer" className="bg-slate-900 border-t border-slate-800 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-10 pb-10 border-b border-slate-800">
            
            {/* Logo/Identity */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-tr from-blue-700 to-cyan-400 p-1.5 rounded-xl text-white">
                  <School className="w-5 h-5" />
                </div>
                <span className="text-lg font-bold font-display text-white">Gridaan</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm font-light">
                High-fidelity school websites and absolute operational ERP infrastructure. Crafting flawless cyber-secure solutions for prestigious school systems globally.
              </p>
            </div>

            {/* Quick Navigation Links */}
            <div className="md:col-span-4 space-y-3">
              <h5 className="text-xs font-mono uppercase font-bold text-slate-200">System Directory</h5>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button 
                  onClick={() => setActivePage('home')}
                  className="text-left text-slate-400 hover:text-white hover:underline"
                >
                  Institution Hub
                </button>
                <button 
                  onClick={() => setActivePage('erp')}
                  className="text-left text-slate-400 hover:text-white hover:underline"
                >
                  ERP Intelligence
                </button>
                <button 
                  onClick={() => setActivePage('contact')}
                  className="text-left text-slate-400 hover:text-white hover:underline"
                >
                  Connect Portal
                </button>
                <span className="text-slate-600 cursor-not-allowed">
                  Trustee Boardroom
                </span>
                <span className="text-slate-600 cursor-not-allowed">
                  Teacher Portal
                </span>
                <span className="text-slate-600 cursor-not-allowed">
                  Financial Treasury
                </span>
              </div>
            </div>

            {/* Secure Badges & Credentials */}
            <div className="md:col-span-3 space-y-3 font-mono text-[11px]">
              <h5 className="text-xs font-mono uppercase font-bold text-slate-200">Legal Compliance</h5>
              <p>✓ AES-256 Cloud Encryption Standards</p>
              <p>✓ HIPAA & COPPA Compliant Privacy Guards</p>
              <p>✓ Zero Hardware Ingress Footprint</p>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
            <p>© 2026 Gridaan Technologies Inc. All institutional rights preserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-slate-300">Privacy Protocols</a>
              <a href="#" className="hover:text-slate-300">Terms of Governance</a>
              <a href="#" className="hover:text-slate-300 flex items-center gap-1">
                <span>Cyber Shield Status</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
              </a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
