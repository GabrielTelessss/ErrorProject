import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X, Image } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FileUploadProps {
  value?: string;
  onChange: (base64: string | undefined) => void;
  accept?: string;
}

export function FileUpload({ value, onChange, accept = 'image/*' }: FileUploadProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      const reader = new FileReader();
      reader.onload = () => {
        onChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, [onChange]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { [accept]: [] },
    maxFiles: 1
  });

  const removeFile = () => {
    onChange(undefined);
  };

  if (value) {
    return (
      <div className="relative group">
        <div className="w-full max-w-xs border-2 border-border rounded-lg overflow-hidden bg-card">
          <img 
            src={value} 
            alt="Upload preview" 
            className="w-full h-32 object-cover"
          />
          <div className="p-2 flex justify-between items-center">
            <span className="text-sm text-muted-foreground flex items-center">
              <Image className="h-4 w-4 mr-1" />
              Imagem carregada
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={removeFile}
              className="h-6 px-2 text-destructive hover:bg-destructive/10"
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all duration-200 hover:border-primary/50 ${
        isDragActive ? 'border-primary bg-primary/5' : 'border-border'
      }`}
    >
      <input {...getInputProps()} />
      <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
      {isDragActive ? (
        <p className="text-primary">Solte o arquivo aqui...</p>
      ) : (
        <div>
          <p className="text-muted-foreground mb-1">
            Arraste uma imagem ou clique para selecionar
          </p>
          <p className="text-xs text-muted-foreground">
            Suporta PNG, JPG, GIF até 5MB
          </p>
        </div>
      )}
    </div>
  );
}