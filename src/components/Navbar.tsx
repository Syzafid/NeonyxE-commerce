import { motion } from 'framer-motion';
import { ShoppingCart, Menu, X, Search, Heart, User } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const { totalItems, toggleCart } = useCart();
  const { wishlistItems, setWishlistOpen } = useWishlist();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setMenuOpen(false);
    }
  };

  const openAuth = () => {
    window.dispatchEvent(new CustomEvent('open-auth-modal'));
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/50 rounded-none"
    >
      <div className="container mx-auto h-16 px-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative w-10 h-10 overflow-hidden rounded-lg">
              <img 
                src="/logo-neonyx-screen.png" 
                alt="Neonyx Logo" 
                className="w-full h-full object-cover mix-blend-screen scale-150 filter drop-shadow-[0_0_8px_rgba(34,211,238,0.5)] group-hover:scale-[1.65] transition-transform duration-300"
              />
            </div>
            <span className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors tracking-widest hidden sm:block">
              NEONYX
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            <Link to="/" className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors tracking-widest uppercase">
              BERANDA
            </Link>
            <Link to="/products" className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors tracking-widest uppercase">
              PRODUK
            </Link>
            <Link to="/about" className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors tracking-widest uppercase">
              TENTANG KAMI
            </Link>
          </div>
        </div>

        {/* Global Search Bar */}
        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md relative group">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Cari perangkat premium..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-secondary/50 border border-border/50 rounded-full py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-primary/30 focus:bg-white/50 transition-all font-medium"
          />
        </form>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="h-4 w-px bg-border/50 hidden sm:block mx-1" />
          {/* Auth Trigger */}
          <button
            onClick={openAuth}
            className="hidden sm:flex items-center gap-2 px-3 py-2 text-xs font-bold text-muted-foreground hover:text-primary transition-colors tracking-widest uppercase"
          >
            <User size={18} />
            <span className="hidden xl:inline">Masuk</span>
          </button>

          <div className="h-4 w-px bg-border/50 hidden sm:block mx-1" />

          {/* Wishlist Button */}
          <button
            onClick={() => setWishlistOpen(true)}
            className="relative p-2 text-foreground hover:text-primary transition-colors"
          >
            <Heart size={20} />
            {wishlistItems.length > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-bold">
                {wishlistItems.length}
              </span>
            )}
          </button>

          {/* Cart Button */}
          <button
            onClick={toggleCart}
            className="relative p-2 text-foreground hover:text-primary transition-colors shrink-0"
          >
            <ShoppingCart size={20} />
            {totalItems > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-0 right-0 w-4 h-4 rounded-full bg-primary text-primary-foreground text-[10px] flex items-center justify-center font-bold"
              >
                {totalItems}
              </motion.span>
            )}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 text-foreground"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t border-border/50 glass-card"
        >
          <div className="flex flex-col gap-4 p-4">
            <Link to="/" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors" onClick={() => setMenuOpen(false)}>BERANDA</Link>
            <Link to="/products" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors" onClick={() => setMenuOpen(false)}>PRODUK</Link>
            <Link to="/about" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors" onClick={() => setMenuOpen(false)}>TENTANG KAMI</Link>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
