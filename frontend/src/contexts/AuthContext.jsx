import { createContext, useState, useContext, useEffect } from 'react';
import { authService } from '../services/api';

// Contexte d'authentification
const AuthContext = createContext(null);

// Fournisseur d'authentification
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Vérifier l'authentification au chargement
    useEffect(() => {
        const checkAuth = async () => {
            if (authService.isAuthenticated()) {
                try {
                    const data = await authService.getProfile();
                    setUser(data.user);
                } catch (err) {
                    authService.logout();
                    setUser(null);
                }
            }
            setLoading(false);
        };

        checkAuth();
    }, []);

    // Inscription
    const register = async (userData) => {
        setError(null);
        try {
            const data = await authService.register(userData);
            setUser(data.user);
            return { success: true };
        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        }
    };

    // Connexion
    const login = async (credentials) => {
        setError(null);
        try {
            const data = await authService.login(credentials);
            setUser(data.user);
            return { success: true };
        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        }
    };

    // Déconnexion
    const logout = () => {
        authService.logout();
        setUser(null);
    };

    const value = {
        user,
        loading,
        error,
        register,
        login,
        logout,
        isAuthenticated: !!user
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Hook personnalisé pour utiliser le contexte d'authentification
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth doit être utilisé à l’intérieur d’un AuthProvider');
    }
    return context;
};