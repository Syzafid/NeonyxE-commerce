import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { Link } from 'react-router-dom';
import { formatRupiah } from '@/lib/utils';

const WishlistDrawer = () => {
  const { wishlistItems, isWishlistOpen, setWishlistOpen, removeFromWishlist } = useWishlist();
  const { addItem } = useCart();

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setWishlistOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[400px] glass-card rounded-none z-[101] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-border/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart size={20} className="text-red-500 fill-red-500" />
                <h2 className="font-display font-bold text-lg tracking-wider">WISHLIST</h2>
                <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">
                  {wishlistItems.length}
                </span>
              </div>
              <button 
                onClick={() => setWishlistOpen(false)}
                className="p-2 hover:bg-secondary rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
              {wishlistItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-muted-foreground">
                    <Heart size={32} />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Your wishlist is empty</p>
                    <p className="text-sm text-muted-foreground mt-1">Save items you love to find them later.</p>
                  </div>
                  <button 
                    onClick={() => setWishlistOpen(false)}
                    className="mt-4 px-6 py-2 bg-primary text-primary-foreground rounded-full text-sm font-bold"
                  >
                    START BROWSING
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {wishlistItems.map((item) => (
                    <div key={item.id} className="flex gap-4 group">
                      <div className="w-20 h-20 bg-secondary/50 rounded-lg overflow-hidden flex-shrink-0 border border-border/50">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-sm truncate">{item.name}</h3>
                        <p className="text-primary font-bold text-sm mt-1">{formatRupiah(item.price)}</p>
                        <div className="flex items-center gap-3 mt-3">
                          <button 
                            onClick={() => {
                              addItem(item);
                              removeFromWishlist(item.id);
                            }}
                            className="text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5 text-primary hover:underline transition-all"
                          >
                            <ShoppingCart size={12} />
                            Move to Cart
                          </button>
                          <button 
                            onClick={() => removeFromWishlist(item.id)}
                            className="text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5 text-muted-foreground hover:text-red-500 transition-all"
                          >
                            <Trash2 size={12} />
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {wishlistItems.length > 0 && (
              <div className="p-6 border-t border-border/50 space-y-4">
                <p className="text-center text-xs text-muted-foreground italic">
                  Move your favorite items to the cart to checkout via WhatsApp.
                </p>
                <Link 
                  to="/products" 
                  onClick={() => setWishlistOpen(false)}
                  className="block w-full py-4 bg-secondary text-foreground text-center rounded-lg font-bold text-sm tracking-widest uppercase hover:bg-secondary/80 transition-colors"
                >
                  Continue Browsing
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default WishlistDrawer;
