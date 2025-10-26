import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { NovoClienteModal } from "@/components/forms/NovoClienteModal";
import { 
  Building2, 
  Search,
  MoreHorizontal,
  Users
} from "lucide-react";

// Mock data para clientes
const clientes = [
  {
    id: '1',
    nome: 'JE Chaves',
    email: 'contato@jechaves.com',
    plano: 'Premium',
    usuarios: 5,
    status: 'ativo',
    dataCadastro: '2024-01-15',
    ultimoAcesso: '2024-01-25'
  },
  {
    id: '2',
    nome: 'Chaveiro São Paulo',
    email: 'contato@chaveirosp.com',
    plano: 'Básico',
    usuarios: 2,
    status: 'ativo',
    dataCadastro: '2024-01-10',
    ultimoAcesso: '2024-01-24'
  },
  {
    id: '3',
    nome: 'Locksmith Pro',
    email: 'admin@locksmithpro.com',
    plano: 'Premium',
    usuarios: 8,
    status: 'ativo',
    dataCadastro: '2023-12-20',
    ultimoAcesso: '2024-01-25'
  },
  {
    id: '4',
    nome: 'Chaves & Cia',
    email: 'contato@chavesecia.com',
    plano: 'Básico',
    usuarios: 3,
    status: 'inativo',
    dataCadastro: '2023-11-05',
    ultimoAcesso: '2024-01-10'
  }
];

export default function AdminClientes() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const handleClienteClick = (clienteId: string) => {
    navigate(`/admin/clientes/${clienteId}`);
  };

  const getStatusBadge = (status: string) => {
    if (status === 'ativo') {
      return <Badge className="bg-success text-success-foreground">Ativo</Badge>;
    }
    return <Badge variant="secondary">Inativo</Badge>;
  };

  const getPlanoBadge = (plano: string) => {
    if (plano === 'Premium') {
      return <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">Premium</Badge>;
    }
    return <Badge variant="outline">Básico</Badge>;
  };

  const filteredClientes = clientes.filter(cliente =>
    cliente.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cliente.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Clientes</h2>
            <p className="text-gray-600">Gerencie todos os clientes do SaaS</p>
          </div>
          <NovoClienteModal />
        </div>

        {/* Filtros */}
        <Card className="shadow-soft">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nome ou email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-card"
              />
            </div>
          </CardContent>
        </Card>

        {/* Tabela de Clientes */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Lista de Clientes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Plano</TableHead>
                    <TableHead className="text-center">Usuários</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Data Cadastro</TableHead>
                    <TableHead>Último Acesso</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredClientes.map((cliente) => (
                    <TableRow 
                      key={cliente.id} 
                      className="hover:bg-muted/50 cursor-pointer"
                      onClick={() => handleClienteClick(cliente.id)}
                    >
                      <TableCell>
                        <div>
                          <p className="font-medium">{cliente.nome}</p>
                          <p className="text-sm text-muted-foreground">{cliente.email}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        {getPlanoBadge(cliente.plano)}
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{cliente.usuarios}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(cliente.status)}
                      </TableCell>
                      <TableCell className="text-sm">
                        {new Date(cliente.dataCadastro).toLocaleDateString('pt-BR')}
                      </TableCell>
                      <TableCell className="text-sm">
                        {new Date(cliente.ultimoAcesso).toLocaleDateString('pt-BR')}
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {filteredClientes.length === 0 && (
              <div className="text-center py-8">
                <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">Nenhum cliente encontrado</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
