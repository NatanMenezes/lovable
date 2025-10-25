import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { RefreshCw, Package } from "lucide-react";

const formSchema = z.object({
  produto: z.string().min(1, "Produto é obrigatório"),
  quantidade: z.number().min(1, "Quantidade deve ser maior que 0"),
  fornecedor: z.string().optional(),
  observacoes: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const produtos = [
  "Chave Yale 60mm",
  "Controle Portão PPA",
  "Chaveiro Personalizado", 
  "Chave Tetra 40mm",
  "Controle Alarme",
  "Corrente Dourada 40cm",
  "Cadeado 50mm",
  "Fechadura Multiponto",
];

const fornecedores = [
  "Yale Brasil",
  "PPA Distribuidora", 
  "Arte & Chaveiros",
  "Locksmith Supplies",
  "Chaves & Cia",
  "Security Tools"
];

interface ReabastecerModalProps {
  trigger?: React.ReactNode;
}

export function ReabastecerModal({ trigger }: ReabastecerModalProps) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      produto: "",
      quantidade: 1,
      fornecedor: "",
      observacoes: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log("Reabastecimento:", values);
    
    toast({
      title: "Reabastecimento registrado com sucesso!",
      description: `${values.quantidade} unidades de ${values.produto} adicionadas ao estoque.`,
    });
    
    form.reset();
    setOpen(false);
    setIsLoading(false);
  };

  const defaultTrigger = (
    <Button className="gap-2 bg-gradient-primary hover:opacity-90">
      <RefreshCw className="h-4 w-4" />
      Reabastecer
    </Button>
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || defaultTrigger}
      </DialogTrigger>
      
      <DialogContent className="max-w-lg bg-card">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <RefreshCw className="h-5 w-5 text-primary" />
            Reabastecer Estoque
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Produto */}
            <FormField
              control={form.control}
              name="produto"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Produto *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione um produto" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {produtos.map((produto) => (
                        <SelectItem key={produto} value={produto}>
                          {produto}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Quantidade e Fornecedor */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="quantidade"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Quantidade *</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="1"
                        placeholder="1"
                        {...field}
                        onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="fornecedor"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Fornecedor</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecionar fornecedor" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {fornecedores.map((fornecedor) => (
                          <SelectItem key={fornecedor} value={fornecedor}>
                            {fornecedor}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Observações */}
            <FormField
              control={form.control}
              name="observacoes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Observações</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Observações sobre o reabastecimento..."
                      className="resize-none"
                      rows={3}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Preview */}
            {form.watch("produto") && (
              <div className="bg-muted/50 rounded-lg p-4 border-l-4 border-success">
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <Package className="h-4 w-4 text-success" />
                  <span className="text-success">Resumo do Reabastecimento</span>
                </h4>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium">+{form.watch("quantidade")}</span> unidades de{" "}
                  <span className="font-medium">{form.watch("produto")}</span>
                  {form.watch("fornecedor") && (
                    <span> • Fornecedor: <span className="font-medium">{form.watch("fornecedor")}</span></span>
                  )}
                </p>
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                className="flex-1"
              >
                Cancelar
              </Button>
              <Button 
                type="submit" 
                disabled={isLoading}
                className="flex-1 bg-gradient-success hover:opacity-90"
              >
                {isLoading ? "Processando..." : "Reabastecer"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}