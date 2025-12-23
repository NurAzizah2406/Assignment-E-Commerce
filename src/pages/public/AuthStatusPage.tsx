import { Link, useLocation } from 'react-router-dom'
import { CheckCircle2, XCircle, LogOut, ArrowRight, Home } from 'lucide-react'
import './AuthStatusPage.css'

type AuthStatus = 'login_success' | 'login_failed' | 'logout_success' | 'seller_logout'

interface AuthStatusPageProps {
    status?: AuthStatus;
}

const AuthStatusPage = ({ status: propStatus }: AuthStatusPageProps) => {
    const location = useLocation()
    const status = propStatus || (location.state?.status as AuthStatus) || 'login_success'

    const getContent = () => {
        switch (status) {
            case 'login_success':
                return {
                    icon: <CheckCircle2 size={64} className="status-icon success" />,
                    title: 'Selamat Datang Kembali!',
                    message: 'Anda berhasil masuk ke akun TokoKu. Nikmati pengalaman belanja terbaik hari ini.',
                    btnText: 'Mulai Belanja',
                    btnPath: '/',
                    secondaryBtn: <Link to="/profile" className="btn btn-outline btn-block">Ke Profil Saya</Link>
                }
            case 'login_failed':
                return {
                    icon: <XCircle size={64} className="status-icon error" />,
                    title: 'Login Gagal',
                    message: 'Email atau kata sandi yang Anda masukkan salah. Silakan coba lagi.',
                    btnText: 'Coba Lagi',
                    btnPath: '/login',
                    secondaryBtn: null
                }
            case 'logout_success':
                return {
                    icon: <LogOut size={64} className="status-icon info" />,
                    title: 'Anda Telah Keluar',
                    message: 'Terima kasih telah berkunjung. Kami menunggu kedatangan Anda kembali di TokoKu.',
                    btnText: 'Masuk Kembali',
                    btnPath: '/login',
                    secondaryBtn: <Link to="/" className="btn btn-outline btn-block">Kembali ke Beranda</Link>
                }
            case 'seller_logout':
                return {
                    icon: <LogOut size={64} className="status-icon info" />,
                    title: 'Logout Seller Berhasil',
                    message: 'Anda telah keluar dari Dashboard Seller. Toko Anda akan tetap aktif di sistem kami.',
                    btnText: 'Ke Dashboard Seller',
                    btnPath: '/seller',
                    secondaryBtn: <Link to="/" className="btn btn-outline btn-block">Kembali ke Beranda</Link>
                }
            default:
                return null
        }
    }

    const content = getContent()
    if (!content) return null

    return (
        <div className="auth-status-page">
            <div className="container narrow">
                <div className="status-card h-v-center card">
                    <div className="status-header">
                        {content.icon}
                        <h1>{content.title}</h1>
                        <p>{content.message}</p>
                    </div>

                    <div className="status-actions">
                        <Link to={content.btnPath} className="btn btn-primary btn-block btn-lg">
                            {content.btnText} <ArrowRight size={18} />
                        </Link>
                        {content.secondaryBtn}
                    </div>

                    <div className="status-footer">
                        <Link to="/" className="home-link">
                            <Home size={16} /> Kembali ke Beranda
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AuthStatusPage
