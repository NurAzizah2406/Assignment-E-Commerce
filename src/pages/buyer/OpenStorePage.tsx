import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Store, MapPin, CheckCircle2, ChevronRight, ArrowLeft } from 'lucide-react'
import { useUser } from '../../context/UserContext'
import './OpenStorePage.css'

const OpenStorePage = () => {
    const [step, setStep] = useState(1)
    const { openStore } = useUser()
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        storeName: '',
        storeSlug: '',
        address: '',
        city: '',
        phoneNumber: ''
    })

    const handleComplete = () => {
        openStore({
            name: formData.storeName,
            slug: formData.storeSlug,
            address: formData.address,
            city: formData.city
        })
        setStep(3)
    }

    const nextStep = () => setStep(prev => prev + 1)
    const prevStep = () => setStep(prev => prev - 1)

    return (
        <div className="open-store-page">
            <div className="container narrow">
                {/* Step Indicator */}
                <div className="step-indicator">
                    <div className={`step ${step >= 1 ? 'active' : ''}`}>
                        <div className="step-number">1</div>
                        <span>Informasi Toko</span>
                    </div>
                    <div className="step-line"></div>
                    <div className={`step ${step >= 2 ? 'active' : ''}`}>
                        <div className="step-number">2</div>
                        <span>Lokasi & Kontak</span>
                    </div>
                    <div className="step-line"></div>
                    <div className={`step ${step >= 3 ? 'active' : ''}`}>
                        <div className="step-number">3</div>
                        <span>Selesai</span>
                    </div>
                </div>

                <div className="form-container card">
                    {step === 1 && (
                        <div className="form-step">
                            <div className="step-header">
                                <Store size={32} className="header-icon" />
                                <h2>Ayo buat tokomu sekarang!</h2>
                                <p>Tentukan nama unik untuk tokomu agar mudah diingat pembeli.</p>
                            </div>
                            <div className="form-group">
                                <label>Nama Toko</label>
                                <input
                                    type="text"
                                    placeholder="Contoh: Toko Berkah Jaya"
                                    value={formData.storeName}
                                    onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label>Domain Toko</label>
                                <div className="input-group">
                                    <span className="prefix">tokoku.id/</span>
                                    <input
                                        type="text"
                                        placeholder="toko-kamu"
                                        value={formData.storeSlug}
                                        onChange={(e) => setFormData({ ...formData, storeSlug: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="form-actions">
                                <button className="btn btn-primary btn-block btn-lg" onClick={nextStep} disabled={!formData.storeName}>
                                    Lanjut ke Alamat
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="form-step">
                            <div className="step-header">
                                <MapPin size={32} className="header-icon" />
                                <h2>Dimana lokasi tokomu?</h2>
                                <p>Alamat ini akan digunakan untuk penjemputan paket oleh kurir.</p>
                            </div>
                            <div className="form-group">
                                <label>Alamat Lengkap</label>
                                <textarea
                                    placeholder="Jl. Nama Jalan No. 123..."
                                    rows={3}
                                    value={formData.address}
                                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                ></textarea>
                            </div>
                            <div className="form-group">
                                <label>Kota / Kabupaten</label>
                                <input
                                    type="text"
                                    placeholder="Contoh: Jakarta Selatan"
                                    value={formData.city}
                                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                />
                            </div>
                            <div className="form-actions multi">
                                <button className="btn btn-outline" onClick={prevStep}>
                                    <ArrowLeft size={18} /> Kembali
                                </button>
                                <button className="btn btn-primary lg" onClick={handleComplete} disabled={!formData.address}>
                                    Buka Toko Sekarang
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="form-step success-step">
                            <div className="success-icon">
                                <CheckCircle2 size={64} />
                            </div>
                            <h2>Hore! Tokomu Berhasil Dibuka</h2>
                            <p>Sekarang kamu bisa mulai mengunggah produk dan mulai berjualan.</p>

                            <div className="store-summary">
                                <div className="summary-item">
                                    <span className="label">Nama Toko</span>
                                    <span className="value">{formData.storeName}</span>
                                </div>
                                <div className="summary-item">
                                    <span className="label">Alamat</span>
                                    <span className="value">{formData.city}</span>
                                </div>
                            </div>

                            <button className="btn btn-primary btn-block btn-lg" onClick={() => navigate('/seller')}>
                                Masuk ke Dashboard Seller <ChevronRight size={18} />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default OpenStorePage
