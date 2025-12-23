import { NavLink } from 'react-router-dom'
import { Home, Grid3X3, Search, ShoppingCart, User } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import './MobileNav.css'

const MobileNav = () => {
    const { cartCount } = useCart()

    const navItems = [
        { path: '/', label: 'Home', icon: Home },
        { path: '/catalog', label: 'Kategori', icon: Grid3X3 },
        { path: '/search', label: 'Cari', icon: Search },
        { path: '/cart', label: 'Keranjang', icon: ShoppingCart, badge: cartCount },
        { path: '/profile', label: 'Akun', icon: User },
    ]

    return (
        <nav className="mobile-nav-bar">
            {navItems.map((item) => (
                <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}
                >
                    <div className="nav-icon-wrapper">
                        <item.icon size={22} />
                        {item.badge ? <span className="nav-badge">{item.badge}</span> : null}
                    </div>
                    <span className="nav-label">{item.label}</span>
                </NavLink>
            ))}
        </nav>
    )
}

export default MobileNav
