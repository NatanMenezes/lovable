import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { Plus, Package } from "lucide-react";
const formSchema = z.object({
  nome: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  codigo: z.string().min(1, "Código é obrigatório"),
  categoria: z.string().min(1, "Categoria é obrigatória"),
  fornecedor: z.string().min(1, "Fornecedor é obrigatório"),
  precoCusto: z.number().min(0.01, "Preço de custo deve ser maior que 0"),
  precoVenda: z.number().min(0.01, "Preço de venda deve ser maior que 0"),
  quantidadeMinima: z.number().min(1, "Quantidade mínima deve ser pelo menos 1"),
  quantidadeAtual: z.number().min(0, "Quantidade atual deve ser 0 ou maior")
});
type FormValues = z.infer<typeof formSchema>;
const categorias = ["Chaves", "Controles", "Acessórios", "Fechaduras", "Cadeados", "Ferramentas", "Materiais"];
const fornecedores = ["Yale Brasil", "PPA Distribuidora", "Arte & Chaveiros", "Locksmith Supplies", "Chaves & Cia", "Security Tools"];
interface NovoProdutoModalProps {
  trigger?: React.ReactNode;
}
export function NovoProdutoModal({
  trigger
}: NovoProdutoModalProps) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nome: "",
      codigo: "",
      categoria: "",
      fornecedor: "",
      precoCusto: 0,
      precoVenda: 0,
      quantidadeMinima: 1,
      quantidadeAtual: 0
    }
  });
  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("Novo produto:", values);
    toast({
      title: "Produto cadastrado com sucesso!",
      description: `${values.nome} foi adicionado ao estoque.`
    });
    form.reset();
    setOpen(false);
    setIsLoading(false);
  };
  const defaultTrigger = <Button className="gap-2 bg-gradient-primary hover:opacity-90">
      <Plus className="h-4 w-4" />
      Novo Produto
    </Button>;
  return <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || defaultTrigger}
      </DialogTrigger>
      
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-card">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Package className="h-5 w-5 text-primary" />
            Cadastrar Novo Produto
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Informações Básicas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField control={form.control} name="nome" render={({
              field
            }) => <FormItem>
                    <FormLabel>Nome do Produto *</FormLabel>
                    <FormControl className="bg-card">
                      <Input placeholder="Ex: Chave Yale 60mm" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>} />

              <FormField control={form.control} name="codigo" render={({
              field
            }) => <FormItem>
                    <FormLabel>Código do Produto *</FormLabel>
                    <FormControl className="bg-card">
                      <Input placeholder="Ex: CHV-001" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField control={form.control} name="categoria" render={({
              field
            }) => <FormItem>
                    <FormLabel>Categoria *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl className="bg-card">
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione uma categoria" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categorias.map(categoria => <SelectItem key={categoria} value={categoria}>
                            {categoria}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>} />

              <FormField control={form.control} name="fornecedor" render={({
              field
            }) => <FormItem>
                    <FormLabel>Fornecedor *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl className="bg-card">
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione um fornecedor" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {fornecedores.map(fornecedor => <SelectItem key={fornecedor} value={fornecedor}>
                            {fornecedor}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>} />
            </div>

            {/* Preços */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField control={form.control} name="precoCusto" render={({
              field
            }) => <FormItem>
                    <FormLabel>Preço de Custo *</FormLabel>
                    <FormControl className="bg-card">
                      <Input type="number" step="0.01" placeholder="0.00" {...field} onChange={e => field.onChange(parseFloat(e.target.value) || 0)} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>} />

              <FormField control={form.control} name="precoVenda" render={({
              field
            }) => <FormItem>
                    <FormLabel>Preço de Venda *</FormLabel>
                    <FormControl className="bg-card">
                      <Input type="number" step="0.01" placeholder="0.00" {...field} onChange={e => field.onChange(parseFloat(e.target.value) || 0)} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>} />
            </div>

            {/* Estoque */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField control={form.control} name="quantidadeMinima" render={({
              field
            }) => <FormItem>
                    <FormLabel>Quantidade Mínima *</FormLabel>
                    <FormControl className="bg-card">
                      <Input type="number" placeholder="1" {...field} onChange={e => field.onChange(parseInt(e.target.value) || 0)} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>} />

              <FormField control={form.control} name="quantidadeAtual" render={({
              field
            }) => <FormItem>
                    <FormLabel>Quantidade Atual</FormLabel>
                    <FormControl className="bg-card">
                      <Input type="number" placeholder="0" {...field} onChange={e => field.onChange(parseInt(e.target.value) || 0)} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>} />
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <Button type="button" variant="outline" onClick={() => setOpen(false)} className="flex-1 bg-card">
                Cancelar
              </Button>
              <Button type="submit" disabled={isLoading} className="flex-1 bg-gradient-primary hover:opacity-90">
                {isLoading ? "Cadastrando..." : "Cadastrar Produto"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>;
}