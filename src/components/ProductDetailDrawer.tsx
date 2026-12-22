import React, { useEffect, useState } from 'react';
import { X, Check, Bookmark, ShieldCheck, Box } from 'lucide-react';
import type { Currency, MaterialFinish, MeasureUnit, Product } from '../types/furniture';
import { formatLength, formatPrice, formatWeight } from '../utils/format';

interface ProductDetailDrawerProps {
  product: Product | null;
  initialFinish?: MaterialFinish;
  currency: Currency;
  unit: MeasureUnit;
  onClose: () => void;
  onAddToCart: (product: Product, finish: MaterialFinish) => void;
  onToggleSpec: (product: Product, finish: MaterialFinish) => void;
  isInSpec: (productId: string) => boolean;
}

export const ProductDetailDrawer: React.FC<ProductDetailDrawerProps> = ({
  product,
  initialFinish,
  currency,
  unit,
  onClose,
  onAddToCart,
  onToggleSpec,
  isInSpec,
}) => {
  const [selectedFinish, setSelectedFinish] = useState<MaterialFinish | null>(null);
  const [activeView, setActiveView] = useState<'primary' | 'secondary'>('primary');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedFinish(initialFinish || product.finishes[0]);
      setActiveView('primary');
    }
  }, [product, initialFinish]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && product) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const activeFinish = selectedFinish || product.finishes[0];
  const priceEur = product.basePriceEur + activeFinish.priceDeltaEur;
  const heroImage =
    activeView === 'primary'
      ? activeFinish.imageOverride || product.primaryImage
      : product.secondaryImage;

  const handleAdd = () => {
    onAddToCart(product, activeFinish);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px] no-print"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-drawer-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-[#F6F7F5] h-full overflow-y-auto border-l border-[#DCE0DA] flex flex-col justify-between"
      >
        <div className="p-5 sm:p-8 space-y-6">
          {/* Top Bar */}
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DCE0DA]">
            <div>
              <p className="text-xs text-[#525A54] mb-1">
                {product.category} — Designed by {product.designer} ({product.year})
              </p>
              <h2 id="product-drawer-title" className="text-2xl font-medium tracking-[-0.02em] text-[#1A1F1C]">
                {product.name}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close specification drawer"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[2px] bg-white border border-[#DCE0DA] hover:border-[#1A1F1C] text-[#1A1F1C]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Photographic Viewport & View Toggle */}
          <div>
            <div className="aspect-[16/11] bg-[#EEF0EC] rounded-[2px] overflow-hidden border border-[#DCE0DA] mb-2.5">
              <img
                src={heroImage}
                alt={`${product.name} in ${activeFinish.name}`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveView('primary')}
                aria-pressed={activeView === 'primary'}
                className={`px-3 py-1.5 text-xs rounded-[2px] border ${
                  activeView === 'primary'
                    ? 'bg-[#1A1F1C] text-white border-[#1A1F1C]'
                    : 'bg-white text-[#1A1F1C] border-[#DCE0DA]'
                }`}
              >
                Studio finish view
              </button>
              <button
                type="button"
                onClick={() => setActiveView('secondary')}
                aria-pressed={activeView === 'secondary'}
                className={`px-3 py-1.5 text-xs rounded-[2px] border ${
                  activeView === 'secondary'
                    ? 'bg-[#1A1F1C] text-white border-[#1A1F1C]'
                    : 'bg-white text-[#1A1F1C] border-[#DCE0DA]'
                }`}
              >
                Architectural room context
              </button>
            </div>
          </div>

          {/* Editorial Description */}
          <div className="space-y-2">
            <p className="text-base text-[#1A1F1C] leading-relaxed">{product.summary}</p>
            <p className="font-editorial text-base text-[#525A54] leading-[1.65]">
              {product.editorialNote}
            </p>
          </div>

          {/* Material Finish Selector */}
          <div className="bg-white border border-[#DCE0DA] rounded-[2px] p-4 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#525A54]">Selected material specification</span>
              <span className="font-medium text-[#1A1F1C]">{activeFinish.materialGroup}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {product.finishes.map((fin) => {
                const selected = fin.id === activeFinish.id;
                return (
                  <button
                    key={fin.id}
                    type="button"
                    onClick={() => {
                      setSelectedFinish(fin);
                      setActiveView('primary');
                    }}
                    aria-pressed={selected}
                    className={`p-2.5 text-left rounded-[2px] border flex items-center gap-2.5 transition-colors ${
                      selected
                        ? 'border-[#234B6E] bg-[#F6F7F5] ring-1 ring-[#234B6E]'
                        : 'border-[#DCE0DA] hover:border-[#1A1F1C]'
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full border border-black/20 shrink-0"
                      style={{
                        background: fin.secondaryHex
                          ? `linear-gradient(135deg, ${fin.swatchHex} 55%, ${fin.secondaryHex} 55%)`
                          : fin.swatchHex,
                      }}
                    />
                    <span className="text-xs font-medium text-[#1A1F1C] leading-tight">
                      {fin.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Complete Dimension & Flat-Pack Matrix */}
          <div className="bg-white border border-[#DCE0DA] rounded-[2px] p-4">
            <h3 className="text-sm font-medium text-[#1A1F1C] mb-3">
              Technical dimensions ({unit === 'cm' ? 'Metric' : 'Imperial'})
            </h3>
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 gap-x-4 text-xs">
              <div>
                <dt className="text-[#525A54]">Width</dt>
                <dd className="font-medium text-[#1A1F1C] mt-0.5">
                  {formatLength(product.dimensions.widthCm, unit)}
                </dd>
              </div>
              <div>
                <dt className="text-[#525A54]">Depth</dt>
                <dd className="font-medium text-[#1A1F1C] mt-0.5">
                  {formatLength(product.dimensions.depthCm, unit)}
                </dd>
              </div>
              <div>
                <dt className="text-[#525A54]">Total height</dt>
                <dd className="font-medium text-[#1A1F1C] mt-0.5">
                  {formatLength(product.dimensions.heightCm, unit)}
                </dd>
              </div>
              {product.dimensions.seatHeightCm && (
                <div>
                  <dt className="text-[#525A54]">Seat height</dt>
                  <dd className="font-medium text-[#1A1F1C] mt-0.5">
                    {formatLength(product.dimensions.seatHeightCm, unit)}
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-[#525A54]">Net weight</dt>
                <dd className="font-medium text-[#1A1F1C] mt-0.5">
                  {formatWeight(product.dimensions.weightKg, unit)}
                </dd>
              </div>
              <div>
                <dt className="text-[#525A54]">Shipping parcels</dt>
                <dd className="font-medium text-[#1A1F1C] mt-0.5">
                  {product.dimensions.flatPackBoxes} flat-pack {product.dimensions.flatPackBoxes === 1 ? 'box' : 'boxes'}
                </dd>
              </div>
            </dl>
          </div>

          {/* Care & Spare Parts Provenance */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 bg-[#EEF0EC] rounded-[2px] border border-[#DCE0DA] flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#234B6E] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-medium text-[#1A1F1C]">Repairability archive</p>
                <p className="text-[#525A54] mt-0.5">{product.repairabilityCode}</p>
              </div>
            </div>
            <div className="p-3.5 bg-[#EEF0EC] rounded-[2px] border border-[#DCE0DA] flex items-start gap-2.5">
              <Box className="w-4 h-4 text-[#234B6E] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-medium text-[#1A1F1C]">Care & maintenance</p>
                <p className="text-[#525A54] mt-0.5">{product.careNote}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Bottom Purchase Bar */}
        <div className="sticky bottom-0 bg-white border-t border-[#DCE0DA] p-4 sm:px-8 sm:py-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xl font-medium text-[#1A1F1C]">
              {formatPrice(priceEur, currency)}
            </p>
            <p className="text-xs text-[#2C5E43]">{product.leadTimeText}</p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onToggleSpec(product, activeFinish)}
              className={`min-h-[46px] px-4 rounded-[2px] border text-sm font-medium inline-flex items-center gap-2 transition-colors ${
                isInSpec(product.id)
                  ? 'bg-[#1A1F1C] text-white border-[#1A1F1C]'
                  : 'bg-white text-[#1A1F1C] border-[#DCE0DA] hover:border-[#1A1F1C]'
              }`}
            >
              <Bookmark className="w-4 h-4" aria-hidden="true" />
              <span>{isInSpec(product.id) ? 'In spec list' : 'Save to spec'}</span>
            </button>

            <button
              type="button"
              onClick={handleAdd}
              className="min-h-[46px] px-6 bg-[#234B6E] hover:bg-[#193752] text-white text-sm font-medium rounded-[2px] inline-flex items-center gap-2 transition-colors"
            >
              {addedFeedback ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Added to bag</span>
                </>
              ) : (
                <span>Add to bag</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
