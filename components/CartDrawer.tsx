"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, Plus, Minus, Trash2, MessageCircle, ShoppingBag } from "lucide-react";
import { useCart } from "./CartContext";

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQty, removeItem, totalPrice, clearCart } =
    useCart();

  const handleWhatsAppCheckout = () => {
    if (items.length === 0) return;
    const lines = items.map(
      (item, idx) =>
        `${idx + 1}. *${item.name}*${item.variant ? ` (${item.variant})` : ""} — ${item.quantity} × ₹${item.price}/${item.unit} = ₹${(
          item.price * item.quantity
        ).toLocaleString("en-IN")}`
    );
    const message = encodeURIComponent(
      `Hello Vishal Marble, I would like to request a quote for my cart:\n\n` +
        lines.join("\n") +
        `\n\n*Estimated Total: ₹${totalPrice.toLocaleString("en-IN")}*\n\nPlease confirm availability and final showroom price.`
    );
    window.open(`https://wa.me/918409949407?text=${message}`, "_blank");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/50 z-50"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="bg-[#223631] text-white px-6 py-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5" />
                <h2 className="font-serif text-xl font-bold">Your Quote Cart</h2>
              </div>
              <button
                onClick={closeCart}
                className="p-1.5 rounded-md hover:bg-white/10 transition-colors"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="text-center py-20 text-[#1C1C1C]/60">
                  <ShoppingBag className="w-10 h-10 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">Your cart is empty.</p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={`${item.id}-${item.variant ?? ""}`}
                    className="border border-[#E5E2DC] rounded-xl p-4 flex flex-col gap-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-sm text-[#223631]">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#1C1C1C]/65 mt-0.5">
                          {item.category}
                          {item.variant ? ` • Size: ${item.variant}` : ""}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.id, item.variant)}
                        className="text-[#1C1C1C]/40 hover:text-[#8C0A09]"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#E5E2DC] rounded-md">
                        <button
                          onClick={() =>
                            updateQty(item.id, item.quantity - 1, item.variant)
                          }
                          className="p-1.5 hover:bg-[#F9F8F6]"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQty(item.id, item.quantity + 1, item.variant)
                          }
                          className="p-1.5 hover:bg-[#F9F8F6]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-[#223631]">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[#E5E2DC] p-6 bg-[#F9F8F6] space-y-4">
                <div className="flex items-center justify-between text-base">
                  <span className="font-medium text-[#1C1C1C]/80">
                    Estimated Total
                  </span>
                  <span className="font-serif text-2xl font-bold text-[#223631]">
                    ₹{totalPrice.toLocaleString("en-IN")}
                  </span>
                </div>
                <button
                  onClick={handleWhatsAppCheckout}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#8C0A09] hover:bg-[#700807] text-white font-semibold py-3.5 rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send Order via WhatsApp
                </button>
                <button
                  onClick={clearCart}
                  className="w-full text-xs text-[#1C1C1C]/60 hover:text-[#8C0A09] transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}