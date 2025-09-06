import { useState, useEffect } from 'react';
import { Project, ErrorRecord, Tag } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TagSelector } from './TagSelector';
import { FileUpload } from './FileUpload';
import { X } from 'lucide-react';

interface RecordFormProps {
  project: Project;
  tags: Tag[];
  editingRecord?: ErrorRecord;
  onSubmit: (data: Omit<ErrorRecord, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onCancel: () => void;
  onAddTag: (name: string, color: string) => Tag;
}

export function RecordForm({ 
  project, 
  tags, 
  editingRecord, 
  onSubmit, 
  onCancel, 
  onAddTag 
}: RecordFormProps) {
  const [formData, setFormData] = useState<any>({});

  useEffect(() => {
    if (editingRecord) {
      setFormData(editingRecord);
    } else {
      const initialData: any = { projectId: project.id };
      project.fields.forEach(field => {
        if (field.type === 'tags') {
          initialData[field.key] = [];
        } else {
          initialData[field.key] = '';
        }
      });
      setFormData(initialData);
    }
  }, [editingRecord, project]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    const missingFields = project.fields
      .filter(field => field.required && !formData[field.key])
      .map(field => field.label);
    
    if (missingFields.length > 0) {
      alert(`Campos obrigatórios não preenchidos: ${missingFields.join(', ')}`);
      return;
    }

    onSubmit(formData);
  };

  const handleFieldChange = (key: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [key]: value }));
  };

  const renderField = (field: any) => {
    const value = formData[field.key] || '';

    switch (field.type) {
      case 'textarea':
        return (
          <Textarea
            value={value}
            onChange={(e) => handleFieldChange(field.key, e.target.value)}
            placeholder={`Digite ${field.label.toLowerCase()}...`}
            className="min-h-[100px] resize-none"
          />
        );
      
      case 'select':
        return (
          <select
            value={value}
            onChange={(e) => handleFieldChange(field.key, e.target.value)}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="">Selecione...</option>
            {field.options?.map((option: string) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        );
      
      case 'tags':
        return (
          <TagSelector
            availableTags={tags}
            selectedTags={value || []}
            onTagsChange={(tagIds) => handleFieldChange(field.key, tagIds)}
            onAddTag={onAddTag}
          />
        );
      
      case 'file':
        return (
          <FileUpload
            value={value}
            onChange={(file) => handleFieldChange(field.key, file)}
          />
        );
      
      default:
        return (
          <Input
            type={field.type === 'date' ? 'date' : 'text'}
            value={value}
            onChange={(e) => handleFieldChange(field.key, e.target.value)}
            placeholder={`Digite ${field.label.toLowerCase()}...`}
          />
        );
    }
  };

  return (
    <Card className="card-elevated fade-in">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-xl">
          {editingRecord ? 'Editar Registro' : 'Novo Registro'} - {project.name}
        </CardTitle>
        <Button variant="ghost" size="sm" onClick={onCancel}>
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.fields.map(field => (
              <div key={field.key} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
                <Label htmlFor={field.key} className="text-sm font-medium mb-2 block">
                  {field.label}
                  {field.required && <span className="text-destructive ml-1">*</span>}
                </Label>
                {renderField(field)}
              </div>
            ))}
          </div>
          
          <div className="flex gap-3 pt-4 border-t border-border">
            <Button type="submit" className="btn-primary">
              {editingRecord ? 'Atualizar' : 'Salvar'} Registro
            </Button>
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}