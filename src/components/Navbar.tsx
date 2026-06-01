import React from 'react';
import { School, Terminal, Compass, LayoutGrid, PhoneCall, Sparkles } from 'lucide-react';
import { PageId } from '../types';

interface NavbarProps {
  activePage: PageId;
  setActivePage: (page: PageId) => void;
  onRequestDemo: () => void;
}

export default function Navbar({ activePage, setActivePage, onRequestDemo }: NavbarProps) {
  return (
    <nav id="navbar-main" className="sticky top-0 z-50 w-full bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Identity */}
          <div 
            onClick={() => setActivePage('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="bg-gradient-to-tr from-blue-700 to-cyan-400 p-2 rounded-xl text-white shadow-lg shadow-blue-500/15 group-hover:scale-105 transition-all">
              <School className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-bold font-display text-white tracking-tight">Gridaan</span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium uppercase font-mono tracking-widest leading-none">Smart School Platform</p>
            </div>
          </div>

          {/* Desktop Navigation Link Tabs */}
          <div className="hidden md:flex items-center gap-1.5">
            {[
              { id: 'home' as PageId, label: 'Institution Hub' },
              { id: 'erp' as PageId, label: 'ERP Intelligence' },
              { id: 'contact' as PageId, label: 'Connect & Consultation' }
            ].map((tab) => {
              const isActive = activePage === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActivePage(tab.id)}
                  className={`px-4 py-2 text-xs font-bold tracking-wide uppercase transition-all duration-300 rounded-lg ${
                    isActive 
                      ? 'bg-slate-800 text-cyan-400 border border-slate-700/60 shadow-inner'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Call-to-Action with custom glow styling */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActivePage('contact')}
              className="hidden lg:flex items-center gap-1.5 text-xs font-mono font-bold text-slate-400 hover:text-white transition-all mr-2"
            >
              <PhoneCall className="w-4.5 h-4.5 text-cyan-400" />
              <span>+1 (800) GRIDAAN</span>
            </button>
            <button
              onClick={onRequestDemo}
              className="relative overflow-hidden group bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-mono font-bold uppercase tracking-wider text-xs px-5 py-3 rounded-xl shadow-lg hover:shadow-cyan-500/10 hover:from-blue-500 hover:to-cyan-500 transition-all active:scale-95 duration-300"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <span className="relative flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Request ERP Demo
              </span>
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}
