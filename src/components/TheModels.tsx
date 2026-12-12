import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { MODELS_DATA, ModelEntry } from '../data/modelsData';
import { TabId } from './Navbar';

interface TheModelsProps {
  initialModelId?: string;
  onNavigate: (tab: TabId, modelId?: string) => void;
}

export const TheModels: React.FC<TheModelsProps> = ({ initialModelId, onNavigate }) => {
  const [filterId, setFilterId] = useState<string>('all');
  // In the reference screenshot, Kimi's field notes are expanded by default
  const [expandedNotes, setExpandedNotes] = useState<Record<string, boolean>>({
    kimi: true,
  });

  useEffect(() => {
    if (initialModelId) {
      setFilterId('all');
      setExpandedNotes((prev) => ({ ...prev, [initialModelId]: true }));
      // Scroll to model card
      setTimeout(() => {
        const el = document.getElementById(`model-card-${initialModelId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, [initialModelId]);

  const toggleFieldNotes = (modelId: string) => {
    setExpandedNotes((prev) => ({
      ...prev,
      [modelId]: !prev[modelId],
    }));
  };

  const filteredModels =
    filterId === 'all'
      ? MODELS_DATA
      : MODELS_DATA.filter((m) => m.id === filterId);

  return (
    <div className="w-full">
      {/* 1. HERO BANNER */}
      <section className="w-full bg-[#005145] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white mb-2">
            The Models
          </h1>
          <p className="text-base sm:text-lg text-white/80 max-w-2xl font-normal">
            Field notes on all six.
          </p>
        </div>
      </section>

      {/* 2. FILTER PILLS */}
      <section className="w-full bg-[#F0FCF8] border-b border-[#D3DDDE] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button
              onClick={() => setFilterId('all')}
              className={`px-3 py-1.5 rounded text-xs font-mono font-medium transition-colors cursor-pointer uppercase ${
                filterId === 'all'
                  ? 'bg-[#005145] text-white'
                  : 'bg-[#DEEDE9] text-[#0B5448] hover:bg-[#D3DDDE]'
              }`}
            >
              ALL
            </button>
            {MODELS_DATA.map((model) => {
              const isActive = filterId === model.id;
              return (
                <button
                  key={model.id}
                  onClick={() => setFilterId(model.id)}
                  className={`px-3 py-1.5 rounded text-xs font-mono font-medium transition-colors cursor-pointer uppercase whitespace-nowrap ${
                    isActive
                      ? 'bg-[#005145] text-white'
                      : 'bg-white text-[#53615E] border border-[#D3DDDE] hover:bg-[#DEEDE9] hover:text-[#0B5448]'
                  }`}
                >
                  {model.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. MODEL CARDS LIST */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12 space-y-8">
        {filteredModels.map((model) => {
          const isExpanded = !!expandedNotes[model.id];

          return (
            <div
              key={model.id}
              id={`model-card-${model.id}`}
              className="rounded-xl border border-[#D3DDDE] bg-white overflow-hidden flex flex-col md:flex-row transition-all shadow-xs hover:border-[#BEC9C5]"
            >
              {/* Left Column (Solid Teal Block) */}
              <div className="bg-[#005145] text-white p-6 sm:p-8 md:w-72 lg:w-80 shrink-0 flex flex-col justify-start">
                <div className="font-mono text-xs uppercase tracking-widest text-[#86D5C3]">
                  FIELD ENTRY NO. {model.entryNo} — {model.name.toUpperCase()}
                </div>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mt-4 sm:mt-6">
                  {model.name}
                </h2>
              </div>

              {/* Right Column (Content Area) */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  {/* Headline & Summary */}
                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#16211F]">
                      {model.headline}
                    </h3>
                    <p className="text-[#4A5A57] text-sm sm:text-base leading-relaxed mt-2">
                      {model.summary}
                    </p>
                  </div>

                  {/* Notable Behavior Box */}
                  <div>
                    <div className="font-mono text-xs uppercase tracking-wider text-[#6E7D7A] mb-1.5">
                      NOTABLE BEHAVIOR
                    </div>
                    <div className="bg-[#DEEDE9]/80 border border-[#C5DED8] rounded-md px-4 py-2.5 text-sm text-[#0B5448]">
                      {model.notableBehavior}
                    </div>
                  </div>

                  {/* Tiers Tested */}
                  <div>
                    <div className="font-mono text-xs uppercase tracking-wider text-[#6E7D7A] mb-1.5">
                      TIERS TESTED
                    </div>
                    <div className="space-y-1 text-sm text-[#4A5A57]">
                      {model.tiersTested.map((tier, idx) => (
                        <div key={idx} className="leading-relaxed">
                          {tier}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Specs Metadata Line */}
                  <div className="pt-2">
                    <div className="font-mono text-xs uppercase tracking-widest text-[#6E7D7A]">
                      {model.id === 'gemini' ? 'EWU GOOGLE' : 'FREE'} · {model.length.toUpperCase()} ·{' '}
                      {model.limitHit ? 'HIT A LIMIT' : 'NO LIMIT HIT'} · RATED {model.rating} · TESTED OCT 2026
                    </div>
                  </div>

                  {/* Field Notes Accordion Toggle */}
                  <div className="pt-2 border-t border-[#D3DDDE]">
                    <button
                      onClick={() => toggleFieldNotes(model.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#005145] hover:text-[#0F6B5C] transition-colors cursor-pointer py-1"
                    >
                      <span>See the field notes</span>
                      {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>

                    {/* Expanded Field Notes Breakdown */}
                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-dashed border-[#D3DDDE] space-y-4 bg-[#F7F9F9] p-4 sm:p-5 rounded-lg">
                        <div>
                          <span className="font-mono text-xs font-bold uppercase text-[#0B5448] tracking-wider block">
                            SOMETHING YOU LOVE
                          </span>
                          <p className="text-sm text-[#4A5A57] mt-0.5 leading-relaxed">
                            {model.fieldNotes.somethingYouLove}
                          </p>
                        </div>

                        <div>
                          <span className="font-mono text-xs font-bold uppercase text-[#0B5448] tracking-wider block">
                            LEARN SOMETHING NEW
                          </span>
                          <p className="text-sm text-[#4A5A57] mt-0.5 leading-relaxed">
                            {model.fieldNotes.learnSomethingNew}
                          </p>
                        </div>

                        <div>
                          <span className="font-mono text-xs font-bold uppercase text-[#0B5448] tracking-wider block">
                            DESIGN CHALLENGE
                          </span>
                          <p className="text-sm text-[#4A5A57] mt-0.5 leading-relaxed">
                            {model.fieldNotes.designChallenge}
                          </p>
                        </div>

                        <div>
                          <span className="font-mono text-xs font-bold uppercase text-[#0B5448] tracking-wider block">
                            DESIGN CONCEPT
                          </span>
                          <p className="text-sm text-[#4A5A57] mt-0.5 leading-relaxed">
                            {model.fieldNotes.designConcept}
                          </p>
                        </div>

                        <div>
                          <span className="font-mono text-xs font-bold uppercase text-[#0B5448] tracking-wider block">
                            REAL PROBLEM
                          </span>
                          <p className="text-sm text-[#4A5A57] mt-0.5 leading-relaxed">
                            {model.fieldNotes.realProblem}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom CTA to Pick Your Model */}
                <div className="pt-2">
                  <button
                    onClick={() => onNavigate('pick-your-model')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#005145] hover:text-[#0F6B5C] transition-colors group cursor-pointer"
                  >
                    <span>Best for this? Pick Your Model</span>
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {/* FOOTER NUDGE */}
        <div className="w-full border-dashed-card bg-[#F7F9F9] rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-8">
          <span className="text-lg font-semibold text-[#16211F]">
            Wondering how I tested?
          </span>
          <button
            onClick={() => onNavigate('how-i-tested')}
            className="inline-flex items-center gap-2 text-[#005145] hover:text-[#0F6B5C] font-semibold text-base transition-colors group cursor-pointer whitespace-nowrap"
          >
            <span>How I Tested</span>
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>
    </div>
  );
};
