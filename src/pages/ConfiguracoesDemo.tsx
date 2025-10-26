import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";

export default function ConfiguracoesDemo() {
  const features = [
    {
      category: "Perfil do Usuário",
      items: [
        "Edição de nome e email",
        "Alteração de senha segura",
        "Validação de credenciais",
      ]
    },
    {
      category: "Notificações",
      items: [
        "Alertas de estoque mínimo",
        "Notificações de entradas/saídas",
        "Email e push configuráveis",
        "Limite percentual customizável",
      ]
    },
    {
      category: "Backup de Dados",
      items: [
        "Exportação JSON automática",
        "Importação com validação",
        "Download com timestamp",
        "Alertas de segurança",
      ]
    },
    {
      category: "Sistema",
      items: [
        "Configuração de moeda e idioma",
        "Formatos de data e hora",
        "Tema claro/escuro/sistema",
        "Preferências de salvamento",
      ]
    }
  ];

  return (
    <div className="space-y-6 p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">✨ Configurações Completas</h1>
        <p className="text-muted-foreground">
          Todas as funcionalidades implementadas com sucesso!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature, index) => (
          <Card key={index} className="shadow-soft">
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Badge variant="outline">{index + 1}</Badge>
                {feature.category}
              </h3>
              <ul className="space-y-2">
                {feature.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-soft bg-gradient-to-r from-primary/5 to-accent/5">
        <CardContent className="p-6">
          <h3 className="font-semibold text-lg mb-3">📋 Padrões Seguidos</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <h4 className="font-medium mb-2 text-sm">Visual</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Shadows consistentes</li>
                <li>• Gradients por categoria</li>
                <li>• Ícones Lucide</li>
                <li>• Layout responsivo</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2 text-sm">UX</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Modais intuitivos</li>
                <li>• Validações claras</li>
                <li>• Toast notifications</li>
                <li>• Confirmações</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2 text-sm">Código</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• TypeScript tipado</li>
                <li>• Componentes reutilizáveis</li>
                <li>• Estados gerenciados</li>
                <li>• Sem erros</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
