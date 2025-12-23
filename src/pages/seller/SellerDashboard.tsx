import { useState } from 'react'
import {
    LayoutDashboard,
    Box,
    ClipboardList,
    PieChart,
    Settings,
    Bell,
    Search,
    TrendingUp,
    Users,
    DollarSign,
    MapPin,
    ArrowLeft
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useUser } from '../../context/UserContext'
import SellerOrders from './SellerOrders'
import SellerSettings from './SellerSettings'
import SellerAddress from './SellerAddress'
import './SellerDashboard.css'

type SellerTab = 'dashboard' | 'products' | 'orders' | 'stats' | 'settings' | 'address';

const SellerDashboard = () => {
    const [activeTab, setActiveTab] = useState<SellerTab>('dashboard')
    const { user } = useUser()

    const stats = [
        { label: 'Penjualan Hari Ini', value: 'Rp1.250.000', icon: DollarSign, trend: '+12%', trendUp: true },
        { label: 'Pesanan Baru', value: '8', icon: ClipboardList, trend: '+3', trendUp: true },
        { label: 'Pengunjung Unik', value: '450', icon: Users, trend: '-2%', trendUp: false },
        { label: 'Produk Aktif', value: '24', icon: Box, trend: '0', trendUp: true },
    ]

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard':
                return (
                    <div className="dashboard-content">
                        <div className="welcome-section">
                            <h1>Selamat Pagi, {user.name.split(' ')[0]}!</h1>
                            <p>Berikut adalah ringkasan toko Anda untuk hari ini.</p>
                        </div>

                        <div className="stats-grid-seller">
                            {stats.map((stat, idx) => (
                                <div key={idx} className="stat-card-seller">
                                    <div className="stat-header">
                                        <div className="stat-icon-wrapper">
                                            <stat.icon size={24} />
                                        </div>
                                        <span className={`trend ${stat.trendUp ? 'up' : 'down'}`}>
                                            {stat.trend}
                                        </span>
                                    </div>
                                    <div className="stat-body">
                                        <h3 className="stat-value">{stat.value}</h3>
                                        <p className="stat-label">{stat.label}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="dashboard-grid">
                            <div className="d-card chart-placeholder">
                                <div className="d-card-header">
                                    <h3>Grafik Penjualan</h3>
                                    <TrendingUp size={18} />
                                </div>
                                <div className="chart-area">
                                    <div className="bar-grid">
                                        {[60, 45, 80, 55, 90, 70, 85].map((h, i) => (
                                            <div key={i} className="bar" style={{ height: `${h}%` }}></div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="d-card orders-preview">
                                <div className="d-card-header">
                                    <h3>Pesanan Terbaru</h3>
                                    <button className="btn-link" onClick={() => setActiveTab('orders')}>Lihat Semua</button>
                                </div>
                                <div className="orders-list">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="order-item-sm">
                                            <div className="order-img"></div>
                                            <div className="order-info">
                                                <p className="order-id">#ORD-202302{i}</p>
                                                <p className="order-customer">Pelanggan {i}</p>
                                            </div>
                                            <div className="order-status processing">Diproses</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )
            case 'orders':
                return <SellerOrders />
            case 'settings':
                return <SellerSettings />
            case 'address':
                return <SellerAddress />
            default:
                return (
                    <div className="placeholder-content">
                        <h2>Fitur {activeTab} sedang dalam pengembangan</h2>
                        <button className="btn btn-outline" onClick={() => setActiveTab('dashboard')}>
                            Kembali ke Dashboard
                        </button>
                    </div>
                )
        }
    }

    return (
        <div className="seller-dashboard">
            {/* Seller Sidebar */}
            <aside className="seller-sidebar">
                <Link to="/" className="sidebar-brand">
                    <ArrowLeft size={16} />
                    <span>Seller Center</span>
                </Link>

                <nav className="seller-nav">
                    <button
                        className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
                        onClick={() => setActiveTab('dashboard')}
                    >
                        <LayoutDashboard size={20} /> Dashboard
                    </button>
                    <button
                        className={`nav-item ${activeTab === 'products' ? 'active' : ''}`}
                        onClick={() => setActiveTab('products')}
                    >
                        <Box size={20} /> Produk
                    </button>
                    <button
                        className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`}
                        onClick={() => setActiveTab('orders')}
                    >
                        <ClipboardList size={20} /> Pesanan
                    </button>
                    <button
                        className={`nav-item ${activeTab === 'stats' ? 'active' : ''}`}
                        onClick={() => setActiveTab('stats')}
                    >
                        <PieChart size={20} /> Statistik
                    </button>
                    <div className="nav-divider"></div>
                    <button
                        className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
                        onClick={() => setActiveTab('settings')}
                    >
                        <Settings size={20} /> Pengaturan Toko
                    </button>
                    <button
                        className={`nav-item ${activeTab === 'address' ? 'active' : ''}`}
                        onClick={() => setActiveTab('address')}
                    >
                        <MapPin size={20} /> Alamat Toko
                    </button>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="seller-main">
                <header className="seller-header">
                    <div className="search-box">
                        <Search size={18} />
                        <input type="text" placeholder="Cari di dashboard..." />
                    </div>
                    <div className="header-actions">
                        <button className="icon-btn"><Bell size={20} /></button>
                        <Link to="/profile" className="user-profile">
                            <img src={user.avatar} alt={user.name} />
                        </Link>
                    </div>
                </header>

                <div className="dashboard-content-wrapper">
                    {renderContent()}
                </div>
            </main>
        </div>
    )
}

export default SellerDashboard
