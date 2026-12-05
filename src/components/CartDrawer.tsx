import React, { useEffect, useState } from 'react';
import {
  X,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  MessageCircle,
  UtensilsCrossed,
} from 'lucide-react';
import { CartItem } from '../types/beverage';
import { CAFE_META } from '../data/beverages';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  initialTable: string | null;
  onClose: () => void;
  onUpdateQty: (cartId: string, delta: number) => void;
  onToggleDrinkSize: (cartId: string) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
}

type OrderMode = 'Dine-In' | 'Pickup' | 'Delivery';

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  initialTable,
  onClose,
  onUpdateQty,
  onToggleDrinkSize,
  onRemoveItem,
  onClearCart,
}) => {
  const [orderMode, setOrderMode] = useState<OrderMode>(
    initialTable ? 'Dine-In' : 'Pickup'
  );
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [tableNo, setTableNo] = useState(initialTable ?? '');
  const [address, setAddress] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (initialTable) {
      setOrderMode('Dine-In');
      setTableNo(initialTable);
    }
  }, [initialTable]);

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const handleWhatsAppOrder = () => {
    if (!customerName.trim()) {
      setErrorMsg('Please enter your name so the café knows whose order it is.');
      return;
    }
    if (orderMode === 'Delivery' && !address.trim()) {
      setErrorMsg('Please enter your Pratap Nagar / Jaipur delivery address.');
      return;
    }
    setErrorMsg('');

    const lines = items.map((item) => {
      const isFood = item.beverage.category === 'FOOD_ITEM';
      const sizeLabel = isFood ? '' : ` (${item.customization.size})`;
      return `• ${item.quantity}x ${item.beverage.name}${sizeLabel} — ₹${item.unitPrice * item.quantity}`;
    });

    const locationLine =
      orderMode === 'Dine-In'
        ? `Table No.: ${tableNo.trim() || 'Counter / Any Free Table'}`
        : orderMode === 'Delivery'
          ? `Delivery Address: ${address.trim()}`
          : 'Self-Pickup from Pratap Nagar Counter (~12 mins)';

    const phoneLine = customerPhone.trim()
      ? `\nPhone: ${customerPhone.trim()}`
      : '';

    const text = encodeURIComponent(
      `Hi Cheesy Crazy Cafe (Pratap Nagar, Jaipur)! New ${orderMode} Order:\n\nName: ${customerName.trim()}${phoneLine}\n${locationLine}\n\nItems:\n${lines.join('\n')}\n\nTotal Payable: ₹${subtotal}`
    );

    window.open(
      `https://wa.me/${CAFE_META.whatsappNumber}?text=${text}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/65 backdrop-blur-sm"
      />

      <aside className="relative z-10 w-full max-w-md bg-[#121419] text-white h-full flex flex-col border-l border-white/15 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-amber-300" />
            <div>
              <h2 className="font-condensed tracking-[0.18em] text-2xl leading-none">
                YOUR ORDER BAG
              </h2>
              <p className="text-[10px] tracking-[0.15em] uppercase text-zinc-400 mt-1">
                {CAFE_META.brandName} · Pratap Nagar
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 hover:text-white px-2 py-1 cursor-pointer"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close bag"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-12 text-zinc-400">
              <ShoppingBag className="w-10 h-10 opacity-40" />
              <p className="text-sm">Your bag is empty.</p>
              <p className="text-xs text-zinc-500 max-w-xs">
                Add a signature shake, cold coffee, cheesy pizza, burger, or
                momos to send your direct order on WhatsApp.
              </p>
            </div>
          ) : (
            <>
              {/* Item List */}
              <div className="space-y-3">
                {items.map((item) => {
                  const isFood = item.beverage.category === 'FOOD_ITEM';
                  const isLarge = item.customization.size === 'Large';

                  return (
                    <div
                      key={item.cartId}
                      className="rounded-2xl bg-white/[0.05] border border-white/10 p-3.5 flex gap-3.5 items-center"
                    >
                      <div
                        className="w-16 h-20 rounded-xl flex items-center justify-center shrink-0 overflow-hidden"
                        style={{ background: item.beverage.cardGradient }}
                      >
                        {item.beverage.image ? (
                          <img
                            src={item.beverage.image}
                            alt={item.beverage.name}
                            className={
                              isFood
                                ? 'w-full h-full object-cover'
                                : 'h-18 w-auto object-contain'
                            }
                          />
                        ) : (
                          <UtensilsCrossed className="w-6 h-6 text-amber-200" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif-title text-base text-white truncate">
                            {item.beverage.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartId)}
                            aria-label="Remove item"
                            className="text-zinc-500 hover:text-red-400 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {!isFood ? (
                          <div className="flex items-center gap-1.5 mt-1.5">
                            <button
                              type="button"
                              onClick={() => isLarge && onToggleDrinkSize(item.cartId)}
                              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border cursor-pointer ${
                                !isLarge
                                  ? 'bg-white text-black border-white'
                                  : 'bg-white/5 text-zinc-400 border-white/15'
                              }`}
                            >
                              Regular
                            </button>
                            <button
                              type="button"
                              onClick={() => !isLarge && onToggleDrinkSize(item.cartId)}
                              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border cursor-pointer ${
                                isLarge
                                  ? 'bg-amber-300 text-black border-amber-300'
                                  : 'bg-white/5 text-zinc-300 border-white/15 hover:bg-white/10'
                              }`}
                            >
                              Large (+₹40)
                            </button>
                          </div>
                        ) : (
                          <p className="text-[11px] text-zinc-400 mt-0.5 truncate">
                            {item.beverage.tagline}
                          </p>
                        )}

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center rounded-full bg-white/10 border border-white/15">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.cartId, -1)}
                              className="p-1.5 hover:bg-white/10 rounded-l-full cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 text-xs font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.cartId, 1)}
                              className="p-1.5 hover:bg-white/10 rounded-r-full cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-sm font-bold">
                            ₹{item.unitPrice * item.quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Order Mode & Customer Details */}
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-3">
                <span className="block text-[10px] font-bold tracking-[0.18em] uppercase text-amber-300">
                  Order Details
                </span>

                <div className="grid grid-cols-3 gap-1.5">
                  {(['Dine-In', 'Pickup', 'Delivery'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setOrderMode(mode)}
                      className={`py-2 rounded-xl text-[11px] font-semibold border transition-all cursor-pointer ${
                        orderMode === mode
                          ? 'bg-amber-300 text-black border-amber-300'
                          : 'bg-white/5 text-zinc-300 border-white/15 hover:bg-white/10'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your Name *"
                    className="rounded-xl bg-black/45 border border-white/15 px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-300"
                  />
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Phone (Optional)"
                    className="rounded-xl bg-black/45 border border-white/15 px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-300"
                  />
                </div>

                {orderMode === 'Dine-In' && (
                  <input
                    type="text"
                    value={tableNo}
                    onChange={(e) => setTableNo(e.target.value)}
                    placeholder="Table Number (e.g., Table 4)"
                    className="w-full rounded-xl bg-black/45 border border-white/15 px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-300"
                  />
                )}

                {orderMode === 'Delivery' && (
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Pratap Nagar / Jaipur Delivery Address *"
                    className="w-full rounded-xl bg-black/45 border border-white/15 px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-300"
                  />
                )}

                {errorMsg && (
                  <p className="text-[11px] text-amber-300 font-medium">
                    {errorMsg}
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-white/10 space-y-3 bg-black/35">
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-400">
                Total ({orderMode} · Zero App Fees)
              </span>
              <span className="text-xl font-extrabold">₹{subtotal}</span>
            </div>
            <button
              type="button"
              onClick={handleWhatsAppOrder}
              className="shimmer-cta w-full py-3.5 rounded-2xl bg-emerald-400 text-black hover:bg-emerald-300 font-bold text-xs tracking-[0.16em] uppercase transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Send Order on WhatsApp — ₹{subtotal}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
