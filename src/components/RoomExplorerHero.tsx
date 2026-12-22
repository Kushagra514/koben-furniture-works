import React, { useState } from 'react';
import { Check, Bookmark } from 'lucide-react';
import type { Currency, MeasureUnit, MaterialFinish, Product, RoomScene } from '../types/furniture';
import { formatDimensionTriplet, formatPrice } from '../utils/format';

interface RoomExplorerHeroProps {
  scenes: RoomScene[];
  products: Product[];
  currency: Currency;
  unit: MeasureUnit;
  onInspectProduct: (product: Product, finish?: MaterialFinish) => void;
  onAddToCart: (product: Product, finish: MaterialFinish) => void;
  onToggleSpec: (product: Product, finish: MaterialFinish) => void;
  isInSpec: (productId: string) => boolean;
}

export const RoomExplorerHero: React.FC<RoomExplorerHeroProps> = ({
  scenes,
  products,
  currency,
  unit,
  onInspectProduct,
  onAddToCart,
  onToggleSpec,
  isInSpec,
}) => {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const activeScene = scenes[activeSceneIndex];

  const [activeHotspotId, setActiveHotspotId] = useState<string>(activeScene.hotspots[0].id);
  const [selectedFinishByProduct, setSelectedFinishByProduct] = useState<Record<string, string>>({});
  const [justAdded, setJustAdded] = useState(false);

  const handleSceneChange = (index: number) => {
    setActiveSceneIndex(index);
    setActiveHotspotId(scenes[index].hotspots[0].id);
  };

  const currentHotspot =
    activeScene.hotspots.find((h) => h.id === activeHotspotId) || activeScene.hotspots[0];

  const pinnedProduct =
    products.find((p) => p.id === currentHotspot.productId) || products[0];

  const activeFinishId = selectedFinishByProduct[pinnedProduct.id] || pinnedProduct.finishes[0].id;
  const activeFinish =
    pinnedProduct.finishes.find((f) => f.id === activeFinishId) || pinnedProduct.finishes[0];

  const effectivePriceEur = pinnedProduct.basePriceEur + activeFinish.priceDeltaEur;
  const displayStudioImage = activeFinish.imageOverride || pinnedProduct.primaryImage;

  const handleQuickAdd = () => {
    onAddToCart(pinnedProduct, activeFinish);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <section id="rooms" className="pt-8 pb-16 sm:pt-12 sm:pb-20 border-b border-[#DCE0DA]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        {/* Grounded Architectural Intro Block — Left aligned, sentence case, zero clichés */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8">
          <div className="lg:col-span-7">
            <h1 className="text-3xl sm:text-5xl font-medium tracking-[-0.035em] leading-[1.08] text-[#1A1F1C]">
              Architectural timber and steel furniture built to be disassembled, repaired, and kept.
            </h1>
          </div>
          <div className="lg:col-span-5 lg:pl-6">
            <p className="text-base text-[#525A54] leading-relaxed max-w-[54ch]">
              Joined from FSC-certified European hardwoods and Kvadrat virgin wool in our Aarhus and Copenhagen workshops. Select any pin in the room below to inspect materials, live dimensions, and spare-part modularity.
            </p>
          </div>
        </div>

        {/* Scene Switcher Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div role="tablist" aria-label="Architectural room scenes" className="inline-flex flex-wrap gap-2">
            {scenes.map((scene, index) => {
              const isSelected = index === activeSceneIndex;
              return (
                <button
                  key={scene.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => handleSceneChange(index)}
                  className={`min-h-[44px] px-4 py-2 text-sm rounded-[2px] border transition-colors ${
                    isSelected
                      ? 'bg-[#1A1F1C] text-white border-[#1A1F1C] font-medium'
                      : 'bg-white text-[#1A1F1C] border-[#DCE0DA] hover:border-[#1A1F1C]'
                  }`}
                >
                  {scene.title}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-[#525A54]">
            {activeScene.location} — {activeScene.hotspots.length} interactive pieces pinned in view
          </p>
        </div>

        {/* Asymmetric 12-Column Interactive Room Canvas + Live Pinned Piece Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 8 Columns: Interactive Shoppable Photograph */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="relative w-full aspect-[16/10] bg-[#EEF0EC] rounded-[2px] overflow-hidden border border-[#DCE0DA]">
              <img
                src={activeScene.image}
                alt={`${activeScene.title} — ${activeScene.architectNote}`}
                className="w-full h-full object-cover"
              />

              {/* High-contrast bottom architectural caption strip */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent pt-10 pb-4 px-4 sm:px-6 pointer-events-none">
                <p className="text-xs sm:text-sm text-white font-normal drop-shadow-xs max-w-[62ch]">
                  {activeScene.architectNote}
                </p>
              </div>

              {/* Exact Coordinate Spatial Pins */}
              {activeScene.hotspots.map((spot, idx) => {
                const product = products.find((p) => p.id === spot.productId);
                const isSelected = spot.id === currentHotspot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspotId(spot.id)}
                    style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                    aria-label={`Inspect ${product?.name || 'piece'} in room`}
                    aria-pressed={isSelected}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-white`}
                  >
                    <span
                      className={`relative flex items-center justify-center w-8 h-8 rounded-full text-xs font-medium transition-transform ${
                        isSelected
                          ? 'bg-[#234B6E] text-white ring-2 ring-white scale-110 pin-pulse'
                          : 'bg-white/95 text-[#1A1F1C] ring-1 ring-[#1A1F1C]/25 group-hover:scale-110'
                      }`}
                    >
                      {idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Quick Horizontal Pin Strip beneath image for effortless keyboard/mobile switching */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
              {activeScene.hotspots.map((spot, idx) => {
                const prod = products.find((p) => p.id === spot.productId);
                if (!prod) return null;
                const isSelected = spot.id === currentHotspot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspotId(spot.id)}
                    className={`text-left p-2.5 rounded-[2px] border transition-colors min-h-[48px] ${
                      isSelected
                        ? 'bg-[#EEF0EC] border-[#234B6E]'
                        : 'bg-white border-[#DCE0DA] hover:border-[#1A1F1C]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] font-medium shrink-0 ${
                          isSelected ? 'bg-[#234B6E] text-white' : 'bg-[#EEF0EC] text-[#1A1F1C]'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="text-xs font-medium text-[#1A1F1C] truncate">
                        {prod.name}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 4 Columns: Docked Pinned Piece Inspector */}
          <aside
            aria-label="Selected room piece specifications"
            className="lg:col-span-4 bg-white border border-[#DCE0DA] rounded-[2px] p-5 sm:p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <p className="text-xs text-[#525A54] mb-1">
                    Pinned in room — Designed by {pinnedProduct.designer}
                  </p>
                  <h2 className="text-xl font-medium tracking-[-0.02em] text-[#1A1F1C]">
                    {pinnedProduct.name}
                  </h2>
                </div>
                <span className="text-lg font-medium text-[#1A1F1C] shrink-0">
                  {formatPrice(effectivePriceEur, currency)}
                </span>
              </div>

              {/* Studio Product Well */}
              <div className="relative aspect-[16/10] bg-[#EEF0EC] rounded-[2px] overflow-hidden mb-4 border border-[#DCE0DA]/70">
                <img
                  src={displayStudioImage}
                  alt={`${pinnedProduct.name} in ${activeFinish.name}`}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => onToggleSpec(pinnedProduct, activeFinish)}
                  aria-pressed={isInSpec(pinnedProduct.id)}
                  aria-label={
                    isInSpec(pinnedProduct.id)
                      ? `Remove ${pinnedProduct.name} from specification sheet`
                      : `Save ${pinnedProduct.name} to specification sheet`
                  }
                  className={`absolute top-2.5 right-2.5 min-w-[40px] min-h-[40px] px-2.5 inline-flex items-center gap-1.5 rounded-[2px] text-xs font-medium border transition-colors ${
                    isInSpec(pinnedProduct.id)
                      ? 'bg-[#1A1F1C] text-white border-[#1A1F1C]'
                      : 'bg-white/95 text-[#1A1F1C] border-[#DCE0DA] hover:border-[#1A1F1C]'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isInSpec(pinnedProduct.id) ? 'Saved' : 'Spec'}</span>
                </button>
              </div>

              <p className="text-xs text-[#234B6E] mb-3">
                {currentHotspot.calloutNote}
              </p>

              <p className="text-sm text-[#525A54] leading-relaxed mb-4">
                {pinnedProduct.summary}
              </p>

              {/* Interactive Material Finish Swatches */}
              <div className="mb-4 pb-4 border-b border-[#DCE0DA]">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-[#525A54]">Finish selection</span>
                  <span className="font-medium text-[#1A1F1C]">{activeFinish.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  {pinnedProduct.finishes.map((fin) => {
                    const selected = fin.id === activeFinish.id;
                    return (
                      <button
                        key={fin.id}
                        type="button"
                        onClick={() =>
                          setSelectedFinishByProduct((prev) => ({
                            ...prev,
                            [pinnedProduct.id]: fin.id,
                          }))
                        }
                        aria-label={`Select finish ${fin.name}`}
                        aria-pressed={selected}
                        className={`w-10 h-10 rounded-[2px] flex items-center justify-center border transition-all ${
                          selected
                            ? 'border-[#234B6E] ring-1 ring-[#234B6E] bg-[#EEF0EC]'
                            : 'border-[#DCE0DA] hover:border-[#1A1F1C] bg-white'
                        }`}
                      >
                        <span
                          className="w-6 h-6 rounded-full border border-black/15"
                          style={{
                            background: fin.secondaryHex
                              ? `linear-gradient(135deg, ${fin.swatchHex} 55%, ${fin.secondaryHex} 55%)`
                              : fin.swatchHex,
                          }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Dimensions & Lead Time */}
              <dl className="space-y-1.5 text-xs mb-5">
                <div className="flex justify-between gap-2">
                  <dt className="text-[#525A54]">Dimensions</dt>
                  <dd className="text-[#1A1F1C] font-medium">
                    {formatDimensionTriplet(
                      pinnedProduct.dimensions.widthCm,
                      pinnedProduct.dimensions.depthCm,
                      pinnedProduct.dimensions.heightCm,
                      unit
                    )}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#525A54]">Availability</dt>
                  <dd className="text-[#2C5E43] font-medium">{pinnedProduct.leadTimeText}</dd>
                </div>
              </dl>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleQuickAdd}
                className="min-h-[46px] px-4 bg-[#234B6E] hover:bg-[#193752] text-white text-sm font-medium rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Added to bag</span>
                  </>
                ) : (
                  <span>Add to bag</span>
                )}
              </button>
              <button
                type="button"
                onClick={() => onInspectProduct(pinnedProduct, activeFinish)}
                className="min-h-[46px] px-4 bg-[#EEF0EC] hover:bg-[#E2E5DF] text-[#1A1F1C] text-sm font-medium rounded-[2px] transition-colors"
              >
                Full specifications
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
