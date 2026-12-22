import React, { useMemo, useState } from 'react';
import { Bookmark, Check, SlidersHorizontal } from 'lucide-react';
import type {
  Currency,
  MaterialFinish,
  MeasureUnit,
  Product,
  ProductCategory,
} from '../types/furniture';
import { formatDimensionTriplet, formatPrice } from '../utils/format';

interface CollectionSectionProps {
  products: Product[];
  currency: Currency;
  unit: MeasureUnit;
  searchQuery: string;
  onClearSearch: () => void;
  onInspectProduct: (product: Product, finish: MaterialFinish) => void;
  onAddToCart: (product: Product, finish: MaterialFinish) => void;
  onToggleSpec: (product: Product, finish: MaterialFinish) => void;
  isInSpec: (productId: string) => boolean;
}

const CATEGORIES: Array<'All pieces' | ProductCategory> = [
  'All pieces',
  'Seating',
  'Tables',
  'Lighting',
  'Storage',
];

export const CollectionSection: React.FC<CollectionSectionProps> = ({
  products,
  currency,
  unit,
  searchQuery,
  onClearSearch,
  onInspectProduct,
  onAddToCart,
  onToggleSpec,
  isInSpec,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All pieces' | ProductCategory>('All pieces');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'curated' | 'price-asc' | 'price-desc'>('curated');
  const [activeFinishMap, setActiveFinishMap] = useState<Record<string, string>>({});
  const [addedId, setAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (selectedCategory !== 'All pieces' && p.category !== selectedCategory) return false;
      if (inStockOnly && !p.inStock) return false;
      if (query) {
        const searchable = [
          p.name,
          p.category,
          p.designer,
          p.summary,
          ...p.finishes.map((f) => `${f.name} ${f.materialGroup}`),
        ]
          .join(' ')
          .toLowerCase();
        if (!searchable.includes(query)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.basePriceEur - b.basePriceEur);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.basePriceEur - a.basePriceEur);
    }
    return list;
  }, [products, selectedCategory, inStockOnly, searchQuery, sortBy]);

  const handleQuickAdd = (product: Product, finish: MaterialFinish) => {
    onAddToCart(product, finish);
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr));
    }, 1600);
  };

  return (
    <section id="collection" className="py-16 sm:py-24 border-b border-[#DCE0DA]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        {/* Section Heading & Narrative */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-[#1A1F1C] mb-2">
              Current collection
            </h2>
            <p className="text-base text-[#525A54] max-w-[60ch]">
              Ten modular residential and workspace pieces engineered with mechanical dry joinery. Switch material swatches on any piece to preview finishes and exact dimensions.
            </p>
          </div>
          <p className="text-sm text-[#525A54]">
            Showing {filteredProducts.length} of {products.length} pieces
          </p>
        </div>

        {/* Filter & Sort Controls Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#DCE0DA]">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by furniture category">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={active}
                  className={`min-h-[42px] px-4 py-2 text-sm rounded-[2px] border transition-colors ${
                    active
                      ? 'bg-[#1A1F1C] text-white border-[#1A1F1C] font-medium'
                      : 'bg-white text-[#1A1F1C] border-[#DCE0DA] hover:border-[#1A1F1C]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {searchQuery && (
              <div className="inline-flex items-center gap-2 px-3 py-2 bg-[#EEF0EC] text-xs text-[#1A1F1C] rounded-[2px]">
                <span>Filter: "{searchQuery}"</span>
                <button
                  type="button"
                  onClick={onClearSearch}
                  className="underline hover:text-[#234B6E]"
                >
                  Reset
                </button>
              </div>
            )}

            <label className="inline-flex items-center gap-2.5 text-sm text-[#1A1F1C] cursor-pointer min-h-[42px] px-3 bg-white border border-[#DCE0DA] rounded-[2px]">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="w-4 h-4 accent-[#234B6E]"
              />
              <span>Ready to ship only</span>
            </label>

            <div className="inline-flex items-center gap-2 bg-white border border-[#DCE0DA] rounded-[2px] px-3 min-h-[42px]">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#525A54]" aria-hidden="true" />
              <label htmlFor="catalog-sort" className="text-xs text-[#525A54]">
                Order:
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'curated' | 'price-asc' | 'price-desc')}
                className="text-sm text-[#1A1F1C] bg-transparent py-1.5 pr-1 focus:outline-none"
              >
                <option value="curated">Architectural sequence</option>
                <option value="price-asc">Price: lowest first</option>
                <option value="price-desc">Price: highest first</option>
              </select>
            </div>
          </div>
        </div>

        {/* Empty State Direction */}
        {filteredProducts.length === 0 ? (
          <div className="bg-[#EEF0EC] border border-[#DCE0DA] rounded-[2px] p-10 text-left">
            <h3 className="text-lg font-medium text-[#1A1F1C] mb-1">
              No furniture pieces match those exact filters
            </h3>
            <p className="text-sm text-[#525A54] mb-4">
              Reset the active search query or category filter to view the complete Copenhagen catalog.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All pieces');
                setInStockOnly(false);
                onClearSearch();
              }}
              className="min-h-[44px] px-5 bg-[#1A1F1C] text-white text-sm font-medium rounded-[2px]"
            >
              Show all pieces
            </button>
          </div>
        ) : (
          /* Asymmetric 12-Column Exhibition Grid (dense flow ensures zero orphan column gaps) */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 lg:grid-flow-dense gap-x-6 gap-y-12">
            {filteredProducts.map((product) => {
              const selectedFinishId = activeFinishMap[product.id] || product.finishes[0].id;
              const activeFinish =
                product.finishes.find((f) => f.id === selectedFinishId) || product.finishes[0];
              const priceEur = product.basePriceEur + activeFinish.priceDeltaEur;
              const displayImage = activeFinish.imageOverride || product.primaryImage;
              const isWide =
                product.featuredSpan === 'wide' &&
                selectedCategory === 'All pieces' &&
                sortBy === 'curated' &&
                !searchQuery;

              const colClass = isWide ? 'md:col-span-2 lg:col-span-8' : 'md:col-span-1 lg:col-span-4';
              const aspectClass = isWide ? 'aspect-[16/10]' : 'aspect-[4/5]';
              const saved = isInSpec(product.id);

              return (
                <article key={product.id} className={`${colClass} flex flex-col justify-between group`}>
                  <div>
                    {/* Quiet Recessed Wet-Slate Photographic Well */}
                    <div
                      className={`relative ${aspectClass} w-full bg-[#EEF0EC] rounded-[2px] overflow-hidden mb-4 border border-[#DCE0DA]/70`}
                    >
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product, activeFinish)}
                        className="w-full h-full block text-left focus-visible:outline-2"
                        aria-label={`View specifications for ${product.name}`}
                      >
                        <img
                          src={displayImage}
                          alt={`${product.name} in ${activeFinish.name}`}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        />
                      </button>

                      {/* Availability Badge */}
                      <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-[2px] border border-[#DCE0DA] flex items-center gap-1.5 pointer-events-none">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            product.inStock ? 'bg-[#2C5E43]' : 'bg-[#8E6844]'
                          }`}
                        />
                        <span className="text-xs text-[#1A1F1C]">
                          {product.inStock ? 'In stock' : 'Made to order'}
                        </span>
                      </div>

                      {/* Spec Sheet Bookmark */}
                      <button
                        type="button"
                        onClick={() => onToggleSpec(product, activeFinish)}
                        aria-pressed={saved}
                        aria-label={
                          saved
                            ? `Remove ${product.name} from project spec sheet`
                            : `Save ${product.name} to project spec sheet`
                        }
                        className={`absolute top-3 right-3 min-w-[40px] min-h-[40px] px-2.5 inline-flex items-center justify-center rounded-[2px] border transition-colors ${
                          saved
                            ? 'bg-[#1A1F1C] text-white border-[#1A1F1C]'
                            : 'bg-white/90 text-[#1A1F1C] border-[#DCE0DA] hover:bg-white hover:border-[#1A1F1C]'
                        }`}
                      >
                        <Bookmark className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    {/* Title, Designer & Price Row */}
                    <div className="flex items-baseline justify-between gap-4 mb-1">
                      <h3 className="text-lg font-medium tracking-[-0.015em] text-[#1A1F1C]">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(product, activeFinish)}
                          className="text-left hover:text-[#234B6E] transition-colors"
                        >
                          {product.name}
                        </button>
                      </h3>
                      <span className="text-base font-medium text-[#1A1F1C] shrink-0">
                        {formatPrice(priceEur, currency)}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#525A54] mb-3">
                      <span>
                        {product.designer}, {product.year}
                      </span>
                      <span>
                        {formatDimensionTriplet(
                          product.dimensions.widthCm,
                          product.dimensions.depthCm,
                          product.dimensions.heightCm,
                          unit
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Swatch Selector + Tactile Actions */}
                  <div className="pt-3 border-t border-[#DCE0DA] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1.5" role="group" aria-label={`Finishes for ${product.name}`}>
                        {product.finishes.map((fin) => {
                          const isSelected = fin.id === activeFinish.id;
                          return (
                            <button
                              key={fin.id}
                              type="button"
                              onClick={() =>
                                setActiveFinishMap((prev) => ({
                                  ...prev,
                                  [product.id]: fin.id,
                                }))
                              }
                              aria-label={`Select ${fin.name}`}
                              aria-pressed={isSelected}
                              className={`w-8 h-8 rounded-[2px] flex items-center justify-center border transition-colors ${
                                isSelected
                                  ? 'border-[#234B6E] bg-[#EEF0EC]'
                                  : 'border-transparent hover:border-[#DCE0DA]'
                              }`}
                            >
                              <span
                                className="w-5 h-5 rounded-full border border-black/20"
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
                      <span className="text-xs text-[#525A54] truncate max-w-[170px]">
                        {activeFinish.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product, activeFinish)}
                        className="min-h-[38px] px-3 text-xs font-medium text-[#1A1F1C] bg-[#EEF0EC] hover:bg-[#E1E5DE] rounded-[2px] transition-colors"
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(product, activeFinish)}
                        className="min-h-[38px] px-3.5 text-xs font-medium text-white bg-[#1A1F1C] hover:bg-[#234B6E] rounded-[2px] inline-flex items-center gap-1.5 transition-colors"
                      >
                        {addedId === product.id ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Added</span>
                          </>
                        ) : (
                          <span>Add to bag</span>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
