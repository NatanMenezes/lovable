import { useState } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Package, 
  Plus,
  CheckCircle,
  Edit,
  Trash2,
  Calendar,
  DollarSign,
  Users,
  Zap,
  Crown,
  Star
} from "lucide-react";

// Tipos
type Plano = {
  id: string;
  nome: string;
  tipo: 'mensal' | 'trimestral' | 'semestral' | 'anual';
  preco: number;
  maxUsuarios: number;
  maxProdutos: number;
  recursos: string[];
  ativo: boolean;
  clientesAtivos: number;
};

// Mock data para planos
const planosData: Plano[] = [
  {
    id: '1',
    nome: 'Básico Mensal',
    tipo: 'mensal',
    preco: 99.00,
    maxUsuarios: 2,
    maxProdutos: 500,
    recursos: [
      'Controle de estoque',
      'Relatórios básicos',
      'Suporte por email',
      '2 usuários simultâneos'
    ],
    ativo: true,
    clientesAtivos: 2
  },
  {
    id: '2',
    nome: 'Premium Mensal',
    tipo: 'mensal',
    preco: 199.00,
    maxUsuarios: 5,
    maxProdutos: 2000,
    recursos: [
      'Controle de estoque completo',
      'Relatórios avançados',
      'Suporte prioritário',
      '5 usuários simultâneos',
      'API de integração',
      'Backup automático diário'
    ],
    ativo: true,
    clientesAtivos: 3
  },
  {
    id: '3',
    nome: 'Básico Trimestral',
    tipo: 'trimestral',
    preco: 267.00,
    maxUsuarios: 2,
    maxProdutos: 500,
    recursos: [
      'Controle de estoque',
      'Relatórios básicos',
      'Suporte por email',
      '2 usuários simultâneos',
      '10% de desconto'
    ],
    ativo: true,
    clientesAtivos: 1
  },
  {
    id: '4',
    nome: 'Premium Anual',
    tipo: 'anual',
    preco: 1990.00,
    maxUsuarios: 5,
    maxProdutos: 2000,
    recursos: [
      'Controle de estoque completo',
      'Relatórios avançados',
      'Suporte prioritário 24/7',
      '5 usuários simultâneos',
      'API de integração',
      'Backup automático diário',
      '20% de desconto'
    ],
    ativo: true,
    clientesAtivos: 1
  },
  {
    id: '5',
    nome: 'Enterprise Anual',
    tipo: 'anual',
    preco: 3990.00,
    maxUsuarios: 20,
    maxProdutos: 10000,
    recursos: [
      'Tudo do Premium',
      'Usuários ilimitados',
      'Produtos ilimitados',
      'Suporte dedicado',
      'Customizações personalizadas',
      'Treinamento incluso'
    ],
    ativo: false,
    clientesAtivos: 0
  }
];

export default function AdminPlanos() {
  const [planos] = useState<Plano[]>(planosData);

  const getTipoBadge = (tipo: string) => {
    const config = {
      mensal: { 
        color: 'bg-gradient-to-r from-blue-400 to-blue-600 text-white',
        label: 'Mensal'
      },
      trimestral: { 
        color: 'bg-gradient-to-r from-purple-400 to-purple-600 text-white',
        label: 'Trimestral'
      },
      semestral: { 
        color: 'bg-gradient-to-r from-orange-400 to-orange-600 text-white',
        label: 'Semestral'
      },
      anual: { 
        color: 'bg-gradient-to-r from-green-400 to-green-600 text-white',
        label: 'Anual'
      }
    };
    
    const { color, label } = config[tipo as keyof typeof config];

    return (
      <Badge className={`${color} border-0`}>
        <Calendar className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    );
  };

  const getPlanoIcon = (nome: string) => {
    if (nome.includes('Enterprise')) return <Crown className="h-5 w-5" />;
    if (nome.includes('Premium')) return <Star className="h-5 w-5" />;
    return <Zap className="h-5 w-5" />;
  };

  const getPlanoGradient = (nome: string) => {
    if (nome.includes('Enterprise')) return 'from-purple-500 to-pink-500';
    if (nome.includes('Premium')) return 'from-blue-500 to-cyan-500';
    return 'from-green-500 to-emerald-500';
  };

  const calcularPrecoMensal = (preco: number, tipo: string) => {
    switch (tipo) {
      case 'trimestral':
        return (preco / 3).toFixed(2);
      case 'semestral':
        return (preco / 6).toFixed(2);
      case 'anual':
        return (preco / 12).toFixed(2);
      default:
        return preco.toFixed(2);
    }
  };

  const handleNovoPlano = () => {
    alert('Modal de novo plano será implementado');
  };

  const handleEditarPlano = (plano: Plano) => {
    alert(`Editar plano: ${plano.nome}`);
  };

  const handleDeletarPlano = (plano: Plano) => {
    if (plano.clientesAtivos > 0) {
      alert('Não é possível deletar um plano com clientes ativos!');
    } else {
      alert(`Deletar plano: ${plano.nome}`);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Planos</h2>
            <p className="text-muted-foreground">Gerencie os planos de assinatura do sistema</p>
          </div>
          <Button 
            onClick={handleNovoPlano}
            className="bg-gradient-primary text-white hover:opacity-90"
          >
            <Plus className="h-4 w-4 mr-2" />
            Novo Plano
          </Button>
        </div>

        {/* Resumo */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="shadow-soft hover:shadow-medium transition-all duration-200 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total de Planos</p>
                  <p className="text-2xl font-bold">{planos.length}</p>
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
                  <p className="text-sm font-medium text-muted-foreground">Planos Ativos</p>
                  <p className="text-2xl font-bold">{planos.filter(p => p.ativo).length}</p>
                </div>
                <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-gradient-success text-white">
                  <CheckCircle className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-soft hover:shadow-medium transition-all duration-200 border-orange-200 bg-gradient-to-br from-orange-50 to-orange-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Assinantes</p>
                  <p className="text-2xl font-bold">
                    {planos.reduce((acc, p) => acc + p.clientesAtivos, 0)}
                  </p>
                </div>
                <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-gradient-to-br from-orange-400 to-orange-500 text-white">
                  <Users className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-soft hover:shadow-medium transition-all duration-200 border-border bg-gradient-to-br from-secondary/50 to-secondary/70">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">MRR Estimado</p>
                  <p className="text-2xl font-bold">
                    R$ {planos
                      .filter(p => p.tipo === 'mensal')
                      .reduce((acc, p) => acc + (p.preco * p.clientesAtivos), 0)
                      .toFixed(0)}
                  </p>
                </div>
                <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-gradient-to-br from-gray-400 to-gray-500 text-white">
                  <DollarSign className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Grid de Planos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {planos.map((plano) => (
            <Card 
              key={plano.id} 
              className={`shadow-soft hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden ${
                !plano.ativo ? 'opacity-60' : ''
              }`}
            >
              {/* Header com gradiente */}
              <div className={`bg-gradient-to-r ${getPlanoGradient(plano.nome)} p-6 text-white`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="h-12 w-12 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    {getPlanoIcon(plano.nome)}
                  </div>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-white hover:bg-white/20"
                      onClick={() => handleEditarPlano(plano)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-white hover:bg-white/20"
                      onClick={() => handleDeletarPlano(plano)}
                      disabled={plano.clientesAtivos > 0}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold mb-2">{plano.nome}</h3>
                
                <div className="flex items-center gap-2 mb-4">
                  {getTipoBadge(plano.tipo)}
                  {!plano.ativo && (
                    <Badge variant="secondary" className="text-xs bg-white/20 text-white border-white/30">
                      Inativo
                    </Badge>
                  )}
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">
                    R$ {plano.preco.toFixed(0)}
                  </span>
                  <span className="text-white/80 text-sm">/ {plano.tipo}</span>
                </div>
                {plano.tipo !== 'mensal' && (
                  <p className="text-white/80 text-xs mt-1">
                    R$ {calcularPrecoMensal(plano.preco, plano.tipo)}/mês
                  </p>
                )}
              </div>

              <CardContent className="p-6 space-y-4">
                {/* Limites */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium">Usuários</span>
                    </div>
                    <span className="text-sm font-bold">{plano.maxUsuarios}</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-success/5 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Package className="h-4 w-4 text-success" />
                      <span className="text-sm font-medium">Produtos</span>
                    </div>
                    <span className="text-sm font-bold">{plano.maxProdutos.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-orange-500" />
                      <span className="text-sm font-medium">Assinantes</span>
                    </div>
                    <Badge className="bg-orange-500 text-white">
                      {plano.clientesAtivos}
                    </Badge>
                  </div>
                </div>

                {/* Recursos */}
                <div className="pt-4 border-t">
                  <p className="text-sm font-semibold mb-3 text-foreground">Recursos inclusos:</p>
                  <ul className="space-y-2">
                    {plano.recursos.map((recurso, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                        <span>{recurso}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
