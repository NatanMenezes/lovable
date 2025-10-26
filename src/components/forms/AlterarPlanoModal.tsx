import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { 
  Package, 
  CheckCircle, 
  Calendar,
  DollarSign,
  Users,
  TrendingUp,
  TrendingDown,
  Edit
} from "lucide-react";

interface AlterarPlanoModalProps {
  clienteNome: string;
  planoAtual: {
    nome: string;
    tipo: string;
    preco: number;
  };
}

type Plano = {
  id: string;
  nome: string;
  tipo: 'mensal' | 'trimestral' | 'semestral' | 'anual';
  preco: number;
  maxUsuarios: number;
  maxProdutos: number;
  recursos: string[];
};

const planosDisponiveis: Plano[] = [
  {
    id: '1',
    nome: 'Básico Mensal',
    tipo: 'mensal',
    preco: 99.00,
    maxUsuarios: 2,
    maxProdutos: 500,
    recursos: ['Controle de estoque', 'Relatórios básicos', 'Suporte por email']
  },
  {
    id: '2',
    nome: 'Premium Mensal',
    tipo: 'mensal',
    preco: 199.00,
    maxUsuarios: 5,
    maxProdutos: 2000,
    recursos: ['Controle completo', 'Relatórios avançados', 'Suporte prioritário', 'API', 'Backup diário']
  },
  {
    id: '3',
    nome: 'Básico Trimestral',
    tipo: 'trimestral',
    preco: 267.00,
    maxUsuarios: 2,
    maxProdutos: 500,
    recursos: ['Controle de estoque', 'Relatórios básicos', '10% desconto']
  },
  {
    id: '4',
    nome: 'Premium Anual',
    tipo: 'anual',
    preco: 1990.00,
    maxUsuarios: 5,
    maxProdutos: 2000,
    recursos: ['Controle completo', 'Relatórios avançados', 'Suporte 24/7', 'API', '20% desconto']
  }
];

export function AlterarPlanoModal({ clienteNome, planoAtual }: AlterarPlanoModalProps) {
  const [open, setOpen] = useState(false);
  const [planoSelecionado, setPlanoSelecionado] = useState<string>('');

  const planoEscolhido = planosDisponiveis.find(p => p.id === planoSelecionado);
  
  const calcularDiferenca = () => {
    if (!planoEscolhido) return 0;
    return planoEscolhido.preco - planoAtual.preco;
  };

  const diferenca = calcularDiferenca();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!planoSelecionado) {
      alert('Selecione um plano');
      return;
    }
    console.log('Alterando plano para:', planoEscolhido);
    setOpen(false);
  };

  const getTipoBadge = (tipo: string) => {
    const colors = {
      mensal: 'bg-blue-100 text-blue-700 border-blue-200',
      trimestral: 'bg-purple-100 text-purple-700 border-purple-200',
      semestral: 'bg-orange-100 text-orange-700 border-orange-200',
      anual: 'bg-green-100 text-green-700 border-green-200'
    };
    
    return colors[tipo as keyof typeof colors] || 'bg-gray-100 text-gray-700';
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="flex-1" variant="outline">
          <Edit className="h-4 w-4 mr-2" />
          Alterar Plano
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[700px] bg-card max-h-[90vh] overflow-y-auto scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent hover:scrollbar-thumb-primary/40">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Package className="h-5 w-5 text-white" />
            </div>
            <div>
              <DialogTitle>Alterar Plano de Assinatura</DialogTitle>
              <DialogDescription>
                Cliente: <span className="font-medium text-foreground">{clienteNome}</span>
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-6 py-4">
            {/* Plano Atual */}
            <div className="p-4 bg-secondary/50 rounded-lg border border-border">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span className="font-semibold text-foreground">Plano Atual</span>
                </div>
                <Badge className={getTipoBadge(planoAtual.tipo)}>
                  {planoAtual.tipo}
                </Badge>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-foreground">{planoAtual.nome}</span>
                <span className="text-muted-foreground">•</span>
                <span className="text-xl font-semibold text-primary">
                  R$ {planoAtual.preco.toFixed(2)}
                </span>
                <span className="text-sm text-muted-foreground">/ {planoAtual.tipo}</span>
              </div>
            </div>

            {/* Seleção de Novo Plano */}
            <div className="space-y-3">
              <Label className="text-sm font-semibold text-foreground">
                Selecione o novo plano
              </Label>
              <RadioGroup value={planoSelecionado} onValueChange={setPlanoSelecionado}>
                <div className="space-y-3">
                  {planosDisponiveis.map((plano) => {
                    const isAtual = plano.nome === planoAtual.nome;
                    const precoMensal = plano.tipo !== 'mensal' 
                      ? plano.preco / (plano.tipo === 'trimestral' ? 3 : plano.tipo === 'semestral' ? 6 : 12)
                      : plano.preco;

                    return (
                      <div
                        key={plano.id}
                        className={`relative flex items-start space-x-3 rounded-lg border-2 p-4 transition-all cursor-pointer ${
                          planoSelecionado === plano.id
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-primary/50'
                        } ${isAtual ? 'opacity-50 pointer-events-none' : ''}`}
                      >
                        <RadioGroupItem value={plano.id} id={plano.id} disabled={isAtual} />
                        <label
                          htmlFor={plano.id}
                          className="flex-1 cursor-pointer"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="font-semibold text-foreground">{plano.nome}</h4>
                                {isAtual && (
                                  <Badge variant="secondary" className="text-xs">Atual</Badge>
                                )}
                              </div>
                              <Badge className={`${getTipoBadge(plano.tipo)} text-xs`}>
                                <Calendar className="h-3 w-3 mr-1" />
                                {plano.tipo}
                              </Badge>
                            </div>
                            <div className="text-right">
                              <div className="flex items-baseline gap-1">
                                <span className="text-2xl font-bold text-foreground">
                                  R$ {plano.preco.toFixed(0)}
                                </span>
                              </div>
                              {plano.tipo !== 'mensal' && (
                                <p className="text-xs text-muted-foreground">
                                  R$ {precoMensal.toFixed(2)}/mês
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 mb-2 text-sm">
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <Users className="h-3 w-3" />
                              <span>{plano.maxUsuarios} usuários</span>
                            </div>
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <Package className="h-3 w-3" />
                              <span>{plano.maxProdutos.toLocaleString()} produtos</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1">
                            {plano.recursos.slice(0, 3).map((recurso, idx) => (
                              <span key={idx} className="text-xs bg-secondary px-2 py-1 rounded">
                                {recurso}
                              </span>
                            ))}
                          </div>
                        </label>
                      </div>
                    );
                  })}
                </div>
              </RadioGroup>
            </div>

            {/* Resumo da Alteração */}
            {planoEscolhido && (
              <div className={`p-4 rounded-lg border-2 ${
                diferenca > 0 
                  ? 'bg-blue-50 border-blue-200' 
                  : diferenca < 0 
                    ? 'bg-green-50 border-green-200'
                    : 'bg-secondary/50 border-border'
              }`}>
                <div className="flex items-start gap-3">
                  {diferenca > 0 ? (
                    <TrendingUp className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  ) : diferenca < 0 ? (
                    <TrendingDown className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  ) : (
                    <DollarSign className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <p className="font-medium text-sm mb-1">
                      {diferenca > 0 ? 'Upgrade de Plano' : diferenca < 0 ? 'Downgrade de Plano' : 'Mudança de Periodicidade'}
                    </p>
                    <p className="text-sm text-muted-foreground mb-2">
                      De <span className="font-medium">{planoAtual.nome}</span> para{' '}
                      <span className="font-medium">{planoEscolhido.nome}</span>
                    </p>
                    {diferenca !== 0 && (
                      <div className="flex items-baseline gap-2 mt-2">
                        <span className="text-xs text-muted-foreground">Diferença:</span>
                        <span className={`text-lg font-bold ${
                          diferenca > 0 ? 'text-blue-600' : 'text-green-600'
                        }`}>
                          {diferenca > 0 ? '+' : ''}R$ {diferenca.toFixed(2)}
                        </span>
                        <span className="text-xs text-muted-foreground">por período</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button 
              type="submit" 
              className="bg-gradient-primary hover:opacity-90 text-white"
              disabled={!planoSelecionado}
            >
              Confirmar Alteração
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
