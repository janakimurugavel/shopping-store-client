import { createContext, useState } from "react";

const UserContext = createContext(null);

export function UserProvider({ children }) {
    const savedUser = localStorage.getItem("user");
    const initialUser = savedUser ? JSON.parse(savedUser) : null;

    const [user, setUser] = useState(initialUser);

    return (
        <UserContext.Provider value={{ user, setUser }}>
            {children}
        </UserContext.Provider>
    );
}

export default UserContext;