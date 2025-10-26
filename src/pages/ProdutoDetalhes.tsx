import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ArrowLeft,
  Package,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Calendar,
  ArrowUpDown,
  Edit,
  Building2,
  Tag,
  BarChart3,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ProdutoDetalhes() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Dados mockados do produto
  const produto = {
    id: id || "1",
    nome: "Chave Yale 60mm",
    codigo: "CHV-001",
    categoria: "Chaves",
    fornecedor: "Mega Chaves",
    fornecedorId: "1",
    descricao: "Chave Yale padrão 60mm, ideal para portas residenciais e comerciais",
    precoCusto: 12.50,
    precoVenda: 25.00,
    estoque: 150,
    estoqueMinimo: 50,
    estoqueMaximo: 300,
    localizacao: "Prateleira A3",
    dataCadastro: "2024-01-15",
    ultimaAtualizacao: "2025-10-20",
  };

  // Movimentações do produto
  const movimentacoes = [
    {
      id: "1",
      tipo: "entrada",
      quantidade: 100,
      valorUnitario: 12.50,
      valorTotal: 1250.00,
      data: "2025-10-20",
      responsavel: "João Silva",
      observacao: "Reposição de estoque - Fornecedor Mega Chaves",
    },
    {
      id: "2",
      tipo: "saida",
      quantidade: 30,
      valorUnitario: 25.00,
      valorTotal: 750.00,
      data: "2025-10-18",
      responsavel: "Maria Santos",
      observacao: "Venda para cliente - Pedido #1245",
    },
    {
      id: "3",
      tipo: "saida",
      quantidade: 15,
      valorUnitario: 25.00,
      valorTotal: 375.00,
      data: "2025-10-15",
      responsavel: "Carlos Oliveira",
      observacao: "Venda balcão",
    },
    {
      id: "4",
      tipo: "entrada",
      quantidade: 50,
      valorUnitario: 12.50,
      valorTotal: 625.00,
      data: "2025-10-10",
      responsavel: "João Silva",
      observacao: "Compra regular",
    },
    {
      id: "5",
      tipo: "ajuste",
      quantidade: -5,
      valorUnitario: 0,
      valorTotal: 0,
      data: "2025-10-05",
      responsavel: "Ana Costa",
      observacao: "Ajuste de inventário - produtos danificados",
    },
    {
      id: "6",
      tipo: "saida",
      quantidade: 20,
      valorUnitario: 25.00,
      valorTotal: 500.00,
      data: "2025-09-30",
      responsavel: "Maria Santos",
      observacao: "Venda para cliente - Pedido #1198",
    },
  ];

  // Estatísticas calculadas
  const totalEntradas = movimentacoes
    .filter(m => m.tipo === "entrada")
    .reduce((acc, m) => acc + m.quantidade, 0);
  
  const totalSaidas = movimentacoes
    .filter(m => m.tipo === "saida")
    .reduce((acc, m) => acc + Math.abs(m.quantidade), 0);
  
  const valorEstoque = produto.estoque * produto.precoCusto;
  const margemLucro = ((produto.precoVenda - produto.precoCusto) / produto.precoCusto * 100).toFixed(1);
  
  const estoquePercentual = (produto.estoque / produto.estoqueMaximo * 100).toFixed(0);
  const estoqueStatus = produto.estoque <= produto.estoqueMinimo 
    ? "baixo" 
    : produto.estoque >= produto.estoqueMaximo * 0.8 
    ? "alto" 
    : "normal";

  const getTipoLabel = (tipo: string) => {
    switch (tipo) {
      case "entrada":
        return { label: "Entrada", color: "bg-green-500" };
      case "saida":
        return { label: "Saída", color: "bg-red-500" };
      case "ajuste":
        return { label: "Ajuste", color: "bg-blue-500" };
      default:
        return { label: tipo, color: "bg-gray-500" };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/produtos")}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-foreground">{produto.nome}</h1>
              {estoqueStatus === "baixo" && (
                <Badge variant="destructive" className="flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3" />
                  Estoque Baixo
                </Badge>
              )}
            </div>
            <p className="text-muted-foreground">
              {produto.codigo} • {produto.categoria}
            </p>
          </div>
        </div>

        <Button className="gap-2 bg-gradient-primary hover:opacity-90">
          <Edit className="h-4 w-4" />
          Editar Produto
        </Button>
      </div>

      {/* Cards de Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-soft hover:shadow-medium transition-all duration-200 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Estoque Atual</p>
                <p className="text-2xl font-bold">{produto.estoque} un.</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {estoquePercentual}% da capacidade
                </p>
              </div>
              <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-gradient-primary text-white">
                <Package className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-all duration-200 border-success/20 bg-gradient-to-br from-success/5 to-success/10">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Valor Estoque</p>
                <p className="text-2xl font-bold">R$ {valorEstoque.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Custo total
                </p>
              </div>
              <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-gradient-success text-white">
                <DollarSign className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-all duration-200 border-orange-200 bg-gradient-to-br from-orange-50 to-orange-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Margem</p>
                <p className="text-2xl font-bold">{margemLucro}%</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Lucro bruto
                </p>
              </div>
              <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-gradient-to-br from-orange-400 to-orange-500 text-white">
                <TrendingUp className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-all duration-200 border-border bg-gradient-to-br from-secondary/50 to-secondary/70">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Movimentações</p>
                <p className="text-2xl font-bold">{movimentacoes.length}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Últimos 30 dias
                </p>
              </div>
              <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-gradient-to-br from-gray-400 to-gray-500 text-white">
                <ArrowUpDown className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="geral" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="geral">Informações Gerais</TabsTrigger>
          <TabsTrigger value="estoque">Controle de Estoque</TabsTrigger>
          <TabsTrigger value="movimentacoes">Movimentações ({movimentacoes.length})</TabsTrigger>
        </TabsList>

        {/* Tab: Informações Gerais */}
        <TabsContent value="geral" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5 text-primary" />
                  Dados do Produto
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
                  <Tag className="h-5 w-5 text-primary mt-1" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Nome</p>
                    <p className="font-medium">{produto.nome}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
                  <Tag className="h-5 w-5 text-primary mt-1" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Código</p>
                    <p className="font-mono font-medium">{produto.codigo}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
                  <Package className="h-5 w-5 text-primary mt-1" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Categoria</p>
                    <Badge variant="outline">{produto.categoria}</Badge>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
                  <Building2 className="h-5 w-5 text-primary mt-1" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Fornecedor</p>
                    <button
                      onClick={() => navigate(`/fornecedores/${produto.fornecedorId}`)}
                      className="font-medium text-primary hover:underline"
                    >
                      {produto.fornecedor}
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
                  <Tag className="h-5 w-5 text-primary mt-1" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Descrição</p>
                    <p className="text-sm">{produto.descricao}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-primary" />
                  Precificação
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
                  <DollarSign className="h-5 w-5 text-orange-500 mt-1" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Preço de Custo</p>
                    <p className="text-2xl font-bold">R$ {produto.precoCusto.toFixed(2)}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
                  <DollarSign className="h-5 w-5 text-green-500 mt-1" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Preço de Venda</p>
                    <p className="text-2xl font-bold text-green-600">
                      R$ {produto.precoVenda.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-gradient-to-br from-success/10 to-success/20 rounded-lg border border-success/20">
                  <TrendingUp className="h-5 w-5 text-success mt-1" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Margem de Lucro</p>
                    <p className="text-2xl font-bold text-success">{margemLucro}%</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Lucro: R$ {(produto.precoVenda - produto.precoCusto).toFixed(2)} por unidade
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
                  <Calendar className="h-5 w-5 text-primary mt-1" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Data de Cadastro</p>
                    <p className="font-medium">
                      {new Date(produto.dataCadastro).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Tab: Controle de Estoque */}
        <TabsContent value="estoque" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Níveis de Estoque
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Nível Atual</span>
                    <span className="text-sm text-muted-foreground">
                      {produto.estoque} / {produto.estoqueMaximo} unidades
                    </span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-4">
                    <div
                      className={`h-4 rounded-full transition-all ${
                        estoqueStatus === "baixo"
                          ? "bg-red-500"
                          : estoqueStatus === "alto"
                          ? "bg-green-500"
                          : "bg-primary"
                      }`}
                      style={{ width: `${estoquePercentual}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 bg-secondary/50 rounded-lg text-center">
                    <p className="text-sm text-muted-foreground">Mínimo</p>
                    <p className="text-xl font-bold">{produto.estoqueMinimo}</p>
                  </div>
                  <div className="p-4 bg-primary/10 rounded-lg text-center border border-primary/20">
                    <p className="text-sm text-muted-foreground">Atual</p>
                    <p className="text-xl font-bold text-primary">{produto.estoque}</p>
                  </div>
                  <div className="p-4 bg-secondary/50 rounded-lg text-center">
                    <p className="text-sm text-muted-foreground">Máximo</p>
                    <p className="text-xl font-bold">{produto.estoqueMaximo}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
                  <Package className="h-5 w-5 text-primary mt-1" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Localização</p>
                    <p className="font-medium">{produto.localizacao}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
                  <Calendar className="h-5 w-5 text-primary mt-1" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Última Atualização</p>
                    <p className="font-medium">
                      {new Date(produto.ultimaAtualizacao).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ArrowUpDown className="h-5 w-5 text-primary" />
                  Resumo de Movimentações
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border border-green-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="h-10 w-10 rounded-lg bg-green-500 flex items-center justify-center">
                        <TrendingUp className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Total de Entradas</p>
                        <p className="text-2xl font-bold text-green-700">{totalEntradas} un.</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Últimos 30 dias
                  </p>
                </div>

                <div className="p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-lg border border-red-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="h-10 w-10 rounded-lg bg-red-500 flex items-center justify-center">
                        <TrendingUp className="h-5 w-5 text-white rotate-180" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Total de Saídas</p>
                        <p className="text-2xl font-bold text-red-700">{totalSaidas} un.</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Últimos 30 dias
                  </p>
                </div>

                <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="h-10 w-10 rounded-lg bg-blue-500 flex items-center justify-center">
                        <ArrowUpDown className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Saldo</p>
                        <p className="text-2xl font-bold text-blue-700">
                          {totalEntradas - totalSaidas} un.
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Entradas - Saídas
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Tab: Movimentações */}
        <TabsContent value="movimentacoes" className="space-y-4">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ArrowUpDown className="h-5 w-5 text-primary" />
                Histórico de Movimentações
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Data</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead>Quantidade</TableHead>
                      <TableHead>Valor Unit.</TableHead>
                      <TableHead>Valor Total</TableHead>
                      <TableHead>Responsável</TableHead>
                      <TableHead>Observação</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {movimentacoes.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8">
                          <ArrowUpDown className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                          <p className="text-muted-foreground">Nenhuma movimentação registrada</p>
                        </TableCell>
                      </TableRow>
                    ) : (
                      movimentacoes.map((mov) => {
                        const tipoInfo = getTipoLabel(mov.tipo);
                        return (
                          <TableRow key={mov.id}>
                            <TableCell>
                              {new Date(mov.data).toLocaleDateString('pt-BR')}
                            </TableCell>
                            <TableCell>
                              <Badge className={`${tipoInfo.color} text-white`}>
                                {tipoInfo.label}
                              </Badge>
                            </TableCell>
                            <TableCell className="font-medium">
                              {mov.quantidade > 0 ? '+' : ''}{mov.quantidade} un.
                            </TableCell>
                            <TableCell>
                              {mov.valorUnitario > 0 ? `R$ ${mov.valorUnitario.toFixed(2)}` : '-'}
                            </TableCell>
                            <TableCell className="font-medium">
                              {mov.valorTotal > 0 ? `R$ ${mov.valorTotal.toFixed(2)}` : '-'}
                            </TableCell>
                            <TableCell>{mov.responsavel}</TableCell>
                            <TableCell className="text-sm text-muted-foreground max-w-xs truncate">
                              {mov.observacao}
                            </TableCell>
                          </TableRow>
                        );
                      })
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
