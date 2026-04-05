import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';

const FeaturedProducts = () => {
  // Select products that have a badge (e.g., HOT, NEW, SALE)
  const featuredProducts = products.filter(p => p.badge).slice(0, 3); // Take top 3 for a nice grid

  return (
    <section id="featured-products" className="py-20 px-4 relative z-10">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl font-bold tracking-wider neon-text">PERANGKAT UNGGULAN</h2>
          <p className="mt-4 text-muted-foreground text-sm max-w-lg mx-auto">
            Rasakan inovasi terbaik kami, dipilih secara khusus untuk perlengkapan futuristik Anda.
          </p>
          <div className="neon-line max-w-xs mx-auto mt-6" />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link
            to="/products"
            className="inline-block px-8 py-3 font-display text-sm tracking-widest font-bold bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-md shadow-[0_0_15px_rgba(var(--primary),0.3)] hover:shadow-[var(--neon-glow-strong)] transition-all duration-300"
          >
            LIHAT SEMUA PRODUK
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
