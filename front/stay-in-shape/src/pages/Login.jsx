import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../Auth.css"

function Login() {
    const navigate = useNavigate();

    const [loginForm, setLoginForm] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");

    function handleChange(e) {
        setLoginForm({
        ...loginForm,
        [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        try {
        const res = await fetch("http://localhost:3000/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(loginForm)
        });

        const data = await res.json();

        if (!res.ok) {
            setError(data.message || "Erreur lors de la connexion");
            return;
        }
        //on enregistre le token
        localStorage.setItem("token", data.data.token);

        alert("Connexion réussie !");
        navigate("/dashboard");

        } catch (error) {
        setError("Impossible de se connecter au serveur");
        };

    }
    return (
        <div>
            <div className="auth-container">
        <h1>Connexion</h1>
                <form onSubmit={handleSubmit}>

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
                    <button type="submit">Se Connecter</button>

                </form>
                <div className="redirect-div">
                    <Link className="auth-redirect-btn" to="/auth/register">Pas encore inscrit ?</Link>
                </div>
            </div>
            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
  );
}
export default Login;

                    
