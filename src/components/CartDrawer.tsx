import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const { lines, isOpen, setOpen, setQty, remove, total, clear } = useCart();
  const [ordered, setOrdered] = useState(false);

  const checkout = () => {
    setOrdered(true);
    window.setTimeout(() => {
      clear();
      setOrdered(false);
      setOpen(false);
    }, 2400);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[120] bg-espresso-2/60 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 34 }}
            className="fixed right-0 top-0 z-[121] flex h-full w-full max-w-md flex-col bg-cream shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-espresso/10 px-6 py-5">
              <h3 className="flex items-center gap-2 font-display text-2xl">
                <ShoppingBag size={22} className="text-caramel" /> Your Order
              </h3>
              <button
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full bg-espresso/5 transition hover:bg-espresso hover:text-cream"
                aria-label="Close cart"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            {ordered ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
                >
                  <CheckCircle2 size={72} className="text-sage" />
                </motion.div>
                <h4 className="font-display text-3xl">Order confirmed!</h4>
                <p className="text-sm text-espresso/60">
                  Your drinks are being crafted. We'll call your name at the counter in about 8 minutes.
                </p>
              </motion.div>
            ) : lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <div className="grid h-20 w-20 place-items-center rounded-full bg-cream-2">
                  <ShoppingBag size={30} className="text-caramel" />
                </div>
                <h4 className="font-display text-2xl">Your cup is empty</h4>
                <p className="text-sm text-espresso/60">Add something delicious from the menu to get started.</p>
                <button
                  onClick={() => setOpen(false)}
                  className="mt-2 rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-cream transition hover:bg-caramel"
                >
                  Browse the Menu
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-4">
                  <AnimatePresence initial={false}>
                    {lines.map(({ item, qty }) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 60 }}
                        className="flex gap-4 border-b border-espresso/8 py-4"
                      >
                        <img src={item.img} alt={item.name} className="img-warm h-20 w-20 shrink-0 rounded-2xl object-cover" />
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <h5 className="font-display text-lg leading-tight">{item.name}</h5>
                            <button onClick={() => remove(item.id)} className="text-espresso/40 transition hover:text-clay" aria-label="Remove item">
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <p className="text-sm text-caramel font-semibold">${item.price.toFixed(2)}</p>
                          <div className="mt-auto flex items-center gap-3 pt-2">
                            <div className="flex items-center rounded-full border border-espresso/15">
                              <button onClick={() => setQty(item.id, qty - 1)} className="grid h-8 w-8 place-items-center transition hover:text-caramel" aria-label="Decrease">
                                <Minus size={14} />
                              </button>
                              <span className="w-6 text-center text-sm font-bold">{qty}</span>
                              <button onClick={() => setQty(item.id, qty + 1)} className="grid h-8 w-8 place-items-center transition hover:text-caramel" aria-label="Increase">
                                <Plus size={14} />
                              </button>
                            </div>
                            <span className="ml-auto font-display text-lg">${(item.price * qty).toFixed(2)}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Footer */}
                <div className="border-t border-espresso/10 px-6 py-5">
                  <div className="mb-1 flex justify-between text-sm text-espresso/60">
                    <span>Subtotal</span><span>${total.toFixed(2)}</span>
                  </div>
                  <div className="mb-4 flex justify-between text-sm text-espresso/60">
                    <span>Service</span><span>Free</span>
                  </div>
                  <div className="mb-4 flex justify-between font-display text-2xl">
                    <span>Total</span><span>${total.toFixed(2)}</span>
                  </div>
                  <button
                    onClick={checkout}
                    className="group flex w-full items-center justify-center gap-2 rounded-full bg-espresso py-4 font-semibold text-cream transition-all hover:bg-caramel"
                  >
                    Place Order
                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
