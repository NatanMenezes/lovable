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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Building2 } from "lucide-react";

export function NovoClienteModal() {
  const [open, setOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Lógica de envio aqui
    console.log("Novo cliente cadastrado");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
          <Plus className="h-4 w-4" />
          Novo Cliente
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] bg-card">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <div>
              <DialogTitle>Cadastrar Novo Cliente</DialogTitle>
              <DialogDescription>
                Adicione um novo cliente ao sistema SaaS
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="nome-empresa">Nome da Empresa *</Label>
                <Input
                  id="nome-empresa"
                  placeholder="Ex: JE Chaves"
                  required
                  className="bg-card"
                />
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="cnpj">CNPJ</Label>
                <Input
                  id="cnpj"
                  placeholder="00.000.000/0000-00"
                  className="bg-card"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email-empresa">Email *</Label>
                <Input
                  id="email-empresa"
                  type="email"
                  placeholder="contato@empresa.com"
                  required
                  className="bg-card"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="telefone">Telefone</Label>
                <Input
                  id="telefone"
                  placeholder="(00) 00000-0000"
                  className="bg-card"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="plano">Plano *</Label>
                <Select required>
                  <SelectTrigger className="bg-card">
                    <SelectValue placeholder="Selecione o plano" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="basico">Básico - R$ 99/mês</SelectItem>
                    <SelectItem value="premium">Premium - R$ 199/mês</SelectItem>
                    <SelectItem value="enterprise">Enterprise - Personalizado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="limite-usuarios">Limite de Usuários *</Label>
                <Input
                  id="limite-usuarios"
                  type="number"
                  min="1"
                  placeholder="5"
                  required
                  className="bg-card"
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="responsavel">Nome do Responsável *</Label>
              <Input
                id="responsavel"
                placeholder="Nome completo"
                required
                className="bg-card"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email-responsavel">Email do Responsável *</Label>
                <Input
                  id="email-responsavel"
                  type="email"
                  placeholder="responsavel@empresa.com"
                  required
                  className="bg-card"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="senha-inicial">Senha Inicial *</Label>
                <Input
                  id="senha-inicial"
                  type="password"
                  placeholder="••••••••"
                  required
                  className="bg-card"
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="endereco">Endereço Completo</Label>
              <Input
                id="endereco"
                placeholder="Rua, número, bairro, cidade - UF"
                className="bg-card"
              />
            </div>

            <div className="rounded-md bg-blue-50 border border-blue-200 p-3">
              <p className="text-sm text-blue-800">
                <strong>ℹ️ Informação:</strong> O cliente receberá um email com as credenciais de acesso.
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)} className="bg-card">
              Cancelar
            </Button>
            <Button type="submit" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
              Cadastrar Cliente
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
