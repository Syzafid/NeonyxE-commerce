import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Star, Calendar, ArrowLeft } from 'lucide-react';
import { stores } from '@/data/stores';
import { products } from '@/data/products';
import Navbar from '@/components/Navbar';
import CartDrawer from '@/components/CartDrawer';
import ProductCard from '@/components/ProductCard';

const StoreProfile = () => {
  const { id } = useParams();
  const store = stores.find(s => s.id === id);
  const storeProducts = products.filter(p => p.storeId === id);

  if (!store) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <h1 className="font-display text-2xl neon-text mb-4">STORE NOT FOUND</h1>
        <Link to="/products" className="text-primary hover:underline text-sm">Explore other products</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <CartDrawer />

      {/* Store Banner Hero */}
      <div className="pt-24 pb-8 border-b border-border/50 bg-secondary/10">
        <div className="container mx-auto px-4">
          <Link to="/products" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm mb-6">
            <ArrowLeft size={16} />
            <span>Back</span>
          </Link>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-primary/20 text-primary flex items-center justify-center font-display font-black text-4xl border-2 border-primary/40 shadow-[var(--neon-glow)]"
            >
              {store.avatar}
            </motion.div>
            
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="flex-1 space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h1 className="font-display text-3xl md:text-5xl font-black tracking-wider text-foreground">{store.name}</h1>
                <div className="flex items-center gap-4 text-sm font-display tracking-wider">
                  <div className="flex items-center gap-1.5 text-yellow-500 bg-secondary rounded-lg px-3 py-1.5 border border-border">
                    <Star fill="currentColor" size={14} />
                    <span className="font-bold">{store.rating}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground bg-secondary/50 rounded-lg px-3 py-1.5 border border-border/50">
                    <Calendar size={14} />
                    <span>Joined {store.joinDate}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <MapPin size={16} className="text-primary" />
                <span>{store.location}</span>
              </div>
              
              <p className="text-muted-foreground max-w-2xl text-sm leading-relaxed">
                {store.description}
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Store Products */}
      <div className="container mx-auto px-4 py-12">
        <h2 className="font-display text-2xl font-bold tracking-wider mb-8 flex items-center gap-3">
          STORE PRODUCTS
          <span className="text-sm font-normal text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full border border-border">
            {storeProducts.length} Items
          </span>
        </h2>

        {storeProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {storeProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-muted-foreground">
            <p className="font-display tracking-wider">NO PRODUCTS AVAILABLE</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StoreProfile;
