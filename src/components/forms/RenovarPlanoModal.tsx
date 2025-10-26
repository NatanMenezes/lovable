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
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { 
  RefreshCw, 
  Calendar,
  DollarSign,
  CheckCircle,
  CreditCard,
  AlertCircle
} from "lucide-react";

interface RenovarPlanoModalProps {
  clienteNome: string;
  planoAtual: {
    nome: string;
    tipo: string;
    preco: number;
    dataExpiracao: string;
    renovacaoAutomatica: boolean;
  };
}

export function RenovarPlanoModal({ clienteNome, planoAtual }: RenovarPlanoModalProps) {
  const [open, setOpen] = useState(false);
  const [periodoRenovacao, setPeriodoRenovacao] = useState<'1' | '3' | '6' | '12'>('1');
  const [renovacaoAutomatica, setRenovacaoAutomatica] = useState(planoAtual.renovacaoAutomatica);

  const calcularTotal = () => {
    const periodos = parseInt(periodoRenovacao);
    return planoAtual.preco * periodos;
  };

  const calcularDesconto = () => {
    const periodos = parseInt(periodoRenovacao);
    if (periodos >= 12) return 20; // 20% para anual
    if (periodos >= 6) return 15; // 15% para semestral
    if (periodos >= 3) return 10; // 10% para trimestral
    return 0;
  };

  const calcularDataExpiracao = () => {
    const dataAtual = new Date(planoAtual.dataExpiracao);
    const meses = parseInt(periodoRenovacao);
    const novaData = new Date(dataAtual);
    novaData.setMonth(novaData.getMonth() + meses);
    return novaData;
  };

  const desconto = calcularDesconto();
  const total = calcularTotal();
  const valorComDesconto = total * (1 - desconto / 100);
  const novaDataExpiracao = calcularDataExpiracao();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Renovando plano:', {
      periodos: periodoRenovacao,
      total: valorComDesconto,
      renovacaoAutomatica,
      novaExpiracao: novaDataExpiracao
    });
    setOpen(false);
  };

  const getPeriodoLabel = (periodo: string) => {
    switch (periodo) {
      case '1': return 'Mensal';
      case '3': return 'Trimestral';
      case '6': return 'Semestral';
      case '12': return 'Anual';
      default: return '';
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="flex-1" variant="outline">
          <RefreshCw className="h-4 w-4 mr-2" />
          Renovar Agora
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[550px] bg-card max-h-[90vh] overflow-y-auto scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent hover:scrollbar-thumb-primary/40">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <RefreshCw className="h-5 w-5 text-white" />
            </div>
            <div>
              <DialogTitle>Renovar Assinatura</DialogTitle>
              <DialogDescription>
                Cliente: <span className="font-medium text-foreground">{clienteNome}</span>
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-6 py-4">
            {/* Informações do Plano Atual */}
            <div className="p-4 bg-secondary/50 rounded-lg border border-border">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Plano Atual</span>
                  <Badge className="bg-gradient-primary text-white">
                    {planoAtual.nome}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Valor Mensal</span>
                  <span className="font-mono font-bold text-foreground">
                    R$ {planoAtual.preco.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Expira em</span>
                  <span className="font-medium text-foreground">
                    {new Date(planoAtual.dataExpiracao).toLocaleDateString('pt-BR')}
                  </span>
                </div>
              </div>
            </div>

            {/* Período de Renovação */}
            <div className="space-y-3">
              <Label className="text-sm font-semibold text-foreground">
                Período de Renovação
              </Label>
              <RadioGroup 
                value={periodoRenovacao} 
                onValueChange={(value) => setPeriodoRenovacao(value as '1' | '3' | '6' | '12')}
              >
                <div className="space-y-2">
                  {/* Mensal */}
                  <div
                    className={`relative flex items-center space-x-3 rounded-lg border-2 p-4 transition-all cursor-pointer ${
                      periodoRenovacao === '1'
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <RadioGroupItem value="1" id="periodo-1" />
                    <label htmlFor="periodo-1" className="flex-1 cursor-pointer">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-primary" />
                          <span className="font-medium">1 Mês</span>
                        </div>
                        <div className="text-right">
                          <span className="font-bold text-lg">R$ {planoAtual.preco.toFixed(0)}</span>
                        </div>
                      </div>
                    </label>
                  </div>

                  {/* Trimestral */}
                  <div
                    className={`relative flex items-center space-x-3 rounded-lg border-2 p-4 transition-all cursor-pointer ${
                      periodoRenovacao === '3'
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <RadioGroupItem value="3" id="periodo-3" />
                    <label htmlFor="periodo-3" className="flex-1 cursor-pointer">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-primary" />
                          <span className="font-medium">3 Meses</span>
                          <Badge className="bg-purple-100 text-purple-700 text-xs">10% OFF</Badge>
                        </div>
                        <div className="text-right">
                          <span className="font-bold text-lg">R$ {(planoAtual.preco * 3 * 0.9).toFixed(0)}</span>
                          <p className="text-xs text-muted-foreground line-through">
                            R$ {(planoAtual.preco * 3).toFixed(0)}
                          </p>
                        </div>
                      </div>
                    </label>
                  </div>

                  {/* Semestral */}
                  <div
                    className={`relative flex items-center space-x-3 rounded-lg border-2 p-4 transition-all cursor-pointer ${
                      periodoRenovacao === '6'
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <RadioGroupItem value="6" id="periodo-6" />
                    <label htmlFor="periodo-6" className="flex-1 cursor-pointer">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-primary" />
                          <span className="font-medium">6 Meses</span>
                          <Badge className="bg-orange-100 text-orange-700 text-xs">15% OFF</Badge>
                        </div>
                        <div className="text-right">
                          <span className="font-bold text-lg">R$ {(planoAtual.preco * 6 * 0.85).toFixed(0)}</span>
                          <p className="text-xs text-muted-foreground line-through">
                            R$ {(planoAtual.preco * 6).toFixed(0)}
                          </p>
                        </div>
                      </div>
                    </label>
                  </div>

                  {/* Anual */}
                  <div
                    className={`relative flex items-center space-x-3 rounded-lg border-2 p-4 transition-all cursor-pointer ${
                      periodoRenovacao === '12'
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <RadioGroupItem value="12" id="periodo-12" />
                    <label htmlFor="periodo-12" className="flex-1 cursor-pointer">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-primary" />
                          <span className="font-medium">12 Meses</span>
                          <Badge className="bg-green-100 text-green-700 text-xs">20% OFF</Badge>
                        </div>
                        <div className="text-right">
                          <span className="font-bold text-lg">R$ {(planoAtual.preco * 12 * 0.8).toFixed(0)}</span>
                          <p className="text-xs text-muted-foreground line-through">
                            R$ {(planoAtual.preco * 12).toFixed(0)}
                          </p>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
              </RadioGroup>
            </div>

            <Separator />

            {/* Renovação Automática */}
            <div className="flex items-center justify-between p-4 rounded-lg border border-border">
              <div className="flex-1 space-y-1">
                <Label htmlFor="renovacao-auto" className="text-sm font-medium cursor-pointer">
                  Renovação Automática
                </Label>
                <p className="text-xs text-muted-foreground">
                  Renovar automaticamente ao final do período
                </p>
              </div>
              <Switch
                id="renovacao-auto"
                checked={renovacaoAutomatica}
                onCheckedChange={setRenovacaoAutomatica}
              />
            </div>

            {/* Resumo do Pagamento */}
            <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
              <div className="flex items-start gap-3 mb-3">
                <DollarSign className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-sm text-blue-900 mb-2">
                    Resumo da Renovação
                  </p>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-blue-700">Período:</span>
                      <span className="font-medium text-blue-900">
                        {getPeriodoLabel(periodoRenovacao)}
                      </span>
                    </div>
                    
                    {desconto > 0 && (
                      <>
                        <div className="flex justify-between text-sm">
                          <span className="text-blue-700">Subtotal:</span>
                          <span className="line-through text-blue-700">
                            R$ {total.toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-blue-700">Desconto ({desconto}%):</span>
                          <span className="font-medium text-green-600">
                            - R$ {(total - valorComDesconto).toFixed(2)}
                          </span>
                        </div>
                      </>
                    )}
                    
                    <Separator className="bg-blue-300" />
                    
                    <div className="flex justify-between">
                      <span className="font-semibold text-blue-900">Total:</span>
                      <span className="font-bold text-xl text-blue-900">
                        R$ {valorComDesconto.toFixed(2)}
                      </span>
                    </div>
                    
                    <div className="flex justify-between text-sm pt-2 border-t border-blue-300">
                      <span className="text-blue-700">Nova expiração:</span>
                      <span className="font-medium text-blue-900">
                        {novaDataExpiracao.toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2 pt-3 border-t border-blue-300">
                <CheckCircle className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-blue-700">
                  O plano será renovado imediatamente e o acesso continuará sem interrupções.
                </p>
              </div>
            </div>

            {/* Aviso sobre Renovação Automática */}
            {renovacaoAutomatica && (
              <div className="flex items-start gap-2 p-3 bg-amber-50 rounded-lg border border-amber-200">
                <AlertCircle className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-amber-700">
                  Com renovação automática ativa, o plano será renovado automaticamente no 
                  período de <strong>{getPeriodoLabel(periodoRenovacao).toLowerCase()}</strong> usando 
                  o método de pagamento cadastrado.
                </p>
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
            >
              <CreditCard className="h-4 w-4 mr-2" />
              Confirmar Renovação
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
