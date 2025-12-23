import { useState } from 'react'
import {
    Package,
    Search,
    Filter,
    ChevronRight,
    Clock,
    Truck,
    CheckCircle,
    XCircle,
    Eye
} from 'lucide-react'
import './SellerOrders.css'

interface Order {
    id: string;
    customer: string;
    date: string;
    total: number;
    status: 'pending' | 'shipping' | 'completed' | 'canceled';
    items: number;
}

const SellerOrders = () => {
    const [activeTab, setActiveTab] = useState('all')
    const [searchTerm, setSearchTerm] = useState('')

    const orders: Order[] = [
        { id: 'ORD-12345', customer: 'Budi Santoso', date: '2023-12-22', total: 150000, status: 'pending', items: 2 },
        { id: 'ORD-12346', customer: 'Siti Aminah', date: '2023-12-22', total: 75000, status: 'shipping', items: 1 },
        { id: 'ORD-12347', customer: 'Rohmadi', date: '2023-12-21', total: 200000, status: 'completed', items: 3 },
        { id: 'ORD-12348', customer: 'Dewi Lestari', date: '2023-12-20', total: 50000, status: 'canceled', items: 1 }
    ]

    const filteredOrders = orders.filter(order => {
        const matchesTab = activeTab === 'all' || order.status === activeTab
        const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.customer.toLowerCase().includes(searchTerm.toLowerCase())
        return matchesTab && matchesSearch
    })

    const getStatusBadge = (status: Order['status']) => {
        switch (status) {
            case 'pending': return <span className="status-badge pending"><Clock size={14} /> Perlu Dikirim</span>
            case 'shipping': return <span className="status-badge shipping"><Truck size={14} /> Dalam Pengiriman</span>
            case 'completed': return <span className="status-badge completed"><CheckCircle size={14} /> Selesai</span>
            case 'canceled': return <span className="status-badge canceled"><XCircle size={14} /> Dibatalkan</span>
        }
    }

    return (
        <div className="seller-orders">
            <div className="orders-header">
                <div className="header-title">
                    <Package className="icon-primary" />
                    <h1>Daftar Pesanan</h1>
                </div>
                <div className="header-actions">
                    <div className="search-box">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="Cari No. Pesanan atau Nama..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="orders-tabs-wrapper">
                <div className="orders-tabs">
                    {['all', 'pending', 'shipping', 'completed', 'canceled'].map(tab => (
                        <button
                            key={tab}
                            className={`tab-item ${activeTab === tab ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab === 'all' ? 'Semua' :
                                tab === 'pending' ? 'Perlu Dikirim' :
                                    tab === 'shipping' ? 'Dikirim' :
                                        tab === 'completed' ? 'Selesai' : 'Dibatalkan'}
                        </button>
                    ))}
                </div>
            </div>

            <div className="orders-table-card card">
                <div className="table-responsive">
                    <table className="orders-table">
                        <thead>
                            <tr>
                                <th>No. Pesanan</th>
                                <th>Pelanggan</th>
                                <th>Tanggal</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredOrders.length > 0 ? filteredOrders.map(order => (
                                <tr key={order.id}>
                                    <td className="order-id">{order.id}</td>
                                    <td>
                                        <div className="customer-info">
                                            <span className="customer-name">{order.customer}</span>
                                            <span className="items-count">{order.items} Produk</span>
                                        </div>
                                    </td>
                                    <td>{order.date}</td>
                                    <td className="order-total">Rp{order.total.toLocaleString()}</td>
                                    <td>{getStatusBadge(order.status)}</td>
                                    <td>
                                        <button className="btn btn-icon-sm" title="Lihat Detail">
                                            <Eye size={18} />
                                        </button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={6} className="empty-state">
                                        <Package size={48} />
                                        <p>Tidak ada pesanan ditemukan</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default SellerOrders
