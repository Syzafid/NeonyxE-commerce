import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { ShoppingCart } from 'lucide-react';

const featured = products[0]; // PHANTOM X1

const FeaturedBanner = () => {
  const { addItem } = useCart();

  return (
    <section className="relative z-10 py-20 px-4 overflow-hidden">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative glass-card neon-border-hover overflow-hidden rounded-xl"
        >
          {/* Background glow */}
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

          <div className="grid md:grid-cols-2 gap-0">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative aspect-square md:aspect-auto md:min-h-[420px] overflow-hidden"
            >
              <img
                src={featured.image}
                alt={featured.name}
                loading="lazy"
                width={768}
                height={768}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-card/80 hidden md:block" />
              <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent md:hidden" />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="relative flex flex-col justify-center p-8 md:p-12 space-y-6"
            >
              <span className="font-display text-xs tracking-[0.3em] text-primary animate-pulse-neon">
                ★ FEATURED PRODUCT
              </span>
              <h2 className="font-display text-3xl md:text-5xl font-black tracking-wider">
                {featured.name}
              </h2>
              <p className="text-muted-foreground leading-relaxed max-w-md">
                {featured.description}
              </p>
              <div className="neon-line max-w-[200px]" />
              <span className="font-display text-4xl font-bold neon-text">
                ${featured.price}
              </span>
              <div className="flex flex-wrap gap-3 pt-2">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => addItem(featured)}
                  className="flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-display text-sm tracking-wider font-semibold hover:shadow-[var(--neon-glow-strong)] transition-shadow duration-300"
                >
                  <ShoppingCart size={16} />
                  ADD TO CART
                </motion.button>
                <Link
                  to={`/product/${featured.id}`}
                  className="flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground font-display text-sm tracking-wider hover:border-primary hover:text-primary transition-colors duration-300"
                >
                  VIEW DETAILS
                  <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedBanner;
