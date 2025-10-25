import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Package } from "lucide-react";
interface AlertItem {
  id: string;
  product: string;
  currentStock: number;
  minStock: number;
  category: string;
}
interface AlertCardProps {
  alerts: AlertItem[];
}
export function AlertCard({
  alerts
}: AlertCardProps) {
  if (alerts.length === 0) {
    return <Card className="shadow-soft">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Package className="h-5 w-5 text-success" />
            <CardTitle className="text-lg">Alertas de Estoque</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Package className="h-12 w-12 text-success mx-auto mb-3" />
            <p className="text-success font-medium">Todos os produtos estão em estoque adequado</p>
            <p className="text-sm text-muted-foreground mt-1">Nenhum alerta de estoque baixo</p>
          </div>
        </CardContent>
      </Card>;
  }
  return <Card className="shadow-soft border-warning/20">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-warning" />
            <CardTitle className="text-lg">Alertas de Estoque</CardTitle>
          </div>
          <Badge variant="secondary" className="bg-warning/10 text-warning border-warning/20">
            {alerts.length} alertas
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {alerts.map(alert => <div key={alert.id} className="flex items-center justify-between p-3 rounded-lg bg-warning/5 border border-warning/20">
              <div className="flex-1">
                <p className="font-medium text-foreground">{alert.product}</p>
                <div className="flex items-center gap-4 mt-1">
                  <p className="text-sm text-muted-foreground">
                    Estoque: <span className="font-medium text-warning">{alert.currentStock}</span>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Mínimo: <span className="font-medium">{alert.minStock}</span>
                  </p>
                  <Badge variant="outline" className="text-xs">{alert.category}</Badge>
                </div>
              </div>
              <Button size="sm" variant="outline" className="ml-3 bg-orange-300 hover:bg-orange-200">
                Reabastecer
              </Button>
            </div>)}
        </div>
        
        {alerts.length > 3 && <div className="mt-4 pt-3 border-t border-border">
            <Button variant="ghost" className="w-full">
              Ver todos os alertas
            </Button>
          </div>}
      </CardContent>
    </Card>;
}