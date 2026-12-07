import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { MenuItem } from '../data/bakersData';

export interface BagLineItem {
  item: MenuItem;
  quantity: number;
}

interface OrderBagDrawerProps {
  open: boolean;
  onClose: () => void;
  items: BagLineItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearBag: () => void;
}

export function OrderBagDrawer({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: OrderBagDrawerProps) {
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [formError, setFormError] = useState('');
  const [orderCode, setOrderCode] = useState<string | null>(null);

  const subtotal = items.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
  const deliveryFee = fulfillment === 'delivery' && subtotal > 0 && subtotal < 500 ? 40 : 0;
  const total = subtotal + deliveryFee;

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    const digits = customerPhone.replace(/\D/g, '');
    if (customerName.trim().length < 2) {
      setFormError('Enter your name to place the order.');
      return;
    }
    if (digits.length < 10) {
      setFormError('Enter a valid 10-digit mobile number.');
      return;
    }
    setFormError('');
    const code = `TBF-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderCode(code);
    onClearBag();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Order bag">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1B254B]/50 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-[#FFFDF7] text-[#1B254B] h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#1B254B]/10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#2B3D73]" aria-hidden="true" />
                <h2 className="font-display text-xl font-extrabold">Your Order Bag</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-[#1B254B]/5 transition-colors cursor-pointer"
                aria-label="Close order bag"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {orderCode ? (
                <div className="rounded-2xl bg-[#FFD372]/35 border border-[#2B3D73]/15 p-6 space-y-3 text-center">
                  <CheckCircle2 className="w-10 h-10 text-[#2B3D73] mx-auto" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-extrabold">
                    Order #{orderCode} Confirmed
                  </h3>
                  <p className="text-sm text-[#1B254B]/80 leading-relaxed">
                    Preparing fresh in our Station Road kitchen. We will confirm timing on{' '}
                    <span className="font-bold tabular-nums">{customerPhone}</span>. Pay on pickup or Cash on Delivery.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setOrderCode(null);
                      onClose();
                    }}
                    className="mt-2 px-5 py-2.5 rounded-xl bg-[#2B3D73] text-[#FFFDF7] text-sm font-semibold cursor-pointer"
                  >
                    Back to Menu
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <p className="font-display text-xl font-bold text-[#1B254B]">
                    Your bag is empty
                  </p>
                  <p className="text-sm text-[#1B254B]/65">
                    Add cakes, North Indian plates, chilled drinks, or candy jars from the menu.
                  </p>
                </div>
              ) : (
                <>
                  {/* Fulfillment Toggle */}
                  <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#1B254B]/5">
                    <button
                      type="button"
                      onClick={() => setFulfillment('pickup')}
                      className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        fulfillment === 'pickup'
                          ? 'bg-[#FFFDF7] text-[#1B254B] shadow-xs'
                          : 'text-[#1B254B]/70'
                      }`}
                    >
                      Station Road Pickup
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment('delivery')}
                      className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        fulfillment === 'delivery'
                          ? 'bg-[#FFFDF7] text-[#1B254B] shadow-xs'
                          : 'text-[#1B254B]/70'
                      }`}
                    >
                      Jhansi Delivery
                    </button>
                  </div>

                  {/* Line Items */}
                  <ul className="divide-y divide-[#1B254B]/10">
                    {items.map(({ item, quantity }) => (
                      <li key={item.id} className="py-4 flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <p className="font-display font-bold text-base leading-snug">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#1B254B]/65 tabular-nums">
                            ₹{item.price} · {item.unit}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <div className="inline-flex items-center rounded-lg border border-[#1B254B]/15 bg-white">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, -1)}
                              className="w-8 h-8 flex items-center justify-center hover:bg-[#1B254B]/5 cursor-pointer"
                              aria-label={`Decrease ${item.name} quantity`}
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs font-bold tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, 1)}
                              className="w-8 h-8 flex items-center justify-center hover:bg-[#1B254B]/5 cursor-pointer"
                              aria-label={`Increase ${item.name} quantity`}
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#1B254B]/50 hover:text-[#D84329] cursor-pointer"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            {/* Checkout Footer */}
            {items.length > 0 && !orderCode && (
              <form
                onSubmit={handleCheckout}
                className="p-6 border-t border-[#1B254B]/10 bg-[#FFF7E6] space-y-4"
                noValidate
              >
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#1B254B]/75">
                    <span>Subtotal</span>
                    <span className="tabular-nums font-semibold">₹{subtotal}</span>
                  </div>
                  {fulfillment === 'delivery' && (
                    <div className="flex justify-between text-[#1B254B]/75">
                      <span>Local Delivery (Free over ₹500)</span>
                      <span className="tabular-nums font-semibold">
                        {deliveryFee === 0 ? 'Free' : `₹${deliveryFee}`}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between font-display text-lg font-extrabold pt-1 border-t border-[#1B254B]/10">
                    <span>Total (Cash / UPI on Counter)</span>
                    <span className="tabular-nums">₹{total}</span>
                  </div>
                </div>

                {formError && (
                  <p className="text-xs font-semibold text-[#D84329]" role="alert">
                    {formError}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your name"
                    className="px-3.5 py-2.5 rounded-xl bg-[#FFFDF7] border border-[#1B254B]/15 text-xs sm:text-sm"
                  />
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="10-digit phone"
                    className="px-3.5 py-2.5 rounded-xl bg-[#FFFDF7] border border-[#1B254B]/15 text-xs sm:text-sm tabular-nums"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#2B3D73] text-[#FFFDF7] text-sm font-bold hover:bg-[#1B254B] transition-colors cursor-pointer"
                >
                  Confirm Order · ₹{total}
                </button>
              </form>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
