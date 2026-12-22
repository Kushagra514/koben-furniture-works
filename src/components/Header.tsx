import React, { useState } from 'react';
import { Search, ShoppingBag, FileText, Menu, X, EyeOff, Sparkles } from 'lucide-react';
import type { Currency, MeasureUnit } from '../types/furniture';

interface HeaderProps {
  currency: Currency;
  onCurrencyChange: (c: Currency) => void;
  unit: MeasureUnit;
  onUnitChange: (u: MeasureUnit) => void;
  cartCount: number;
  specCount: number;
  onOpenCart: () => void;
  onOpenSpec: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currency,
  onCurrencyChange,
  unit,
  onUnitChange,
  cartCount,
  specCount,
  onOpenCart,
  onOpenSpec,
  searchQuery,
  onSearchChange,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [showReviewBanner, setShowReviewBanner] = useState(true);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F6F7F5]/95 backdrop-blur-md border-b border-[#DCE0DA] no-print">
      {/* Freelance Client Presentation Strip (dismissible in 1 click) */}
      {showReviewBanner && (
        <div className="bg-[#1A1F1C] text-[#F6F7F5] text-xs border-b border-[#2D3430]">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#8AB4D8] shrink-0" aria-hidden="true" />
              <span>
                Client review preview: interactive room pins, live material configurator, metric/imperial CAD conversion, and printable architect spec sheet are active.
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onOpenSpec}
                className="underline underline-offset-4 hover:text-white transition-colors py-1"
              >
                Open trade spec sheet ({specCount})
              </button>
              <button
                type="button"
                onClick={() => setShowReviewBanner(false)}
                className="inline-flex items-center gap-1 text-[#C2C8C4] hover:text-white transition-colors py-1 px-1.5 rounded-[2px]"
                aria-label="Hide client review banner"
              >
                <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Hide bar</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Architectural Navigation */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 h-18 flex items-center justify-between gap-4">
        <div className="flex items-center gap-7 min-w-0">
          <a
            href="#top"
            className="flex items-baseline gap-2 py-2 whitespace-nowrap shrink-0 focus-visible:outline-2"
          >
            <span className="text-xl font-semibold tracking-[-0.03em] text-[#1A1F1C]">
              Koben
            </span>
            <span className="hidden 2xl:inline text-xs text-[#525A54]">
              Copenhagen Furniture Works
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm text-[#1A1F1C] whitespace-nowrap">
            <a href="#rooms" className="py-2 hover:text-[#234B6E] transition-colors">
              Shoppable rooms
            </a>
            <a href="#collection" className="py-2 hover:text-[#234B6E] transition-colors">
              Collection
            </a>
            <a href="#studio" className="py-2 hover:text-[#234B6E] transition-colors">
              Custom studio
            </a>
            <a href="#materials" className="py-2 hover:text-[#234B6E] transition-colors">
              Joinery & materials
            </a>
            <a href="#trade" className="py-2 hover:text-[#234B6E] transition-colors">
              Trade & architects
            </a>
          </nav>
        </div>

        {/* Right Utility Controls: Units, Currency, Search, Spec List, Bag */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 whitespace-nowrap">
          {/* Metric / Imperial live dimension switcher */}
          <div
            role="group"
            aria-label="Measurement unit"
            className="hidden md:inline-flex items-center border border-[#DCE0DA] bg-[#EEF0EC] rounded-[2px] p-0.5 text-xs"
          >
            <button
              type="button"
              onClick={() => onUnitChange('cm')}
              aria-pressed={unit === 'cm'}
              className={`px-2.5 py-1.5 rounded-[2px] transition-colors min-h-[32px] ${
                unit === 'cm'
                  ? 'bg-white text-[#1A1F1C] font-medium shadow-2xs'
                  : 'text-[#525A54] hover:text-[#1A1F1C]'
              }`}
            >
              cm
            </button>
            <button
              type="button"
              onClick={() => onUnitChange('in')}
              aria-pressed={unit === 'in'}
              className={`px-2.5 py-1.5 rounded-[2px] transition-colors min-h-[32px] ${
                unit === 'in'
                  ? 'bg-white text-[#1A1F1C] font-medium shadow-2xs'
                  : 'text-[#525A54] hover:text-[#1A1F1C]'
              }`}
            >
              in
            </button>
          </div>

          {/* Currency Switcher */}
          <div
            role="group"
            aria-label="Currency selector"
            className="hidden sm:inline-flex items-center border border-[#DCE0DA] bg-[#EEF0EC] rounded-[2px] p-0.5 text-xs"
          >
            <button
              type="button"
              onClick={() => onCurrencyChange('EUR')}
              aria-pressed={currency === 'EUR'}
              className={`px-2.5 py-1.5 rounded-[2px] transition-colors min-h-[32px] ${
                currency === 'EUR'
                  ? 'bg-white text-[#1A1F1C] font-medium shadow-2xs'
                  : 'text-[#525A54] hover:text-[#1A1F1C]'
              }`}
            >
              EUR €
            </button>
            <button
              type="button"
              onClick={() => onCurrencyChange('USD')}
              aria-pressed={currency === 'USD'}
              className={`px-2.5 py-1.5 rounded-[2px] transition-colors min-h-[32px] ${
                currency === 'USD'
                  ? 'bg-white text-[#1A1F1C] font-medium shadow-2xs'
                  : 'text-[#525A54] hover:text-[#1A1F1C]'
              }`}
            >
              USD $
            </button>
          </div>

          {/* Search Toggle */}
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-expanded={searchOpen}
            aria-label="Toggle catalog search"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-2.5 text-[#1A1F1C] hover:bg-[#EEF0EC] rounded-[2px] transition-colors"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
          </button>

          {/* Trade Spec Schedule Trigger */}
          <button
            type="button"
            onClick={onOpenSpec}
            aria-label={`Open project specification schedule, ${specCount} saved pieces`}
            className="inline-flex items-center gap-2 min-h-[44px] px-3 border border-[#DCE0DA] hover:border-[#1A1F1C] bg-white rounded-[2px] text-sm text-[#1A1F1C] transition-colors"
          >
            <FileText className="w-4 h-4 text-[#234B6E]" aria-hidden="true" />
            <span className="hidden sm:inline">Spec list</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-medium bg-[#EEF0EC] text-[#1A1F1C] rounded-[2px]">
              {specCount}
            </span>
          </button>

          {/* Shopping Bag Trigger */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag, ${cartCount} items`}
            className="inline-flex items-center gap-2 min-h-[44px] px-3.5 bg-[#234B6E] hover:bg-[#193752] text-white rounded-[2px] text-sm font-medium transition-colors"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Bag</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs bg-white/15 text-white rounded-[2px]">
              {cartCount}
            </span>
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] text-[#1A1F1C] hover:bg-[#EEF0EC] rounded-[2px]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#DCE0DA] bg-[#EEF0EC]">
          <form
            onSubmit={handleSearchSubmit}
            className="max-w-[1400px] mx-auto px-4 sm:px-8 py-3 flex items-center gap-3"
          >
            <label htmlFor="global-catalog-search" className="sr-only">
              Search furniture by name, material, or designer
            </label>
            <Search className="w-4 h-4 text-[#525A54] shrink-0" aria-hidden="true" />
            <input
              id="global-catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by piece, designer, oak, ash, wool, or lighting..."
              className="w-full bg-white border border-[#DCE0DA] rounded-[2px] px-3.5 py-2 text-sm text-[#1A1F1C] placeholder:text-[#525A54] focus:border-[#234B6E]"
              autoFocus
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="text-xs text-[#525A54] hover:text-[#1A1F1C] px-2 py-2"
              >
                Clear
              </button>
            )}
            <button
              type="submit"
              className="px-4 py-2 bg-[#1A1F1C] text-white text-sm rounded-[2px] hover:bg-[#2F3733] shrink-0"
            >
              View matches
            </button>
          </form>
        </div>
      )}

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#DCE0DA] bg-[#F6F7F5] px-4 py-5 space-y-4">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-2 text-base">
            <a href="#rooms" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-[#DCE0DA]">
              Shoppable rooms
            </a>
            <a href="#collection" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-[#DCE0DA]">
              Collection
            </a>
            <a href="#studio" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-[#DCE0DA]">
              Custom studio
            </a>
            <a href="#materials" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-[#DCE0DA]">
              Joinery & materials
            </a>
            <a href="#trade" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-[#DCE0DA]">
              Trade & architects
            </a>
          </nav>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="inline-flex items-center border border-[#DCE0DA] bg-[#EEF0EC] rounded-[2px] p-0.5 text-xs">
              <button
                type="button"
                onClick={() => onUnitChange('cm')}
                aria-pressed={unit === 'cm'}
                className={`px-3 py-2 rounded-[2px] ${unit === 'cm' ? 'bg-white font-medium' : 'text-[#525A54]'}`}
              >
                Metric (cm)
              </button>
              <button
                type="button"
                onClick={() => onUnitChange('in')}
                aria-pressed={unit === 'in'}
                className={`px-3 py-2 rounded-[2px] ${unit === 'in' ? 'bg-white font-medium' : 'text-[#525A54]'}`}
              >
                Imperial (in)
              </button>
            </div>

            <div className="inline-flex items-center border border-[#DCE0DA] bg-[#EEF0EC] rounded-[2px] p-0.5 text-xs">
              <button
                type="button"
                onClick={() => onCurrencyChange('EUR')}
                aria-pressed={currency === 'EUR'}
                className={`px-3 py-2 rounded-[2px] ${currency === 'EUR' ? 'bg-white font-medium' : 'text-[#525A54]'}`}
              >
                EUR €
              </button>
              <button
                type="button"
                onClick={() => onCurrencyChange('USD')}
                aria-pressed={currency === 'USD'}
                className={`px-3 py-2 rounded-[2px] ${currency === 'USD' ? 'bg-white font-medium' : 'text-[#525A54]'}`}
              >
                USD $
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
