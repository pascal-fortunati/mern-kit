import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { AccountCircle, Logout, Login, PersonAdd, LightMode, DarkMode } from '@mui/icons-material';
import { useState, useEffect } from 'react';

// Une simple barre de navigation qui affiche les liens de connexion/inscription ou les informations de l'utilisateur connecté et un bouton de déconnexion. Utilise les icônes de Material UI pour une meilleure expérience utilisateur.
const Navbar = () => {
    const { user, logout } = useAuth();
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    return (
        <div className="navbar bg-base-100 shadow-lg">
            <div className="navbar-start">
                <Link to="/" className="btn btn-ghost text-xl font-bold text-primary">
                    MERN Kit
                </Link>
            </div>

            <div className="navbar-end gap-2">
                <label className="swap swap-rotate">
                    <input
                        type="checkbox"
                        className="theme-controller"
                        value="dark"
                        checked={theme === 'dark'}
                        onChange={toggleTheme}
                    />
                    <LightMode className="swap-off h-6 w-6 fill-current" />
                    <DarkMode className="swap-on h-6 w-6 fill-current" />
                </label>
                {user ? (
                    <>
                        <div className="flex items-center gap-2 mr-2">
                            <AccountCircle className="text-primary" />
                            <span className="font-semibold">
                                {user.firstname} {user.lastname}
                            </span>
                        </div>
                        <button onClick={logout} className="btn btn-outline btn-sm">
                            <Logout className="w-4 h-4" />
                            Déconnexion
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="btn btn-ghost btn-sm">
                            <Login className="w-4 h-4" />
                            Connexion
                        </Link>
                        <Link to="/register" className="btn btn-primary btn-sm">
                            <PersonAdd className="w-4 h-4" />
                            Inscription
                        </Link>
                    </>
                )}
            </div>
        </div>
    );
};

export default Navbar;
