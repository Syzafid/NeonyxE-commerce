import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-20 pt-16 pb-8 border-t border-border/40 bg-white/30 backdrop-blur-md relative z-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand & Intro */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 overflow-hidden rounded-xl bg-black px-1 py-1">
                <img
                  src="/logo-neonyx-screen.png"
                  alt="Neonyx Logo"
                  className="w-full h-full object-cover mix-blend-screen scale-150 filter drop-shadow-[0_0_8px_rgba(34,211,238,0.3)]"
                />
              </div>
              <span className="font-bold text-xl tracking-tight text-foreground uppercase">NEONYX</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Pasar teknologi premium yang mengurasi audio, periferal, dan perangkat lipat terbaik dari vendor terverifikasi di seluruh dunia.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="p-2 glass-card hover:text-primary transition-colors hover:-translate-y-1"><Facebook size={18} /></a>
              <a href="#" className="p-2 glass-card hover:text-primary transition-colors hover:-translate-y-1"><Twitter size={18} /></a>
              <a href="#" className="p-2 glass-card hover:text-primary transition-colors hover:-translate-y-1"><Instagram size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Tautan Cepat</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-primary hover:underline transition-all">Beranda</Link></li>
              <li><Link to="/products" className="hover:text-primary hover:underline transition-all">Semua Produk</Link></li>
              <li><Link to="/about" className="hover:text-primary hover:underline transition-all">Tentang Kami</Link></li>
              <li><a href="#" className="hover:text-primary hover:underline transition-all">Direktori Vendor</a></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Layanan Pelanggan</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary hover:underline transition-all">Pusat Bantuan</a></li>
              <li><a href="#" className="hover:text-primary hover:underline transition-all">Pengembalian & Refund</a></li>
              <li><a href="#" className="hover:text-primary hover:underline transition-all">Lacak Pesanan</a></li>
              <li><a href="#" className="hover:text-primary hover:underline transition-all">Syarat & Ketentuan</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4 text-sm text-muted-foreground">
            <h4 className="font-semibold text-lg text-foreground mb-4">Kontak</h4>
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-primary mt-1 flex-shrink-0" />
              <span>123 Cyber Avenue, Neo District<br />Jakarta, Indonesia</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={18} className="text-primary flex-shrink-0" />
              <span>+62 811-9922-3344</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-primary flex-shrink-0" />
              <span>support@neonyx.com</span>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border/40 text-center flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} NEONYX Market. Hak cipta dilindungi undang-undang.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary transition-colors">Kebijakan Privasi</a>
            <a href="#" className="hover:text-primary transition-colors">Syarat Layanan</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
