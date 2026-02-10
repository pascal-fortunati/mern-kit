import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Card from '../components/Card';
import Input from '../components/Input';
import { Login as LoginIcon, Error as ErrorIcon } from '@mui/icons-material';

// Page de connexion pour les utilisateurs
const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        // Effacer l'erreur du champ modifié
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        setIsLoading(true);

        // Validation simple
        const newErrors = {};
        if (!formData.email) newErrors.email = 'Email requis';
        if (!formData.password) newErrors.password = 'Mot de passe requis';

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setIsLoading(false);
            return;
        }

        const result = await login(formData);
        setIsLoading(false);

        if (result.success) {
            navigate('/dashboard');
        } else {
            setErrors({ form: result.error });
        }
    };

    return (
        <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <Card title="Connexion" className="shadow-2xl">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {errors.form && (
                            <div className="alert alert-error">
                                <ErrorIcon />
                                <span>{errors.form}</span>
                            </div>
                        )}

                        <Input
                            label="Email"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            error={errors.email}
                            placeholder="votre@email.com"
                            required
                        />

                        <Input
                            label="Mot de passe"
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            error={errors.password}
                            placeholder="••••••••"
                            required
                        />

                        <button
                            type="submit"
                            className="btn btn-primary w-full"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <span className="loading loading-spinner"></span>
                            ) : (
                                <>
                                    <LoginIcon />
                                    Se connecter
                                </>
                            )}
                        </button>

                        <p className="text-center text-sm">
                            Pas encore de compte ?{' '}
                            <Link to="/register" className="link link-primary font-semibold">
                                Inscrivez-vous
                            </Link>
                        </p>
                    </form>
                </Card>
            </div>
        </div>
    );
};

export default Login;
