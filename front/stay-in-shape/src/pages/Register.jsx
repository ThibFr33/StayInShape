import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../Auth.css"

function Register() {
    const navigate = useNavigate();

    const [registerForm, setRegisterForm] = useState({
        username: "",
        email: "",
        password: "",
        age: "",
        sexe: "autre",
        height: ""
    });

    const [error, setError] = useState("");

    function handleChange(e) {
        setRegisterForm({
        ...registerForm,
        [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        try {
        const res = await fetch("http://localhost:3000/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(registerForm)
        });

        const data = await res.json();

        if (!res.ok) {
            setError(data.message || "Erreur lors de l'inscription");
            return;
        }

        alert("Compte créé avec succès !");
        navigate("/auth/login");

        } catch (error) {
        setError("Impossible de se connecter au serveur");
        };

    }
    return (
        <div>
            <div className="auth-container">
        <h1>Inscription</h1>
                <form onSubmit={handleSubmit}>
                    
                    <input
                    name="username"
                    placeholder="Nom d'utilisateur"
                    onChange={handleChange}
                    />

                    <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    onChange={handleChange}
                    />

                    <input
                    name="password"
                    type="password"
                    placeholder="Mot de passe"
                    onChange={handleChange}
                    />

                    <input
                    name="age"
                    type="number"
                    placeholder="Âge"
                    onChange={handleChange}
                    />

                    <select name="sexe" value={registerForm.sexe} onChange={handleChange}>
                    <option value="masculin">Masculin</option>
                    <option value="feminin">Féminin</option>
                    <option value="autre">Autre</option>
                    </select>

                    <input
                    name="height"
                    type="number"
                    step="0.01"
                    placeholder="Taille (en mètres)"
                    onChange={handleChange}
                    />

                    <button type="submit">Créer mon compte</button>

                </form>
                <div className="redirect-div">
                    <Link className="auth-redirect-btn" to="/auth/login">Déjà inscrit ?</Link>
                </div>
            </div>
            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
  );
}
export default Register;
