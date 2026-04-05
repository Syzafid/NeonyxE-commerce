import { motion } from 'framer-motion';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { ShoppingCart, Store as StoreIcon, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { stores } from '@/data/stores';
import { formatRupiah } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  index: number;
}

const ProductCard = ({ product, index }: ProductCardProps) => {
  const { addItem } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const store = stores.find(s => s.id === product.storeId);
  const isFavorite = isInWishlist(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      viewport={{ once: true }}
      className="group glass-card neon-border-hover overflow-hidden"
    >
      <Link to={`/product/${product.id}`}>
        <div className="relative aspect-square bg-secondary/20 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            width={768}
            height={768}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {product.badge && (
            <span className="absolute top-3 left-3 px-2 py-1 text-xs font-display font-bold bg-primary text-primary-foreground rounded-sm">
              {product.badge}
            </span>
          )}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product);
            }}
            className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all duration-300 ${
              isFavorite 
                ? 'bg-red-500 text-white shadow-lg' 
                : 'bg-white/10 text-foreground hover:bg-white/20'
            }`}
          >
            <Heart size={16} fill={isFavorite ? "currentColor" : "none"} className={isFavorite ? "scale-110" : ""} />
          </button>
        </div>
      </Link>

      <div className="p-4 space-y-3">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-display text-sm font-semibold tracking-wider text-foreground group-hover:text-primary transition-colors duration-200">
            {product.name}
          </h3>
        </Link>
        {store && (
          <Link to={`/store/${store.id}`} className="flex items-center gap-1.5 text-[10px] text-muted-foreground hover:text-primary transition-colors mt-2 uppercase tracking-widest font-display">
            <StoreIcon size={12} />
            <span>{store.name}</span>
          </Link>
        )}
        <p className="text-xs text-muted-foreground line-clamp-2 mt-2">{product.description}</p>
        <div className="flex items-center justify-between pt-2">
          <span className="font-display text-lg font-bold text-primary">{formatRupiah(product.price)}</span>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => addItem(product)}
            className="p-2 rounded-md bg-primary text-primary-foreground hover:shadow-[var(--neon-glow)] transition-shadow duration-300"
          >
            <ShoppingCart size={16} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
