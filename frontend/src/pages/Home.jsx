import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
    Security,
    Speed,
    Devices,
    Storage,
    Rocket,
    Build,
    Dashboard,
    PersonAdd,
    Login
} from '@mui/icons-material';

// Page d'accueil avec une section héroïque et une section de fonctionnalités
const Home = () => {
    const { isAuthenticated } = useAuth();

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <div className="hero bg-base-200 min-h-[60vh]">
                <div className="hero-content text-center">
                    <div className="max-w-3xl">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">MERN Starter Kit</h1>
                        <p className="text-xl md:text-2xl mb-8">
                            Un kit complet pour démarrer rapidement vos projets avec
                            MySQL, Express, React et Node.js
                        </p>

                        {!isAuthenticated && (
                            <div className="flex flex-wrap gap-4 justify-center">
                                <Link to="/register" className="btn btn-primary btn-lg gap-2">
                                    <PersonAdd />
                                    Commencer
                                </Link>
                                <Link to="/login" className="btn btn-outline btn-lg gap-2">
                                    <Login />
                                    Se connecter
                                </Link>
                            </div>
                        )}

                        {isAuthenticated && (
                            <div className="flex justify-center">
                                <Link to="/dashboard" className="btn btn-primary btn-lg gap-2">
                                    <Dashboard />
                                    Accéder au tableau de bord
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="py-16 bg-base-100">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12">Fonctionnalités</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                            <div className="card-body items-center text-center">
                                <Security className="text-primary text-6xl mb-4" />
                                <h3 className="card-title">Authentification sécurisée</h3>
                                <p>Système d'authentification complet avec JWT et bcrypt</p>
                            </div>
                        </div>

                        {/* Feature 2 */}
                        <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                            <div className="card-body items-center text-center">
                                <Speed className="text-secondary text-6xl mb-4" />
                                <h3 className="card-title">Développement rapide</h3>
                                <p>Configuration Vite pour un rechargement instantané</p>
                            </div>
                        </div>

                        {/* Feature 3 */}
                        <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                            <div className="card-body items-center text-center">
                                <Devices className="text-accent text-6xl mb-4" />
                                <h3 className="card-title">Design responsive</h3>
                                <p>Interface moderne qui s'adapte à tous les écrans</p>
                            </div>
                        </div>

                        {/* Feature 4 */}
                        <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                            <div className="card-body items-center text-center">
                                <Storage className="text-info text-6xl mb-4" />
                                <h3 className="card-title">Base de données MySQL</h3>
                                <p>Configuration prête pour MySQL avec pool de connexions</p>
                            </div>
                        </div>

                        {/* Feature 5 */}
                        <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                            <div className="card-body items-center text-center">
                                <Rocket className="text-success text-6xl mb-4" />
                                <h3 className="card-title">Production ready</h3>
                                <p>Prêt à être déployé en production</p>
                            </div>
                        </div>

                        {/* Feature 6 */}
                        <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                            <div className="card-body items-center text-center">
                                <Build className="text-warning text-6xl mb-4" />
                                <h3 className="card-title">Facilement extensible</h3>
                                <p>Architecture modulaire facile à personnaliser</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
