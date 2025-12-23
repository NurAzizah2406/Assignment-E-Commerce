import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
    Search,
    ShoppingCart,
    Heart,
    User as UserIcon,
    Menu,
    X,
    ChevronDown,
    Zap,
    TrendingUp,
    Percent,
    Store,
    ShoppingBag,
    LogOut
} from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useUser } from '../../context/UserContext'
import './Header.css'

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false)
    const [isSearchFocused, setIsSearchFocused] = useState(false)
    const { user } = useUser()
    const { cartCount } = useCart()
    const location = useLocation()

    const navLinks = [
        { path: '/catalog', label: 'Kategori', icon: ChevronDown, hasDropdown: true },
        { path: '/flash-sale', label: 'Flash Sale', icon: Zap },
        { path: '/best-seller', label: 'Best Seller', icon: TrendingUp },
        { path: '/promo', label: 'Promo', icon: Percent },
    ]

    return (
        <header className="header">
            <div className="header-container container">
                {/* Logo */}
                <Link to="/" className="header-logo">
                    <div className="logo-icon">
                        <ShoppingCart size={24} />
                    </div>
                    <span className="logo-text">TokoKu</span>
                </Link>

                {/* Search Bar - Desktop */}
                <div className={`search-bar hide-mobile ${isSearchFocused ? 'focused' : ''}`}>
                    <Search size={20} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Cari produk, kategori, atau toko..."
                        onFocus={() => setIsSearchFocused(true)}
                        onBlur={() => setIsSearchFocused(false)}
                    />
                    <button className="btn btn-primary btn-sm">Cari</button>
                </div>

                {/* Navigation - Desktop */}
                <nav className="header-nav hide-mobile">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                        >
                            {link.icon && <link.icon size={16} />}
                            {link.label}
                            {link.hasDropdown && <ChevronDown size={14} />}
                        </Link>
                    ))}
                </nav>

                {/* Actions */}
                <div className="header-actions">
                    <button className="action-btn hide-desktop" aria-label="Search">
                        <Search size={22} />
                    </button>

                    <Link to="/wishlist" className="action-btn hide-mobile" aria-label="Wishlist">
                        <Heart size={22} />
                    </Link>

                    <Link to="/cart" className="action-btn cart-btn" aria-label="Cart">
                        <ShoppingCart size={22} />
                        {cartCount > 0 && (
                            <span className="cart-badge">{cartCount}</span>
                        )}
                    </Link>

                    {/* User Account / Dropdown */}
                    <div className="user-dropdown-container hide-mobile">
                        <button
                            className={`action-btn user-btn ${isUserDropdownOpen ? 'active' : ''}`}
                            onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                            aria-label="Account"
                        >
                            <UserIcon size={22} />
                            <span className="user-name-label">{user.name.split(' ')[0]}</span>
                            <ChevronDown size={14} className={`arrow ${isUserDropdownOpen ? 'rotate' : ''}`} />
                        </button>

                        {isUserDropdownOpen && (
                            <>
                                <div className="dropdown-overlay" onClick={() => setIsUserDropdownOpen(false)}></div>
                                <div className="user-dropdown-menu">
                                    <div className="dropdown-user-info">
                                        <img src={user.avatar} alt={user.name} />
                                        <div className="info-text">
                                            <p className="name">{user.name}</p>
                                            <p className="email">{user.email}</p>
                                        </div>
                                    </div>

                                    <div className="dropdown-divider"></div>

                                    {!user.hasStore ? (
                                        <Link to="/open-store" className="dropdown-item promo-item" onClick={() => setIsUserDropdownOpen(false)}>
                                            <Store size={18} />
                                            <div>
                                                <p className="label">Buka Toko Gratis</p>
                                                <p className="sub">Mulai jualan di TokoKu</p>
                                            </div>
                                        </Link>
                                    ) : (
                                        <Link to="/seller" className="dropdown-item promo-item seller-theme" onClick={() => setIsUserDropdownOpen(false)}>
                                            <Store size={18} />
                                            <div>
                                                <p className="label">Dashboard Seller</p>
                                                <p className="sub">Kelola toko Anda</p>
                                            </div>
                                        </Link>
                                    )}

                                    <div className="dropdown-divider"></div>

                                    <Link to="/profile" className="dropdown-item" onClick={() => setIsUserDropdownOpen(false)}>
                                        <UserIcon size={18} />
                                        <span>Profil Saya</span>
                                    </Link>
                                    <Link to="/orders" className="dropdown-item" onClick={() => setIsUserDropdownOpen(false)}>
                                        <ShoppingBag size={18} />
                                        <span>Pesanan Saya</span>
                                    </Link>
                                    <Link to="/wishlist" className="dropdown-item" onClick={() => setIsUserDropdownOpen(false)}>
                                        <Heart size={18} />
                                        <span>Wishlist</span>
                                    </Link>

                                    <div className="dropdown-divider"></div>

                                    <Link
                                        to="/auth-status"
                                        state={{ status: user.hasStore ? 'seller_logout' : 'logout_success' }}
                                        className="dropdown-item logout-btn"
                                        onClick={() => setIsUserDropdownOpen(false)}
                                    >
                                        <LogOut size={18} />
                                        <span>Keluar</span>
                                    </Link>
                                </div>
                            </>
                        )}
                    </div>

                    <button
                        className="action-btn hide-desktop"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Menu"
                    >
                        {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {isMenuOpen && (
                <div className="mobile-menu-overlay" onClick={() => setIsMenuOpen(false)}>
                    <div className="mobile-menu" onClick={(e) => e.stopPropagation()}>
                        <div className="mobile-search">
                            <Search size={20} />
                            <input type="text" placeholder="Cari produk..." />
                        </div>

                        <nav className="mobile-nav">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className="mobile-nav-link"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {link.icon && <link.icon size={20} />}
                                    {link.label}
                                </Link>
                            ))}
                        </nav>

                        <div className="mobile-auth">
                            <Link to="/login" className="btn btn-outline" onClick={() => setIsMenuOpen(false)}>
                                Masuk
                            </Link>
                            <Link to="/register" className="btn btn-primary" onClick={() => setIsMenuOpen(false)}>
                                Daftar
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </header>
    )
}

export default Header
