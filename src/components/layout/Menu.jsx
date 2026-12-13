import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import UserContext from "../../context/UserContext.jsx";

function Menu() {
    const navigate = useNavigate();
    // const isLoggedIn = Boolean(localStorage.getItem("token"));
    const { user, setUser } = useContext(UserContext);

    function handleLogout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
        navigate("/login", { replace: true });
    }

    return (
        <nav className="menu" aria-label="Main menu">
            <NavLink to="/" end>Home</NavLink>
            {user ? (
                <>
                    <NavLink to="/profile">Profile</NavLink>
                    <NavLink to="/cart">Cart</NavLink>
                    <span>Hi, {user.name}</span>
                    <button type="button" onClick={handleLogout}>
                        Logout
                    </button>
                </>
            ) : (
                <>
                    <NavLink to="/login">Login</NavLink>
                    <NavLink to="/register">Register</NavLink>
                </>
            )}

        </nav>
    );
}

export default Menu;