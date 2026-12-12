/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar, TabId } from './components/Navbar';
import { PickYourModel } from './components/PickYourModel';
import { TheModels } from './components/TheModels';
import { HowITested } from './components/HowITested';
import { ThingsIDidntTest } from './components/ThingsIDidntTest';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('pick-your-model');
  const [targetModelId, setTargetModelId] = useState<string | undefined>(undefined);

  // Sync with window location hash if provided
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as TabId;
      if (['pick-your-model', 'the-models', 'how-i-tested', 'things-i-didnt-test'].includes(hash)) {
        setActiveTab(hash);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (tab: TabId, modelId?: string) => {
    setActiveTab(tab);
    if (modelId) {
      setTargetModelId(modelId);
    }
    window.location.hash = tab;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F0FCF8] text-[#16211F]">
      {/* Top Fixed Header */}
      <Navbar activeTab={activeTab} onSelectTab={(tab) => handleNavigate(tab)} />

      {/* Main View Area (padded for fixed header) */}
      <main className="flex-1 pt-16">
        {activeTab === 'pick-your-model' && (
          <PickYourModel onNavigate={handleNavigate} />
        )}
        {activeTab === 'the-models' && (
          <TheModels initialModelId={targetModelId} onNavigate={handleNavigate} />
        )}
        {activeTab === 'how-i-tested' && (
          <HowITested onNavigate={handleNavigate} />
        )}
        {activeTab === 'things-i-didnt-test' && (
          <ThingsIDidntTest onNavigate={handleNavigate} />
        )}
      </main>

      {/* Global Clinical Lab Footer */}
      <Footer />
    </div>
  );
}
