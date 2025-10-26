import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings, User, Bell, Database, Info, Shield, HelpCircle } from "lucide-react";
import { EditarPerfilModal } from "@/components/forms/EditarPerfilModal";
import { ConfigurarNotificacoesModal } from "@/components/forms/ConfigurarNotificacoesModal";
import { BackupModal } from "@/components/forms/BackupModal";
import { ConfiguracoesSistemaModal } from "@/components/forms/ConfiguracoesSistemaModal";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function Configuracoes() {
  const { userName } = useAuth();
  const { toast } = useToast();

  // Estados para configurações
  const [notificationSettings, setNotificationSettings] = useState({
    estoqueMinimo: true,
    novasEntradas: true,
    novasSaidas: false,
    limiteEstoque: 80,
    emailNotificacao: true,
    pushNotificacao: false,
  });

  const [systemSettings, setSystemSettings] = useState({
    nomeEmpresa: "JE Chaves",
    moeda: "BRL",
    formatoData: "DD/MM/YYYY",
    formatoHora: "24h",
    idioma: "pt-BR",
    tema: "light",
    autoSave: true,
    compactarDados: false,
  });

  // Handlers
  const handleSaveProfile = (data: { nome: string; email: string; senhaAtual?: string; novaSenha?: string }) => {
    console.log("Salvando perfil:", data);
    toast({
      title: "Perfil Atualizado",
      description: "Suas informações foram salvas com sucesso.",
    });
  };

  const handleSaveNotifications = (settings: typeof notificationSettings) => {
    setNotificationSettings(settings);
    toast({
      title: "Notificações Configuradas",
      description: "Suas preferências de notificação foram atualizadas.",
    });
  };

  const handleExportBackup = () => {
    const backupData = {
      timestamp: new Date().toISOString(),
      version: "1.0.0",
      data: {
        produtos: [],
        movimentacoes: [],
        fornecedores: [],
        configuracoes: {
          notificationSettings,
          systemSettings,
        }
      }
    };

    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `backup-je-chaves-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "Backup Exportado",
      description: "Seus dados foram exportados com sucesso.",
    });
  };

  const handleImportBackup = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const backupData = JSON.parse(content);
        console.log("Importando backup:", backupData);
        
        toast({
          title: "Backup Importado",
          description: "Seus dados foram restaurados com sucesso.",
        });
      } catch (error) {
        toast({
          title: "Erro ao Importar",
          description: "Não foi possível ler o arquivo de backup.",
          variant: "destructive",
        });
      }
    };
    reader.readAsText(file);
  };

  const handleSaveSystemSettings = (settings: typeof systemSettings) => {
    setSystemSettings(settings);
    toast({
      title: "Sistema Configurado",
      description: "As configurações do sistema foram atualizadas.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Configurações</h1>
          <p className="text-muted-foreground">Configure seu sistema e preferências</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-card shadow-soft hover:shadow-medium transition-all">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                <User className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg">Perfil do Usuário</h3>
                <p className="text-sm text-muted-foreground">
                  {userName || "Usuário"} • Dados pessoais e acesso
                </p>
              </div>
              <EditarPerfilModal
                currentName={userName || "Usuário"}
                currentEmail="usuario@jechaves.com"
                onSave={handleSaveProfile}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card shadow-soft hover:shadow-medium transition-all">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 bg-gradient-accent rounded-lg flex items-center justify-center">
                <Bell className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg">Notificações</h3>
                <p className="text-sm text-muted-foreground">
                  Alertas e avisos do sistema
                </p>
              </div>
              <ConfigurarNotificacoesModal
                currentSettings={notificationSettings}
                onSave={handleSaveNotifications}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card shadow-soft hover:shadow-medium transition-all">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 bg-gradient-success rounded-lg flex items-center justify-center">
                <Database className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg">Backup de Dados</h3>
                <p className="text-sm text-muted-foreground">
                  Exportar e importar dados
                </p>
              </div>
              <BackupModal
                onExport={handleExportBackup}
                onImport={handleImportBackup}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card shadow-soft hover:shadow-medium transition-all">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 bg-warning rounded-lg flex items-center justify-center">
                <Settings className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg">Sistema</h3>
                <p className="text-sm text-muted-foreground">
                  Configurações gerais
                </p>
              </div>
              <ConfiguracoesSistemaModal
                currentSettings={systemSettings}
                onSave={handleSaveSystemSettings}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card shadow-soft">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="h-5 w-5" />
            Informações do Sistema
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  Versão do Sistema
                </h4>
                <p className="text-muted-foreground">v1.0.0</p>
              </div>
              
              <div>
                <h4 className="font-medium mb-2">Empresa</h4>
                <p className="text-muted-foreground">{systemSettings.nomeEmpresa}</p>
              </div>
              
              <div>
                <h4 className="font-medium mb-2">Status das Notificações</h4>
                <div className="flex flex-wrap gap-2">
                  {notificationSettings.estoqueMinimo && (
                    <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                      Estoque Mínimo
                    </span>
                  )}
                  {notificationSettings.novasEntradas && (
                    <span className="px-2 py-1 bg-success/10 text-success text-xs rounded-full">
                      Entradas
                    </span>
                  )}
                  {notificationSettings.novasSaidas && (
                    <span className="px-2 py-1 bg-warning/10 text-warning text-xs rounded-full">
                      Saídas
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Último Backup</h4>
                <p className="text-muted-foreground">Nenhum backup realizado ainda</p>
              </div>
              
              <div>
                <h4 className="font-medium mb-2">Tema</h4>
                <p className="text-muted-foreground capitalize">{systemSettings.tema === 'light' ? 'Claro' : systemSettings.tema === 'dark' ? 'Escuro' : 'Sistema'}</p>
              </div>

              <div>
                <h4 className="font-medium mb-2">Idioma</h4>
                <p className="text-muted-foreground">
                  {systemSettings.idioma === 'pt-BR' ? 'Português (Brasil)' : 
                   systemSettings.idioma === 'en-US' ? 'English (US)' : 'Español'}
                </p>
              </div>
            </div>
          </div>

          <Alert className="mt-6 bg-card">
            <HelpCircle className="h-4 w-4" />
            <AlertDescription>
              Para suporte técnico ou dúvidas, entre em contato através do email: suporte@jechaves.com
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  );
}