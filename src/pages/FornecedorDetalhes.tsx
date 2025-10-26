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
  Building2,
  Phone,
  Mail,
  MapPin,
  Star,
  Package,
  TrendingUp,
  Calendar,
  DollarSign,
  ArrowUpDown,
  Edit,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function FornecedorDetalhes() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Dados mockados do fornecedor
  const fornecedor = {
    id: id || "1",
    nome: "Mega Chaves",
    email: "contato@megachaves.com.br",
    telefone: "(11) 3456-7890",
    cidade: "São Paulo",
    status: "ativo" as const,
    favorito: true,
    totalCompras: 45,
    ultimaCompra: "2025-10-20",
    valorTotal: 125890.50,
    dataCadastro: "2024-01-15",
  };

  // Produtos do fornecedor
  const produtos = [
    {
      id: "1",
      nome: "Chave Yale 60mm",
      codigo: "CHV-001",
      categoria: "Chaves",
      estoque: 150,
      estoqueMinimo: 50,
      precoCusto: 12.50,
      precoVenda: 25.00,
      ultimaCompra: "2025-10-20",
    },
    {
      id: "2",
      nome: "Chave Yale 40mm",
      codigo: "CHV-002",
      categoria: "Chaves",
      estoque: 85,
      estoqueMinimo: 40,
      precoCusto: 10.00,
      precoVenda: 20.00,
      ultimaCompra: "2025-10-15",
    },
    {
      id: "3",
      nome: "Chave Tetra 50mm",
      codigo: "CHV-003",
      categoria: "Chaves",
      estoque: 120,
      estoqueMinimo: 60,
      precoCusto: 15.00,
      precoVenda: 30.00,
      ultimaCompra: "2025-10-10",
    },
    {
      id: "4",
      nome: "Chaveiro Personalizado",
      codigo: "ACS-001",
      categoria: "Acessórios",
      estoque: 200,
      estoqueMinimo: 100,
      precoCusto: 3.50,
      precoVenda: 8.00,
      ultimaCompra: "2025-10-05",
    },
  ];

  // Movimentações relacionadas ao fornecedor
  const movimentacoes = [
    {
      id: "1",
      tipo: "entrada",
      produto: "Chave Yale 60mm",
      quantidade: 100,
      valorUnitario: 12.50,
      valorTotal: 1250.00,
      data: "2025-10-20",
      observacao: "Reposição de estoque",
    },
    {
      id: "2",
      tipo: "entrada",
      produto: "Chave Yale 40mm",
      quantidade: 50,
      valorUnitario: 10.00,
      valorTotal: 500.00,
      data: "2025-10-15",
      observacao: "Compra regular",
    },
    {
      id: "3",
      tipo: "entrada",
      produto: "Chave Tetra 50mm",
      quantidade: 80,
      valorUnitario: 15.00,
      valorTotal: 1200.00,
      data: "2025-10-10",
      observacao: "Estoque baixo",
    },
    {
      id: "4",
      tipo: "entrada",
      produto: "Chaveiro Personalizado",
      quantidade: 200,
      valorUnitario: 3.50,
      valorTotal: 700.00,
      data: "2025-10-05",
      observacao: "Pedido especial",
    },
    {
      id: "5",
      tipo: "entrada",
      produto: "Chave Yale 60mm",
      quantidade: 50,
      valorUnitario: 12.50,
      valorTotal: 625.00,
      data: "2025-09-28",
      observacao: "Reposição",
    },
  ];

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

  const totalProdutos = produtos.length;
  const totalMovimentacoes = movimentacoes.length;
  const valorTotalCompras = movimentacoes.reduce((acc, mov) => acc + mov.valorTotal, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/fornecedores")}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
                {fornecedor.nome}
                {fornecedor.favorito && (
                  <Star className="h-6 w-6 text-yellow-500 fill-yellow-500" />
                )}
              </h1>
            </div>
            <p className="text-muted-foreground">Informações detalhadas do fornecedor</p>
          </div>
        </div>

        <Button className="gap-2 bg-gradient-primary hover:opacity-90">
          <Edit className="h-4 w-4" />
          Editar Fornecedor
        </Button>
      </div>

      {/* Cards de Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-soft hover:shadow-medium transition-all duration-200 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Compras</p>
                <p className="text-2xl font-bold">{fornecedor.totalCompras}</p>
              </div>
              <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-gradient-primary text-white">
                <TrendingUp className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-all duration-200 border-success/20 bg-gradient-to-br from-success/5 to-success/10">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Produtos</p>
                <p className="text-2xl font-bold">{totalProdutos}</p>
              </div>
              <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-gradient-success text-white">
                <Package className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-all duration-200 border-orange-200 bg-gradient-to-br from-orange-50 to-orange-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Valor Total</p>
                <p className="text-2xl font-bold">R$ {valorTotalCompras.toFixed(2)}</p>
              </div>
              <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-gradient-to-br from-orange-400 to-orange-500 text-white">
                <DollarSign className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-all duration-200 border-border bg-gradient-to-br from-secondary/50 to-secondary/70">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Última Compra</p>
                <p className="text-lg font-bold">
                  {new Date(fornecedor.ultimaCompra).toLocaleDateString('pt-BR')}
                </p>
              </div>
              <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-gradient-to-br from-gray-400 to-gray-500 text-white">
                <Calendar className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="geral" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="geral">Informações Gerais</TabsTrigger>
          <TabsTrigger value="produtos">Produtos ({totalProdutos})</TabsTrigger>
          <TabsTrigger value="movimentacoes">Movimentações ({totalMovimentacoes})</TabsTrigger>
        </TabsList>

        {/* Tab: Informações Gerais */}
        <TabsContent value="geral" className="space-y-4">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-primary" />
                Dados do Fornecedor
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
                    <Building2 className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground">Nome</p>
                      <p className="font-medium">{fornecedor.nome}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
                    <Mail className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground">E-mail</p>
                      <p className="font-medium">{fornecedor.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
                    <Phone className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground">Telefone</p>
                      <p className="font-medium">{fornecedor.telefone}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
                    <MapPin className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground">Cidade</p>
                      <p className="font-medium">{fornecedor.cidade}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
                    <Calendar className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground">Data de Cadastro</p>
                      <p className="font-medium">
                        {new Date(fornecedor.dataCadastro).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      <Badge
                        className={
                          fornecedor.status === "ativo"
                            ? "bg-green-500 hover:bg-green-600"
                            : "bg-gray-400"
                        }
                      >
                        {fornecedor.status === "ativo" ? "Ativo" : "Inativo"}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab: Produtos */}
        <TabsContent value="produtos" className="space-y-4">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5 text-primary" />
                Produtos do Fornecedor
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Produto</TableHead>
                      <TableHead>Código</TableHead>
                      <TableHead>Categoria</TableHead>
                      <TableHead>Estoque</TableHead>
                      <TableHead>Preço Custo</TableHead>
                      <TableHead>Preço Venda</TableHead>
                      <TableHead>Última Compra</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {produtos.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8">
                          <Package className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                          <p className="text-muted-foreground">Nenhum produto cadastrado</p>
                        </TableCell>
                      </TableRow>
                    ) : (
                      produtos.map((produto) => (
                        <TableRow key={produto.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{produto.nome}</p>
                              {produto.estoque <= produto.estoqueMinimo && (
                                <Badge variant="destructive" className="text-xs mt-1">
                                  Estoque baixo
                                </Badge>
                              )}
                            </div>
                          </TableCell>
                          <TableCell className="font-mono text-sm">
                            {produto.codigo}
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{produto.categoria}</Badge>
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">{produto.estoque} un.</p>
                              <p className="text-xs text-muted-foreground">
                                Mín: {produto.estoqueMinimo}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="font-medium">
                              R$ {produto.precoCusto.toFixed(2)}
                            </span>
                          </TableCell>
                          <TableCell>
                            <span className="font-medium text-green-600">
                              R$ {produto.precoVenda.toFixed(2)}
                            </span>
                          </TableCell>
                          <TableCell>
                            {new Date(produto.ultimaCompra).toLocaleDateString('pt-BR')}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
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
                      <TableHead>Produto</TableHead>
                      <TableHead>Quantidade</TableHead>
                      <TableHead>Valor Unit.</TableHead>
                      <TableHead>Valor Total</TableHead>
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
                            <TableCell className="font-medium">{mov.produto}</TableCell>
                            <TableCell>{mov.quantidade} un.</TableCell>
                            <TableCell>R$ {mov.valorUnitario.toFixed(2)}</TableCell>
                            <TableCell className="font-medium">
                              R$ {mov.valorTotal.toFixed(2)}
                            </TableCell>
                            <TableCell className="text-sm text-muted-foreground">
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
