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
              Meningkatkan Pengalaman <span className="text-primary">E-Commerce</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              NEONYX Market bukan sekadar toko online biasa. Kami adalah destinasi utama untuk teknologi kelas atas, mengkurasi peralatan terbaik dari vendor yang diakui secara global.
            </p>
          </div>
          
          <div className="glass-card p-8 md:p-12 mb-16">
            <h2 className="text-3xl font-bold mb-6">Misi Kami</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Didirikan pada tahun 2026, NEONYX hadir untuk menyelesaikan masalah utama di pasar teknologi modern: kekacauan. Mencari perangkat asli berperforma tinggi di tengah lautan produk palsu dan berkualitas rendah menjadi semakin sulit.
              </p>
              <p>
                Kami membangun platform ini untuk menyediakan tempat perlindungan bagi para penggemar teknologi, gamer, dan profesional. Setiap vendor di NEONYX melewati proses verifikasi yang ketat, dan setiap kategori produk dimoderasi dengan ketat. Kami tidak hanya menjual teknologi; kami menjamin kualitas.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Value 1 */}
            <div className="glass-card p-8 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold">Vendor 100% Terverifikasi</h3>
              <p className="text-sm text-muted-foreground">Setiap penjual di platform kami melewati kontrol kualitas dan verifikasi bisnis yang ketat untuk memastikan pembelian Anda asli.</p>
            </div>
            {/* Value 2 */}
            <div className="glass-card p-8 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                <Truck size={24} />
              </div>
              <h3 className="text-xl font-bold">Pengiriman Kilat</h3>
              <p className="text-sm text-muted-foreground">Bekerja sama dengan logistik tingkat atas, kami memastikan perangkat kelas atas Anda sampai dengan aman dan lebih cepat dari standar industri.</p>
            </div>
            {/* Value 3 */}
            <div className="glass-card p-8 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold">Berbasis Komunitas</h3>
              <p className="text-sm text-muted-foreground">Sistem ulasan kami yang transparan dan forum terbuka berarti katalog produk kami dibentuk langsung oleh umpan balik pengguna yang tepercaya.</p>
            </div>
            {/* Value 4 */}
            <div className="glass-card p-8 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                <Award size={24} />
              </div>
              <h3 className="text-xl font-bold">Kualitas Premium</h3>
              <p className="text-sm text-muted-foreground">Kami fokus secara khusus pada spektrum kelas atas: suara kelas audiophile, periferal siap esports, dan perangkat wearable generasi berikutnya.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
