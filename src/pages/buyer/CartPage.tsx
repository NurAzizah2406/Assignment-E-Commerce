import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import CartItem from '../../components/cart/CartItem';
import { CartItem as CartItemType } from '../../types';
import './CartPage.css';

const CartPage = () => {
    const { cart, cartCount, cartTotal } = useCart();

    const formatPrice = (value: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    if (cartCount === 0) {
        return (
            <div className="cart-empty-state">
                <div className="container">
                    <div className="empty-content">
                        <div className="empty-icon-wrapper">
                            <ShoppingBag size={64} />
                        </div>
                        <h1>Keranjang Belanja Kosong</h1>
                        <p>Sepertinya Anda belum menambahkan produk apapun ke keranjang.</p>
                        <Link to="/catalog" className="btn btn-primary btn-lg">
                            Mulai Belanja
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <div className="container">
                <div className="cart-header-section">
                    <Link to="/catalog" className="back-link">
                        <ArrowLeft size={20} />
                        <span>Lanjutkan Belanja</span>
                    </Link>
                    <h1>Keranjang Belanja ({cartCount})</h1>
                </div>

                <div className="cart-layout">
                    {/* Items List */}
                    <div className="cart-items-section">
                        <div className="cart-items-card card">
                            <div className="card-header hide-mobile">
                                <div className="header-product">Produk</div>
                                <div className="header-subtotal">Subtotal</div>
                            </div>
                            <div className="card-body">
                                {cart.map((item: CartItemType) => (
                                    <CartItem key={item.id} item={item} />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Cart Summary Sidebar */}
                    <aside className="cart-summary-section">
                        <div className="cart-summary-card card">
                            <h2 className="summary-title">Ringkasan Pesanan</h2>

                            <div className="summary-details">
                                <div className="summary-row">
                                    <span>Total Harga ({cartCount} barang)</span>
                                    <span>{formatPrice(cartTotal)}</span>
                                </div>
                                <div className="summary-row">
                                    <span>Total Diskon</span>
                                    <span className="discount-value">-Rp0</span>
                                </div>
                                <hr className="summary-divider" />
                                <div className="total-row">
                                    <span>Total Tagihan</span>
                                    <span className="total-price">{formatPrice(cartTotal)}</span>
                                </div>
                            </div>

                            <div className="cart-voucher-input">
                                <input type="text" placeholder="Masukkan kode promo" className="input" />
                                <button className="btn btn-outline btn-sm">Pakai</button>
                            </div>

                            <Link to="/checkout" className="btn btn-primary btn-block btn-lg checkout-btn">
                                Makin Hemat Pakai Promo
                            </Link>

                            <div className="checkout-security">
                                <ShieldCheck size={16} />
                                <span>Pembayaran Anda Terjamin Aman & Terenkripsi</span>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
