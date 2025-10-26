import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NovoClienteModal } from "@/components/forms/NovoClienteModal";
import { DetalhePagamentoModal } from "@/components/forms/DetalhePagamentoModal";
import { 
  Users, 
  Building2, 
  TrendingUp, 
  DollarSign, 
  Search,
  MoreHorizontal,
  UserCheck,
  UserX,
  LogOut,
  Shield,
  CreditCard,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle
} from "lucide-react";
import { useNavigate } from "react-router-dom";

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

// Mock data para pagamentos
const pagamentos = [
  {
    id: '1',
    cliente: 'JE Chaves',
    plano: 'Premium',
    valor: 199.00,
    vencimento: '2024-02-01',
    pagamento: '2024-01-28',
    status: 'pago',
    metodoPagamento: 'Cartão de Crédito',
    numeroNota: 'NF-2024-001'
  },
  {
    id: '2',
    cliente: 'Chaveiro São Paulo',
    plano: 'Básico',
    valor: 99.00,
    vencimento: '2024-02-05',
    pagamento: null,
    status: 'pendente',
    metodoPagamento: 'Boleto',
    numeroNota: 'NF-2024-002'
  },
  {
    id: '3',
    cliente: 'Locksmith Pro',
    plano: 'Premium',
    valor: 199.00,
    vencimento: '2024-02-10',
    pagamento: '2024-02-09',
    status: 'pago',
    metodoPagamento: 'PIX',
    numeroNota: 'NF-2024-003'
  },
  {
    id: '4',
    cliente: 'Chaves & Cia',
    plano: 'Básico',
    valor: 99.00,
    vencimento: '2024-01-20',
    pagamento: null,
    status: 'vencido',
    metodoPagamento: 'Boleto',
    numeroNota: 'NF-2024-004'
  },
  {
    id: '5',
    cliente: 'JE Chaves',
    plano: 'Premium',
    valor: 199.00,
    vencimento: '2024-03-01',
    pagamento: null,
    status: 'agendado',
    metodoPagamento: 'Cartão de Crédito',
    numeroNota: 'NF-2024-005'
  },
  {
    id: '6',
    cliente: 'Locksmith Pro',
    plano: 'Premium',
    valor: 199.00,
    vencimento: '2024-01-15',
    pagamento: null,
    status: 'cancelado',
    metodoPagamento: 'PIX',
    numeroNota: 'NF-2024-006'
  }
];

export default function AdminDashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchPagamento, setSearchPagamento] = useState("");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userType");
    localStorage.removeItem("isAuthenticated");
    navigate("/admin/login");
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

  const getStatusPagamentoBadge = (status: string) => {
    switch (status) {
      case 'pago':
        return (
          <Badge className="bg-success text-success-foreground flex items-center gap-1 w-fit">
            <CheckCircle className="h-3 w-3" />
            Pago
          </Badge>
        );
      case 'pendente':
        return (
          <Badge className="bg-amber-500 text-white flex items-center gap-1 w-fit">
            <Clock className="h-3 w-3" />
            Pendente
          </Badge>
        );
      case 'vencido':
        return (
          <Badge variant="destructive" className="flex items-center gap-1 w-fit">
            <XCircle className="h-3 w-3" />
            Vencido
          </Badge>
        );
      case 'agendado':
        return (
          <Badge className="bg-blue-500 text-white flex items-center gap-1 w-fit">
            <Clock className="h-3 w-3" />
            Agendado
          </Badge>
        );
      case 'cancelado':
        return (
          <Badge variant="secondary" className="flex items-center gap-1 w-fit">
            <AlertCircle className="h-3 w-3" />
            Cancelado
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const filteredClientes = clientes.filter(cliente =>
    cliente.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cliente.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredPagamentos = pagamentos.filter(pagamento =>
    pagamento.cliente.toLowerCase().includes(searchPagamento.toLowerCase()) ||
    pagamento.numeroNota.toLowerCase().includes(searchPagamento.toLowerCase()) ||
    pagamento.status.toLowerCase().includes(searchPagamento.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-white/20 rounded-lg flex items-center justify-center">
                <Shield className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Painel Administrativo SaaS</h1>
                <p className="text-sm text-purple-100">Sistema de Controle de Estoque</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              className="gap-2 bg-white/10 border-white/20 text-white hover:bg-white/20"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" />
              Sair
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8 space-y-6">
        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="shadow-soft border-purple-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total de Clientes</p>
                  <h3 className="text-3xl font-bold">4</h3>
                  <p className="text-xs text-success mt-1">+2 este mês</p>
                </div>
                <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <Building2 className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-soft border-purple-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Usuários Ativos</p>
                  <h3 className="text-3xl font-bold">18</h3>
                  <p className="text-xs text-success mt-1">+5 esta semana</p>
                </div>
                <div className="h-12 w-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                  <Users className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-soft border-purple-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Receita Mensal</p>
                  <h3 className="text-3xl font-bold">R$ 890</h3>
                  <p className="text-xs text-success mt-1">+15% vs mês anterior</p>
                </div>
                <div className="h-12 w-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-soft border-purple-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Taxa de Crescimento</p>
                  <h3 className="text-3xl font-bold">23%</h3>
                  <p className="text-xs text-success mt-1">Últimos 30 dias</p>
                </div>
                <div className="h-12 w-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filtros e Ações */}
        <Card className="shadow-soft">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por nome ou email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-card"
                />
              </div>
              <NovoClienteModal />
            </div>
          </CardContent>
        </Card>

        {/* Tabela de Clientes */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Clientes Cadastrados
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
                    <TableRow key={cliente.id} className="hover:bg-muted/50">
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

        {/* Seção de Pagamentos */}
        <Card className="shadow-soft">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Gestão de Pagamentos
              </CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-success">
                  {pagamentos.filter(p => p.status === 'pago').length} pagos
                </Badge>
                <Badge variant="outline" className="text-destructive">
                  {pagamentos.filter(p => p.status === 'vencido').length} vencidos
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Filtro de Pagamentos */}
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por cliente, nota fiscal ou status..."
                  value={searchPagamento}
                  onChange={(e) => setSearchPagamento(e.target.value)}
                  className="pl-10 bg-card"
                />
              </div>
            </div>

            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Plano</TableHead>
                    <TableHead>Nota Fiscal</TableHead>
                    <TableHead className="text-right">Valor</TableHead>
                    <TableHead>Vencimento</TableHead>
                    <TableHead>Pagamento</TableHead>
                    <TableHead>Método</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPagamentos.map((pagamento) => (
                    <TableRow key={pagamento.id} className="hover:bg-muted/50">
                      <TableCell>
                        <p className="font-medium">{pagamento.cliente}</p>
                      </TableCell>
                      <TableCell>
                        {getPlanoBadge(pagamento.plano)}
                      </TableCell>
                      <TableCell className="font-mono text-sm">
                        {pagamento.numeroNota}
                      </TableCell>
                      <TableCell className="text-right font-mono font-medium">
                        R$ {pagamento.valor.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-sm">
                        {new Date(pagamento.vencimento).toLocaleDateString('pt-BR')}
                      </TableCell>
                      <TableCell className="text-sm">
                        {pagamento.pagamento 
                          ? new Date(pagamento.pagamento).toLocaleDateString('pt-BR')
                          : <span className="text-muted-foreground">-</span>
                        }
                      </TableCell>
                      <TableCell className="text-sm">
                        {pagamento.metodoPagamento}
                      </TableCell>
                      <TableCell>
                        {getStatusPagamentoBadge(pagamento.status)}
                      </TableCell>
                      <TableCell>
                        <DetalhePagamentoModal pagamento={pagamento} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {filteredPagamentos.length === 0 && (
              <div className="text-center py-8">
                <CreditCard className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">Nenhum pagamento encontrado</p>
              </div>
            )}

            {/* Resumo de Pagamentos */}
            <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-4">
              <Card className="border-success/20">
                <CardContent className="p-4 text-center">
                  <CheckCircle className="h-6 w-6 text-success mx-auto mb-2" />
                  <p className="text-2xl font-bold">{pagamentos.filter(p => p.status === 'pago').length}</p>
                  <p className="text-xs text-muted-foreground">Pagos</p>
                </CardContent>
              </Card>

              <Card className="border-amber-200">
                <CardContent className="p-4 text-center">
                  <Clock className="h-6 w-6 text-amber-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold">{pagamentos.filter(p => p.status === 'pendente').length}</p>
                  <p className="text-xs text-muted-foreground">Pendentes</p>
                </CardContent>
              </Card>

              <Card className="border-destructive/20">
                <CardContent className="p-4 text-center">
                  <XCircle className="h-6 w-6 text-destructive mx-auto mb-2" />
                  <p className="text-2xl font-bold">{pagamentos.filter(p => p.status === 'vencido').length}</p>
                  <p className="text-xs text-muted-foreground">Vencidos</p>
                </CardContent>
              </Card>

              <Card className="border-blue-200">
                <CardContent className="p-4 text-center">
                  <Clock className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold">{pagamentos.filter(p => p.status === 'agendado').length}</p>
                  <p className="text-xs text-muted-foreground">Agendados</p>
                </CardContent>
              </Card>

              <Card className="border-purple-200">
                <CardContent className="p-4 text-center">
                  <DollarSign className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold">
                    R$ {pagamentos.filter(p => p.status === 'pago')
                      .reduce((acc, p) => acc + p.valor, 0)
                      .toFixed(0)}
                  </p>
                  <p className="text-xs text-muted-foreground">Total Recebido</p>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* Ações Rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="shadow-soft hover:shadow-medium transition-all cursor-pointer border-success/20">
            <CardContent className="p-6 text-center">
              <div className="h-12 w-12 bg-gradient-success rounded-lg flex items-center justify-center mx-auto mb-4">
                <UserCheck className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Ativar Clientes</h3>
              <p className="text-sm text-muted-foreground mb-4">Gerencie status dos clientes</p>
              <Button className="w-full" variant="outline">Gerenciar</Button>
            </CardContent>
          </Card>

          <Card className="shadow-soft hover:shadow-medium transition-all cursor-pointer border-purple-200">
            <CardContent className="p-6 text-center">
              <div className="h-12 w-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Gerenciar Usuários</h3>
              <p className="text-sm text-muted-foreground mb-4">Controle de acessos</p>
              <Button className="w-full" variant="outline">Acessar</Button>
            </CardContent>
          </Card>

          <Card className="shadow-soft hover:shadow-medium transition-all cursor-pointer border-warning/20">
            <CardContent className="p-6 text-center">
              <div className="h-12 w-12 bg-warning rounded-lg flex items-center justify-center mx-auto mb-4">
                <UserX className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Clientes Inativos</h3>
              <p className="text-sm text-muted-foreground mb-4">Renovar ou remover</p>
              <Button className="w-full" variant="outline">Ver Lista</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
