import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Users,
  Plus,
  Search,
  Edit,
  Trash2,
  Phone,
  Mail,
  MapPin,
  FileText,
  Package,
  TrendingUp,
  Building2,
  Star,
  StarOff,
} from "lucide-react";

type Fornecedor = {
  id: string;
  nome: string;
  telefone: string;
  email: string;
  cidade: string;
  status: "ativo" | "inativo";
  favorito: boolean;
  totalCompras: number;
  ultimaCompra: string;
};

export default function Fornecedores() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [editingFornecedor, setEditingFornecedor] = useState<Fornecedor | null>(null);

  // Dados mockados
  const [fornecedores, setFornecedores] = useState<Fornecedor[]>([
    {
      id: "1",
      nome: "Mega Chaves",
      email: "contato@megachaves.com.br",
      telefone: "(11) 3456-7890",
      cidade: "São Paulo",
      status: "ativo",
      favorito: true,
      totalCompras: 45,
      ultimaCompra: "2025-10-20",
    },
    {
      id: "2",
      nome: "Ferragens Brasil",
      email: "vendas@ferragensbrasil.com.br",
      telefone: "(11) 2345-6789",
      cidade: "Guarulhos",
      status: "ativo",
      favorito: true,
      totalCompras: 32,
      ultimaCompra: "2025-10-15",
    },
    {
      id: "3",
      nome: "Import Access",
      email: "importaccess@email.com",
      telefone: "(11) 4567-8901",
      cidade: "São Paulo",
      status: "ativo",
      favorito: false,
      totalCompras: 18,
      ultimaCompra: "2025-09-28",
    },
    {
      id: "4",
      nome: "Distri Sul",
      email: "contato@distrisul.com.br",
      telefone: "(11) 5678-9012",
      cidade: "São Bernardo",
      status: "inativo",
      favorito: false,
      totalCompras: 5,
      ultimaCompra: "2025-07-10",
    },
  ]);

  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    cidade: "",
    status: "ativo" as "ativo" | "inativo",
    favorito: false,
  });

  const filteredFornecedores = fornecedores.filter(
    (fornecedor) =>
      fornecedor.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fornecedor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fornecedor.cidade.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenDialog = (fornecedor?: Fornecedor) => {
    if (fornecedor) {
      setEditingFornecedor(fornecedor);
      setFormData({
        nome: fornecedor.nome,
        email: fornecedor.email,
        telefone: fornecedor.telefone,
        cidade: fornecedor.cidade,
        status: fornecedor.status,
        favorito: fornecedor.favorito,
      });
    } else {
      setEditingFornecedor(null);
      setFormData({
        nome: "",
        email: "",
        telefone: "",
        cidade: "",
        status: "ativo",
        favorito: false,
      });
    }
    setOpenDialog(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingFornecedor) {
      setFornecedores(
        fornecedores.map((f) =>
          f.id === editingFornecedor.id
            ? { ...f, ...formData }
            : f
        )
      );
    } else {
      const newFornecedor: Fornecedor = {
        id: (fornecedores.length + 1).toString(),
        ...formData,
        totalCompras: 0,
        ultimaCompra: new Date().toISOString().split('T')[0],
      };
      setFornecedores([...fornecedores, newFornecedor]);
    }
    
    setOpenDialog(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("Tem certeza que deseja excluir este fornecedor?")) {
      setFornecedores(fornecedores.filter((f) => f.id !== id));
    }
  };

  const toggleFavorito = (id: string) => {
    setFornecedores(
      fornecedores.map((f) =>
        f.id === id ? { ...f, favorito: !f.favorito } : f
      )
    );
  };

  const handleFornecedorClick = (fornecedorId: string) => {
    navigate(`/fornecedores/${fornecedorId}`);
  };

  const totalAtivos = fornecedores.filter((f) => f.status === "ativo").length;
  const totalFavoritos = fornecedores.filter((f) => f.favorito).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Fornecedores</h1>
          <p className="text-muted-foreground">Gerencie seus fornecedores e histórico de compras</p>
        </div>

        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <DialogTrigger asChild>
            <Button
              className="gap-2 bg-gradient-primary hover:opacity-90"
              onClick={() => handleOpenDialog()}
            >
              <Plus className="h-4 w-4" />
              Novo Fornecedor
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent hover:scrollbar-thumb-primary/40 bg-card">
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-primary" />
                  {editingFornecedor ? "Editar Fornecedor" : "Novo Fornecedor"}
                </DialogTitle>
                <DialogDescription>
                  {editingFornecedor
                    ? "Atualize as informações do fornecedor"
                    : "Preencha os dados para cadastrar um novo fornecedor"}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 py-4">
                {/* Dados do Fornecedor */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="nome">Nome do Fornecedor *</Label>
                    <Input
                      id="nome"
                      className="bg-card"
                      value={formData.nome}
                      onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                      placeholder="Ex: Mega Chaves"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="telefone">Telefone *</Label>
                      <Input
                        id="telefone"
                        className="bg-card"
                        value={formData.telefone}
                        onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                        placeholder="(00) 0000-0000"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">E-mail *</Label>
                      <Input
                        id="email"
                        type="email"
                        className="bg-card"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="contato@fornecedor.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cidade">Cidade *</Label>
                    <Input
                      id="cidade"
                      className="bg-card"
                      value={formData.cidade}
                      onChange={(e) => setFormData({ ...formData, cidade: e.target.value })}
                      placeholder="São Paulo"
                      required
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="favorito"
                          checked={formData.favorito}
                          onChange={(e) => setFormData({ ...formData, favorito: e.target.checked })}
                          className="h-4 w-4 rounded border-gray-300"
                        />
                        <Label htmlFor="favorito" className="cursor-pointer">
                          Marcar como favorito
                        </Label>
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="status"
                          checked={formData.status === "ativo"}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              status: e.target.checked ? "ativo" : "inativo",
                            })
                          }
                          className="h-4 w-4 rounded border-gray-300"
                        />
                        <Label htmlFor="status" className="cursor-pointer">
                          Fornecedor ativo
                        </Label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setOpenDialog(false)}>
                  Cancelar
                </Button>
                <Button type="submit" className="bg-gradient-primary hover:opacity-90">
                  {editingFornecedor ? "Salvar Alterações" : "Cadastrar Fornecedor"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Cards de Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-soft hover:shadow-medium transition-all duration-200 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total</p>
                <p className="text-2xl font-bold">{fornecedores.length}</p>
              </div>
              <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <Building2 className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-all duration-200 border-success/20 bg-gradient-to-br from-success/5 to-success/10">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Ativos</p>
                <p className="text-2xl font-bold">{totalAtivos}</p>
              </div>
              <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-gradient-success text-white">
                <TrendingUp className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-all duration-200 border-orange-200 bg-gradient-to-br from-orange-50 to-orange-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Favoritos</p>
                <p className="text-2xl font-bold">{totalFavoritos}</p>
              </div>
              <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-gradient-to-br from-orange-400 to-orange-500 text-white">
                <Star className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-all duration-200 border-border bg-gradient-to-br from-secondary/50 to-secondary/70">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Inativos</p>
                <p className="text-2xl font-bold">{fornecedores.length - totalAtivos}</p>
              </div>
              <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-gradient-to-br from-gray-400 to-gray-500 text-white">
                <StarOff className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabela de Fornecedores */}
      <Card className="shadow-soft">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Lista de Fornecedores
            </CardTitle>
            
            <div className="relative w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nome, CNPJ, e-mail..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]"></TableHead>
                  <TableHead>Fornecedor</TableHead>
                  <TableHead>Contato</TableHead>
                  <TableHead>Cidade</TableHead>
                  <TableHead>Compras</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredFornecedores.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8">
                      <Users className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-muted-foreground">
                        {searchTerm ? "Nenhum fornecedor encontrado" : "Nenhum fornecedor cadastrado"}
                      </p>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredFornecedores.map((fornecedor) => (
                    <TableRow 
                      key={fornecedor.id}
                      className="cursor-pointer hover:bg-muted/50"
                      onClick={() => handleFornecedorClick(fornecedor.id)}
                    >
                      <TableCell onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => toggleFavorito(fornecedor.id)}
                          className="hover:scale-110 transition-transform"
                        >
                          {fornecedor.favorito ? (
                            <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                          ) : (
                            <Star className="h-5 w-5 text-gray-300" />
                          )}
                        </button>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium">{fornecedor.nome}</p>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1 text-sm">
                            <Mail className="h-3 w-3 text-muted-foreground" />
                            <span className="text-xs">{fornecedor.email}</span>
                          </div>
                          <div className="flex items-center gap-1 text-sm">
                            <Phone className="h-3 w-3 text-muted-foreground" />
                            <span className="text-xs">{fornecedor.telefone}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">{fornecedor.cidade}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{fornecedor.totalCompras} pedidos</p>
                          <p className="text-xs text-muted-foreground">
                            Última: {new Date(fornecedor.ultimaCompra).toLocaleDateString('pt-BR')}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={fornecedor.status === "ativo" ? "default" : "secondary"}
                          className={
                            fornecedor.status === "ativo"
                              ? "bg-green-500 hover:bg-green-600"
                              : ""
                          }
                        >
                          {fornecedor.status === "ativo" ? "Ativo" : "Inativo"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleOpenDialog(fornecedor)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDelete(fornecedor.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}