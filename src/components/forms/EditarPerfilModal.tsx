import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User } from "lucide-react";

interface EditarPerfilModalProps {
  currentName: string;
  currentEmail: string;
  onSave: (data: { nome: string; email: string; senhaAtual?: string; novaSenha?: string }) => void;
}

export function EditarPerfilModal({ currentName, currentEmail, onSave }: EditarPerfilModalProps) {
  const [open, setOpen] = useState(false);
  const [nome, setNome] = useState(currentName);
  const [email, setEmail] = useState(currentEmail);
  const [senhaAtual, setSenhaAtual] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!nome.trim()) {
      newErrors.nome = "Nome é obrigatório";
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Email válido é obrigatório";
    }

    if (novaSenha || confirmarSenha) {
      if (!senhaAtual) {
        newErrors.senhaAtual = "Senha atual é obrigatória para alterar senha";
      }
      if (novaSenha !== confirmarSenha) {
        newErrors.confirmarSenha = "As senhas não coincidem";
      }
      if (novaSenha && novaSenha.length < 6) {
        newErrors.novaSenha = "Nova senha deve ter no mínimo 6 caracteres";
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const data: { nome: string; email: string; senhaAtual?: string; novaSenha?: string } = { nome, email };
    if (novaSenha && senhaAtual) {
      data.senhaAtual = senhaAtual;
      data.novaSenha = novaSenha;
    }

    onSave(data);
    setOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setNome(currentName);
    setEmail(currentEmail);
    setSenhaAtual("");
    setNovaSenha("");
    setConfirmarSenha("");
    setErrors({});
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="bg-card hover:bg-accent/50">
          Editar
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] bg-card">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Editar Perfil
          </DialogTitle>
          <DialogDescription>
            Atualize suas informações pessoais e credenciais de acesso
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="nome">Nome Completo</Label>
              <Input
                id="nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Seu nome completo"
                className="bg-card"
              />
              {errors.nome && <p className="text-sm text-destructive">{errors.nome}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="bg-card"
              />
              {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
            </div>

            <div className="border-t pt-4 mt-4">
              <h4 className="font-medium mb-4">Alterar Senha (opcional)</h4>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="senhaAtual">Senha Atual</Label>
                  <Input
                    id="senhaAtual"
                    type="password"
                    value={senhaAtual}
                    onChange={(e) => setSenhaAtual(e.target.value)}
                    placeholder="Digite sua senha atual"
                    className="bg-card"
                  />
                  {errors.senhaAtual && <p className="text-sm text-destructive">{errors.senhaAtual}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="novaSenha">Nova Senha</Label>
                  <Input
                    id="novaSenha"
                    type="password"
                    value={novaSenha}
                    onChange={(e) => setNovaSenha(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="bg-card"
                  />
                  {errors.novaSenha && <p className="text-sm text-destructive">{errors.novaSenha}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmarSenha">Confirmar Nova Senha</Label>
                  <Input
                    id="confirmarSenha"
                    type="password"
                    value={confirmarSenha}
                    onChange={(e) => setConfirmarSenha(e.target.value)}
                    placeholder="Repita a nova senha"
                    className="bg-card"
                  />
                  {errors.confirmarSenha && <p className="text-sm text-destructive">{errors.confirmarSenha}</p>}
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-gradient-primary">
              Salvar Alterações
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
