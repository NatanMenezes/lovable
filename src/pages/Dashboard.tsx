import { MetricCard } from "@/components/dashboard/MetricCard";
import { AlertCard } from "@/components/dashboard/AlertCard";
import { NovaMovimentacaoModal } from "@/components/forms/NovaMovimentacaoModal";
import { ReabastecerModal } from "@/components/forms/ReabastecerModal";
import { NovoProdutoModal } from "@/components/forms/NovoProdutoModal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Package, 
  TrendingUp, 
  DollarSign, 
  AlertTriangle,
  Plus,
  ArrowUpDown,
  BarChart3,
  RefreshCw
} from "lucide-react";

// Mock data
const alerts = [
  { id: '1', product: 'Chave Yale 60mm', currentStock: 2, minStock: 10, category: 'Chaves' },
  { id: '2', product: 'Controle Portão PPA', currentStock: 1, minStock: 5, category: 'Controles' },
  { id: '3', product: 'Corrente Dourada 40cm', currentStock: 3, minStock: 8, category: 'Acessórios' },
];

const recentMovements = [
  { id: '1', type: 'entrada', product: 'Chave Tetra 40mm', quantity: 20, date: '2024-01-15' },
  { id: '2', type: 'saida', product: 'Controle Alarme', quantity: 2, date: '2024-01-15' },
  { id: '3', type: 'ajuste', product: 'Chaveiro Personalizado', quantity: 5, date: '2024-01-14' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Visão geral do seu estoque</p>
        </div>
        
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2 bg-card hover:bg-accent/50">
            <BarChart3 className="h-4 w-4" />
            Relatório
          </Button>
          <NovaMovimentacaoModal />
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total de Produtos"
          value="1,247"
          icon={Package}
          trend={{ value: "12% este mês", isPositive: true }}
          variant="default"
        />
        <MetricCard
          title="Consumo Hoje"
          value="47 itens"
          icon={TrendingUp}
          trend={{ value: "8% vs ontem", isPositive: true }}
          variant="success"
        />
        <MetricCard
          title="Produtos em Falta"
          value="23"
          icon={AlertTriangle}
          trend={{ value: "5 novos", isPositive: false }}
          variant="warning"
        />
        <MetricCard
          title="Movimentações"
          value="156"
          icon={TrendingUp}
          trend={{ value: "Última semana", isPositive: true }}
          variant="accent"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Alerts - Takes 2 columns */}
        <div className="lg:col-span-2">
          <AlertCard alerts={alerts} />
        </div>

        {/* Recent Movements */}
        <Card className="shadow-soft">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ArrowUpDown className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Movimentações Recentes</CardTitle>
              </div>
              <Button variant="ghost" size="sm">Ver todas</Button>
            </div>
          </CardHeader>
          
          <CardContent>
            <div className="space-y-4">
              {recentMovements.map((movement) => (
                <div key={movement.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`h-2 w-2 rounded-full ${
                      movement.type === 'entrada' ? 'bg-success' : 
                      movement.type === 'saida' ? 'bg-warning' : 'bg-primary'
                    }`} />
                    <div>
                      <p className="font-medium text-sm">{movement.product}</p>
                      <p className="text-xs text-muted-foreground">
                        {movement.type === 'entrada' ? 'Entrada' : 
                         movement.type === 'saida' ? 'Saída' : 'Ajuste'} • {movement.date}
                      </p>
                    </div>
                  </div>
                  <span className={`text-sm font-medium ${
                    movement.type === 'entrada' ? 'text-success' : 'text-foreground'
                  }`}>
                    {movement.type === 'entrada' ? '+' : '-'}{movement.quantity}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Ações Rápidas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <NovoProdutoModal 
              trigger={
                <Button variant="outline" className="h-16 flex flex-col gap-2 bg-card hover:bg-accent/50">
                  <Package className="h-5 w-5" />
                  <span className="text-sm">Cadastrar Produto</span>
                </Button>
              }
            />
            <NovaMovimentacaoModal 
              trigger={
                <Button variant="outline" className="h-16 flex flex-col gap-2 bg-card hover:bg-accent/50">
                  <ArrowUpDown className="h-5 w-5" />
                  <span className="text-sm">Nova Movimentação</span>
                </Button>
              }
            />
            <Button variant="outline" className="h-16 flex flex-col gap-2 bg-card hover:bg-accent/50">
              <TrendingUp className="h-5 w-5" />
              <span className="text-sm">Uso em Serviços</span>
            </Button>
            <ReabastecerModal 
              trigger={
                <Button variant="outline" className="h-16 flex flex-col gap-2 bg-card hover:bg-accent/50">
                  <RefreshCw className="h-5 w-5" />
                  <span className="text-sm">Reabastecer</span>
                </Button>
              }
            />
            <Button variant="outline" className="h-16 flex flex-col gap-2 bg-card hover:bg-accent/50">
              <BarChart3 className="h-5 w-5" />
              <span className="text-sm">Ver Relatórios</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}