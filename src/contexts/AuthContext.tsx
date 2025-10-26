import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useNavigate } from "react-router-dom";

type UserType = "user" | "admin" | null;

interface AuthContextType {
  isAuthenticated: boolean;
  userType: UserType;
  userName: string | null;
  login: (type: UserType, name?: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [userType, setUserType] = useState<UserType>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Carregar estado de autenticação do localStorage ao montar
    const storedAuth = localStorage.getItem("isAuthenticated") === "true";
    const storedUserType = localStorage.getItem("userType") as UserType;
    const storedUserName = localStorage.getItem("userName");

    if (storedAuth && storedUserType) {
      setIsAuthenticated(true);
      setUserType(storedUserType);
      setUserName(storedUserName);
    }
  }, []);

  const login = (type: UserType, name?: string) => {
    setIsAuthenticated(true);
    setUserType(type);
    setUserName(name || null);
    
    localStorage.setItem("isAuthenticated", "true");
    localStorage.setItem("userType", type || "");
    if (name) {
      localStorage.setItem("userName", name);
    }

    // Redirecionar baseado no tipo de usuário
    if (type === "admin") {
      navigate("/admin/dashboard");
    } else {
      navigate("/dashboard");
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUserType(null);
    setUserName(null);
    
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userType");
    localStorage.removeItem("userName");

    // Redirecionar baseado no tipo de usuário que estava logado
    if (userType === "admin") {
      navigate("/admin/login");
    } else {
      navigate("/login");
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, userType, userName, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
