import { useState } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  Users, 
  Search,
  UserPlus,
  MoreVertical,
  CheckCircle,
  XCircle,
  Shield,
  User
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Tipos
type Usuario = {
  id: string;
  nome: string;
  email: string;
  cliente: string;
  perfil: string;
  status: string;
  ultimoAcesso: string;
  dataCriacao: string;
};

// Mock data para usuários
const usuarios: Usuario[] = [
  {
    id: '1',
    nome: 'José Eduardo',
    email: 'jose.eduardo@jechaves.com',
    cliente: 'JE Chaves',
    perfil: 'admin',
    status: 'ativo',
    ultimoAcesso: '2024-01-28 14:30',
    dataCriacao: '2024-01-01'
  },
  {
    id: '2',
    nome: 'Maria Silva',
    email: 'maria.silva@jechaves.com',
    cliente: 'JE Chaves',
    perfil: 'operador',
    status: 'ativo',
    ultimoAcesso: '2024-01-27 10:15',
    dataCriacao: '2024-01-15'
  },
  {
    id: '3',
    nome: 'Carlos Santos',
    email: 'carlos@chaveirosp.com',
    cliente: 'Chaveiro São Paulo',
    perfil: 'admin',
    status: 'ativo',
    ultimoAcesso: '2024-01-26 16:45',
    dataCriacao: '2024-01-05'
  },
  {
    id: '4',
    nome: 'Ana Costa',
    email: 'ana@locksmithpro.com',
    cliente: 'Locksmith Pro',
    perfil: 'admin',
    status: 'ativo',
    ultimoAcesso: '2024-01-28 09:20',
    dataCriacao: '2024-01-10'
  },
  {
    id: '5',
    nome: 'Pedro Oliveira',
    email: 'pedro@chavesecia.com',
    cliente: 'Chaves & Cia',
    perfil: 'operador',
    status: 'inativo',
    ultimoAcesso: '2024-01-15 18:00',
    dataCriacao: '2024-01-08'
  },
  {
    id: '6',
    nome: 'Juliana Mendes',
    email: 'juliana@locksmithpro.com',
    cliente: 'Locksmith Pro',
    perfil: 'visualizador',
    status: 'ativo',
    ultimoAcesso: '2024-01-27 13:30',
    dataCriacao: '2024-01-20'
  },
];

export default function AdminUsuarios() {
  const [searchTerm, setSearchTerm] = useState("");

  const getPerfilBadge = (perfil: string) => {
    switch (perfil) {
      case 'admin':
        return (
          <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white flex items-center gap-1 w-fit">
            <Shield className="h-3 w-3" />
            Admin
          </Badge>
        );
      case 'operador':
        return (
          <Badge className="bg-blue-500 text-white flex items-center gap-1 w-fit">
            <User className="h-3 w-3" />
            Operador
          </Badge>
        );
      case 'visualizador':
        return (
          <Badge variant="outline" className="flex items-center gap-1 w-fit">
            <User className="h-3 w-3" />
            Visualizador
          </Badge>
        );
      default:
        return <Badge variant="outline">{perfil}</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    if (status === 'ativo') {
      return (
        <Badge className="bg-success text-success-foreground flex items-center gap-1 w-fit">
          <CheckCircle className="h-3 w-3" />
          Ativo
        </Badge>
      );
    }
    return (
      <Badge variant="secondary" className="flex items-center gap-1 w-fit">
        <XCircle className="h-3 w-3" />
        Inativo
      </Badge>
    );
  };

  const filteredUsuarios = usuarios.filter(usuario =>
    usuario.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    usuario.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    usuario.cliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
    usuario.perfil.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleNovoUsuario = () => {
    alert('Modal de novo usuário será implementado');
  };

  const handleEditarUsuario = (usuario: Usuario) => {
    alert(`Editar usuário: ${usuario.nome}`);
  };

  const handleAlterarStatus = (usuario: Usuario) => {
    alert(`Alterar status do usuário: ${usuario.nome}`);
  };

  const handleRedefinirSenha = (usuario: Usuario) => {
    alert(`Redefinir senha do usuário: ${usuario.nome}`);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Usuários</h2>
            <p className="text-gray-600">Gerencie todos os usuários do sistema</p>
          </div>
          <Button 
            onClick={handleNovoUsuario}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:opacity-90"
          >
            <UserPlus className="h-4 w-4 mr-2" />
            Novo Usuário
          </Button>
        </div>

        {/* Resumo */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="border-purple-200">
            <CardContent className="p-4 text-center">
              <Users className="h-6 w-6 text-purple-600 mx-auto mb-2" />
              <p className="text-2xl font-bold">{usuarios.length}</p>
              <p className="text-xs text-muted-foreground">Total de Usuários</p>
            </CardContent>
          </Card>

          <Card className="border-success/20">
            <CardContent className="p-4 text-center">
              <CheckCircle className="h-6 w-6 text-success mx-auto mb-2" />
              <p className="text-2xl font-bold">{usuarios.filter(u => u.status === 'ativo').length}</p>
              <p className="text-xs text-muted-foreground">Usuários Ativos</p>
            </CardContent>
          </Card>

          <Card className="border-blue-200">
            <CardContent className="p-4 text-center">
              <Shield className="h-6 w-6 text-blue-500 mx-auto mb-2" />
              <p className="text-2xl font-bold">{usuarios.filter(u => u.perfil === 'admin').length}</p>
              <p className="text-xs text-muted-foreground">Administradores</p>
            </CardContent>
          </Card>

          <Card className="border-gray-200">
            <CardContent className="p-4 text-center">
              <User className="h-6 w-6 text-gray-600 mx-auto mb-2" />
              <p className="text-2xl font-bold">{usuarios.filter(u => u.perfil === 'operador').length}</p>
              <p className="text-xs text-muted-foreground">Operadores</p>
            </CardContent>
          </Card>
        </div>

        {/* Filtro */}
        <Card className="shadow-soft">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nome, email, cliente ou perfil..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-card"
              />
            </div>
          </CardContent>
        </Card>

        {/* Tabela de Usuários */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Lista de Usuários
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Perfil</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Último Acesso</TableHead>
                    <TableHead>Data de Criação</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsuarios.map((usuario) => (
                    <TableRow key={usuario.id} className="hover:bg-muted/50">
                      <TableCell>
                        <p className="font-medium">{usuario.nome}</p>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {usuario.email}
                      </TableCell>
                      <TableCell>
                        <p className="text-sm">{usuario.cliente}</p>
                      </TableCell>
                      <TableCell>
                        {getPerfilBadge(usuario.perfil)}
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(usuario.status)}
                      </TableCell>
                      <TableCell className="text-sm">
                        {new Date(usuario.ultimoAcesso).toLocaleString('pt-BR')}
                      </TableCell>
                      <TableCell className="text-sm">
                        {new Date(usuario.dataCriacao).toLocaleDateString('pt-BR')}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleEditarUsuario(usuario)}>
                              Editar
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleAlterarStatus(usuario)}>
                              {usuario.status === 'ativo' ? 'Desativar' : 'Ativar'}
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleRedefinirSenha(usuario)}>
                              Redefinir Senha
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {filteredUsuarios.length === 0 && (
              <div className="text-center py-8">
                <Users className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">Nenhum usuário encontrado</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
