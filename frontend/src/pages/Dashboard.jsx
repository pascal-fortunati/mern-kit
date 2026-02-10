import { useAuth } from '../contexts/AuthContext';
import Card from '../components/Card';
import {
    Person,
    Email,
    BarChart,
    History,
    CheckCircle,
    Security,
    Speed,
    Devices,
    CloudDone,
    BuildCircle
} from '@mui/icons-material';

// Page de tableau de bord avec des cartes d'information et des statistiques fictives
const Dashboard = () => {
    const { user } = useAuth();

    return (
        <div className="min-h-screen bg-base-200">
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-4xl font-bold mb-8">Tableau de bord</h1>

                {/* Carte de bienvenue */}
                <Card title="Bienvenue !" className="mb-6">
                    <div className="space-y-3">
                        <div className="flex items-center gap-3">
                            <Person className="text-primary" />
                            <div>
                                <span className="font-semibold">Nom complet : </span>
                                <span>{user?.firstname} {user?.lastname}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Email className="text-primary" />
                            <div>
                                <span className="font-semibold">Email : </span>
                                <span>{user?.email}</span>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Grille de statistiques */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <Card title="Statistiques">
                        <div className="flex items-center gap-4">
                            <BarChart className="text-primary text-5xl" />
                            <p className="text-base-content/70">Aucune statistique pour le moment</p>
                        </div>
                    </Card>

                    <Card title="Activité récente">
                        <div className="flex items-center gap-4">
                            <History className="text-secondary text-5xl" />
                            <p className="text-base-content/70">Aucune activité récente</p>
                        </div>
                    </Card>
                </div>

                {/* Carte À propos */}
                <Card title="À propos de ce kit">
                    <p className="mb-4 text-base-content/80">
                        Ce starter kit MERN contient tout ce dont vous avez besoin pour démarrer
                        rapidement un projet avec MySQL, Express, React et Node.js.
                    </p>
                    <div className="space-y-2">
                        <div className="flex items-center gap-3">
                            <CheckCircle className="text-success" />
                            <span>Authentification complète (JWT)</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Security className="text-success" />
                            <span>Routes protégées</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <BuildCircle className="text-success" />
                            <span>Gestion d'état avec Context API</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Devices className="text-success" />
                            <span>Design responsive</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Speed className="text-success" />
                            <span>Configuration Vite</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <CloudDone className="text-success" />
                            <span>Tailwind CSS v4 & DaisyUI v5</span>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;
