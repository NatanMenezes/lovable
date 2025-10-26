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
import { RotateCcw } from "lucide-react";

export function NovoAjusteModal() {
  const [open, setOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Lógica de envio aqui
    console.log("Novo ajuste registrado");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full bg-card hover:bg-accent/50" variant="outline">
          Fazer Ajuste
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px] bg-card">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 bg-gradient-accent rounded-lg flex items-center justify-center">
              <RotateCcw className="h-5 w-5 text-white" />
            </div>
            <div>
              <DialogTitle>Ajuste Manual de Estoque</DialogTitle>
              <DialogDescription>
                Faça correções e ajustes de inventário
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="produto-ajuste">Produto *</Label>
              <Input
                id="produto-ajuste"
                placeholder="Selecione o produto"
                required
                className="bg-card"
              />
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="estoque-atual">Estoque Atual</Label>
                <Input
                  id="estoque-atual"
                  type="number"
                  placeholder="0"
                  disabled
                  className="bg-muted"
                />
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="quantidade-ajuste">Ajuste *</Label>
                <Input
                  id="quantidade-ajuste"
                  type="number"
                  placeholder="+/- 0"
                  required
                  className="bg-card"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="estoque-novo">Novo Estoque</Label>
                <Input
                  id="estoque-novo"
                  type="number"
                  placeholder="0"
                  disabled
                  className="bg-muted"
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="motivo-ajuste">Motivo do Ajuste *</Label>
              <select
                id="motivo-ajuste"
                className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                required
              >
                <option value="">Selecione...</option>
                <option value="inventario">Acerto de Inventário</option>
                <option value="dano">Produto Danificado</option>
                <option value="perda">Perda/Extravio</option>
                <option value="encontrado">Produto Encontrado</option>
                <option value="erro_sistema">Erro de Sistema</option>
                <option value="outros">Outros</option>
              </select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="responsavel-ajuste">Responsável *</Label>
              <Input
                id="responsavel-ajuste"
                placeholder="Nome do responsável pelo ajuste"
                required
                className="bg-card"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="data-ajuste">Data do Ajuste *</Label>
              <Input
                id="data-ajuste"
                type="datetime-local"
                required
                className="bg-card"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="observacao-ajuste">Observações *</Label>
              <Textarea
                id="observacao-ajuste"
                placeholder="Descreva detalhadamente o motivo do ajuste..."
                rows={3}
                required
                className="bg-card"
              />
            </div>

            <div className="rounded-md bg-amber-50 border border-amber-200 p-3">
              <p className="text-sm text-amber-800">
                <strong>⚠️ Atenção:</strong> Ajustes manuais devem ser feitos com cuidado. 
                Certifique-se de documentar corretamente o motivo.
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)} className="bg-card">
              Cancelar
            </Button>
            <Button type="submit" className="bg-accent hover:bg-accent/90">
              Confirmar Ajuste
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
