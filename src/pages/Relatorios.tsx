import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, BarChart3, Download } from "lucide-react";

export default function Relatorios() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Relatórios</h1>
          <p className="text-muted-foreground">Analise seus dados e gere relatórios</p>
        </div>
        
        <Button className="gap-2 bg-gradient-primary hover:opacity-90">
          <Download className="h-4 w-4" />
          Exportar Dados
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="shadow-soft hover:shadow-medium transition-all cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="h-12 w-12 bg-gradient-primary rounded-lg flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Estoque Atual</h3>
            <p className="text-sm text-muted-foreground mb-4">Relatório completo do estoque atual</p>
            <Button className="w-full bg-card hover:bg-accent/50" variant="outline">Gerar Relatório</Button>
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-all cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="h-12 w-12 bg-gradient-success rounded-lg flex items-center justify-center mx-auto mb-4">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Movimentações</h3>
            <p className="text-sm text-muted-foreground mb-4">Histórico de entradas e saídas</p>
            <Button className="w-full bg-card hover:bg-accent/50" variant="outline">Gerar Relatório</Button>
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-all cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="h-12 w-12 bg-gradient-accent rounded-lg flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Mais Utilizados</h3>
            <p className="text-sm text-muted-foreground mb-4">Produtos com maior rotatividade</p>
            <Button className="w-full bg-card hover:bg-accent/50" variant="outline">Gerar Relatório</Button>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Relatórios Recentes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Em Desenvolvimento</h3>
            <p className="text-muted-foreground">
              Os relatórios detalhados serão implementados em breve
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}