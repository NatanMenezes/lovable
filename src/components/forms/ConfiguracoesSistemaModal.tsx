import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Settings } from "lucide-react";

interface SystemSettings {
  nomeEmpresa: string;
  moeda: string;
  formatoData: string;
  formatoHora: string;
  idioma: string;
  tema: string;
  autoSave: boolean;
  compactarDados: boolean;
}

interface ConfiguracoesSistemaModalProps {
  currentSettings: SystemSettings;
  onSave: (settings: SystemSettings) => void;
}

export function ConfiguracoesSistemaModal({ currentSettings, onSave }: ConfiguracoesSistemaModalProps) {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState<SystemSettings>(currentSettings);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(settings);
    setOpen(false);
  };

  const updateSetting = <K extends keyof SystemSettings>(
    key: K,
    value: SystemSettings[K]
  ) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="bg-card hover:bg-accent/50">
          Acessar
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[550px] bg-card">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Configurações do Sistema
          </DialogTitle>
          <DialogDescription>
            Configure as preferências gerais do sistema
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-6 py-4 max-h-[60vh] overflow-y-auto pr-2">
            <div className="space-y-4">
              <h4 className="font-medium">Informações da Empresa</h4>
              
              <div className="space-y-2">
                <Label htmlFor="nomeEmpresa">Nome da Empresa</Label>
                <Input
                  id="nomeEmpresa"
                  value={settings.nomeEmpresa}
                  onChange={(e) => updateSetting('nomeEmpresa', e.target.value)}
                  placeholder="JE Chaves"
                  className="bg-card"
                />
              </div>
            </div>

            <div className="border-t pt-4 space-y-4">
              <h4 className="font-medium">Regionalização</h4>
              
              <div className="space-y-2">
                <Label htmlFor="moeda">Moeda</Label>
                <Select value={settings.moeda} onValueChange={(value) => updateSetting('moeda', value)}>
                  <SelectTrigger id="moeda">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="BRL">Real (R$)</SelectItem>
                    <SelectItem value="USD">Dólar ($)</SelectItem>
                    <SelectItem value="EUR">Euro (€)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="formatoData">Formato de Data</Label>
                <Select value={settings.formatoData} onValueChange={(value) => updateSetting('formatoData', value)}>
                  <SelectTrigger id="formatoData">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                    <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                    <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="formatoHora">Formato de Hora</Label>
                <Select value={settings.formatoHora} onValueChange={(value) => updateSetting('formatoHora', value)}>
                  <SelectTrigger id="formatoHora">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="24h">24 horas</SelectItem>
                    <SelectItem value="12h">12 horas (AM/PM)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="idioma">Idioma</Label>
                <Select value={settings.idioma} onValueChange={(value) => updateSetting('idioma', value)}>
                  <SelectTrigger id="idioma">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pt-BR">Português (Brasil)</SelectItem>
                    <SelectItem value="en-US">English (US)</SelectItem>
                    <SelectItem value="es-ES">Español</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="border-t pt-4 space-y-4">
              <h4 className="font-medium">Aparência</h4>
              
              <div className="space-y-2">
                <Label htmlFor="tema">Tema</Label>
                <Select value={settings.tema} onValueChange={(value) => updateSetting('tema', value)}>
                  <SelectTrigger id="tema">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Claro</SelectItem>
                    <SelectItem value="dark">Escuro</SelectItem>
                    <SelectItem value="system">Sistema</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="border-t pt-4 space-y-4">
              <h4 className="font-medium">Preferências</h4>
              
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="autoSave">Salvamento Automático</Label>
                  <p className="text-sm text-muted-foreground">
                    Salvar alterações automaticamente
                  </p>
                </div>
                <Switch
                  id="autoSave"
                  checked={settings.autoSave}
                  onCheckedChange={(checked) => updateSetting('autoSave', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="compactarDados">Compactar Dados</Label>
                  <p className="text-sm text-muted-foreground">
                    Reduzir espaço de armazenamento
                  </p>
                </div>
                <Switch
                  id="compactarDados"
                  checked={settings.compactarDados}
                  onCheckedChange={(checked) => updateSetting('compactarDados', checked)}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-warning text-white hover:bg-warning/90">
              Salvar Configurações
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
