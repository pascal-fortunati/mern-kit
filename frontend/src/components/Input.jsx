// Un simple composant d'entrée qui gère les erreurs et les étiquettes
const Input = ({ label, error, ...props }) => {
    return (
        <div className="form-control w-full">
            {label && (
                <label className="label">
                    <span className="label-text font-medium">{label}</span>
                </label>
            )}
            <input
                className={`input input-bordered w-full ${error ? 'input-error' : ''}`}
                {...props}
            />
            {error && (
                <label className="label">
                    <span className="label-text-alt text-error">{error}</span>
                </label>
            )}
        </div>
    );
};

export default Input;
