import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// Un composant de route privée qui vérifie si l'utilisateur est authentifié avant de rendre les enfants. Si l'utilisateur n'est pas authentifié, il est redirigé vers la page de connexion. Affiche également un indicateur de chargement pendant que l'état d'authentification est en cours de vérification.
const PrivateRoute = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen gap-4">
                <span className="loading loading-spinner loading-lg text-primary"></span>
                <p className="text-lg">Chargement...</p>
            </div>
        );
    }

    return user ? children : <Navigate to="/login" replace />;
};

export default PrivateRoute;