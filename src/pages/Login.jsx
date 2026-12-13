import { useEffect, useRef, useState, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { loginUser, loginWithGoogle } from "../services/authService";
import UserContext from "../context/UserContext.jsx";



function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const returnTo = location.state?.from?.pathname || "/profile";
    const googleButtonRef = useRef(null);
    const emailRef = useRef(null);
    const { setUser } = useContext(UserContext);


    useEffect(() => {
        const token = localStorage.getItem("token");
        console.log("token:", token);

        if (token) {
            const destination = location.state?.from?.pathname || "/profile";
            console.log("destination:", destination);
            navigate(destination, { replace: true });
        }
    }, [location.state, navigate]);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const googleInitializedRef = useRef(false);
    useEffect(() => {
        function initializeGoogleButton() {
            if (!window.google?.accounts?.id || !googleButtonRef.current) {
                return false;
            }

            if (googleInitializedRef.current) {
                return true;
            }

            googleInitializedRef.current = true;

            window.google.accounts.id.initialize({
                client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
                callback: async (googleResponse) => {
                    try {
                        setError("");
                        setLoading(true);

                        const loginData = await loginWithGoogle(
                            googleResponse.credential
                        );

                        localStorage.setItem("token", loginData.token);
                        localStorage.setItem("user", JSON.stringify(loginData.user));
                        setUser(loginData.user);

                        navigate(returnTo, { replace: true });
                    } catch (error) {
                        setError(
                            error.response?.data?.message || error.message
                        );
                    } finally {
                        setLoading(false);
                    }
                },
            });

            window.google.accounts.id.renderButton(
                googleButtonRef.current,
                { theme: "outline", size: "large" }
            );

            return true;
        }

        if (initializeGoogleButton()) {
            return;
        }

        const timer = window.setInterval(() => {
            if (initializeGoogleButton()) {
                window.clearInterval(timer);
            }
        }, 100);

        return () => window.clearInterval(timer);
    }, [navigate, returnTo]);

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        try {
            setLoading(true);
            setMessage("");
            setError("");


            const loginData = await loginUser(formData);
            console.log("Login successful:", loginData);

            localStorage.setItem("token", loginData.token);
            localStorage.setItem("user", JSON.stringify(loginData.user));
            setUser(loginData.user);

            setMessage("Login successful.");
            navigate(returnTo, { replace: true });
        } catch (error) {
            console.error("Login error:", error);
            setError(error.message);

        } finally {
            console.log("Login process completed.");
            setLoading(false);
        }
    }
    useEffect(() => {
        emailRef.current.focus();
    }, []);
    return (
        <section>
            <h1>Login</h1>

            <form onSubmit={handleSubmit}>
                <label>
                    Email
                    <input ref={emailRef}
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </label>

                <label>
                    Password
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </label>

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>

            </form>
            <div ref={googleButtonRef}></div>
            {message && <p>{message}</p>}
            {error && <p className="error-message">{error}</p>}
        </section>
    );

}

//  console.log(destination);

export default Login;
