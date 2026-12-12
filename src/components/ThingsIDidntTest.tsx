import React, { useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { MISSING_DATA_ENTRIES } from '../data/modelsData';
import { TabId } from './Navbar';

interface ThingsIDidntTestProps {
  onNavigate: (tab: TabId) => void;
}

export const ThingsIDidntTest: React.FC<ThingsIDidntTestProps> = ({ onNavigate }) => {
  const [selectedGap, setSelectedGap] = useState<string | null>(null);

  const gapDetails: Record<string, string> = {
    'MISSING DATA NO. 01':
      'Evaluated through single-observer heuristic review at Eastern Washington University (EWU). Different users have varying expectations for humor, formality, and verbosity.',
    'MISSING DATA NO. 02':
      'Five benchmark prompts selected to probe specific capabilities (deep lore recall, pedagogy, visual layout ideation, technical explanation, and difficult client diplomacy). Larger evals should run thousands of synthetic queries.',
    'MISSING DATA NO. 03':
      'The farmers market flyer and website redesign were simulated mock scenarios. Commercial production constraints (strict print bleed tolerances, actual client revisions, CMS integrations) were outside this scope.',
    'MISSING DATA NO. 04':
      'Tested against free consumer tiers and EWU institutional accounts (Copilot, Google Workspace). Paid enterprise plans with dedicated computing quotas and higher reasoning token budgets might alter the scores.',
  };

  return (
    <div className="w-full">
      {/* 1. HEADER BANNER */}
      <section className="w-full bg-[#0F6B5C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 md:py-24">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-3 leading-tight">
            Things I Didn’t Test
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl font-normal">
            One tester, five prompts, not much sleep.
          </p>
        </div>
      </section>

      {/* 2. KNOWN GAPS BENTO GRID */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="mb-8 flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-wider text-[#0B5448] font-bold">
            KNOWN GAPS
          </span>
          <span className="text-xs text-[#6E7D7A] flex items-center gap-1">
            <Info size={14} /> Click card to view methodology notes
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MISSING_DATA_ENTRIES.map((entry) => {
            const isSelected = selectedGap === entry.number;

            return (
              <div
                key={entry.number}
                onClick={() => setSelectedGap(isSelected ? null : entry.number)}
                className={`border-dashed-card bg-[#F7F9F9] rounded-xl p-6 sm:p-8 flex flex-col justify-between cursor-pointer transition-all ${
                  isSelected ? 'border-solid border-[#0F6B5C] bg-[#DEEDE9]/30 ring-1 ring-[#0F6B5C]' : ''
                }`}
              >
                <div>
                  <div className="font-mono text-xs font-bold text-[#0B5448] uppercase tracking-wider mb-3">
                    {entry.number}
                  </div>
                  <h2 className="text-2xl font-semibold text-[#16211F] mb-3">
                    {entry.title}
                  </h2>
                  <p className="text-[#4A5A57] text-base leading-relaxed">
                    {entry.description}
                  </p>
                </div>

                {isSelected && (
                  <div className="mt-5 pt-4 border-t border-[#D3DDDE] text-xs text-[#0B5448] leading-relaxed bg-white/70 p-3 rounded">
                    <span className="font-semibold block mb-0.5">Methodology Context:</span>
                    {gapDetails[entry.number]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>

      {/* 3. EXPIRATION DATE: Dark Band */}
      <section className="w-full bg-[#16211F] text-white py-14 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="font-mono text-xs font-bold text-[#6FD1BD] uppercase tracking-wider mb-4">
            EXPIRATION DATE
          </div>
          <div className="text-3xl sm:text-4xl font-semibold text-[#E6EDEC] mb-3">
            Tested October 2026.
          </div>
          <div className="text-base sm:text-lg text-[#A9B7B4] leading-relaxed max-w-3xl">
            Models change fast, so my verdicts may expire, but the method won’t.
          </div>
        </div>
      </section>

      {/* 4. FOOTER NUDGE */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        <div className="w-full border-dashed-card bg-[#F7F9F9] rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <span className="text-lg md:text-xl font-medium text-[#16211F]">
            Ready to choose?
          </span>
          <button
            onClick={() => onNavigate('pick-your-model')}
            className="inline-flex items-center gap-2 text-[#005145] hover:text-[#0F6B5C] font-semibold text-base transition-colors group cursor-pointer whitespace-nowrap"
          >
            <span>Pick Your Model</span>
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>
    </div>
  );
};
