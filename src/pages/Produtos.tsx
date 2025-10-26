import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { NovoProdutoModal } from "@/components/forms/NovoProdutoModal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useMediaQuery } from "@/hooks/use-media-query";
import { Plus, Search, Filter, Edit, MoreHorizontal, Package } from "lucide-react";

// Mock data
const produtos = [{
  id: '1',
  nome: 'Chave Yale 60mm',
  codigo: 'CHV-001',
  categoria: 'Chaves',
  fornecedor: 'Yale Brasil',
  precoCusto: 15.50,
  precoVenda: 25.00,
  estoque: 45,
  estoqueMin: 20,
  status: 'normal'
}, {
  id: '2',
  nome: 'Controle Portão PPA',
  codigo: 'CTR-002',
  categoria: 'Controles',
  fornecedor: 'PPA Distribuidora',
  precoCusto: 35.00,
  precoVenda: 55.00,
  estoque: 12,
  estoqueMin: 15,
  status: 'baixo'
}, {
  id: '3',
  nome: 'Chaveiro Personalizado',
  codigo: 'CHR-003',
  categoria: 'Acessórios',
  fornecedor: 'Arte & Chaveiros',
  precoCusto: 2.50,
  precoVenda: 8.00,
  estoque: 150,
  estoqueMin: 50,
  status: 'normal'
}];
export default function Produtos() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const isMobile = useMediaQuery("(max-width: 768px)");
  
  const handleProdutoClick = (produtoId: string) => {
    navigate(`/produtos/${produtoId}`);
  };
  
  const getStatusBadge = (status: string, estoque: number, estoqueMin: number) => {
    if (estoque <= estoqueMin) {
      return <Badge variant="destructive">Estoque Baixo</Badge>;
    }
    if (estoque <= estoqueMin * 1.5) {
      return <Badge variant="secondary" className="border-orange-200 text-orange-700 bg-orange-50">Atenção</Badge>;
    }
    return <Badge className="bg-success text-success-foreground">Normal</Badge>;
  };
  const filteredProdutos = produtos.filter(produto => produto.nome.toLowerCase().includes(searchTerm.toLowerCase()) || produto.codigo.toLowerCase().includes(searchTerm.toLowerCase()) || produto.categoria.toLowerCase().includes(searchTerm.toLowerCase()));

  // Componente Card para Mobile
  const ProductCard = ({ produto }: { produto: typeof produtos[0] }) => (
    <Card className="shadow-soft">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1">
            <h3 className="font-medium text-sm mb-1">{produto.nome}</h3>
            <p className="text-xs text-muted-foreground mb-2">{produto.codigo}</p>
            <Badge variant="outline" className="text-xs">{produto.categoria}</Badge>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div>
            <span className="text-muted-foreground">Fornecedor:</span>
            <p className="font-medium">{produto.fornecedor}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Estoque:</span>
            <p className="font-medium">{produto.estoque} (mín: {produto.estoqueMin})</p>
          </div>
          <div>
            <span className="text-muted-foreground">Custo:</span>
            <p className="font-mono font-medium">R$ {produto.precoCusto.toFixed(2)}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Venda:</span>
            <p className="font-mono font-medium">R$ {produto.precoVenda.toFixed(2)}</p>
          </div>
        </div>
        
        <div className="mt-3 flex justify-between items-center">
          {getStatusBadge(produto.status, produto.estoque, produto.estoqueMin)}
        </div>
      </CardContent>
    </Card>
  );

  return <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Produtos</h1>
          <p className="text-muted-foreground">Gerencie seu catálogo de produtos</p>
        </div>
        
        <NovoProdutoModal />
      </div>

      {/* Filters */}
      <Card className="shadow-soft">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Buscar por nome, código ou categoria..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-10 bg-slate-50" />
            </div>
            <Button variant="outline" className="gap-2 bg-stone-400 hover:bg-stone-300 w-full sm:w-auto">
              <Filter className="h-4 w-4" />
              Filtros
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Products List - Responsive */}
      {isMobile ? (
        // Mobile: Card Layout
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Package className="h-5 w-5" />
            <h2 className="text-lg font-semibold">Lista de Produtos</h2>
          </div>
          
          {filteredProdutos.length === 0 ? (
            <Card className="shadow-soft">
              <CardContent className="text-center py-8">
                <Package className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">Nenhum produto encontrado</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {filteredProdutos.map(produto => (
                <ProductCard key={produto.id} produto={produto} />
              ))}
            </div>
          )}
        </div>
      ) : (
        // Desktop: Table Layout
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Lista de Produtos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Produto</TableHead>
                    <TableHead>Categoria</TableHead>
                    <TableHead>Fornecedor</TableHead>
                    <TableHead className="text-right">Preço Custo</TableHead>
                    <TableHead className="text-right">Preço Venda</TableHead>
                    <TableHead className="text-center">Estoque</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProdutos.map(produto => (
                    <TableRow 
                      key={produto.id} 
                      className="hover:bg-muted/50 cursor-pointer"
                      onClick={() => handleProdutoClick(produto.id)}
                    >
                      <TableCell>
                        <div>
                          <p className="font-medium">{produto.nome}</p>
                          <p className="text-sm text-muted-foreground">{produto.codigo}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{produto.categoria}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {produto.fornecedor}
                      </TableCell>
                      <TableCell className="text-right font-mono">
                        R$ {produto.precoCusto.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-right font-mono font-medium">
                        R$ {produto.precoVenda.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex flex-col items-center">
                          <span className="font-medium">{produto.estoque}</span>
                          <span className="text-xs text-muted-foreground">
                            mín: {produto.estoqueMin}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(produto.status, produto.estoque, produto.estoqueMin)}
                      </TableCell>
                      <TableCell onClick={(e) => e.stopPropagation()}>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            
            {filteredProdutos.length === 0 && (
              <div className="text-center py-8">
                <Package className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">Nenhum produto encontrado</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>;
}