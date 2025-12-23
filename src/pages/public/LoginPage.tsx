import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useUser } from '../../context/UserContext';
import AuthLayout from '../../components/auth/AuthLayout';
import Button from '../../components/ui/Button/Button';
import Input from '../../components/ui/Input/Input';
import './LoginPage.css';

const LoginPage = () => {
    const { login } = useUser();
    const navigate = useNavigate();
    const location = useLocation();
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const returnTo = location.state?.from || '/';

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            login({
                name: 'Andi Pratama',
                email: formData.email,
                avatar: 'https://i.pravatar.cc/150?u=andi'
            });

            // Handle smart redirection
            navigate(returnTo);
        } catch (error) {
            console.error('Login failed', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Selamat Datang Kembali"
            subtitle="Silakan masuk ke akun Anda untuk melanjutkan belanja"
            image="https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        >
            <form className="auth-form" onSubmit={handleSubmit}>
                <Input
                    label="Email"
                    type="email"
                    placeholder="nama@email.com"
                    required
                    leftIcon={<Mail size={20} />}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />

                <div className="auth-password-group">
                    <Input
                        label="Kata Sandi"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        required
                        leftIcon={<Lock size={20} />}
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    />
                    <button
                        type="button"
                        className="btn-toggle-password"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                    <Link to="/forgot-password" title="Lupa kata sandi?">
                        Lupa?
                    </Link>
                </div>

                <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    isLoading={isLoading}
                >
                    Masuk Sekarang
                </Button>

                <div className="auth-alt-choice">
                    <span>Atau masuk dengan</span>
                </div>

                <div className="social-auth-grid">
                    <Button variant="outline" type="button" className="w-full">Google</Button>
                    <Button variant="outline" type="button" className="w-full">Facebook</Button>
                </div>

                <p className="auth-redirect-text">
                    Belum punya akun? <Link to="/register">Daftar sekarang</Link>
                </p>
            </form>
        </AuthLayout>
    );
};

export default LoginPage;
