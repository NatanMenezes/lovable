import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Bell } from "lucide-react";

interface NotificationSettings {
  estoqueMinimo: boolean;
  novasEntradas: boolean;
  novasSaidas: boolean;
  limiteEstoque: number;
  emailNotificacao: boolean;
  pushNotificacao: boolean;
}

interface ConfigurarNotificacoesModalProps {
  currentSettings: NotificationSettings;
  onSave: (settings: NotificationSettings) => void;
}

export function ConfigurarNotificacoesModal({ currentSettings, onSave }: ConfigurarNotificacoesModalProps) {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState<NotificationSettings>(currentSettings);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(settings);
    setOpen(false);
  };

  const updateSetting = <K extends keyof NotificationSettings>(
    key: K,
    value: NotificationSettings[K]
  ) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="bg-card hover:bg-accent/50">
          Configurar
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] bg-card">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Configurar Notificações
          </DialogTitle>
          <DialogDescription>
            Escolha quais alertas e avisos você deseja receber
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-6 py-4">
            <div className="space-y-4">
              <h4 className="font-medium">Alertas de Estoque</h4>
              
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="estoqueMinimo">Estoque Mínimo</Label>
                  <p className="text-sm text-muted-foreground">
                    Alertas quando produtos atingirem estoque mínimo
                  </p>
                </div>
                <Switch
                  id="estoqueMinimo"
                  checked={settings.estoqueMinimo}
                  onCheckedChange={(checked) => updateSetting('estoqueMinimo', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="novasEntradas">Novas Entradas</Label>
                  <p className="text-sm text-muted-foreground">
                    Notificar sobre novas entradas de produtos
                  </p>
                </div>
                <Switch
                  id="novasEntradas"
                  checked={settings.novasEntradas}
                  onCheckedChange={(checked) => updateSetting('novasEntradas', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="novasSaidas">Novas Saídas</Label>
                  <p className="text-sm text-muted-foreground">
                    Notificar sobre saídas de produtos
                  </p>
                </div>
                <Switch
                  id="novasSaidas"
                  checked={settings.novasSaidas}
                  onCheckedChange={(checked) => updateSetting('novasSaidas', checked)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="limiteEstoque">Limite de Alerta (%)</Label>
                <Input
                  id="limiteEstoque"
                  type="number"
                  min="0"
                  max="100"
                  value={settings.limiteEstoque}
                  onChange={(e) => updateSetting('limiteEstoque', parseInt(e.target.value) || 0)}
                  className="bg-card"
                />
                <p className="text-sm text-muted-foreground">
                  Alertar quando estoque estiver abaixo de {settings.limiteEstoque}% do mínimo
                </p>
              </div>
            </div>

            <div className="border-t pt-4">
              <h4 className="font-medium mb-4">Canais de Notificação</h4>
              
              <div className="flex items-center justify-between mb-4">
                <div className="space-y-0.5">
                  <Label htmlFor="emailNotificacao">Notificações por Email</Label>
                  <p className="text-sm text-muted-foreground">
                    Receber alertas no seu email
                  </p>
                </div>
                <Switch
                  id="emailNotificacao"
                  checked={settings.emailNotificacao}
                  onCheckedChange={(checked) => updateSetting('emailNotificacao', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="pushNotificacao">Notificações Push</Label>
                  <p className="text-sm text-muted-foreground">
                    Receber alertas no navegador
                  </p>
                </div>
                <Switch
                  id="pushNotificacao"
                  checked={settings.pushNotificacao}
                  onCheckedChange={(checked) => updateSetting('pushNotificacao', checked)}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-gradient-accent">
              Salvar Configurações
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
