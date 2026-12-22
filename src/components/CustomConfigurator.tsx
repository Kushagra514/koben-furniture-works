import React, { useState } from 'react';
import { Ruler, Check, Layers, Wrench } from 'lucide-react';
import type { CartItem, Currency, MeasureUnit, Product, MaterialFinish } from '../types/furniture';
import { formatLength, formatPrice } from '../utils/format';
import { STUDIO_IMAGES } from '../data/catalog';

interface CustomConfiguratorProps {
  baseProduct: Product;
  currency: Currency;
  unit: MeasureUnit;
  onAddCustomToCart: (item: CartItem) => void;
  onSaveCustomToSpec: (product: Product, finish: MaterialFinish) => void;
}

interface ConfigOption {
  id: string;
  label: string;
  detail: string;
  hex: string;
  priceEur: number;
  image?: string;
}

const TIMBER_BASES: ConfigOption[] = [
  {
    id: 'soap-oak',
    label: 'White Soap-Treated European Oak',
    detail: 'Quartersawn FSC Jutland oak with matte lye & natural soap finish',
    hex: '#C8A97E',
    priceEur: 0,
  },
  {
    id: 'smoked-oak',
    label: 'Kiln-Smoked Dark Oak',
    detail: 'Tannin-steamed solid oak finished in raw cold-pressed linseed oil',
    hex: '#4E3829',
    priceEur: 140,
  },
  {
    id: 'bent-ash',
    label: 'Compression-Molded Baltic Ash',
    detail: 'Nine-ply laminated ash veneer with clear hardwax protection',
    hex: '#D8C5A8',
    priceEur: 60,
  },
];

const UPHOLSTERY_OPTIONS: ConfigOption[] = [
  {
    id: 'kvadrat-stone',
    label: 'Kvadrat Hallingdal 65 — Warm Stone',
    detail: '70% virgin New Zealand wool, 30% viscose (100,000 Martindale)',
    hex: '#A89F94',
    priceEur: 0,
    image: STUDIO_IMAGES.armchairOak,
  },
  {
    id: 'sahco-chalk',
    label: 'Kvadrat Sahco Zero — Chalk Bouclé',
    detail: 'Textured cotton-wool-alpaca weave with soft dry handfeel',
    hex: '#EAEAE4',
    priceEur: 110,
    image: STUDIO_IMAGES.armchairWood,
  },
  {
    id: 'vidar-saffron',
    label: 'Kvadrat Vidar 4 — Saffron Ochre',
    detail: 'Fanny Aronsen densely woven satin-worsted wool',
    hex: '#D19B26',
    priceEur: 130,
    image: STUDIO_IMAGES.heroRoom1,
  },
];

const GLIDE_OPTIONS = [
  {
    id: 'wool-felt',
    label: 'Pressed 6 mm wool felt glides',
    detail: 'Recommended for oiled oak, pine, terrazzo, and concrete floors',
    priceEur: 0,
  },
  {
    id: 'polyamide',
    label: 'Recycled polyamide low-friction glides',
    detail: 'Recommended for woven wool rugs and low-pile commercial carpet',
    priceEur: 0,
  },
];

export const CustomConfigurator: React.FC<CustomConfiguratorProps> = ({
  baseProduct,
  currency,
  unit,
  onAddCustomToCart,
  onSaveCustomToSpec,
}) => {
  const [selectedTimber, setSelectedTimber] = useState(TIMBER_BASES[0]);
  const [selectedTextile, setSelectedTextile] = useState(UPHOLSTERY_OPTIONS[0]);
  const [selectedGlide, setSelectedGlide] = useState(GLIDE_OPTIONS[0]);
  const [showCadDimensions, setShowCadDimensions] = useState(true);
  const [showExplodedJoinery, setShowExplodedJoinery] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const totalEur =
    baseProduct.basePriceEur +
    selectedTimber.priceEur +
    selectedTextile.priceEur +
    selectedGlide.priceEur;

  const activePreviewImage = selectedTextile.image || baseProduct.primaryImage;

  const handleAddBuild = () => {
    const key = `custom-vester-${selectedTimber.id}-${selectedTextile.id}-${selectedGlide.id}`;
    onAddCustomToCart({
      key,
      productId: baseProduct.id,
      name: 'Vester Custom Lounge Chair',
      designer: baseProduct.designer,
      finishName: `${selectedTextile.label} / ${selectedTimber.label}`,
      swatchHex: selectedTextile.hex,
      unitPriceEur: totalEur,
      quantity: 1,
      image: activePreviewImage,
      leadTimeText: 'Built to your specification in Aarhus — dispatches in 12 business days',
      customMeta: `Glides: ${selectedGlide.label}`,
    });
    setConfirmed(true);
    setTimeout(() => setConfirmed(false), 2000);
  };

  const handleSaveSpec = () => {
    onSaveCustomToSpec(baseProduct, {
      id: `custom-${selectedTimber.id}-${selectedTextile.id}`,
      name: `${selectedTextile.label} / ${selectedTimber.label}`,
      materialGroup: 'Custom Studio Configuration',
      swatchHex: selectedTextile.hex,
      secondaryHex: selectedTimber.hex,
      priceDeltaEur: selectedTimber.priceEur + selectedTextile.priceEur,
      imageOverride: activePreviewImage,
    });
  };

  return (
    <section id="studio" className="py-16 sm:py-24 bg-[#EEF0EC] border-b border-[#DCE0DA]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="max-w-[68ch] mb-10">
          <h2 className="text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-[#1A1F1C] mb-3">
            Configure the Vester Lounge Chair to your floor and room daylight
          </h2>
          <p className="text-base text-[#525A54] leading-relaxed">
            Every custom build is assembled with mechanical threaded inserts so the upholstery shell, swivel bearing, and solid timber legs can be serviced or re-covered decades from now.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Columns: Interactive Studio Viewport + Live CAD Elevation Overlay */}
          <div className="lg:col-span-7 bg-white border border-[#DCE0DA] rounded-[2px] p-4 sm:p-6">
            {/* Viewport Mode Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-[#DCE0DA]">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowCadDimensions((prev) => !prev)}
                  aria-pressed={showCadDimensions}
                  className={`min-h-[40px] px-3.5 py-1.5 text-xs font-medium rounded-[2px] border inline-flex items-center gap-2 transition-colors ${
                    showCadDimensions
                      ? 'bg-[#234B6E] text-white border-[#234B6E]'
                      : 'bg-[#F6F7F5] text-[#1A1F1C] border-[#DCE0DA] hover:border-[#1A1F1C]'
                  }`}
                >
                  <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Technical elevation ({unit})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowExplodedJoinery((prev) => !prev)}
                  aria-pressed={showExplodedJoinery}
                  className={`min-h-[40px] px-3.5 py-1.5 text-xs font-medium rounded-[2px] border inline-flex items-center gap-2 transition-colors ${
                    showExplodedJoinery
                      ? 'bg-[#1A1F1C] text-white border-[#1A1F1C]'
                      : 'bg-[#F6F7F5] text-[#1A1F1C] border-[#DCE0DA] hover:border-[#1A1F1C]'
                  }`}
                >
                  <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Serviceable parts map</span>
                </button>
              </div>

              <span className="text-xs text-[#525A54]">
                Drawing code: KB-VES-2025
              </span>
            </div>

            {/* Interactive Canvas with SVG CAD Dimension Overlay */}
            <div className="relative aspect-[4/3] w-full bg-[#F6F7F5] rounded-[2px] overflow-hidden border border-[#DCE0DA]">
              <img
                src={activePreviewImage}
                alt={`Vester Lounge Chair configured in ${selectedTextile.label} and ${selectedTimber.label}`}
                className="w-full h-full object-cover"
              />

              {/* Live SVG Architectural Dimension Callouts reacting to cm / in */}
              {showCadDimensions && (
                <svg
                  viewBox="0 0 800 600"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-label="Architectural dimension overlay"
                >
                  {/* Semi-translucent technical drafting backdrop badge */}
                  <rect x="20" y="20" width="235" height="62" rx="2" fill="#1A1F1C" fillOpacity="0.86" />
                  <text x="34" y="44" fill="#FFFFFF" fontSize="13" fontWeight="500" fontFamily="Instrument Sans, sans-serif">
                    Orthographic envelope ({unit === 'cm' ? 'Metric' : 'Imperial'})
                  </text>
                  <text x="34" y="66" fill="#C4CCC7" fontSize="12" fontFamily="Instrument Sans, sans-serif">
                    Footprint: {formatLength(74, unit)} × {formatLength(78, unit)}
                  </text>

                  {/* Total Height Vertical Dimension Line (Left) */}
                  <line x1="115" y1="125" x2="115" y2="515" stroke="#234B6E" strokeWidth="2" />
                  <line x1="103" y1="125" x2="127" y2="125" stroke="#234B6E" strokeWidth="2" />
                  <line x1="103" y1="515" x2="127" y2="515" stroke="#234B6E" strokeWidth="2" />
                  <rect x="42" y="298" width="134" height="30" rx="2" fill="#234B6E" />
                  <text x="109" y="318" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="Instrument Sans, sans-serif">
                    H {formatLength(76, unit)}
                  </text>

                  {/* Seat Height Vertical Dimension Line (Right) */}
                  <line x1="685" y1="325" x2="685" y2="515" stroke="#1A1F1C" strokeWidth="2" strokeDasharray="5 4" />
                  <line x1="673" y1="325" x2="697" y2="325" stroke="#1A1F1C" strokeWidth="2" />
                  <line x1="673" y1="515" x2="697" y2="515" stroke="#1A1F1C" strokeWidth="2" />
                  <rect x="602" y="405" width="164" height="30" rx="2" fill="#1A1F1C" />
                  <text x="684" y="425" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="500" fontFamily="Instrument Sans, sans-serif">
                    Seat H {formatLength(41, unit)}
                  </text>

                  {/* Total Width Horizontal Dimension Line (Bottom) */}
                  <line x1="215" y1="548" x2="585" y2="548" stroke="#234B6E" strokeWidth="2" />
                  <line x1="215" y1="536" x2="215" y2="560" stroke="#234B6E" strokeWidth="2" />
                  <line x1="585" y1="536" x2="585" y2="560" stroke="#234B6E" strokeWidth="2" />
                  <rect x="330" y="533" width="140" height="30" rx="2" fill="#234B6E" />
                  <text x="400" y="553" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="Instrument Sans, sans-serif">
                    W {formatLength(74, unit)}
                  </text>
                </svg>
              )}
            </div>

            {/* Serviceable Spare Parts Callout Panel (rendered cleanly below canvas so it never occludes CAD dimensions) */}
            {showExplodedJoinery && (
              <div className="mt-3 bg-[#1A1F1C] text-white p-4 rounded-[2px] border border-[#2D3530]">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div>
                    <p className="font-medium text-white mb-0.5">Part A — Upholstery shell</p>
                    <p className="text-[#C2C8C4]">Unbolts via 4 stainless M8 machine screws for textile recovery.</p>
                  </div>
                  <div>
                    <p className="font-medium text-white mb-0.5">Part B — Return bearing</p>
                    <p className="text-[#C2C8C4]">Sealed dry-lubricated steel bushing rated to 250,000 cycles.</p>
                  </div>
                  <div>
                    <p className="font-medium text-white mb-0.5">Part C — Timber star base</p>
                    <p className="text-[#C2C8C4]">Solid hardwood legs with press-fit replaceable floor glides.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Active Swatch Summary Strip */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#DCE0DA] text-xs">
              <div className="flex items-center gap-2.5">
                <span
                  className="w-5 h-5 rounded-full border border-black/20 shrink-0"
                  style={{ backgroundColor: selectedTimber.hex }}
                />
                <div>
                  <p className="text-[#525A54]">Base structure</p>
                  <p className="font-medium text-[#1A1F1C]">{selectedTimber.label}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span
                  className="w-5 h-5 rounded-full border border-black/20 shrink-0"
                  style={{ backgroundColor: selectedTextile.hex }}
                />
                <div>
                  <p className="text-[#525A54]">Upholstery textile</p>
                  <p className="font-medium text-[#1A1F1C]">{selectedTextile.label}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Layers className="w-4 h-4 text-[#234B6E] shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[#525A54]">Floor interface</p>
                  <p className="font-medium text-[#1A1F1C]">{selectedGlide.label}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Tactile Step-by-Step Material Specification Controls */}
          <div className="lg:col-span-5 bg-white border border-[#DCE0DA] rounded-[2px] p-5 sm:p-7 space-y-6">
            {/* 1. Timber Frame */}
            <fieldset>
              <legend className="text-sm font-medium text-[#1A1F1C] mb-2.5">
                Base timber species & treatment
              </legend>
              <div className="space-y-2">
                {TIMBER_BASES.map((opt) => {
                  const active = selectedTimber.id === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedTimber(opt)}
                      aria-pressed={active}
                      className={`w-full text-left p-3 rounded-[2px] border flex items-start justify-between gap-3 transition-colors ${
                        active
                          ? 'border-[#234B6E] bg-[#F6F7F5] ring-1 ring-[#234B6E]'
                          : 'border-[#DCE0DA] hover:border-[#1A1F1C]'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className="w-6 h-6 rounded-full border border-black/20 mt-0.5 shrink-0"
                          style={{ backgroundColor: opt.hex }}
                        />
                        <div>
                          <p className="text-sm font-medium text-[#1A1F1C]">{opt.label}</p>
                          <p className="text-xs text-[#525A54] mt-0.5">{opt.detail}</p>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-[#1A1F1C] shrink-0">
                        {opt.priceEur === 0 ? 'Included' : `+${formatPrice(opt.priceEur, currency)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 2. Upholstery Textile */}
            <fieldset>
              <legend className="text-sm font-medium text-[#1A1F1C] mb-2.5">
                Kvadrat wool & bouclé upholstery
              </legend>
              <div className="space-y-2">
                {UPHOLSTERY_OPTIONS.map((opt) => {
                  const active = selectedTextile.id === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedTextile(opt)}
                      aria-pressed={active}
                      className={`w-full text-left p-3 rounded-[2px] border flex items-start justify-between gap-3 transition-colors ${
                        active
                          ? 'border-[#234B6E] bg-[#F6F7F5] ring-1 ring-[#234B6E]'
                          : 'border-[#DCE0DA] hover:border-[#1A1F1C]'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className="w-6 h-6 rounded-full border border-black/20 mt-0.5 shrink-0"
                          style={{ backgroundColor: opt.hex }}
                        />
                        <div>
                          <p className="text-sm font-medium text-[#1A1F1C]">{opt.label}</p>
                          <p className="text-xs text-[#525A54] mt-0.5">{opt.detail}</p>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-[#1A1F1C] shrink-0">
                        {opt.priceEur === 0 ? 'Included' : `+${formatPrice(opt.priceEur, currency)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 3. Floor Glides */}
            <fieldset>
              <legend className="text-sm font-medium text-[#1A1F1C] mb-2.5">
                Floor protection glides
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {GLIDE_OPTIONS.map((opt) => {
                  const active = selectedGlide.id === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedGlide(opt)}
                      aria-pressed={active}
                      className={`text-left p-3 rounded-[2px] border transition-colors ${
                        active
                          ? 'border-[#234B6E] bg-[#F6F7F5] ring-1 ring-[#234B6E]'
                          : 'border-[#DCE0DA] hover:border-[#1A1F1C]'
                      }`}
                    >
                      <p className="text-xs font-medium text-[#1A1F1C]">{opt.label}</p>
                      <p className="text-[11px] text-[#525A54] mt-1">{opt.detail}</p>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Pricing Total & Action */}
            <div className="pt-5 border-t border-[#DCE0DA] space-y-3">
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="text-xs text-[#525A54]">Configured piece price (incl. 10-year frame warranty)</p>
                  <p className="text-xs text-[#2C5E43] mt-0.5">Dispatches from Aarhus in 12 business days</p>
                </div>
                <span className="text-2xl font-medium tracking-[-0.02em] text-[#1A1F1C]">
                  {formatPrice(totalEur, currency)}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleAddBuild}
                  className="min-h-[48px] px-5 bg-[#234B6E] hover:bg-[#193752] text-white text-sm font-medium rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  {confirmed ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Custom build added</span>
                    </>
                  ) : (
                    <span>Add custom build to bag</span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleSaveSpec}
                  className="min-h-[48px] px-4 bg-[#EEF0EC] hover:bg-[#E1E5DE] text-[#1A1F1C] text-sm font-medium rounded-[2px] transition-colors"
                >
                  Save to project spec
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
