import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { Plus, ArrowUpDown, TrendingUp, TrendingDown, RotateCcw } from "lucide-react";
const formSchema = z.object({
  tipoMovimentacao: z.enum(["entrada", "saida", "ajuste"]),
  produto: z.string().min(1, "Produto é obrigatório"),
  quantidade: z.number().min(1, "Quantidade deve ser maior que 0"),
  motivo: z.string().optional(),
  observacoes: z.string().optional()
});
type FormValues = z.infer<typeof formSchema>;
const produtos = ["Chave Yale 60mm", "Controle Portão PPA", "Chaveiro Personalizado", "Chave Tetra 40mm", "Controle Alarme", "Corrente Dourada 40cm", "Cadeado 50mm", "Fechadura Multiponto"];
const motivosEntrada = ["Compra de fornecedor", "Devolução de cliente", "Transferência de filial", "Ajuste de inventário"];
const motivosSaida = ["Uso em serviço", "Transferência para filial", "Produto danificado", "Amostra grátis", "Consumo interno"];
const motivosAjuste = ["Correção de inventário", "Produto encontrado", "Produto perdido", "Ajuste manual"];
interface NovaMovimentacaoModalProps {
  trigger?: React.ReactNode;
}
export function NovaMovimentacaoModal({
  trigger
}: NovaMovimentacaoModalProps) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      tipoMovimentacao: "entrada",
      produto: "",
      quantidade: 1,
      motivo: "",
      observacoes: ""
    }
  });
  const tipoMovimentacao = form.watch("tipoMovimentacao");
  const getMotivos = () => {
    switch (tipoMovimentacao) {
      case "entrada":
        return motivosEntrada;
      case "saida":
        return motivosSaida;
      case "ajuste":
        return motivosAjuste;
      default:
        return [];
    }
  };
  const getTipoIcon = (tipo: string) => {
    switch (tipo) {
      case "entrada":
        return <TrendingUp className="h-4 w-4" />;
      case "saida":
        return <TrendingDown className="h-4 w-4" />;
      case "ajuste":
        return <RotateCcw className="h-4 w-4" />;
      default:
        return <ArrowUpDown className="h-4 w-4" />;
    }
  };
  const getTipoColor = (tipo: string) => {
    switch (tipo) {
      case "entrada":
        return "text-success";
      case "saida":
        return "text-warning";
      case "ajuste":
        return "text-accent";
      default:
        return "text-primary";
    }
  };
  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("Nova movimentação:", values);
    const tipoTexto = {
      entrada: "Entrada",
      saida: "Saída",
      ajuste: "Ajuste"
    }[values.tipoMovimentacao];
    toast({
      title: "Movimentação registrada com sucesso!",
      description: `${tipoTexto} de ${values.quantidade} unidades de ${values.produto}.`
    });
    form.reset();
    setOpen(false);
    setIsLoading(false);
  };
  const defaultTrigger = <Button className="gap-2 bg-gradient-primary hover:opacity-90">
      <Plus className="h-4 w-4" />
      Nova Movimentação
    </Button>;
  return <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || defaultTrigger}
      </DialogTrigger>
      
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-card">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <ArrowUpDown className="h-5 w-5 text-primary" />
            Nova Movimentação de Estoque
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Tipo de Movimentação */}
            <FormField control={form.control} name="tipoMovimentacao" render={({
            field
          }) => <FormItem className="space-y-3 bg-gray-50">
                  <FormLabel className="text-base font-semibold">Tipo de Movimentação *</FormLabel>
                  <FormControl>
                    <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex items-center space-x-2 border rounded-lg p-4 hover:bg-success/5 transition-colors">
                        <RadioGroupItem value="entrada" id="entrada" />
                        <Label htmlFor="entrada" className="flex items-center gap-2 cursor-pointer flex-1">
                          <TrendingUp className="h-4 w-4 text-success" />
                          <div>
                            <p className="font-medium bg-gray-50">Entrada</p>
                            <p className="text-xs text-muted-foreground">Chegada de produtos</p>
                          </div>
                        </Label>
                      </div>
                      
                      <div className="flex items-center space-x-2 border rounded-lg p-4 hover:bg-warning/5 transition-colors">
                        <RadioGroupItem value="saida" id="saida" />
                        <Label htmlFor="saida" className="flex items-center gap-2 cursor-pointer flex-1">
                          <TrendingDown className="h-4 w-4 text-warning" />
                          <div>
                            <p className="font-medium">Saída</p>
                            <p className="text-xs text-muted-foreground">Uso em trabalhos</p>
                          </div>
                        </Label>
                      </div>
                      
                      <div className="flex items-center space-x-2 border rounded-lg p-4 hover:bg-accent/5 transition-colors">
                        <RadioGroupItem value="ajuste" id="ajuste" />
                        <Label htmlFor="ajuste" className="flex items-center gap-2 cursor-pointer flex-1 bg-gray-50">
                          <RotateCcw className="h-4 w-4 text-accent" />
                          <div>
                            <p className="font-medium">Ajuste</p>
                            <p className="text-xs text-muted-foreground">Correção manual</p>
                          </div>
                        </Label>
                      </div>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>} />

            {/* Produto e Quantidade */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField control={form.control} name="produto" render={({
              field
            }) => <FormItem>
                    <FormLabel>Produto *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} >
                      <FormControl className="bg-zinc-50">
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione um produto" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {produtos.map(produto => <SelectItem key={produto} value={produto}>
                            {produto}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>} />

              <FormField control={form.control} name="quantidade" render={({
              field
            }) => <FormItem>
                    <FormLabel>Quantidade *</FormLabel>
                    <FormControl>
                      <Input className="bg-card" type="number" min="1" placeholder="1" {...field} onChange={e => field.onChange(parseInt(e.target.value) || 1)} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>} />
            </div>

            {/* Motivo */}
            <FormField control={form.control} name="motivo" render={({
            field
          }) => <FormItem>
                  <FormLabel>Motivo</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl className="bg-card">
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione um motivo (opcional)" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {getMotivos().map(motivo => <SelectItem key={motivo} value={motivo}>
                          {motivo}
                        </SelectItem>)}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>} />

            {/* Observações */}
            <FormField control={form.control} name="observacoes" render={({
            field
          }) => <FormItem>
                  <FormLabel>Observações</FormLabel>
                  <FormControl className="bg-card">
                    <Textarea placeholder="Observações adicionais sobre a movimentação..." className="resize-none" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>} />

            {/* Preview */}
            {form.watch("produto") && <div className="bg-muted/50 rounded-lg p-4 border-l-4 border-primary">
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  {getTipoIcon(tipoMovimentacao)}
                  <span className={getTipoColor(tipoMovimentacao)}>
                    Resumo da Movimentação
                  </span>
                </h4>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium">{form.watch("quantidade")}</span> unidades de{" "}
                  <span className="font-medium">{form.watch("produto")}</span> •{" "}
                  <span className={`font-medium ${getTipoColor(tipoMovimentacao)}`}>
                    {tipoMovimentacao === "entrada" ? "Entrada" : tipoMovimentacao === "saida" ? "Saída" : "Ajuste"}
                  </span>
                </p>
              </div>}

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <Button type="button" variant="outline" onClick={() => setOpen(false)} className="flex-1 bg-card">
                Cancelar
              </Button>
              <Button type="submit" disabled={isLoading} className="flex-1 bg-gradient-primary hover:opacity-90">
                {isLoading ? "Registrando..." : "Registrar Movimentação"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>;
}