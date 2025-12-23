import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { ReactNode } from 'react'
import './AuthLayout.css'

interface AuthLayoutProps {
    children: ReactNode;
    title: string;
    subtitle: string;
    image?: string;
}

const AuthLayout = ({ children, title, subtitle, image }: AuthLayoutProps) => {
    return (
        <div className="auth-layout">
            <div className="auth-container">
                {/* Left Side: Brand/Image */}
                <div className="auth-visual hide-mobile">
                    <Link to="/" className="auth-back-link">
                        <ArrowLeft size={20} /> Kembali ke Beranda
                    </Link>
                    <div className="auth-visual-content">
                        <div className="auth-brand">
                            <h1 className="logo-text">Toko<span>Ku</span></h1>
                            <p>Solusi belanja online terpercaya untuk segala kebutuhanmu.</p>
                        </div>
                        <div className="auth-image-wrapper">
                            <img src={image || 'https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'} alt="Auth illustration" />
                        </div>
                    </div>
                </div>

                {/* Right Side: Form */}
                <div className="auth-form-side">
                    <div className="auth-form-card">
                        <div className="auth-header">
                            <div className="mobile-brand hide-desktop">
                                <h1 className="logo-text">Toko<span>Ku</span></h1>
                            </div>
                            <h2>{title}</h2>
                            <p>{subtitle}</p>
                        </div>
                        <div className="auth-content">
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AuthLayout
