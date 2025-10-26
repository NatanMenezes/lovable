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
import { TrendingUp } from "lucide-react";

export function NovaEntradaModal() {
  const [open, setOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Lógica de envio aqui
    console.log("Nova entrada registrada");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full bg-card hover:bg-accent/50" variant="outline">
          Registrar Entrada
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px] bg-card">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 bg-gradient-success rounded-lg flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <div>
              <DialogTitle>Nova Entrada de Mercadoria</DialogTitle>
              <DialogDescription>
                Registre a chegada de produtos do fornecedor
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="produto-entrada">Produto *</Label>
              <Input
                id="produto-entrada"
                placeholder="Selecione o produto"
                required
                className="bg-card"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="quantidade-entrada">Quantidade *</Label>
                <Input
                  id="quantidade-entrada"
                  type="number"
                  min="1"
                  placeholder="0"
                  required
                  className="bg-card"
                />
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="valor-unitario">Valor Unitário</Label>
                <Input
                  id="valor-unitario"
                  type="number"
                  step="0.01"
                  placeholder="R$ 0,00"
                  className="bg-card"
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="fornecedor-entrada">Fornecedor</Label>
              <Input
                id="fornecedor-entrada"
                placeholder="Nome do fornecedor"
                className="bg-card"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="nota-fiscal">Nota Fiscal</Label>
              <Input
                id="nota-fiscal"
                placeholder="Número da nota fiscal"
                className="bg-card"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="data-entrada">Data da Entrada *</Label>
              <Input
                id="data-entrada"
                type="datetime-local"
                required
                className="bg-card"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="observacao-entrada">Observações</Label>
              <Textarea
                id="observacao-entrada"
                placeholder="Informações adicionais sobre a entrada..."
                rows={3}
                className="bg-card"
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)} className="bg-card">
              Cancelar
            </Button>
            <Button type="submit" className="bg-success hover:bg-success/90">
              Registrar Entrada
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
