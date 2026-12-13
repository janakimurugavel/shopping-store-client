import { useContext } from "react";
import UserContext from "../context/UserContext.jsx";
function Profile() {
    // const savedUser = localStorage.getItem("user");
    // const user = savedUser ? JSON.parse(savedUser) : null;
    const { user } = useContext(UserContext)


    if (!user) {
        return <p>Profile information is not available. Please login again.</p>;
    }

    return (
        <section>
            <h1>My Profile</h1>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
            <p>Role: {user.role}</p>
        </section>
    );
}

export default Profile;