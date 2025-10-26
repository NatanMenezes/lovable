import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import Produtos from "./pages/Produtos";
import ProdutoDetalhes from "./pages/ProdutoDetalhes";
import Movimentacoes from "./pages/Movimentacoes";
import Fornecedores from "./pages/Fornecedores";
import FornecedorDetalhes from "./pages/FornecedorDetalhes";
import Relatorios from "./pages/Relatorios";
import Configuracoes from "./pages/Configuracoes";
import UserLogin from "./pages/UserLogin";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboardSimple from "./pages/AdminDashboardSimple";
import AdminClientes from "./pages/AdminClientes";
import AdminClienteDetalhes from "./pages/AdminClienteDetalhes";
import AdminPagamentos from "./pages/AdminPagamentos";
import AdminUsuarios from "./pages/AdminUsuarios";
import AdminPlanos from "./pages/AdminPlanos";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Componente de proteção de rota para usuários
const ProtectedUserRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
  const userType = localStorage.getItem("userType");
  
  if (!isAuthenticated || userType !== "user") {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

// Componente de proteção de rota para administradores
const ProtectedAdminRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
  const userType = localStorage.getItem("userType");
  
  if (!isAuthenticated || userType !== "admin") {
    return <Navigate to="/admin/login" replace />;
  }
  
  return <>{children}</>;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* Rotas públicas */}
            <Route path="/login" element={<UserLogin />} />
            <Route path="/admin/login" element={<AdminLogin />} />
          
          {/* Rotas do admin (com AdminLayout) */}
          <Route 
            path="/admin" 
            element={
              <ProtectedAdminRoute>
                <AdminDashboardSimple />
              </ProtectedAdminRoute>
            } 
          />
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedAdminRoute>
                <AdminDashboardSimple />
              </ProtectedAdminRoute>
            } 
          />
          <Route 
            path="/admin/clientes" 
            element={
              <ProtectedAdminRoute>
                <AdminClientes />
              </ProtectedAdminRoute>
            } 
          />
          <Route 
            path="/admin/clientes/:id" 
            element={
              <ProtectedAdminRoute>
                <AdminClienteDetalhes />
              </ProtectedAdminRoute>
            } 
          />
          <Route 
            path="/admin/pagamentos" 
            element={
              <ProtectedAdminRoute>
                <AdminPagamentos />
              </ProtectedAdminRoute>
            } 
          />
          <Route 
            path="/admin/usuarios" 
            element={
              <ProtectedAdminRoute>
                <AdminUsuarios />
              </ProtectedAdminRoute>
            } 
          />
          <Route 
            path="/admin/planos" 
            element={
              <ProtectedAdminRoute>
                <AdminPlanos />
              </ProtectedAdminRoute>
            } 
          />
          <Route 
            path="/admin/relatorios" 
            element={
              <ProtectedAdminRoute>
                <AdminDashboardSimple />
              </ProtectedAdminRoute>
            } 
          />
          <Route 
            path="/admin/configuracoes" 
            element={
              <ProtectedAdminRoute>
                <AdminDashboardSimple />
              </ProtectedAdminRoute>
            } 
          />
          
          {/* Rotas do usuário (com Layout) */}
          <Route
            path="/"
            element={
              <ProtectedUserRoute>
                <Layout>
                  <Dashboard />
                </Layout>
              </ProtectedUserRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedUserRoute>
                <Layout>
                  <Dashboard />
                </Layout>
              </ProtectedUserRoute>
            }
          />
          <Route
            path="/produtos"
            element={
              <ProtectedUserRoute>
                <Layout>
                  <Produtos />
                </Layout>
              </ProtectedUserRoute>
            }
          />
          <Route
            path="/produtos/:id"
            element={
              <ProtectedUserRoute>
                <Layout>
                  <ProdutoDetalhes />
                </Layout>
              </ProtectedUserRoute>
            }
          />
          <Route
            path="/movimentacoes"
            element={
              <ProtectedUserRoute>
                <Layout>
                  <Movimentacoes />
                </Layout>
              </ProtectedUserRoute>
            }
          />
          <Route
            path="/fornecedores"
            element={
              <ProtectedUserRoute>
                <Layout>
                  <Fornecedores />
                </Layout>
              </ProtectedUserRoute>
            }
          />
          <Route
            path="/fornecedores/:id"
            element={
              <ProtectedUserRoute>
                <Layout>
                  <FornecedorDetalhes />
                </Layout>
              </ProtectedUserRoute>
            }
          />
          <Route
            path="/relatorios"
            element={
              <ProtectedUserRoute>
                <Layout>
                  <Relatorios />
                </Layout>
              </ProtectedUserRoute>
            }
          />
          <Route
            path="/configuracoes"
            element={
              <ProtectedUserRoute>
                <Layout>
                  <Configuracoes />
                </Layout>
              </ProtectedUserRoute>
            }
          />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
