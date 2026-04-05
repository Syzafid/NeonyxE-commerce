import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingCart, Plus, Minus, Star, ShieldCheck, Lock, Truck, Store as StoreIcon, ChevronRight } from 'lucide-react';
import { products } from '@/data/products';
import { stores } from '@/data/stores';
import { useCart } from '@/context/CartContext';
import Navbar from '@/components/Navbar';
import CartDrawer from '@/components/CartDrawer';
import ProductCard from '@/components/ProductCard';
import { ProductReviews } from '@/components/ProductReviews';
import { useState } from 'react';
import { formatRupiah } from '@/lib/utils';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const { addItem } = useCart();
  const store = stores.find(s => s.id === product?.storeId);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'specs'>('description');

  const relatedProducts = product ? products.filter(p => p.category === product.category && p.id !== product.id) : [];

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-2xl neon-text mb-4">PRODUK TIDAK DITEMUKAN</h1>
          <Link to="/" className="text-primary hover:underline text-sm">Kembali ke beranda</Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addItem(product);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <CartDrawer />

      <div className="container mx-auto px-4 pt-24 pb-16">
        <Link to="/products" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm mb-8">
          <ArrowLeft size={16} />
          <span>Kembali ke Produk</span>
        </Link>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="aspect-square glass-card neon-border-hover overflow-hidden rounded-xl"
          >
            <img
              src={product.image}
              alt={product.name}
              width={768}
              height={768}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
            />
          </motion.div>

          {/* Right Column - Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col justify-center space-y-6"
          >
            <div>
              {product.badge && (
                <span className="inline-block w-fit px-3 py-1 text-[10px] uppercase font-display font-bold bg-primary text-primary-foreground rounded-sm mb-3">
                  {product.badge}
                </span>
              )}
              <h1 className="font-display text-4xl lg:text-5xl font-black tracking-wider text-foreground">{product.name}</h1>
              
              {/* Reviews / Rating */}
              <div className="flex items-center gap-2 mt-3">
                <div className="flex items-center text-yellow-500">
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} className={product.rating && product.rating < 4.8 ? "opacity-50" : ""} />
                </div>
                <span className="text-sm font-semibold">{product.rating}</span>
                <span className="text-sm text-muted-foreground">({product.reviews} ulasan)</span>
              </div>
            </div>

            <div className="flex items-center gap-6 py-2">
              <span className="font-display text-4xl font-bold neon-text">{formatRupiah(product.price)}</span>
            </div>

            {/* Tabs for Description & Specs */}
            <div className="mt-4">
              <div className="flex border-b border-border gap-6">
                <button 
                  className={`pb-2 font-display text-sm tracking-wider uppercase transition-colors relative ${activeTab === 'description' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                  onClick={() => setActiveTab('description')}
                >
                  Deskripsi
                  {activeTab === 'description' && (
                    <motion.div layoutId="activeTabIndicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary shadow-[var(--neon-glow)]" />
                  )}
                </button>
                <button 
                  className={`pb-2 font-display text-sm tracking-wider uppercase transition-colors relative ${activeTab === 'specs' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                  onClick={() => setActiveTab('specs')}
                >
                  Spesifikasi
                  {activeTab === 'specs' && (
                    <motion.div layoutId="activeTabIndicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary shadow-[var(--neon-glow)]" />
                  )}
                </button>
              </div>

              <div className="py-4 min-h-[140px]">
                {activeTab === 'description' && (
                  <motion.p 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="text-muted-foreground leading-relaxed text-sm"
                  >
                    {product.description}
                  </motion.p>
                )}
                {activeTab === 'specs' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
                    {product.specs ? (
                      Object.entries(product.specs).map(([key, value]) => (
                        <div key={key} className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
                          <span className="text-muted-foreground text-sm">{key}</span>
                          <span className="text-foreground text-sm font-medium">{value}</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-muted-foreground text-sm">Data spesifikasi tidak tersedia.</p>
                    )}
                  </motion.div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-border">
              <div className="flex items-center justify-between w-full sm:w-32 bg-secondary rounded-lg p-1 border border-border">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="p-3 hover:text-primary transition-colors"><Minus size={16} /></button>
                <span className="font-display text-lg w-8 text-center">{qty}</span>
                <button onClick={() => setQty(q => q + 1)} className="p-3 hover:text-primary transition-colors"><Plus size={16} /></button>
              </div>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-3 py-4 rounded-lg bg-primary text-primary-foreground font-display text-sm tracking-wider font-semibold hover:shadow-[var(--neon-glow-strong)] transition-shadow duration-300"
              >
                <ShoppingCart size={18} />
                TAMBAH KE KERANJANG
              </motion.button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-2 mt-6 pt-6 border-t border-border/50">
              <div className="flex flex-col items-center justify-center gap-2 text-center p-3 rounded-lg bg-secondary/30">
                <ShieldCheck size={20} className="text-primary" />
                <span className="text-[10px] uppercase font-display tracking-wider text-muted-foreground">Garansi 1 Tahun</span>
              </div>
              <div className="flex flex-col items-center justify-center gap-2 text-center p-3 rounded-lg bg-secondary/30">
                <Lock size={20} className="text-primary" />
                <span className="text-[10px] uppercase font-display tracking-wider text-muted-foreground">Pembayaran Aman</span>
              </div>
              <div className="flex flex-col items-center justify-center gap-2 text-center p-3 rounded-lg bg-secondary/30">
                <Truck size={20} className="text-primary" />
                <span className="text-[10px] uppercase font-display tracking-wider text-muted-foreground">Pengiriman Cepat</span>
              </div>
            </div>

            {/* Store Banner */}
            {store && (
              <Link to={`/store/${store.id}`} className="mt-6 p-4 rounded-xl border border-border bg-secondary/20 hover:bg-secondary/40 transition-colors flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center font-display font-bold text-xl border border-primary/30">
                    {store.avatar}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm tracking-wider uppercase flex items-center gap-2">
                      <StoreIcon size={14} className="text-primary" />
                      {store.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">{store.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs font-display font-semibold tracking-wider text-primary group-hover:translate-x-1 transition-transform">
                  KUNJUNGI TOKO
                  <ChevronRight size={14} />
                </div>
              </Link>
            )}

          </motion.div>
        </div>

        {/* Product Reviews */}
        <ProductReviews overallRating={product.rating} totalReviews={product.reviews} />

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h2 className="font-semibold text-2xl mb-8">Anda Mungkin Juga Suka</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
