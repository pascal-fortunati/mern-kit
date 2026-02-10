const API_URL = 'http://localhost:5000/api';

// Configuration pour les requêtes avec authentification
const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` })
    };
};

// Gestion des erreurs
const handleResponse = async (response) => {
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Une erreur est survenue');
    }

    return data;
};

// Service d'authentification
export const authService = {
    // Inscription
    register: async (userData) => {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });

        const data = await handleResponse(response);

        if (data.token) {
            localStorage.setItem('token', data.token);
        }

        return data;
    },

    // Connexion
    login: async (credentials) => {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials)
        });

        const data = await handleResponse(response);

        if (data.token) {
            localStorage.setItem('token', data.token);
        }

        return data;
    },

    // Récupérer le profil utilisateur
    getProfile: async () => {
        const response = await fetch(`${API_URL}/auth/me`, {
            headers: getAuthHeaders()
        });

        return handleResponse(response);
    },

    // Déconnexion
    logout: () => {
        localStorage.removeItem('token');
    },

    // Vérifier si l'utilisateur est connecté
    isAuthenticated: () => {
        return !!localStorage.getItem('token');
    }
};