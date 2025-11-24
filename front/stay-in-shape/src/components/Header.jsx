import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import "../App.css";

 function Header() {
  const { isLogged, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/auth/login");
  }

  return (
    <header className="header">
      <h1 className="logo">Stay In Shape</h1>

      <nav className="auth-nav">
        {isLogged ? (
          <Link className="logout-btn" to="/auth/login" onClick={handleLogout}> Me déconnecter</Link>
        ) : (
          <>
            <Link className="nav-btn" to="/auth/login">Connexion</Link>
            <Link className="nav-btn" to="/auth/register">Inscription</Link>
          </>
        )}
      </nav>
    </header>
  );
}
export default Header;