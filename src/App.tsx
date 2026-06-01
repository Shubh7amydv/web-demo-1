/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PageId } from './types';
import Navbar from './components/Navbar';
import HomeView from './components/HomeView';
import ErpView from './components/ErpView';
import ContactView from './components/ContactView';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');

  // Smooth scroll and focus on contact form
  const handleRequestDemo = () => {
    setActivePage('contact');
    setTimeout(() => {
      const element = document.getElementById('connect-form');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleNavigateToErp = () => {
    setActivePage('erp');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToContact = () => {
    setActivePage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-900 font-sans flex flex-col selection:bg-cyan-500 selection:text-slate-950">
      
      {/* High-Fidelity Desktop & Mobile Header Navbar */}
      <Navbar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        onRequestDemo={handleRequestDemo} 
      />

      {/* Primary Page Space Render Room */}
      <main className="flex-1 bg-slate-50">
        {activePage === 'home' && (
          <HomeView 
            onNavigateToErp={handleNavigateToErp} 
            onNavigateToContact={handleNavigateToContact} 
          />
        )}
        {activePage === 'erp' && (
          <ErpView />
        )}
        {activePage === 'contact' && (
          <ContactView 
            setActivePage={setActivePage} 
          />
        )}
      </main>

    </div>
  );
}

