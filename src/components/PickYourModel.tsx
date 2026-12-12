import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { MODELS_DATA, ModelEntry } from '../data/modelsData';
import { TabId } from './Navbar';

interface PickYourModelProps {
  onNavigate: (tab: TabId, modelId?: string) => void;
}

export const PickYourModel: React.FC<PickYourModelProps> = ({ onNavigate }) => {
  // Default to Gemini as shown in screenshot (Studying and retention)
  const [selectedTask, setSelectedTask] = useState<string>('Studying and retention');

  const currentModel: ModelEntry =
    MODELS_DATA.find((m) => m.bestFor === selectedTask) || MODELS_DATA[3]; // default Gemini

  const handleTaskClick = (bestFor: string) => {
    setSelectedTask(bestFor);
  };

  const handleRowClick = (model: ModelEntry) => {
    setSelectedTask(model.bestFor);
  };

  return (
    <div className="w-full">
      {/* 1. HERO BANNER */}
      <section className="w-full bg-[#005145] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="font-mono text-xs uppercase tracking-widest text-[#86D5C3] mb-3">
            CALIBRATED SELECTION PROTOCOL
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white mb-3">
            Pick Your Model
          </h1>
          <p className="text-base sm:text-lg text-white/80 max-w-2xl font-normal">
            Get a decent idea of which model to use, whether you’re in a rush or planning ahead.
          </p>
        </div>
      </section>

      {/* 2. TASK SELECTOR STRIP */}
      <section className="w-full bg-[#F0FCF8] border-b border-[#D3DDDE] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
            <span className="font-mono text-xs uppercase tracking-widest text-[#0B5448] font-bold">
              WHAT ARE YOU TRYING TO DO?
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-[#6E7D7A]">
              N = 6 SPECIMENS
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            {MODELS_DATA.map((model) => {
              const isSelected = selectedTask === model.bestFor;
              return (
                <button
                  key={model.id}
                  onClick={() => handleTaskClick(model.bestFor)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#005145] text-white border-2 border-[#005145] shadow-xs'
                      : 'bg-[#DEEDE9]/60 text-[#16211F] border border-[#BEC9C5] hover:bg-[#DEEDE9] hover:border-[#0F6B5C]'
                  }`}
                >
                  {model.bestFor}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FEATURED RECOMMENDATION CARD & COMPARISON REGISTER */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12 space-y-12">
        {/* Featured Recommendation Split Card */}
        <div className="rounded-xl border border-[#BEC9C5] bg-[#F7F9F9] overflow-hidden flex flex-col md:flex-row transition-all shadow-xs">
          {/* Left Block */}
          <div className="bg-[#005145] text-white p-6 sm:p-8 md:p-10 md:w-80 lg:w-96 flex flex-col justify-between shrink-0 min-h-[220px]">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[#86D5C3]">
                FIELD ENTRY NO. {currentModel.entryNo} — {currentModel.name.toUpperCase()}
              </div>
              <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white mt-4 sm:mt-6">
                {currentModel.name}
              </h2>
            </div>
            <div className="font-mono text-xs uppercase tracking-widest text-[#86D5C3] mt-6">
              CALIBRATED FIELD NOTE
            </div>
          </div>

          {/* Right Block */}
          <div className="p-6 sm:p-8 md:p-10 flex-1 flex flex-col justify-between bg-white">
            <div className="space-y-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#6E7D7A]">
                  BEST FOR
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#16211F] mt-1 leading-snug">
                  {currentModel.bestForDetailed}
                </h3>
              </div>

              {/* Watch Out For Caution Box */}
              <div className="bg-[#FEEAE7] border border-[#FFDAD6] rounded-lg p-4">
                <div className="font-mono text-xs uppercase tracking-wider text-[#A8322D] font-bold mb-1">
                  WATCH OUT FOR
                </div>
                <p className="text-sm text-[#A8322D] leading-relaxed">
                  {currentModel.watchOutFor}
                </p>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={() => onNavigate('the-models', currentModel.id)}
                className="inline-flex items-center gap-2 text-[#005145] hover:text-[#0F6B5C] font-semibold text-base transition-colors group cursor-pointer"
              >
                <span>Read the full entry</span>
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* SPECIMEN COMPARISON REGISTER TABLE */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono text-[#6E7D7A] uppercase tracking-wider gap-1">
            <span>SPECIMEN COMPARISON REGISTER</span>
            <span>OCTOBER 2026 AUDIT</span>
          </div>

          <div className="w-full border border-[#D3DDDE] rounded-xl overflow-hidden bg-[#F7F9F9]">
            {/* Table Header */}
            <div className="hidden md:grid grid-cols-12 bg-[#E4F1ED]/80 border-b border-[#D3DDDE] px-6 py-3 font-mono text-xs uppercase tracking-wider text-[#53615E]">
              <div className="col-span-2">MODEL</div>
              <div className="col-span-4">BEST FOR</div>
              <div className="col-span-2">LENGTH</div>
              <div className="col-span-2">LIMIT HIT</div>
              <div className="col-span-2">RATING</div>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-[#D3DDDE]">
              {MODELS_DATA.map((model) => {
                const isSelected = model.id === currentModel.id;
                return (
                  <div
                    key={model.id}
                    onClick={() => handleRowClick(model)}
                    className={`px-4 sm:px-6 py-4 flex flex-col md:grid md:grid-cols-12 gap-2 md:gap-0 md:items-center cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#DEEDE9] border-l-4 border-l-[#005145]'
                        : 'hover:bg-[#E4F1ED]/50'
                    }`}
                  >
                    {/* Model */}
                    <div className="col-span-2 font-semibold text-sm sm:text-base text-[#16211F] flex items-center justify-between md:block">
                      <span>{model.name}</span>
                      <span className="md:hidden font-mono text-xs text-[#6E7D7A]">
                        Entry {model.entryNo}
                      </span>
                    </div>

                    {/* Best For */}
                    <div className="col-span-4 text-sm text-[#4A5A57]">
                      <span className="md:hidden font-mono text-xs text-[#6E7D7A] block">
                        Best for:
                      </span>
                      {model.bestFor}
                    </div>

                    {/* Length */}
                    <div className="col-span-2 text-sm text-[#4A5A57]">
                      <span className="md:hidden font-mono text-xs text-[#6E7D7A] mr-2">
                        Length:
                      </span>
                      {model.length}
                    </div>

                    {/* Limit Hit */}
                    <div className="col-span-2">
                      <span className="md:hidden font-mono text-xs text-[#6E7D7A] mr-2">
                        Limit Hit:
                      </span>
                      {model.limitHit ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-mono font-medium bg-[#FEEAE7] text-[#A8322D] border border-[#FFDAD6]">
                          Yes
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-mono font-medium bg-[#ECF1F1] text-[#53615E] border border-[#D3DDDE]">
                          No
                        </span>
                      )}
                    </div>

                    {/* Rating */}
                    <div className="col-span-2 flex items-center gap-3">
                      <span className="md:hidden font-mono text-xs text-[#6E7D7A]">
                        Rating:
                      </span>
                      <span className="font-mono text-sm font-semibold text-[#16211F]">
                        {model.rating}
                      </span>
                      {/* Gauge Bar */}
                      <div className="w-20 bg-[#D3DDDE] h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-[#005145] h-full rounded-full transition-all duration-300"
                          style={{ width: `${(model.rating / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4. FOOTER NUDGE */}
        <div className="w-full border-dashed-card bg-[#F7F9F9] rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h4 className="text-lg font-semibold text-[#16211F]">
              Didn’t see your task?
            </h4>
            <p className="text-sm text-[#4A5A57] mt-0.5">
              Review uncatalogued workflows and perimeter boundary constraints.
            </p>
          </div>
          <button
            onClick={() => onNavigate('things-i-didnt-test')}
            className="inline-flex items-center gap-2 text-[#005145] hover:text-[#0F6B5C] font-semibold text-base transition-colors group cursor-pointer whitespace-nowrap"
          >
            <span>Things I Didn’t Test</span>
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>
    </div>
  );
};
