import { useState } from 'react'
import { MapPin, Plus, Edit2, Trash2, CheckCircle2, Navigation } from 'lucide-react'
import './SellerAddress.css'

interface Address {
    id: number;
    label: string;
    personName: string;
    phone: string;
    fullAddress: string;
    isMain: boolean;
}

const SellerAddress = () => {
    const [addresses, setAddresses] = useState<Address[]>([
        {
            id: 1,
            label: 'Alamat Utama / Penjemputan',
            personName: 'Andi Pratama',
            phone: '081234567890',
            fullAddress: 'Jl. Merdeka No. 123, Kel. Gambir, Kec. Gambir, Kota Jakarta Pusat, DKI Jakarta 10110',
            isMain: true
        }
    ])

    return (
        <div className="seller-address">
            <div className="address-header">
                <div className="header-title">
                    <MapPin className="icon-primary" />
                    <h1>Alamat Toko</h1>
                </div>
                <button className="btn btn-primary">
                    <Plus size={18} /> Tambah Alamat Baru
                </button>
            </div>

            <div className="address-list">
                {addresses.map(addr => (
                    <div key={addr.id} className={`address-card card ${addr.isMain ? 'active' : ''}`}>
                        <div className="card-header-addr">
                            <div className="label-group">
                                <span className="addr-label">{addr.label}</span>
                                {addr.isMain && <span className="main-badge">Utama</span>}
                            </div>
                            <div className="addr-actions">
                                <button className="btn-icon-sm"><Edit2 size={16} /></button>
                                {!addr.isMain && <button className="btn-icon-sm text-error"><Trash2 size={16} /></button>}
                            </div>
                        </div>

                        <div className="card-body-addr">
                            <h3 className="person-name">{addr.personName}</h3>
                            <p className="phone">{addr.phone}</p>
                            <p className="full-address">{addr.fullAddress}</p>
                        </div>

                        <div className="card-footer-addr">
                            <button className="btn-text">
                                <Navigation size={14} /> Atur Pinpoint Lokasi
                            </button>
                            {addr.isMain && (
                                <span className="pickup-status">
                                    <CheckCircle2 size={14} /> Terintegrasi dengan Kurir
                                </span>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className="address-notice info-banner">
                <MapPin size={20} />
                <div className="notice-content">
                    <p className="notice-title">Penting!</p>
                    <p>Alamat penjemputan digunakan oleh kurir partner untuk mengambil paket dari toko Anda. Pastikan koordinat pinpoint sudah sesuai untuk memudahkan kurir.</p>
                </div>
            </div>
        </div>
    )
}

export default SellerAddress
