import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { X, Plus, Minus, Trash2, MessageCircle } from 'lucide-react';
import { formatRupiah } from '@/lib/utils';

const CartDrawer = () => {
  const { items, isOpen, setCartOpen, removeItem, updateQuantity, totalPrice, clearCart } = useCart();

  const handleWhatsAppCheckout = () => {
    if (items.length === 0) return;

    const orderLines = items.map(
      (item) => `• ${item.product.name} x${item.quantity} — ${formatRupiah(item.product.price * item.quantity)}`
    );
    const message = `🛒 *Pesanan Baru dari NEONYX*\n\n${orderLines.join('\n')}\n\n💰 *Total: ${formatRupiah(totalPrice)}*\n\nMohon konfirmasi pesanan saya!`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/6285767973635?text=${encoded}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-background/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md glass-card border-l border-border rounded-none flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 className="font-display text-lg tracking-wider">KERANJANG ANDA</h2>
              <button onClick={() => setCartOpen(false)} className="p-2 text-muted-foreground hover:text-foreground transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                  <p className="font-display text-sm tracking-wider">KERANJANG KOSONG</p>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    key={item.product.id}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex gap-4 p-3 rounded-lg bg-secondary/30 border border-border"
                  >
                    <div className="w-16 h-16 rounded bg-secondary/50 flex items-center justify-center flex-shrink-0">
                      <span className="font-display text-primary text-[10px] tracking-wider">{item.product.category.toUpperCase()}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-display text-xs font-semibold tracking-wider truncate">{item.product.name}</h4>
                      <p className="text-primary font-display text-sm mt-1">{formatRupiah(item.product.price * item.quantity)}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="p-1 rounded bg-secondary hover:bg-border transition-colors">
                          <Minus size={12} />
                        </button>
                        <span className="text-xs font-medium w-6 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="p-1 rounded bg-secondary hover:bg-border transition-colors">
                          <Plus size={12} />
                        </button>
                        <button onClick={() => removeItem(item.product.id)} className="p-1 rounded hover:text-destructive transition-colors ml-auto">
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-4 border-t border-border space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Total</span>
                  <span className="font-display text-xl font-bold text-primary">{formatRupiah(totalPrice)}</span>
                </div>
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={handleWhatsAppCheckout}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-primary text-primary-foreground font-display text-sm tracking-wider font-semibold hover:shadow-[var(--neon-glow-strong)] transition-shadow duration-300"
                >
                  <MessageCircle size={18} />
                  PESAN VIA WHATSAPP
                </motion.button>
                <button
                  onClick={clearCart}
                  className="w-full py-2 text-xs text-muted-foreground hover:text-destructive transition-colors"
                >
                  Hapus Semua
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
