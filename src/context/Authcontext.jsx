import { createContext, useState } from "react";

export const Authcontext = createContext();

const Authprovider = ({ children }) => {
  const [user, setuser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  const register = async (name, email, password) => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message);
    }

    setuser(data);
    localStorage.setItem("user", JSON.stringify(data));
    return data;
  };

  const login = async (email, password) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      setuser(data);
      localStorage.setItem("user", JSON.stringify(data));
      return { success: true };
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  const logout = () => {
    setuser(null);
    localStorage.removeItem("user");
  };

  return (
    <Authcontext.Provider value={{ user, login, logout, register }}>
      {children}
    </Authcontext.Provider>
  );
};

export default Authprovider;
