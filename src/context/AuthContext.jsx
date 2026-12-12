import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [phone, setPhone] = useState(() => localStorage.getItem("phone"));

  const login = (p) => {
    localStorage.setItem("phone", p);
    setPhone(p);
  };
  const logout = () => {
    localStorage.removeItem("phone");
    setPhone(null);
  };

  return (
    <AuthContext.Provider value={{ phone, isAuthed: !!phone, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
