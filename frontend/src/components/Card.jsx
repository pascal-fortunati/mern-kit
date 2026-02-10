// Un simple composant Card pour encapsuler le contenu dans une carte stylisée
const Card = ({ children, title, className = '' }) => {
    return (
        <div className={`card bg-base-100 shadow-xl ${className}`}>
            <div className="card-body">
                {title && <h2 className="card-title">{title}</h2>}
                {children}
            </div>
        </div>
    );
};

export default Card;