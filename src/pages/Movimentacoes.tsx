import { useState } from "react";
import { NovaMovimentacaoModal } from "@/components/forms/NovaMovimentacaoModal";
import { NovaEntradaModal } from "@/components/forms/NovaEntradaModal";
import { NovaSaidaModal } from "@/components/forms/NovaSaidaModal";
import { NovoAjusteModal } from "@/components/forms/NovoAjusteModal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useMediaQuery } from "@/hooks/use-media-query";
import { ArrowUpDown, TrendingUp, TrendingDown, RotateCcw, Search, Filter, Calendar, MoreHorizontal } from "lucide-react";

// Mock data
const movimentacoes = [
  {
    id: '1',
    tipo: 'entrada',
    produto: 'Chave Yale 60mm',
    codigo: 'CHV-001',
    quantidade: 50,
    motivo: 'Compra de fornecedor',
    responsavel: 'João Silva',
    data: '2024-01-20T10:30:00',
    observacao: 'Nota fiscal #12345'
  },
  {
    id: '2',
    tipo: 'saida',
    produto: 'Controle Portão PPA',
    codigo: 'CTR-002',
    quantidade: 3,
    motivo: 'Venda para cliente',
    responsavel: 'Maria Santos',
    data: '2024-01-20T14:15:00',
    observacao: 'Cliente: José da Silva'
  },
  {
    id: '3',
    tipo: 'ajuste',
    produto: 'Chaveiro Personalizado',
    codigo: 'CHR-003',
    quantidade: -5,
    motivo: 'Acerto de inventário',
    responsavel: 'Pedro Costa',
    data: '2024-01-19T16:45:00',
    observacao: 'Produtos danificados'
  },
  {
    id: '4',
    tipo: 'entrada',
    produto: 'Chave Tetra 40mm',
    codigo: 'CHV-004',
    quantidade: 30,
    motivo: 'Compra de fornecedor',
    responsavel: 'João Silva',
    data: '2024-01-19T11:20:00',
    observacao: 'Nota fiscal #12344'
  },
  {
    id: '5',
    tipo: 'saida',
    produto: 'Controle Alarme Positron',
    codigo: 'CTR-005',
    quantidade: 2,
    motivo: 'Uso em serviço',
    responsavel: 'Carlos Mendes',
    data: '2024-01-18T09:30:00',
    observacao: 'Ordem de serviço #789'
  },
  {
    id: '6',
    tipo: 'entrada',
    produto: 'Corrente Dourada 40cm',
    codigo: 'ACC-006',
    quantidade: 100,
    motivo: 'Compra de fornecedor',
    responsavel: 'Maria Santos',
    data: '2024-01-17T15:00:00',
    observacao: 'Promoção fornecedor'
  },
  {
    id: '7',
    tipo: 'ajuste',
    produto: 'Chave Yale 60mm',
    codigo: 'CHV-001',
    quantidade: 2,
    motivo: 'Produto encontrado',
    responsavel: 'Pedro Costa',
    data: '2024-01-16T13:20:00',
    observacao: 'Encontrado no estoque secundário'
  },
  {
    id: '8',
    tipo: 'saida',
    produto: 'Chaveiro Personalizado',
    codigo: 'CHR-003',
    quantidade: 15,
    motivo: 'Venda para cliente',
    responsavel: 'Maria Santos',
    data: '2024-01-15T10:45:00',
    observacao: 'Pedido especial'
  }
];

export default function Movimentacoes() {
  const [searchTerm, setSearchTerm] = useState("");
  const isMobile = useMediaQuery("(max-width: 768px)");

  const getTipoBadge = (tipo: string) => {
    switch (tipo) {
      case 'entrada':
        return <Badge className="bg-success text-success-foreground">Entrada</Badge>;
      case 'saida':
        return <Badge className="bg-warning text-warning-foreground">Saída</Badge>;
      case 'ajuste':
        return <Badge variant="secondary" className="border-accent/30 text-accent bg-accent/10">Ajuste</Badge>;
      default:
        return <Badge variant="outline">{tipo}</Badge>;
    }
  };

  const getIconByTipo = (tipo: string) => {
    switch (tipo) {
      case 'entrada':
        return <TrendingUp className="h-4 w-4" />;
      case 'saida':
        return <TrendingDown className="h-4 w-4" />;
      case 'ajuste':
        return <RotateCcw className="h-4 w-4" />;
      default:
        return <ArrowUpDown className="h-4 w-4" />;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredMovimentacoes = movimentacoes.filter(mov => 
    mov.produto.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mov.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mov.motivo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mov.responsavel.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Componente Card para Mobile
  const MovimentacaoCard = ({ mov }: { mov: typeof movimentacoes[0] }) => (
    <Card className="shadow-soft">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-2">
            {getIconByTipo(mov.tipo)}
            <div className="flex-1">
              <h3 className="font-medium text-sm">{mov.produto}</h3>
              <p className="text-xs text-muted-foreground">{mov.codigo}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="space-y-2 mb-3">
          <div className="flex items-center justify-between">
            {getTipoBadge(mov.tipo)}
            <span className={`font-bold text-lg ${mov.quantidade > 0 ? 'text-success' : 'text-destructive'}`}>
              {mov.quantidade > 0 ? '+' : ''}{mov.quantidade}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs mb-3">
          <div>
            <span className="text-muted-foreground">Motivo:</span>
            <p className="font-medium">{mov.motivo}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Responsável:</span>
            <p className="font-medium">{mov.responsavel}</p>
          </div>
        </div>

        <div className="text-xs">
          <span className="text-muted-foreground">Data:</span>
          <p className="font-medium">{formatDate(mov.data)}</p>
        </div>

        {mov.observacao && (
          <div className="mt-3 pt-3 border-t text-xs">
            <span className="text-muted-foreground">Obs:</span> {mov.observacao}
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Movimentações</h1>
          <p className="text-muted-foreground">Controle entradas, saídas e ajustes de estoque</p>
        </div>
        
        <NovaMovimentacaoModal />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="shadow-soft hover:shadow-medium transition-all border-success/20">
          <CardContent className="p-6 text-center">
            <div className="h-12 w-12 bg-gradient-success rounded-lg flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Entrada de Mercadoria</h3>
            <p className="text-sm text-muted-foreground mb-4">Registre chegada de produtos do fornecedor</p>
            <NovaEntradaModal />
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-all border-warning/20">
          <CardContent className="p-6 text-center">
            <div className="h-12 w-12 bg-warning rounded-lg flex items-center justify-center mx-auto mb-4">
              <TrendingDown className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Saída de Material</h3>
            <p className="text-sm text-muted-foreground mb-4">Registre uso em serviços ou transferências</p>
            <NovaSaidaModal />
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-all border-accent/20">
          <CardContent className="p-6 text-center">
            <div className="h-12 w-12 bg-gradient-accent rounded-lg flex items-center justify-center mx-auto mb-4">
              <RotateCcw className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Ajuste Manual</h3>
            <p className="text-sm text-muted-foreground mb-4">Correções e ajustes de inventário</p>
            <NovoAjusteModal />
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="shadow-soft">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Buscar por produto, código, motivo ou responsável..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-50" 
              />
            </div>
            <Button variant="outline" className="gap-2 bg-stone-400 hover:bg-stone-300 w-full sm:w-auto">
              <Filter className="h-4 w-4" />
              Filtros
            </Button>
            <Button variant="outline" className="gap-2 w-full sm:w-auto">
              <Calendar className="h-4 w-4" />
              Período
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Movements List - Responsive */}
      {isMobile ? (
        // Mobile: Card Layout
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <ArrowUpDown className="h-5 w-5" />
            <h2 className="text-lg font-semibold">Histórico de Movimentações</h2>
          </div>
          
          {filteredMovimentacoes.length === 0 ? (
            <Card className="shadow-soft">
              <CardContent className="text-center py-8">
                <ArrowUpDown className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">Nenhuma movimentação encontrada</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {filteredMovimentacoes.map(mov => (
                <MovimentacaoCard key={mov.id} mov={mov} />
              ))}
            </div>
          )}
        </div>
      ) : (
        // Desktop: Table Layout
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowUpDown className="h-5 w-5" />
              Histórico de Movimentações
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Produto</TableHead>
                    <TableHead className="text-center">Quantidade</TableHead>
                    <TableHead>Motivo</TableHead>
                    <TableHead>Responsável</TableHead>
                    <TableHead>Data/Hora</TableHead>
                    <TableHead>Observação</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMovimentacoes.map(mov => (
                    <TableRow key={mov.id} className="hover:bg-muted/50">
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getIconByTipo(mov.tipo)}
                          {getTipoBadge(mov.tipo)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{mov.produto}</p>
                          <p className="text-sm text-muted-foreground">{mov.codigo}</p>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className={`font-bold text-lg ${mov.quantidade > 0 ? 'text-success' : 'text-destructive'}`}>
                          {mov.quantidade > 0 ? '+' : ''}{mov.quantidade}
                        </span>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {mov.motivo}
                      </TableCell>
                      <TableCell>
                        {mov.responsavel}
                      </TableCell>
                      <TableCell className="text-sm">
                        {formatDate(mov.data)}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground max-w-[200px] truncate">
                        {mov.observacao}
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
            
            {filteredMovimentacoes.length === 0 && (
              <div className="text-center py-8">
                <ArrowUpDown className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">Nenhuma movimentação encontrada</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}