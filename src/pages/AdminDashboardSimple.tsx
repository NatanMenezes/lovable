import { Card, CardContent } from "@/components/ui/card";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { 
  Users, 
  Building2, 
  TrendingUp, 
  DollarSign,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { Link } from "react-router-dom";

export default function AdminDashboardSimple() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Welcome */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Bem-vindo!</h2>
          <p className="text-gray-600">Visão geral do seu SaaS</p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link to="/admin/clientes">
            <Card className="shadow-soft border-purple-100 hover:shadow-lg transition-all cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total de Clientes</p>
                    <h3 className="text-3xl font-bold">4</h3>
                    <div className="flex items-center gap-1 mt-2">
                      <ArrowUpRight className="h-4 w-4 text-success" />
                      <p className="text-xs text-success">+2 este mês</p>
                    </div>
                  </div>
                  <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link to="/admin/usuarios">
            <Card className="shadow-soft border-purple-100 hover:shadow-lg transition-all cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Usuários Ativos</p>
                    <h3 className="text-3xl font-bold">18</h3>
                    <div className="flex items-center gap-1 mt-2">
                      <ArrowUpRight className="h-4 w-4 text-success" />
                      <p className="text-xs text-success">+5 esta semana</p>
                    </div>
                  </div>
                  <div className="h-12 w-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link to="/admin/pagamentos">
            <Card className="shadow-soft border-purple-100 hover:shadow-lg transition-all cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Receita Mensal</p>
                    <h3 className="text-3xl font-bold">R$ 890</h3>
                    <div className="flex items-center gap-1 mt-2">
                      <ArrowUpRight className="h-4 w-4 text-success" />
                      <p className="text-xs text-success">+15% vs anterior</p>
                    </div>
                  </div>
                  <div className="h-12 w-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                    <DollarSign className="h-6 w-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Card className="shadow-soft border-purple-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Taxa de Crescimento</p>
                  <h3 className="text-3xl font-bold">23%</h3>
                  <div className="flex items-center gap-1 mt-2">
                    <ArrowUpRight className="h-4 w-4 text-success" />
                    <p className="text-xs text-success">Últimos 30 dias</p>
                  </div>
                </div>
                <div className="h-12 w-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="shadow-soft">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-lg">Pagamentos Pendentes</h3>
                <span className="text-2xl font-bold text-amber-600">1</span>
              </div>
              <p className="text-sm text-muted-foreground">
                1 pagamento aguardando confirmação
              </p>
              <Link to="/admin/pagamentos" className="text-sm text-purple-600 hover:underline mt-2 inline-block">
                Ver detalhes →
              </Link>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-lg">Pagamentos Vencidos</h3>
                <span className="text-2xl font-bold text-destructive">1</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Requer atenção imediata
              </p>
              <Link to="/admin/pagamentos" className="text-sm text-purple-600 hover:underline mt-2 inline-block">
                Verificar agora →
              </Link>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-lg">Clientes Ativos</h3>
                <span className="text-2xl font-bold text-success">3</span>
              </div>
              <p className="text-sm text-muted-foreground">
                75% dos clientes cadastrados
              </p>
              <Link to="/admin/clientes" className="text-sm text-purple-600 hover:underline mt-2 inline-block">
                Ver lista →
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="shadow-soft">
          <CardContent className="p-6">
            <h3 className="font-semibold text-lg mb-4">Atividades Recentes</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-3 bg-green-50 rounded-lg">
                <div className="h-10 w-10 bg-success rounded-full flex items-center justify-center">
                  <DollarSign className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Pagamento recebido</p>
                  <p className="text-sm text-muted-foreground">Locksmith Pro - R$ 199,00</p>
                </div>
                <span className="text-xs text-muted-foreground">Há 2 horas</span>
              </div>

              <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-lg">
                <div className="h-10 w-10 bg-blue-500 rounded-full flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Novo cliente cadastrado</p>
                  <p className="text-sm text-muted-foreground">JE Chaves - Plano Premium</p>
                </div>
                <span className="text-xs text-muted-foreground">Ontem</span>
              </div>

              <div className="flex items-center gap-4 p-3 bg-purple-50 rounded-lg">
                <div className="h-10 w-10 bg-purple-500 rounded-full flex items-center justify-center">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Novo usuário adicionado</p>
                  <p className="text-sm text-muted-foreground">João Silva - Chaveiro São Paulo</p>
                </div>
                <span className="text-xs text-muted-foreground">2 dias atrás</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
