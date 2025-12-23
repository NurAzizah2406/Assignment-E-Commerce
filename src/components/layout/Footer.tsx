import { Link } from 'react-router-dom'
import {
    Facebook,
    Instagram,
    Twitter,
    Youtube,
    MapPin,
    Phone,
    Mail,
    CreditCard,
    Shield,
    Truck
} from 'lucide-react'
import './Footer.css'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    const footerLinks = {
        company: [
            { label: 'Tentang Kami', path: '/about' },
            { label: 'Karir', path: '/careers' },
            { label: 'Blog', path: '/blog' },
            { label: 'Press', path: '/press' },
        ],
        support: [
            { label: 'Pusat Bantuan', path: '/help' },
            { label: 'Kebijakan Privasi', path: '/privacy' },
            { label: 'Syarat & Ketentuan', path: '/terms' },
            { label: 'Pengembalian', path: '/returns' },
        ],
        seller: [
            { label: 'Mulai Berjualan', path: '/register/seller' },
            { label: 'Seller Center', path: '/seller' },
            { label: 'Panduan Seller', path: '/seller-guide' },
            { label: 'Iklan & Promosi', path: '/advertising' },
        ],
    }

    const paymentMethods = ['VISA', 'Mastercard', 'BCA', 'Mandiri', 'GoPay', 'OVO', 'DANA']
    const couriers = ['JNE', 'J&T', 'SiCepat', 'Anteraja', 'GoSend']

    return (
        <footer className="footer">
            <div className="footer-features">
                <div className="container">
                    <div className="features-grid">
                        <div className="feature-item">
                            <Truck size={28} />
                            <div>
                                <h4>Gratis Ongkir</h4>
                                <p>Untuk pembelian di atas Rp200.000</p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <Shield size={28} />
                            <div>
                                <h4>Garansi 100%</h4>
                                <p>Uang kembali jika tidak sesuai</p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <CreditCard size={28} />
                            <div>
                                <h4>Pembayaran Aman</h4>
                                <p>Transaksi dijamin aman</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-main">
                <div className="container">
                    <div className="footer-grid">
                        <div className="footer-brand">
                            <Link to="/" className="footer-logo">
                                <div className="logo-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                                        <line x1="3" y1="6" x2="21" y2="6" />
                                        <path d="M16 10a4 4 0 0 1-8 0" />
                                    </svg>
                                </div>
                                <span>TokoKu</span>
                            </Link>
                            <p className="footer-tagline">
                                Platform belanja online terpercaya dengan jutaan produk dari ribuan penjual di seluruh Indonesia.
                            </p>

                            <div className="contact-info">
                                <a href="mailto:support@tokoku.id" className="contact-item">
                                    <Mail size={16} />
                                    support@tokoku.id
                                </a>
                                <a href="tel:+62211234567" className="contact-item">
                                    <Phone size={16} />
                                    (021) 123-4567
                                </a>
                                <span className="contact-item">
                                    <MapPin size={16} />
                                    Jakarta, Indonesia
                                </span>
                            </div>

                            <div className="social-links">
                                <a href="#" aria-label="Facebook" className="social-link">
                                    <Facebook size={20} />
                                </a>
                                <a href="#" aria-label="Instagram" className="social-link">
                                    <Instagram size={20} />
                                </a>
                                <a href="#" aria-label="Twitter" className="social-link">
                                    <Twitter size={20} />
                                </a>
                                <a href="#" aria-label="Youtube" className="social-link">
                                    <Youtube size={20} />
                                </a>
                            </div>
                        </div>

                        <div className="footer-links">
                            <div className="links-column">
                                <h3>Perusahaan</h3>
                                <ul>
                                    {footerLinks.company.map((link) => (
                                        <li key={link.path}>
                                            <Link to={link.path}>{link.label}</Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="links-column">
                                <h3>Bantuan</h3>
                                <ul>
                                    {footerLinks.support.map((link) => (
                                        <li key={link.path}>
                                            <Link to={link.path}>{link.label}</Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="links-column">
                                <h3>Jual di TokoKu</h3>
                                <ul>
                                    {footerLinks.seller.map((link) => (
                                        <li key={link.path}>
                                            <Link to={link.path}>{link.label}</Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="footer-payment">
                            <div className="payment-section">
                                <h3>Metode Pembayaran</h3>
                                <div className="payment-icons">
                                    {paymentMethods.map((method) => (
                                        <span key={method} className="payment-icon">{method}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="shipping-section">
                                <h3>Mitra Pengiriman</h3>
                                <div className="shipping-icons">
                                    {couriers.map((courier) => (
                                        <span key={courier} className="shipping-icon">{courier}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; {currentYear} TokoKu. All rights reserved.</p>
                    <div className="footer-bottom-links">
                        <Link to="/privacy">Privasi</Link>
                        <Link to="/terms">Ketentuan</Link>
                        <Link to="/sitemap">Sitemap</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
