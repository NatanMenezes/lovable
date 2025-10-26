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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TrendingDown } from "lucide-react";

export function NovaSaidaModal() {
  const [open, setOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Lógica de envio aqui
    console.log("Nova saída registrada");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full bg-card hover:bg-accent/50" variant="outline">
          Registrar Saída
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px] bg-card">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 bg-warning rounded-lg flex items-center justify-center">
              <TrendingDown className="h-5 w-5 text-white" />
            </div>
            <div>
              <DialogTitle>Nova Saída de Material</DialogTitle>
              <DialogDescription>
                Registre uso em serviços ou transferências
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="produto-saida">Produto *</Label>
              <Input
                id="produto-saida"
                placeholder="Selecione o produto"
                required
                className="bg-card"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="quantidade-saida">Quantidade *</Label>
                <Input
                  id="quantidade-saida"
                  type="number"
                  min="1"
                  placeholder="0"
                  required
                  className="bg-card"
                />
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="tipo-saida">Tipo de Saída *</Label>
                <select
                  id="tipo-saida"
                  className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  required
                >
                  <option value="">Selecione...</option>
                  <option value="venda">Venda</option>
                  <option value="servico">Uso em Serviço</option>
                  <option value="transferencia">Transferência</option>
                  <option value="perda">Perda/Dano</option>
                  <option value="outros">Outros</option>
                </select>
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="cliente-saida">Cliente/Destino</Label>
              <Input
                id="cliente-saida"
                placeholder="Nome do cliente ou destino"
                className="bg-card"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="ordem-servico">Ordem de Serviço</Label>
              <Input
                id="ordem-servico"
                placeholder="Número da OS (se aplicável)"
                className="bg-card"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="data-saida">Data da Saída *</Label>
              <Input
                id="data-saida"
                type="datetime-local"
                required
                className="bg-card"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="observacao-saida">Observações</Label>
              <Textarea
                id="observacao-saida"
                placeholder="Informações adicionais sobre a saída..."
                rows={3}
                className="bg-card"
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)} className="bg-card">
              Cancelar
            </Button>
            <Button type="submit" className="bg-warning hover:bg-warning/90">
              Registrar Saída
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
