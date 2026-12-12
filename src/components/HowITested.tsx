import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { FIVE_PROMPTS, MODELS_DATA } from '../data/modelsData';
import { TabId } from './Navbar';

interface HowITestedProps {
  onNavigate: (tab: TabId) => void;
}

export const HowITested: React.FC<HowITestedProps> = ({ onNavigate }) => {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const processSteps = [
    { number: '01', title: 'Same prompt', desc: 'Identical phrasing fed into each engine without bias or prompt engineering tweaks.' },
    { number: '02', title: 'Every model', desc: 'Tested across 6 leading platforms using school & free tiers available in October 2026.' },
    { number: '03', title: 'Field notes', desc: 'Logged real observations: tone, quirks, visual suggestions, limits hit, and citation depth.' },
    { number: '04', title: 'Rating', desc: 'Scored 1 to 5 based on how practical and helpful the response was for real learning.' },
  ];

  return (
    <div className="w-full">
      {/* 1. HEADER BANNER */}
      <section className="w-full bg-[#0F6B5C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 md:py-24">
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-semibold tracking-tighter text-white leading-none mb-4 select-none">
            How I Tested
          </h1>
          <p className="text-lg sm:text-xl text-white/85 max-w-2xl font-normal">
            Same 5 prompts, 6 models.
          </p>
        </div>
      </section>

      {/* 2. STATS ROW */}
      <section className="w-full bg-[#F0FCF8] border-b border-[#D3DDDE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#D3DDDE] border-x border-[#D3DDDE]">
            <div className="py-6 sm:py-8 px-6 flex flex-col justify-center items-start">
              <span className="text-4xl sm:text-5xl font-semibold text-[#005145] leading-none mb-1 font-sans">
                6
              </span>
              <span className="font-mono text-xs text-[#53615E] uppercase tracking-widest">
                MODELS
              </span>
            </div>
            <div className="py-6 sm:py-8 px-6 flex flex-col justify-center items-start">
              <span className="text-4xl sm:text-5xl font-semibold text-[#005145] leading-none mb-1 font-sans">
                5
              </span>
              <span className="font-mono text-xs text-[#53615E] uppercase tracking-widest">
                PROMPTS
              </span>
            </div>
            <div className="py-6 sm:py-8 px-6 flex flex-col justify-center items-start">
              <span className="text-3xl sm:text-4xl font-semibold text-[#005145] leading-none mb-1 font-sans">
                OCT 2026
              </span>
              <span className="font-mono text-xs text-[#53615E] uppercase tracking-widest">
                TESTED
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN BODY SECTIONS */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 space-y-16">
        {/* 3. THE PROCESS */}
        <section className="space-y-4">
          <div className="font-mono text-xs tracking-wider uppercase font-bold text-[#0B5448]">
            THE PROCESS
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {processSteps.map((step, idx) => {
              const isSelected = activeStep === idx;
              return (
                <div
                  key={step.number}
                  onClick={() => setActiveStep(isSelected ? null : idx)}
                  className={`group flex flex-col justify-between p-4 sm:p-5 rounded-lg border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#DEEDE9] border-[#0F6B5C] ring-1 ring-[#0F6B5C]'
                      : 'bg-[#DEEDE9]/60 border-[#0F6B5C] hover:bg-[#DEEDE9]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-base text-[#16211F]">
                      {step.number} {step.title}
                    </span>
                    {idx === 3 ? (
                      <Check className="text-[#005145] w-5 h-5" />
                    ) : (
                      <ArrowRight className="text-[#005145] w-5 h-5 transition-transform group-hover:translate-x-1" />
                    )}
                  </div>
                  {isSelected && (
                    <p className="mt-3 text-xs text-[#4A5A57] leading-relaxed pt-2 border-t border-[#C5DED8]">
                      {step.desc}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. THE FIVE PROMPTS */}
        <section className="space-y-4">
          <div className="font-mono text-xs tracking-wider uppercase font-bold text-[#0B5448]">
            THE FIVE PROMPTS
          </div>
          <div className="flex flex-col gap-4">
            {FIVE_PROMPTS.map((prompt) => (
              <div
                key={prompt.id}
                className="rounded-xl border border-[#D3DDDE] bg-white flex flex-col md:flex-row overflow-hidden shadow-xs hover:border-[#BEC9C5] transition-colors"
              >
                {/* Left Teal Block */}
                <div className="bg-[#005145] text-white p-6 sm:p-7 md:w-80 flex flex-col justify-between shrink-0">
                  <span className="font-mono text-xs text-[#86D5C3] tracking-widest">
                    {prompt.number}
                  </span>
                  <span className="text-lg font-semibold uppercase tracking-tight text-white mt-4">
                    {prompt.name}
                  </span>
                </div>

                {/* Right Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-center gap-3 bg-[#F7F9F9]">
                  <div className="bg-[#DEEDE9] text-[#005145] p-4 rounded-md font-semibold text-sm sm:text-base leading-snug">
                    {prompt.promptText}
                  </div>
                  <div className="text-sm text-[#4A5A57] flex items-center gap-1.5">
                    <span className="font-semibold text-[#16211F]">Tests:</span>{' '}
                    <span>{prompt.testsDescription}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. HOW I GOT ACCESS */}
        <section className="space-y-4">
          <div className="font-mono text-xs tracking-wider uppercase font-bold text-[#0B5448]">
            HOW I GOT ACCESS
          </div>
          <div className="w-full border border-[#D3DDDE] rounded-xl overflow-hidden bg-white">
            <div className="grid grid-cols-12 bg-[#E4F1ED]/80 border-b border-[#D3DDDE] px-4 sm:px-6 py-3 font-mono text-xs text-[#53615E] uppercase tracking-wider">
              <div className="col-span-4 sm:col-span-3 border-r border-[#D3DDDE] pr-4">
                MODEL
              </div>
              <div className="col-span-8 sm:col-span-9 pl-4 sm:pl-6">
                TIER
              </div>
            </div>
            <div className="divide-y divide-[#D3DDDE] text-sm">
              {MODELS_DATA.map((model) => (
                <div
                  key={model.id}
                  className="grid grid-cols-12 px-4 sm:px-6 py-3.5 hover:bg-[#F0FCF8] transition-colors"
                >
                  <div className="col-span-4 sm:col-span-3 border-r border-[#D3DDDE] pr-4 font-semibold text-[#16211F]">
                    {model.name}
                  </div>
                  <div className="col-span-8 sm:col-span-9 pl-4 sm:pl-6 text-[#4A5A57]">
                    {model.accessTier}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. WHAT I TRACKED */}
        <section className="space-y-4">
          <div className="font-mono text-xs tracking-wider uppercase font-bold text-[#0B5448]">
            WHAT I TRACKED
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-[#DEEDE9]/50 border border-[#D3DDDE] rounded-xl p-5 flex flex-col justify-center h-28">
              <span className="text-base font-semibold text-[#16211F]">
                RATING (1–5)
              </span>
              <span className="font-mono text-xs text-[#6E7D7A] mt-1">1–5</span>
            </div>
            <div className="bg-[#DEEDE9]/50 border border-[#D3DDDE] rounded-xl p-5 flex flex-col justify-center h-28">
              <span className="text-base font-semibold text-[#16211F]">
                LENGTH
              </span>
              <span className="font-mono text-xs text-[#6E7D7A] mt-1">
                Short / Medium / Long
              </span>
            </div>
            <div className="bg-[#DEEDE9]/50 border border-[#D3DDDE] rounded-xl p-5 flex flex-col justify-center h-28">
              <span className="text-base font-semibold text-[#16211F]">
                LIMIT HIT
              </span>
              <span className="font-mono text-xs text-[#6E7D7A] mt-1">
                Yes / No
              </span>
            </div>
            <div className="bg-[#DEEDE9]/50 border border-[#D3DDDE] rounded-xl p-5 flex flex-col justify-center h-28">
              <span className="text-base font-semibold text-[#16211F]">
                NOTABLE DIFFERENCES
              </span>
              <span className="font-mono text-xs text-[#6E7D7A] mt-1">
                One line per model
              </span>
            </div>
          </div>
          <p className="text-sm text-[#4A5A57] pt-1">
            Personal Judgement is an overall assessment of each LLM itself. Response Quality rates each specific model version.
          </p>
        </section>
      </div>

      {/* 7. RATING SCALE (DARK BAND) */}
      <section className="w-full bg-[#16211F] text-[#E6EDEC] border-y border-[#4A5A57] py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="font-mono text-xs text-[#6FD1BD] tracking-wider uppercase font-semibold">
            RATING SCALE
          </div>

          <div className="flex flex-col divide-y divide-[#4A5A57]/60">
            {/* Rating 5 */}
            <div className="py-6 sm:py-8 flex flex-col sm:flex-row sm:items-start gap-6">
              <div
                className="text-5xl sm:text-6xl font-bold leading-none shrink-0 w-16 select-none font-sans"
                style={{
                  color: 'transparent',
                  WebkitTextStroke: '1.5px #E6EDEC',
                }}
              >
                5
              </div>
              <div className="flex flex-col gap-3 justify-center">
                <div className="text-base sm:text-lg text-[#E6EDEC]">
                  Perfect or flawless. None of them earned one.
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center h-6 w-12 rounded-full border border-dashed border-[#6FD1BD] bg-transparent" />
                </div>
              </div>
            </div>

            {/* Rating 4 */}
            <div className="py-6 sm:py-8 flex flex-col sm:flex-row sm:items-start gap-6">
              <div className="text-5xl sm:text-6xl font-bold leading-none shrink-0 w-16 select-none font-sans text-[#E6EDEC]">
                4
              </div>
              <div className="flex flex-col gap-3 justify-center">
                <div className="text-base sm:text-lg text-[#E6EDEC]">
                  Great for a student to learn and be able to apply what they learned.
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {['Claude', 'Kimi', 'DeepSeek', 'Perplexity'].map((name) => (
                    <span
                      key={name}
                      className="font-mono text-xs text-[#E6EDEC] border border-[#6FD1BD] bg-transparent rounded-full px-3 py-1"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Rating 3 */}
            <div className="py-6 sm:py-8 flex flex-col sm:flex-row sm:items-start gap-6">
              <div className="text-5xl sm:text-6xl font-bold leading-none shrink-0 w-16 select-none font-sans text-[#E6EDEC]">
                3
              </div>
              <div className="flex flex-col gap-3 justify-center">
                <div className="text-base sm:text-lg text-[#E6EDEC]">
                  Capable of discussing the topic with decent knowledge, but may be lacking some information or reasoning.
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {['ChatGPT', 'Gemini'].map((name) => (
                    <span
                      key={name}
                      className="font-mono text-xs text-[#E6EDEC] border border-[#6FD1BD] bg-transparent rounded-full px-3 py-1"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FOOTER NUDGE */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        <div className="w-full border-dashed-card bg-[#F7F9F9] rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <span className="text-lg font-semibold text-[#16211F]">
            Curious what I left out?
          </span>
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
