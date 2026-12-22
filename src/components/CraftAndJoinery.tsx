import React from 'react';
import { STUDIO_IMAGES } from '../data/catalog';

export const CraftAndJoinery: React.FC = () => {
  return (
    <section id="materials" className="py-16 sm:py-24 border-b border-[#DCE0DA]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        {/* Editorial Narrative Essay in Newsreader */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-[#1A1F1C] leading-[1.12]">
              Glue makes furniture disposable. Mechanical joinery makes it permanent.
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="font-editorial text-lg sm:text-xl text-[#1A1F1C] leading-[1.68] max-w-[62ch] mb-4">
              Most contemporary furniture fails during its second apartment move: particleboard threads strip, glued dowels fracture, and worn upholstery cannot be separated from foam. At Koben, every table leg, sofa plinth, and chair shell joins through dry-wedged mortises or machined brass threaded sleeves.
            </p>
            <p className="text-sm text-[#525A54] leading-relaxed max-w-[62ch]">
              When a dining table travels through a narrow Copenhagen stairwell, its legs unbolt in four minutes with a single 5 mm hex key—and lock back to the exact same structural tension twenty moves later.
            </p>
          </div>
        </div>

        {/* Three Material & Provenance Studies */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="bg-[#EEF0EC] border border-[#DCE0DA] rounded-[2px] overflow-hidden flex flex-col justify-between">
            <div>
              <div className="aspect-[16/10] bg-white overflow-hidden">
                <img
                  src={STUDIO_IMAGES.minimalShelf}
                  alt="Solid European oak cantilever joinery against lime plaster"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-medium text-[#1A1F1C] mb-2">
                  FSC-certified Danish & Baltic hardwoods
                </h3>
                <p className="text-sm text-[#525A54] leading-relaxed">
                  Seasoned to 8% moisture content in Jutland solar kilns and finished exclusively with plant-based hardwax oils and traditional white wood soap—zero polyurethane sealers that yellow or peel.
                </p>
              </div>
            </div>
            <div className="px-6 py-3.5 border-t border-[#DCE0DA] text-xs text-[#1A1F1C] flex justify-between">
              <span>Refinishing kit included</span>
              <span className="text-[#525A54]">42 mm solid stave depth</span>
            </div>
          </article>

          <article className="bg-[#EEF0EC] border border-[#DCE0DA] rounded-[2px] overflow-hidden flex flex-col justify-between">
            <div>
              <div className="aspect-[16/10] bg-white overflow-hidden">
                <img
                  src={STUDIO_IMAGES.sofa3}
                  alt="Full-grain aniline cognac saddle leather sofa upholstery"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-medium text-[#1A1F1C] mb-2">
                  Kvadrat virgin wool & Sørensen hides
                </h3>
                <p className="text-sm text-[#525A54] leading-relaxed">
                  We upholster exclusively in EU Ecolabel Kvadrat wools woven in Ebeltoft and uncorrected Nordic aniline hides that breathe naturally and gain depth with decades of touch.
                </p>
              </div>
            </div>
            <div className="px-6 py-3.5 border-t border-[#DCE0DA] text-xs text-[#1A1F1C] flex justify-between">
              <span>100,000 Martindale abrasion</span>
              <span className="text-[#525A54]">Zip-removable covers</span>
            </div>
          </article>

          <article className="bg-[#EEF0EC] border border-[#DCE0DA] rounded-[2px] overflow-hidden flex flex-col justify-between">
            <div>
              <div className="aspect-[16/10] bg-white overflow-hidden">
                <img
                  src={STUDIO_IMAGES.pendant3}
                  alt="Spun recycled aluminum pendant lamp over stone dining surface"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-medium text-[#1A1F1C] mb-2">
                  15-year individual spare-parts archive
                </h3>
                <p className="text-sm text-[#525A54] leading-relaxed">
                  Every Koben piece carries a stamped brass chassis code beneath its rail. Order a single replacement cushion core, brass glide, or glass diffuser at cost—even fifteen years after purchase.
                </p>
              </div>
            </div>
            <div className="px-6 py-3.5 border-t border-[#DCE0DA] text-xs text-[#1A1F1C] flex justify-between">
              <span>10-year structural warranty</span>
              <span className="text-[#525A54]">Flat-pack knock-down build</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
