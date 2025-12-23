import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import { useUser } from '../../context/UserContext';
import AuthLayout from '../../components/auth/AuthLayout';
import Button from '../../components/ui/Button/Button';
import Input from '../../components/ui/Input/Input';
import './RegisterPage.css';

const RegisterPage = () => {
    const { register } = useUser();
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        agreeToTerms: false
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.agreeToTerms) return;

        setIsLoading(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));

            register({
                name: formData.fullName,
                email: formData.email,
                avatar: `https://i.pravatar.cc/150?u=${formData.email}`
            });

            navigate('/');
        } catch (error) {
            console.error('Registration failed', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Daftar Sekarang"
            subtitle="Buat akun Anda untuk mulai belanja dan berjualan"
            image="https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        >
            <form className="auth-form" onSubmit={handleSubmit}>
                <Input
                    label="Nama Lengkap"
                    placeholder="Contoh: Andi Pratama"
                    required
                    leftIcon={<UserIcon size={20} />}
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                />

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
                        placeholder="Minimal 8 karakter"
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
                </div>

                <div className="auth-terms-acceptance">
                    <label className="checkbox-container">
                        <input
                            type="checkbox"
                            required
                            checked={formData.agreeToTerms}
                            onChange={(e) => setFormData({ ...formData, agreeToTerms: e.target.checked })}
                        />
                        <span className="checkbox-label">
                            Saya setuju dengan <Link to="/terms">Syarat & Ketentuan</Link>
                        </span>
                    </label>
                </div>

                <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    isLoading={isLoading}
                    disabled={!formData.agreeToTerms}
                >
                    Daftar Sekarang
                </Button>

                <p className="auth-redirect-text">
                    Sudah punya akun? <Link to="/login">Masuk disini</Link>
                </p>

                <div className="security-guarantee">
                    <ShieldCheck size={16} />
                    <span>Data Anda terenkripsi dan aman</span>
                </div>
            </form>
        </AuthLayout>
    );
};

export default RegisterPage;
