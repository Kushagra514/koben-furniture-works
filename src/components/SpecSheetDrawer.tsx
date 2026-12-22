import React, { useEffect, useState } from 'react';
import { X, Printer, Trash2, ShoppingBag } from 'lucide-react';
import type { Currency, MeasureUnit, SpecItem } from '../types/furniture';
import { formatPrice } from '../utils/format';

interface SpecSheetDrawerProps {
  open: boolean;
  items: SpecItem[];
  currency: Currency;
  unit: MeasureUnit;
  onClose: () => void;
  onUpdateZone: (key: string, zone: SpecItem['roomZone']) => void;
  onUpdateQty: (key: string, qty: number) => void;
  onRemove: (key: string) => void;
  onMoveAllToBag: () => void;
}

export const SpecSheetDrawer: React.FC<SpecSheetDrawerProps> = ({
  open,
  items,
  currency,
  unit,
  onClose,
  onUpdateZone,
  onUpdateQty,
  onRemove,
  onMoveAllToBag,
}) => {
  const [projectName, setProjectName] = useState('Nordhavn Residence — Interior FF&E Schedule');
  const [applyTradeDiscount, setApplyTradeDiscount] = useState(true);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const retailTotalEur = items.reduce((sum, item) => sum + item.unitPriceEur * item.quantity, 0);
  const netTotalEur = applyTradeDiscount ? Math.round(retailTotalEur * 0.82) : retailTotalEur;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="spec-drawer-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-[#F6F7F5] h-full flex flex-col justify-between border-l border-[#DCE0DA]"
      >
        {/* Header */}
        <div className="p-5 sm:px-7 bg-white border-b border-[#DCE0DA] flex items-center justify-between">
          <div>
            <p className="text-xs text-[#525A54]">Architect & client FF&E schedule</p>
            <h2 id="spec-drawer-title" className="text-lg font-medium text-[#1A1F1C]">
              Project specification sheet ({items.length} pieces)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specification sheet"
            className="no-print min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-[2px] hover:bg-[#EEF0EC]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-5">
          {/* Project Title & Trade Discount Toggle */}
          <div className="bg-white border border-[#DCE0DA] rounded-[2px] p-4 space-y-3">
            <div>
              <label htmlFor="spec-project-title" className="block text-xs text-[#525A54] mb-1">
                Project or client reference name
              </label>
              <input
                id="spec-project-title"
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                className="w-full min-h-[40px] px-3 bg-[#F6F7F5] border border-[#DCE0DA] rounded-[2px] text-sm font-medium text-[#1A1F1C]"
              />
            </div>

            <label className="inline-flex items-center gap-2.5 text-xs text-[#1A1F1C] cursor-pointer">
              <input
                type="checkbox"
                checked={applyTradeDiscount}
                onChange={(e) => setApplyTradeDiscount(e.target.checked)}
                className="w-4 h-4 accent-[#234B6E]"
              />
              <span>Preview 18% registered architect & interior trade partner pricing</span>
            </label>
          </div>

          {items.length === 0 ? (
            <div className="bg-white border border-[#DCE0DA] rounded-[2px] p-8 space-y-3">
              <h3 className="text-base font-medium text-[#1A1F1C]">
                No pieces saved to your specification schedule yet
              </h3>
              <p className="text-sm text-[#525A54]">
                Use the bookmark button on any furniture card or inside the custom configurator to assemble a room-by-room schedule for client review.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="bg-white border border-[#DCE0DA] rounded-[2px] p-4 flex flex-col sm:flex-row gap-4 sm:items-center justify-between"
                >
                  <div className="flex items-start gap-3.5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-20 object-cover bg-[#EEF0EC] rounded-[2px] shrink-0"
                    />
                    <div>
                      <h3 className="text-sm font-medium text-[#1A1F1C]">{item.name}</h3>
                      <p className="text-xs text-[#525A54] mt-0.5">{item.finishName}</p>
                      <p className="text-xs text-[#525A54] mt-0.5">
                        {unit === 'cm' ? item.dimensionsTextCm : item.dimensionsTextIn}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
                    <div>
                      <label htmlFor={`zone-${item.key}`} className="sr-only">
                        Room zone
                      </label>
                      <select
                        id={`zone-${item.key}`}
                        value={item.roomZone}
                        onChange={(e) =>
                          onUpdateZone(item.key, e.target.value as SpecItem['roomZone'])
                        }
                        className="min-h-[36px] px-2.5 bg-[#F6F7F5] border border-[#DCE0DA] rounded-[2px] text-xs text-[#1A1F1C]"
                      >
                        <option value="Living space">Living space</option>
                        <option value="Dining area">Dining area</option>
                        <option value="Work studio">Work studio</option>
                        <option value="Bedroom">Bedroom</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor={`qty-${item.key}`} className="sr-only">
                        Quantity
                      </label>
                      <input
                        id={`qty-${item.key}`}
                        type="number"
                        min={1}
                        max={50}
                        value={item.quantity}
                        onChange={(e) =>
                          onUpdateQty(item.key, Math.max(1, parseInt(e.target.value || '1', 10)))
                        }
                        className="w-16 min-h-[36px] px-2.5 bg-[#F6F7F5] border border-[#DCE0DA] rounded-[2px] text-xs text-[#1A1F1C]"
                      />
                    </div>

                    <span className="text-sm font-medium text-[#1A1F1C] min-w-[78px] text-right">
                      {formatPrice(item.unitPriceEur * item.quantity, currency)}
                    </span>

                    <button
                      type="button"
                      onClick={() => onRemove(item.key)}
                      aria-label={`Remove ${item.name} from schedule`}
                      className="no-print p-1.5 text-[#525A54] hover:text-[#1A1F1C]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Totals & Export Actions */}
        {items.length > 0 && (
          <div className="p-5 sm:px-7 bg-white border-t border-[#DCE0DA] space-y-3">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-[#525A54]">
                <span>Retail list schedule total</span>
                <span>{formatPrice(retailTotalEur, currency)}</span>
              </div>
              {applyTradeDiscount && (
                <div className="flex justify-between text-[#2C5E43]">
                  <span>Architect trade allowance (18%)</span>
                  <span>-{formatPrice(retailTotalEur - netTotalEur, currency)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-medium text-[#1A1F1C] pt-2 border-t border-[#DCE0DA]">
                <span>Estimated project net total</span>
                <span>{formatPrice(netTotalEur, currency)}</span>
              </div>
            </div>

            <div className="no-print grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => window.print()}
                className="min-h-[46px] px-4 bg-[#EEF0EC] hover:bg-[#E1E5DE] text-[#1A1F1C] text-sm font-medium rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Print / Save PDF spec</span>
              </button>
              <button
                type="button"
                onClick={onMoveAllToBag}
                className="min-h-[46px] px-4 bg-[#234B6E] hover:bg-[#193752] text-white text-sm font-medium rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>Transfer all to bag</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
