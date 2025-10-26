import { useState } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DetalhePagamentoModal } from "@/components/forms/DetalhePagamentoModal";
import { 
  CreditCard, 
  Search,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  DollarSign
} from "lucide-react";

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

export default function AdminPagamentos() {
  const [searchTerm, setSearchTerm] = useState("");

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

  const filteredPagamentos = pagamentos.filter(pagamento =>
    pagamento.cliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pagamento.numeroNota.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pagamento.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Pagamentos</h2>
          <p className="text-gray-600">Gerencie todos os pagamentos e faturas</p>
        </div>

        {/* Resumo */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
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

        {/* Filtro */}
        <Card className="shadow-soft">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por cliente, nota fiscal ou status..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-card"
              />
            </div>
          </CardContent>
        </Card>

        {/* Tabela de Pagamentos */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Lista de Pagamentos
            </CardTitle>
          </CardHeader>
          <CardContent>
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
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
