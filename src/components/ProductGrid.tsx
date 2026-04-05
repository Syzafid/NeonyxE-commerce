import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { products, categories, Product } from '@/data/products';
import { stores } from '@/data/stores';
import ProductCard from '@/components/ProductCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

const ProductGrid = () => {
  const [activeCategory, setActiveCategory] = useState<string>("Semua");
  const [activeStore, setActiveStore] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredAndSorted = useMemo(() => {
    let result = products.filter(p => {
      const matchesCategory = activeCategory === "Semua" || p.category === activeCategory;
      const matchesStore = activeStore === "Semua" || p.storeId === activeStore;
      const matchesSearch = searchQuery === "" ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesStore && matchesSearch;
    });

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      default:
        // featured (original order)
        break;
    }

    return result;
  }, [activeCategory, activeStore, searchQuery, sortBy]);

  return (
    <section id="products" className="py-20 px-4 relative z-10">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl font-bold tracking-tight mb-4">Jelajahi Koleksi Kami</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Temukan perangkat teknologi terbaru dari vendor ternama di pasar terverifikasi kami.</p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full lg:w-64 flex-shrink-0"
          >
            <div className="glass-card p-6 sticky top-24">
              <div className="flex items-center gap-2 font-bold text-lg mb-6 pb-4 border-b border-border/50">
                <SlidersHorizontal size={18} />
                Filter
              </div>

              {/* Categories */}
              <div className="mb-8">
                <h3 className="font-semibold text-sm mb-4 uppercase tracking-wider text-muted-foreground">Kategori</h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-all ${
                        activeCategory === cat
                          ? 'bg-primary text-primary-foreground font-medium'
                          : 'text-foreground hover:bg-secondary/50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stores */}
              <div>
                <h3 className="font-semibold text-sm mb-4 uppercase tracking-wider text-muted-foreground">Vendors</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setActiveStore("Semua")}
                    className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-all ${
                      activeStore === "Semua"
                        ? 'bg-primary/10 text-primary font-medium'
                        : 'text-foreground hover:bg-secondary/50'
                    }`}
                  >
                    Semua Vendor
                  </button>
                  {stores.map((store) => (
                    <button
                      key={store.id}
                      onClick={() => setActiveStore(store.id)}
                      className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-all ${
                        activeStore === store.id
                          ? 'bg-primary/10 text-primary font-medium'
                          : 'text-foreground hover:bg-secondary/50'
                      }`}
                    >
                      {store.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Main Content Area */}
          <div className="flex-1">
            {/* Top Bar: Search & Sort */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-between items-start sm:items-center glass-card p-4">
              <div className="relative w-full sm:max-w-xs">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Cari produk..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-background/50 border border-border/50 rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-all duration-300"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <ArrowUpDown size={16} className="text-muted-foreground" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="bg-transparent text-sm text-foreground border-none focus:ring-0 outline-none cursor-pointer p-2"
                >
                  <option value="featured">Unggulan</option>
                  <option value="price-asc">Harga: Rendah ke Tinggi</option>
                  <option value="price-desc">Harga: Tinggi ke Rendah</option>
                  <option value="rating">Terpopuler</option>
                </select>
              </div>
            </div>

            {/* Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory + activeStore + searchQuery + sortBy}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6"
              >
                {filteredAndSorted.length > 0 ? (
                  filteredAndSorted.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))
                ) : (
                  <div className="col-span-full text-center py-20 glass-card">
                    <p className="text-muted-foreground text-lg mb-2">Tidak ada produk yang sesuai dengan kriteria Anda.</p>
                    <button 
                      onClick={() => { setActiveCategory("Semua"); setActiveStore("Semua"); setSearchQuery(""); }}
                      className="text-primary hover:underline"
                    >
                      Hapus semua filter
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
