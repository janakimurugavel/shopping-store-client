import { NavLink, useNavigate } from "react-router-dom";

function Menu() {
    const navigate = useNavigate();
    const isLoggedIn = Boolean(localStorage.getItem("token"));

    function handleLogout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login", { replace: true });
    }

    return (
        <nav className="menu" aria-label="Main menu">
            <NavLink to="/" end>Home</NavLink>
            {isLoggedIn ? (
                <>
                    <NavLink to="/profile">Profile</NavLink>
                    <NavLink to="/cart">Cart</NavLink>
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