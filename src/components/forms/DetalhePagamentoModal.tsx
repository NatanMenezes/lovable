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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Eye, CreditCard, CheckCircle, XCircle, Clock, AlertCircle } from "lucide-react";

interface DetalhePagamentoModalProps {
  pagamento: {
    id: string;
    cliente: string;
    plano: string;
    valor: number;
    vencimento: string;
    pagamento: string | null;
    status: string;
    metodoPagamento: string;
    numeroNota: string;
  };
}

export function DetalhePagamentoModal({ pagamento }: DetalhePagamentoModalProps) {
  const [open, setOpen] = useState(false);
  const [novoStatus, setNovoStatus] = useState(pagamento.status);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Lógica de atualização aqui
    console.log("Pagamento atualizado:", { id: pagamento.id, status: novoStatus });
    setOpen(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pago':
        return <CheckCircle className="h-5 w-5 text-success" />;
      case 'pendente':
        return <Clock className="h-5 w-5 text-amber-500" />;
      case 'vencido':
        return <XCircle className="h-5 w-5 text-destructive" />;
      case 'agendado':
        return <Clock className="h-5 w-5 text-blue-500" />;
      case 'cancelado':
        return <AlertCircle className="h-5 w-5 text-muted-foreground" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pago':
        return <Badge className="bg-success text-success-foreground">Pago</Badge>;
      case 'pendente':
        return <Badge className="bg-amber-500 text-white">Pendente</Badge>;
      case 'vencido':
        return <Badge variant="destructive">Vencido</Badge>;
      case 'agendado':
        return <Badge className="bg-blue-500 text-white">Agendado</Badge>;
      case 'cancelado':
        return <Badge variant="secondary">Cancelado</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Eye className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] bg-card max-h-[90vh] overflow-y-auto scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent hover:scrollbar-thumb-primary/40">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <CreditCard className="h-5 w-5 text-white" />
            </div>
            <div>
              <DialogTitle>Detalhes do Pagamento</DialogTitle>
              <DialogDescription>
                Visualize e gerencie informações do pagamento
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            {/* Status Atual */}
            <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg border border-border">
              <div className="flex items-center gap-2">
                {getStatusIcon(pagamento.status)}
                <span className="font-medium text-foreground">Status:</span>
              </div>
              {getStatusBadge(pagamento.status)}
            </div>

            {/* Informações do Cliente */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b">
                <CreditCard className="h-4 w-4 text-primary" />
                <h3 className="font-semibold text-sm text-foreground">Informações do Pagamento</h3>
              </div>

              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Cliente</Label>
                    <Input value={pagamento.cliente} disabled className="bg-secondary/50 border-border" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Plano</Label>
                    <Input value={pagamento.plano} disabled className="bg-secondary/50 border-border" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Nota Fiscal</Label>
                    <Input value={pagamento.numeroNota} disabled className="bg-secondary/50 border-border font-mono" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Valor</Label>
                    <Input value={`R$ ${pagamento.valor.toFixed(2)}`} disabled className="bg-secondary/50 border-border font-mono font-bold text-primary" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Data de Vencimento</Label>
                    <Input 
                      value={new Date(pagamento.vencimento).toLocaleDateString('pt-BR')} 
                      disabled 
                      className="bg-secondary/50 border-border" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Data de Pagamento</Label>
                    <Input 
                      value={pagamento.pagamento 
                        ? new Date(pagamento.pagamento).toLocaleDateString('pt-BR') 
                        : 'Não pago'
                      } 
                      disabled 
                      className="bg-secondary/50 border-border" 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">Método de Pagamento</Label>
                  <Input value={pagamento.metodoPagamento} disabled className="bg-secondary/50 border-border" />
                </div>
              </div>
            </div>

            <hr className="my-4 border-border" />

            {/* Atualizar Status */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b">
                <CheckCircle className="h-4 w-4 text-primary" />
                <h3 className="font-semibold text-sm text-foreground">Atualizar Status do Pagamento</h3>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="novo-status" className="text-xs text-muted-foreground">Novo Status</Label>
                <Select value={novoStatus} onValueChange={setNovoStatus}>
                  <SelectTrigger className="bg-card border-border">
                    <SelectValue placeholder="Selecione o status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pago">✅ Pago</SelectItem>
                    <SelectItem value="pendente">⏳ Pendente</SelectItem>
                    <SelectItem value="vencido">❌ Vencido</SelectItem>
                    <SelectItem value="agendado">📅 Agendado</SelectItem>
                    <SelectItem value="cancelado">🚫 Cancelado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="observacao" className="text-xs text-muted-foreground">Observações (Opcional)</Label>
                <Textarea
                  id="observacao"
                  placeholder="Adicione observações sobre esta atualização..."
                  rows={3}
                  className="bg-card border-border resize-none"
                />
              </div>
            </div>

            {pagamento.status === 'vencido' && (
              <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-destructive mb-1">
                      Pagamento Vencido
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Este pagamento está vencido. Entre em contato com o cliente para regularização.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {pagamento.status === 'agendado' && (
              <div className="rounded-lg bg-blue-50 border border-blue-200 p-4">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-blue-800 mb-1">
                      Pagamento Agendado
                    </p>
                    <p className="text-sm text-blue-700">
                      O pagamento será processado automaticamente na data de vencimento.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-gradient-primary hover:opacity-90 text-white">
              Atualizar Pagamento
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
