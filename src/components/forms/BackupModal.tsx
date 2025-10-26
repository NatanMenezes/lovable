import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Database, Download, Upload, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface BackupModalProps {
  onExport: () => void;
  onImport: (file: File) => void;
}

export function BackupModal({ onExport, onImport }: BackupModalProps) {
  const [open, setOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setError("");
    
    if (file) {
      if (file.type !== "application/json") {
        setError("Por favor, selecione um arquivo JSON válido");
        setSelectedFile(null);
        return;
      }
      setSelectedFile(file);
    }
  };

  const handleImport = () => {
    if (selectedFile) {
      onImport(selectedFile);
      setSelectedFile(null);
      setOpen(false);
    }
  };

  const handleExport = () => {
    onExport();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="bg-card hover:bg-accent/50">
          Gerenciar
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] bg-card">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            Backup de Dados
          </DialogTitle>
          <DialogDescription>
            Exporte seus dados ou restaure a partir de um backup
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <Alert className="bg-card">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Faça backup regular dos seus dados para evitar perda de informações
            </AlertDescription>
          </Alert>

          <div className="space-y-4">
            <div className="bg-card border rounded-lg p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-gradient-success rounded-lg flex items-center justify-center">
                  <Download className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium">Exportar Dados</h4>
                  <p className="text-sm text-muted-foreground">
                    Baixe todos os seus dados em formato JSON
                  </p>
                </div>
              </div>
              <Button 
                onClick={handleExport} 
                className="w-full bg-gradient-success"
                type="button"
              >
                <Download className="h-4 w-4 mr-2" />
                Exportar Backup
              </Button>
            </div>

            <div className="bg-card border rounded-lg p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <Upload className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium">Importar Dados</h4>
                  <p className="text-sm text-muted-foreground">
                    Restaure dados a partir de um arquivo de backup
                  </p>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="backup-file">Selecionar Arquivo</Label>
                <input
                  id="backup-file"
                  type="file"
                  accept=".json"
                  onChange={handleFileChange}
                  className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
                {error && <p className="text-sm text-destructive">{error}</p>}
                {selectedFile && (
                  <p className="text-sm text-muted-foreground">
                    Arquivo selecionado: {selectedFile.name}
                  </p>
                )}
              </div>
              
              <Button 
                onClick={handleImport} 
                disabled={!selectedFile}
                className="w-full bg-gradient-primary"
                type="button"
              >
                <Upload className="h-4 w-4 mr-2" />
                Importar Backup
              </Button>
            </div>
          </div>

          <Alert variant="destructive" className="bg-card">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>Atenção:</strong> Importar um backup substituirá todos os dados atuais. Esta ação não pode ser desfeita.
            </AlertDescription>
          </Alert>
        </div>
        
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => setOpen(false)}>
            Fechar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
