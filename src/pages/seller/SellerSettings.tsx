import { useState } from 'react'
import { Settings, Store, Clock, Image as ImageIcon, Save } from 'lucide-react'
import { useUser } from '../../context/UserContext'
import './SellerSettings.css'

const SellerSettings = () => {
    const { user, updateProfile } = useUser()
    const [formData, setFormData] = useState({
        storeName: user.storeInfo?.name || '',
        description: 'Toko terpercaya dengan produk berkualitas.',
        operationalStatus: 'open',
        autoReply: 'Halo! Terima kasih telah menghubungi kami. Kami akan segera membalas pesan Anda.'
    })

    const handleSave = () => {
        // In a real app, this would be an API call
        alert('Pengaturan toko berhasil disimpan!')
    }

    return (
        <div className="seller-settings">
            <div className="settings-header">
                <div className="header-title">
                    <Settings className="icon-primary" />
                    <h1>Pengaturan Toko</h1>
                </div>
                <button className="btn btn-primary" onClick={handleSave}>
                    <Save size={18} /> Simpan Perubahan
                </button>
            </div>

            <div className="settings-grid">
                <div className="settings-main card">
                    <section className="settings-section">
                        <h3>Profil Toko</h3>
                        <div className="form-group">
                            <label>Nama Toko</label>
                            <input
                                type="text"
                                value={formData.storeName}
                                onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                            />
                        </div>
                        <div className="form-group">
                            <label>Deskripsi Toko</label>
                            <textarea
                                rows={4}
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            ></textarea>
                        </div>
                    </section>

                    <div className="divider"></div>

                    <section className="settings-section">
                        <h3>Layanan & Operasional</h3>
                        <div className="form-group">
                            <label>Status Operasional</label>
                            <select
                                value={formData.operationalStatus}
                                onChange={(e) => setFormData({ ...formData, operationalStatus: e.target.value })}
                            >
                                <option value="open">Buka (Menerima Pesanan)</option>
                                <option value="closed">Tutup Sementara (Libur)</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Pesan Balasan Otomatis</label>
                            <textarea
                                rows={3}
                                value={formData.autoReply}
                                onChange={(e) => setFormData({ ...formData, autoReply: e.target.value })}
                            ></textarea>
                        </div>
                    </section>
                </div>

                <div className="settings-sidebar">
                    <div className="card brand-card">
                        <h3>Branding Toko</h3>
                        <div className="logo-upload">
                            <div className="current-logo">
                                <Store size={40} />
                            </div>
                            <button className="btn btn-outline btn-sm">
                                <ImageIcon size={14} /> Ganti Logo
                            </button>
                        </div>
                        <p className="hint">Ukuran terbaik: 500x500px. Format: JPG, PNG.</p>
                    </div>

                    <div className="card info-card">
                        <div className="info-item">
                            <Clock size={18} />
                            <div>
                                <p className="label">Terakhir Update</p>
                                <p className="value">23 Des 2023, 08:30</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SellerSettings
