import { motion } from 'framer-motion';
import { ShieldCheck, Truck, Users, Award } from 'lucide-react';
import Navbar from '@/components/Navbar';

const About = () => {
  return (
    <div className="min-h-screen bg-transparent pt-24 pb-16">
      <Navbar />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-16">
            <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-6">
              Elevating the <span className="text-primary">E-Commerce</span> Experience
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              NEONYX Market isn't just another online store. We are a premier destination for high-end technology, curating the finest equipment from globally recognized vendors.
            </p>
          </div>
          
          <div className="glass-card p-8 md:p-12 mb-16">
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Founded in 2026, NEONYX set out to solve a core problem in the modern tech market: the clutter. Finding genuine, high-performance gear amidst oceans of counterfeit and low-quality products has become increasingly difficult.
              </p>
              <p>
                We built this platform to provide a sanctuary for tech enthusiasts, gamers, and professionals alike. Every vendor on NEONYX passes a rigorous verification process, and every product category is strictly moderated. We don't just sell technology; we guarantee quality.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Value 1 */}
            <div className="glass-card p-8 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold">100% Verified Vendors</h3>
              <p className="text-sm text-muted-foreground">Every seller on our platform passes strict quality control and business verification to ensure your purchases are authentic.</p>
            </div>
            {/* Value 2 */}
            <div className="glass-card p-8 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                <Truck size={24} />
              </div>
              <h3 className="text-xl font-bold">Lightning Fast Delivery</h3>
              <p className="text-sm text-muted-foreground">Partnering with top-tier logistics, we ensure your high-end gear reaches you safely and faster than industry standards.</p>
            </div>
            {/* Value 3 */}
            <div className="glass-card p-8 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold">Community Driven</h3>
              <p className="text-sm text-muted-foreground">Our transparent review system and open forums mean our product catalog is shaped directly by trusted user feedback.</p>
            </div>
            {/* Value 4 */}
            <div className="glass-card p-8 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                <Award size={24} />
              </div>
              <h3 className="text-xl font-bold">Premium Quality</h3>
              <p className="text-sm text-muted-foreground">We focus specifically on the high-end spectrum: audiophile-grade sound, esports-ready peripherals, and next-gen wearables.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
