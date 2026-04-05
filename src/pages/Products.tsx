import Navbar from '@/components/Navbar';
import CartDrawer from '@/components/CartDrawer';
import ProductGrid from '@/components/ProductGrid';

const Products = () => {
  return (
    <div className="min-h-screen bg-background pt-24 text-foreground">
      <Navbar />
      <CartDrawer />

      <div className="container mx-auto px-4 mt-8 relative z-10">
      </div>

      <ProductGrid />

    </div>
  );
};

export default Products;
