import { NovaMovimentacaoModal } from "@/components/forms/NovaMovimentacaoModal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, Plus, TrendingUp, TrendingDown, RotateCcw } from "lucide-react";

export default function Movimentacoes() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Movimentações</h1>
          <p className="text-muted-foreground">Controle entradas, saídas e ajustes de estoque</p>
        </div>
        
        <NovaMovimentacaoModal />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="shadow-soft hover:shadow-medium transition-all cursor-pointer border-success/20">
          <CardContent className="p-6 text-center">
            <div className="h-12 w-12 bg-gradient-success rounded-lg flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Entrada de Mercadoria</h3>
            <p className="text-sm text-muted-foreground mb-4">Registre chegada de produtos do fornecedor</p>
            <Button className="w-full bg-card hover:bg-accent/50" variant="outline">Registrar Entrada</Button>
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-all cursor-pointer border-warning/20">
          <CardContent className="p-6 text-center">
            <div className="h-12 w-12 bg-warning rounded-lg flex items-center justify-center mx-auto mb-4">
              <TrendingDown className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Saída de Material</h3>
            <p className="text-sm text-muted-foreground mb-4">Registre uso em serviços ou transferências</p>
            <Button className="w-full bg-card hover:bg-accent/50" variant="outline">Registrar Saída</Button>
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-all cursor-pointer border-accent/20">
          <CardContent className="p-6 text-center">
            <div className="h-12 w-12 bg-gradient-accent rounded-lg flex items-center justify-center mx-auto mb-4">
              <RotateCcw className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Ajuste Manual</h3>
            <p className="text-sm text-muted-foreground mb-4">Correções e ajustes de inventário</p>
            <Button className="w-full bg-card hover:bg-accent/50" variant="outline">Fazer Ajuste</Button>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ArrowUpDown className="h-5 w-5" />
            Histórico de Movimentações
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <ArrowUpDown className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Em Desenvolvimento</h3>
            <p className="text-muted-foreground">
              O histórico de movimentações será implementado em breve
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}