import { useParams, useNavigate } from "react-router-dom";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  ArrowLeft,
  Building2,
  Mail,
  Phone,
  MapPin,
  Calendar,
  CreditCard,
  Users,
  Package,
  CheckCircle,
  XCircle,
  Clock,
  Edit,
  Ban,
  RefreshCw
} from "lucide-react";
import { DetalhePagamentoModal } from "@/components/forms/DetalhePagamentoModal";
import { AlterarPlanoModal } from "@/components/forms/AlterarPlanoModal";
import { RenovarPlanoModal } from "@/components/forms/RenovarPlanoModal";

// Mock data - em produção viria do backend
const clientesMock = [
  {
    id: '1',
    nome: 'JE Chaves',
    email: 'contato@jechaves.com',
    telefone: '(11) 98765-4321',
    endereco: 'Rua das Chaves, 123 - São Paulo, SP',
    cnpj: '12.345.678/0001-90',
    status: 'ativo',
    dataCriacao: '2024-01-01',
    plano: {
      nome: 'Premium Mensal',
      tipo: 'mensal',
      preco: 199.00,
      dataInicio: '2024-01-01',
      dataExpiracao: '2024-02-01',
      renovacaoAutomatica: true
    },
    usuarios: [
      { id: '1', nome: 'José Eduardo', email: 'jose.eduardo@jechaves.com', perfil: 'admin', status: 'ativo' },
      { id: '2', nome: 'Maria Silva', email: 'maria.silva@jechaves.com', perfil: 'operador', status: 'ativo' }
    ],
    pagamentos: [
      {
        id: '1',
        valor: 199.00,
        vencimento: '2024-02-01',
        pagamento: '2024-01-28',
        status: 'pago',
        metodoPagamento: 'Cartão de Crédito',
        numeroNota: 'NF-2024-001',
        plano: 'Premium',
        cliente: 'JE Chaves'
      },
      {
        id: '5',
        valor: 199.00,
        vencimento: '2024-03-01',
        pagamento: null,
        status: 'agendado',
        metodoPagamento: 'Cartão de Crédito',
        numeroNota: 'NF-2024-005',
        plano: 'Premium',
        cliente: 'JE Chaves'
      }
    ],
    estatisticas: {
      produtos: 245,
      movimentacoes: 1250,
      fornecedores: 15,
      usuariosAtivos: 2
    }
  }
];

export default function AdminClienteDetalhes() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Buscar cliente pelo ID
  const cliente = clientesMock.find(c => c.id === id);

  if (!cliente) {
    return (
      <AdminLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <Building2 className="h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-bold mb-2">Cliente não encontrado</h2>
          <Button onClick={() => navigate('/admin/clientes')} variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar para Clientes
          </Button>
        </div>
      </AdminLayout>
    );
  }

  const getStatusBadge = (status: string) => {
    if (status === 'ativo') {
      return (
        <Badge className="bg-success text-success-foreground">
          <CheckCircle className="h-3 w-3 mr-1" />
          Ativo
        </Badge>
      );
    }
    return (
      <Badge variant="secondary">
        <XCircle className="h-3 w-3 mr-1" />
        Inativo
      </Badge>
    );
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
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPerfilBadge = (perfil: string) => {
    if (perfil === 'admin') {
      return <Badge className="bg-primary text-primary-foreground">Admin</Badge>;
    }
    return <Badge variant="outline">Operador</Badge>;
  };

  const diasRestantes = Math.ceil(
    (new Date(cliente.plano.dataExpiracao).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              size="icon"
              onClick={() => navigate('/admin/clientes')}
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-3xl font-bold text-foreground">{cliente.nome}</h2>
                {getStatusBadge(cliente.status)}
              </div>
              <p className="text-muted-foreground">Cliente desde {new Date(cliente.dataCriacao).toLocaleDateString('pt-BR')}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Edit className="h-4 w-4 mr-2" />
              Editar
            </Button>
            <Button variant="outline" className="text-destructive">
              <Ban className="h-4 w-4 mr-2" />
              Suspender
            </Button>
          </div>
        </div>

        {/* Cards de Informação Rápida */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Package className="h-6 w-6 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold">{cliente.estatisticas.produtos}</p>
              <p className="text-xs text-muted-foreground">Produtos cadastrados</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <RefreshCw className="h-6 w-6 text-blue-600 mx-auto mb-2" />
              <p className="text-2xl font-bold">{cliente.estatisticas.movimentacoes}</p>
              <p className="text-xs text-muted-foreground">Movimentações</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <Users className="h-6 w-6 text-green-600 mx-auto mb-2" />
              <p className="text-2xl font-bold">{cliente.estatisticas.usuariosAtivos}</p>
              <p className="text-xs text-muted-foreground">Usuários ativos</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <Building2 className="h-6 w-6 text-purple-600 mx-auto mb-2" />
              <p className="text-2xl font-bold">{cliente.estatisticas.fornecedores}</p>
              <p className="text-xs text-muted-foreground">Fornecedores</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs com Informações Detalhadas */}
        <Tabs defaultValue="geral" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="geral">Informações Gerais</TabsTrigger>
            <TabsTrigger value="plano">Plano & Assinatura</TabsTrigger>
            <TabsTrigger value="usuarios">Usuários</TabsTrigger>
            <TabsTrigger value="pagamentos">Histórico de Pagamentos</TabsTrigger>
          </TabsList>

          {/* Tab: Informações Gerais */}
          <TabsContent value="geral" className="space-y-4">
            <Card className="max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent hover:scrollbar-thumb-primary/40">
              <CardHeader>
                <CardTitle>Dados do Cliente</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium">{cliente.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Telefone</p>
                      <p className="font-medium">{cliente.telefone}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Endereço</p>
                      <p className="font-medium">{cliente.endereco}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Building2 className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">CNPJ</p>
                      <p className="font-medium">{cliente.cnpj}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Cliente desde</p>
                      <p className="font-medium">{new Date(cliente.dataCriacao).toLocaleDateString('pt-BR')}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      <p className="font-medium">{getStatusBadge(cliente.status)}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab: Plano & Assinatura */}
          <TabsContent value="plano" className="space-y-4">
            <Card className="max-h-[32rem] overflow-y-auto scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent hover:scrollbar-thumb-primary/40">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Plano Atual</span>
                  <Badge className="bg-gradient-primary text-white text-base px-4 py-1">
                    {cliente.plano.nome}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-secondary/50 rounded-lg">
                    <CreditCard className="h-8 w-8 text-primary mx-auto mb-2" />
                    <p className="text-2xl font-bold">R$ {cliente.plano.preco.toFixed(2)}</p>
                    <p className="text-sm text-muted-foreground">Valor {cliente.plano.tipo}</p>
                  </div>

                  <div className="text-center p-4 bg-secondary/50 rounded-lg">
                    <Calendar className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold">{diasRestantes} dias</p>
                    <p className="text-sm text-muted-foreground">Até renovação</p>
                  </div>

                  <div className="text-center p-4 bg-secondary/50 rounded-lg">
                    <RefreshCw className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold">
                      {cliente.plano.renovacaoAutomatica ? 'Sim' : 'Não'}
                    </p>
                    <p className="text-sm text-muted-foreground">Renovação automática</p>
                  </div>
                </div>

                <div className="border-t pt-4 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Data de início:</span>
                    <span className="font-medium">
                      {new Date(cliente.plano.dataInicio).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Data de expiração:</span>
                    <span className="font-medium">
                      {new Date(cliente.plano.dataExpiracao).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tipo de cobrança:</span>
                    <span className="font-medium capitalize">{cliente.plano.tipo}</span>
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <AlterarPlanoModal
                    clienteNome={cliente.nome}
                    planoAtual={{
                      nome: cliente.plano.nome,
                      tipo: cliente.plano.tipo,
                      preco: cliente.plano.preco,
                    }}
                  />
                  <RenovarPlanoModal
                    clienteNome={cliente.nome}
                    planoAtual={{
                      nome: cliente.plano.nome,
                      tipo: cliente.plano.tipo,
                      preco: cliente.plano.preco,
                      dataExpiracao: cliente.plano.dataExpiracao,
                      renovacaoAutomatica: cliente.plano.renovacaoAutomatica,
                    }}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab: Usuários */}
          <TabsContent value="usuarios" className="space-y-4">
            <Card className="max-h-[32rem] overflow-y-auto scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent hover:scrollbar-thumb-primary/40">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Usuários Vinculados</span>
                  <Button size="sm">
                    <Users className="h-4 w-4 mr-2" />
                    Adicionar Usuário
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Nome</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Perfil</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="w-[100px]">Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {cliente.usuarios.map((usuario) => (
                        <TableRow key={usuario.id}>
                          <TableCell className="font-medium">{usuario.nome}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {usuario.email}
                          </TableCell>
                          <TableCell>{getPerfilBadge(usuario.perfil)}</TableCell>
                          <TableCell>{getStatusBadge(usuario.status)}</TableCell>
                          <TableCell>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab: Histórico de Pagamentos */}
          <TabsContent value="pagamentos" className="space-y-4">
            <Card className="max-h-[32rem] overflow-y-auto scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent hover:scrollbar-thumb-primary/40">
              <CardHeader>
                <CardTitle>Histórico de Pagamentos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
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
                      {cliente.pagamentos.map((pagamento) => (
                        <TableRow key={pagamento.id}>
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
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
}
