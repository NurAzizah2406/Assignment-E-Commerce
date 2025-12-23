import { Link } from 'react-router-dom'
import {
    User,
    Settings,
    MapPin,
    CreditCard,
    ShoppingBag,
    Store,
    ChevronRight,
    LogOut,
    ShieldCheck
} from 'lucide-react'
import { useUser } from '../../context/UserContext'
import './ProfilePage.css'

const ProfilePage = () => {
    const { user } = useUser()

    const menuItems = [
        { icon: ShoppingBag, label: 'Pesanan Saya', path: '/orders' },
        { icon: CreditCard, label: 'Metode Pembayaran', path: '/payment' },
        { icon: MapPin, label: 'Daftar Alamat', path: '/address' },
        { icon: ShieldCheck, label: 'Keamanan Akun', path: '/security' },
        { icon: Settings, label: 'Pengaturan Profil', path: '/settings' },
    ]

    return (
        <div className="profile-page">
            <div className="container">
                <div className="profile-grid">
                    {/* Sidebar / User Info */}
                    <div className="profile-sidebar">
                        <div className="user-card">
                            <div className="user-avatar">
                                <img src={user.avatar} alt={user.name} />
                            </div>
                            <div className="user-info">
                                <h2>{user.name}</h2>
                                <p>Member sejak {user.joinDate}</p>
                            </div>
                        </div>

                        <nav className="profile-nav">
                            {menuItems.map((item, idx) => (
                                <Link key={idx} to={item.path} className="profile-nav-item">
                                    <item.icon size={20} />
                                    <span>{item.label}</span>
                                    <ChevronRight size={16} className="arrow" />
                                </Link>
                            ))}
                            <Link to="/auth-status" state={{ status: 'logout_success' }} className="profile-nav-item logout">
                                <LogOut size={20} />
                                <span>Keluar</span>
                            </Link>
                        </nav>
                    </div>

                    {/* Main Content */}
                    <div className="profile-content">
                        {/* Store Section - Dynamic BEDA (Before/After) */}
                        {!user.hasStore ? (
                            <div className="store-banner before-store">
                                <div className="banner-content">
                                    <div className="banner-icon">
                                        <Store size={40} />
                                    </div>
                                    <div className="banner-text">
                                        <h3>Buka Toko Gratis</h3>
                                        <p>Mulai jualan produkmu dan jangkau jutaan pembeli di TokoKu.</p>
                                    </div>
                                </div>
                                <Link to="/open-store" className="btn btn-primary btn-lg">
                                    Mulai Berjualan
                                </Link>
                            </div>
                        ) : (
                            <div className="store-banner after-store">
                                <div className="banner-content">
                                    <div className="store-preview-img">
                                        <img src="https://images.unsplash.com/photo-1534452203294-49c8913c7c7c?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Store" />
                                    </div>
                                    <div className="banner-text">
                                        <h3>{user.storeInfo?.name}</h3>
                                        <p>Status Toko: <span className="status-online">Aktif</span></p>
                                    </div>
                                </div>
                                <Link to="/seller" className="btn btn-outline btn-lg">
                                    Ke Dashboard Seller
                                </Link>
                            </div>
                        )}

                        <div className="profile-sections">
                            <div className="p-section">
                                <div className="p-section-header">
                                    <h3>Aktivitas Saya</h3>
                                </div>
                                <div className="stats-grid">
                                    <div className="stat-card">
                                        <span className="stat-value">0</span>
                                        <span className="stat-label">Menunggu Pembayaran</span>
                                    </div>
                                    <div className="stat-card">
                                        <span className="stat-value">12</span>
                                        <span className="stat-label">Pesanan Selesai</span>
                                    </div>
                                    <div className="stat-card">
                                        <span className="stat-value">5</span>
                                        <span className="stat-label">Ulasan Saya</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProfilePage
