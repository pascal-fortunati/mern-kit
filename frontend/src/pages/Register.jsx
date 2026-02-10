import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Card from '../components/Card';
import Input from '../components/Input';
import { PersonAdd, Error as ErrorIcon } from '@mui/icons-material';

// Page d'inscription avec validation côté client et gestion des erreurs
const Register = () => {
    const navigate = useNavigate();
    const { register } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        firstname: '',
        lastname: ''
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

        // Validation
        const newErrors = {};
        if (!formData.firstname) newErrors.firstname = 'Prénom requis';
        if (!formData.lastname) newErrors.lastname = 'Nom requis';
        if (!formData.email) newErrors.email = 'Email requis';
        if (!formData.password) newErrors.password = 'Mot de passe requis';
        if (formData.password.length < 6) {
            newErrors.password = 'Le mot de passe doit contenir au moins 6 caractères';
        }
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setIsLoading(false);
            return;
        }

        // Enlever confirmPassword avant d'envoyer au backend
        const { confirmPassword, ...userData } = formData;
        const result = await register(userData);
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
                <Card title="Inscription" className="shadow-2xl">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {errors.form && (
                            <div className="alert alert-error">
                                <ErrorIcon />
                                <span>{errors.form}</span>
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                label="Prénom"
                                type="text"
                                name="firstname"
                                value={formData.firstname}
                                onChange={handleChange}
                                error={errors.firstname}
                                placeholder="Jean"
                                required
                            />

                            <Input
                                label="Nom"
                                type="text"
                                name="lastname"
                                value={formData.lastname}
                                onChange={handleChange}
                                error={errors.lastname}
                                placeholder="Dupont"
                                required
                            />
                        </div>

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

                        <Input
                            label="Confirmer le mot de passe"
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            error={errors.confirmPassword}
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
                                    <PersonAdd />
                                    S'inscrire
                                </>
                            )}
                        </button>

                        <p className="text-center text-sm">
                            Déjà un compte ?{' '}
                            <Link to="/login" className="link link-primary font-semibold">
                                Connectez-vous
                            </Link>
                        </p>
                    </form>
                </Card>
            </div>
        </div>
    );
};

export default Register;