import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type TabId = 'pick-your-model' | 'the-models' | 'how-i-tested' | 'things-i-didnt-test';

interface NavbarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onSelectTab }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: TabId; label: string }[] = [
    { id: 'pick-your-model', label: 'Pick Your Model' },
    { id: 'the-models', label: 'The Models' },
    { id: 'how-i-tested', label: 'How I Tested' },
    { id: 'things-i-didnt-test', label: "Things I Didn't Test" },
  ];

  const handleTabClick = (id: TabId) => {
    onSelectTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#F7F9F9] text-[#111827] border-b border-[#D3DDDE] transition-colors">
      <div className="h-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand */}
        <button
          onClick={() => handleTabClick('pick-your-model')}
          className="flex items-center gap-3 text-left group focus:outline-none"
        >
          <span className="font-sans font-bold text-lg sm:text-xl tracking-tight text-[#111827] uppercase group-hover:text-[#0F6B5C] transition-colors">
            AI Field Guide
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 h-16">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`h-full inline-flex items-center px-2 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer border-b-2 ${
                  isActive
                    ? 'text-[#111827] border-[#0F6B5C] font-semibold'
                    : 'text-[#53615E] hover:text-[#111827] border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#53615E] hover:text-[#111827] focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#D3DDDE] bg-[#F7F9F9] px-4 py-3 shadow-sm">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={`w-full text-left px-3 py-2.5 rounded text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#DEEDE9] text-[#0B5448] font-semibold'
                      : 'text-[#53615E] hover:bg-[#ECF1F1] hover:text-[#111827]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
