import React, { useEffect, useState } from 'react';
import { X, Plus, Minus, Trash2, Check, Truck } from 'lucide-react';
import type { CartItem, Currency } from '../types/furniture';
import { formatPrice } from '../utils/format';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  currency: Currency;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  currency,
  onClose,
  onUpdateQty,
  onRemove,
  onClearCart,
}) => {
  const [whiteGlove, setWhiteGlove] = useState(false);
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [deliveryCity, setDeliveryCity] = useState('');
  const [orderRef, setOrderRef] = useState('');

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const subtotalEur = items.reduce((acc, item) => acc + item.unitPriceEur * item.quantity, 0);
  const freeFreightThresholdEur = 1800;
  const standardFreightEur = subtotalEur >= freeFreightThresholdEur || subtotalEur === 0 ? 0 : 85;
  const whiteGloveEur = whiteGlove && subtotalEur > 0 ? 110 : 0;
  const totalEur = subtotalEur + standardFreightEur + whiteGloveEur;
  const remainingForFreeEur = Math.max(0, freeFreightThresholdEur - subtotalEur);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = `KB-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(randomCode);
    setStep('confirmed');
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px] no-print"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-drawer-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-[#F6F7F5] h-full flex flex-col justify-between border-l border-[#DCE0DA]"
      >
        {/* Top Header */}
        <div className="p-5 sm:px-7 border-b border-[#DCE0DA] flex items-center justify-between bg-white">
          <h2 id="bag-drawer-title" className="text-lg font-medium text-[#1A1F1C]">
            {step === 'bag' && `Shopping bag (${items.reduce((s, i) => s + i.quantity, 0)})`}
            {step === 'checkout' && 'Delivery & order dispatch'}
            {step === 'confirmed' && 'Order scheduled'}
          </h2>
          <button
            type="button"
            onClick={() => {
              if (step === 'confirmed') setStep('bag');
              onClose();
            }}
            aria-label="Close shopping bag"
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-[2px] hover:bg-[#EEF0EC]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7">
          {step === 'confirmed' ? (
            <div className="bg-white border border-[#DCE0DA] rounded-[2px] p-6 space-y-4">
              <div className="w-10 h-10 bg-[#2C5E43] text-white rounded-[2px] flex items-center justify-center">
                <Check className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-medium text-[#1A1F1C]">
                Thank you, {customerName || 'client'}. Order {orderRef} is confirmed.
              </h3>
              <p className="text-sm text-[#525A54] leading-relaxed">
                Our Copenhagen logistics team has reserved your timber batch for delivery to{' '}
                <strong className="text-[#1A1F1C]">{deliveryCity}</strong>. A full digital invoice and assembly dossier has been sent to{' '}
                <strong className="text-[#1A1F1C]">{customerEmail}</strong>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStep('bag');
                  onClose();
                }}
                className="w-full min-h-[46px] bg-[#1A1F1C] text-white text-sm font-medium rounded-[2px]"
              >
                Return to Koben showroom
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form id="koben-checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              <button
                type="button"
                onClick={() => setStep('bag')}
                className="text-xs text-[#234B6E] underline mb-2"
              >
                Back to bag items
              </button>

              <div>
                <label htmlFor="checkout-name" className="block text-xs font-medium text-[#1A1F1C] mb-1.5">
                  Full recipient name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Freja Lindholm"
                  className="w-full min-h-[44px] px-3.5 bg-white border border-[#DCE0DA] rounded-[2px] text-sm"
                />
              </div>

              <div>
                <label htmlFor="checkout-email" className="block text-xs font-medium text-[#1A1F1C] mb-1.5">
                  Email for dispatch schedule
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="freja@domain.dk"
                  className="w-full min-h-[44px] px-3.5 bg-white border border-[#DCE0DA] rounded-[2px] text-sm"
                />
              </div>

              <div>
                <label htmlFor="checkout-city" className="block text-xs font-medium text-[#1A1F1C] mb-1.5">
                  Street address, postal code & city
                </label>
                <input
                  id="checkout-city"
                  type="text"
                  required
                  value={deliveryCity}
                  onChange={(e) => setDeliveryCity(e.target.value)}
                  placeholder="Store Kongensgade 72, 1264 København"
                  className="w-full min-h-[44px] px-3.5 bg-white border border-[#DCE0DA] rounded-[2px] text-sm"
                />
              </div>

              <div className="bg-[#EEF0EC] border border-[#DCE0DA] rounded-[2px] p-4 space-y-2 text-xs">
                <p className="font-medium text-[#1A1F1C]">Order summary ({items.length} line items)</p>
                {items.map((item) => (
                  <div key={item.key} className="flex justify-between text-[#525A54]">
                    <span>
                      {item.quantity} × {item.name}
                    </span>
                    <span className="text-[#1A1F1C] font-medium">
                      {formatPrice(item.unitPriceEur * item.quantity, currency)}
                    </span>
                  </div>
                ))}
              </div>
            </form>
          ) : items.length === 0 ? (
            <div className="bg-white border border-[#DCE0DA] rounded-[2px] p-8 text-left space-y-3">
              <h3 className="text-base font-medium text-[#1A1F1C]">Your bag is currently empty</h3>
              <p className="text-sm text-[#525A54]">
                Explore the shoppable architectural rooms or configure a custom Vester Lounge Chair to add pieces here.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-5 bg-[#1A1F1C] text-white text-sm font-medium rounded-[2px]"
              >
                Browse collection
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Free Freight Progress Indicator */}
              <div className="bg-white border border-[#DCE0DA] rounded-[2px] p-3.5 text-xs">
                <div className="flex items-center gap-2 text-[#1A1F1C] mb-2">
                  <Truck className="w-4 h-4 text-[#234B6E] shrink-0" aria-hidden="true" />
                  {remainingForFreeEur === 0 ? (
                    <span className="font-medium text-[#2C5E43]">
                      Complimentary insured furniture freight unlocked
                    </span>
                  ) : (
                    <span>
                      Add <strong>{formatPrice(remainingForFreeEur, currency)}</strong> more for complimentary furniture freight
                    </span>
                  )}
                </div>
                <div className="w-full h-1.5 bg-[#EEF0EC] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#234B6E] transition-all"
                    style={{
                      width: `${Math.min(100, Math.round((subtotalEur / freeFreightThresholdEur) * 100))}%`,
                    }}
                  />
                </div>
              </div>

              {/* Cart Items */}
              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item.key}
                    className="bg-white border border-[#DCE0DA] rounded-[2px] p-3.5 flex gap-3.5"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-24 object-cover bg-[#EEF0EC] rounded-[2px] shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-medium text-[#1A1F1C] leading-snug">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemove(item.key)}
                            aria-label={`Remove ${item.name} from bag`}
                            className="p-1 text-[#525A54] hover:text-[#1A1F1C]"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#525A54] mt-0.5">{item.finishName}</p>
                        {item.customMeta && (
                          <p className="text-[11px] text-[#234B6E] mt-0.5">{item.customMeta}</p>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-[#DCE0DA] rounded-[2px]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-8 h-8 flex items-center justify-center hover:bg-[#EEF0EC]"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-medium">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-8 h-8 flex items-center justify-center hover:bg-[#EEF0EC]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-medium text-[#1A1F1C]">
                          {formatPrice(item.unitPriceEur * item.quantity, currency)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Optional White-Glove Room Assembly */}
              <label className="flex items-start gap-3 p-3.5 bg-white border border-[#DCE0DA] rounded-[2px] cursor-pointer">
                <input
                  type="checkbox"
                  checked={whiteGlove}
                  onChange={(e) => setWhiteGlove(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-[#234B6E]"
                />
                <div className="flex-1 text-xs">
                  <div className="flex justify-between font-medium text-[#1A1F1C]">
                    <span>Two-person room placement & assembly</span>
                    <span>+{formatPrice(110, currency)}</span>
                  </div>
                  <p className="text-[#525A54] mt-0.5">
                    Includes carry-up, torque-checked dry assembly, and cardboard packaging removal.
                  </p>
                </div>
              </label>
            </div>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="p-5 sm:px-7 bg-white border-t border-[#DCE0DA] space-y-3">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-[#525A54]">
                <span>Pieces subtotal</span>
                <span>{formatPrice(subtotalEur, currency)}</span>
              </div>
              <div className="flex justify-between text-[#525A54]">
                <span>Insured freight</span>
                <span>{standardFreightEur === 0 ? 'Complimentary' : formatPrice(standardFreightEur, currency)}</span>
              </div>
              {whiteGlove && (
                <div className="flex justify-between text-[#525A54]">
                  <span>Room assembly service</span>
                  <span>{formatPrice(whiteGloveEur, currency)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-medium text-[#1A1F1C] pt-2 border-t border-[#DCE0DA]">
                <span>Total (incl. VAT)</span>
                <span>{formatPrice(totalEur, currency)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full min-h-[48px] bg-[#234B6E] hover:bg-[#193752] text-white text-sm font-medium rounded-[2px] transition-colors"
              >
                Continue to delivery schedule
              </button>
            ) : (
              <button
                type="submit"
                form="koben-checkout-form"
                className="w-full min-h-[48px] bg-[#234B6E] hover:bg-[#193752] text-white text-sm font-medium rounded-[2px] transition-colors"
              >
                Confirm furniture order
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
