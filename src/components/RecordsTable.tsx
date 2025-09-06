import { useState } from 'react';
import { ErrorRecord, Project, Tag } from '@/types';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Eye, Edit, Trash2, Image as ImageIcon } from 'lucide-react';
import { ImageModal } from './ImageModal';
import { RecordDetailsModal } from './RecordDetailsModal';

interface RecordsTableProps {
  records: ErrorRecord[];
  project: Project;
  tags: Tag[];
  onEdit: (record: ErrorRecord) => void;
  onDelete: (id: string) => void;
  onAddComment: (recordId: string, text: string, author: string) => void;
}

export function RecordsTable({ records, project, tags, onEdit, onDelete, onAddComment }: RecordsTableProps) {
  const [imageModal, setImageModal] = useState<{ isOpen: boolean; src?: string }>({ isOpen: false });
  const [detailsModal, setDetailsModal] = useState<{ isOpen: boolean; record?: ErrorRecord }>({ isOpen: false });

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const getTagsForRecord = (tagIds: string[]) => {
    return tags.filter(tag => tagIds?.includes(tag.id));
  };

  const truncateText = (text: string, maxLength: number = 100) => {
    if (!text) return '';
    return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
  };

  const openImageModal = (src: string) => {
    setImageModal({ isOpen: true, src });
  };

  const openDetailsModal = (record: ErrorRecord) => {
    setDetailsModal({ isOpen: true, record });
  };

  if (records.length === 0) {
    return (
      <div className="text-center py-12 bg-card rounded-lg border border-border/50">
        <p className="text-muted-foreground text-lg">
          Nenhum registro encontrado para este projeto.
        </p>
        <p className="text-sm text-muted-foreground mt-2">
          Adicione um novo registro para começar.
        </p>
      </div>
    );
  }

  const primaryField = project.fields[0];
  const errorField = project.fields.find(f => f.key === 'erro');
  const solutionField = project.fields.find(f => f.key === 'solucao');
  const tagsField = project.fields.find(f => f.key === 'tags');
  const imageField = project.fields.find(f => f.key === 'print');

  return (
    <>
      <div className="bg-card rounded-lg border border-border/50 shadow-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="table-header hover:bg-transparent">
              <TableHead className="text-primary-foreground font-semibold">
                {primaryField?.label}
              </TableHead>
              {errorField && (
                <TableHead className="text-primary-foreground font-semibold">
                  {errorField.label}
                </TableHead>
              )}
              {tagsField && (
                <TableHead className="text-primary-foreground font-semibold">
                  {tagsField.label}
                </TableHead>
              )}
              {solutionField && (
                <TableHead className="text-primary-foreground font-semibold">
                  {solutionField.label}
                </TableHead>
              )}
              <TableHead className="text-primary-foreground font-semibold">
                Data de Criação
              </TableHead>
              <TableHead className="text-primary-foreground font-semibold text-center">
                Ações
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.map((record, index) => {
              const recordTags = getTagsForRecord(record.tags || []);
              
              return (
                <TableRow 
                  key={record.id} 
                  className={`transition-colors hover:bg-accent/50 ${
                    index % 2 === 0 ? 'bg-background' : 'bg-muted/20'
                  }`}
                >
                  <TableCell className="font-medium">
                    {record[primaryField?.key || '']}
                  </TableCell>
                  
                  {errorField && (
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="flex-1 text-wrap max-w-xs">
                          {truncateText(record[errorField.key], 120)}
                        </span>
                        {imageField && record[imageField.key] && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openImageModal(record[imageField.key])}
                            className="h-6 w-6 p-0 hover:bg-primary/10"
                          >
                            <ImageIcon className="h-3 w-3 text-primary" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  )}
                  
                  {tagsField && (
                    <TableCell>
                      <div className="flex flex-wrap gap-1 max-w-xs">
                        {recordTags.slice(0, 3).map(tag => (
                          <span
                            key={tag.id}
                            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium"
                            style={{
                              backgroundColor: `${tag.color}20`,
                              color: tag.color,
                              border: `1px solid ${tag.color}40`
                            }}
                          >
                            {tag.name}
                          </span>
                        ))}
                        {recordTags.length > 3 && (
                          <span className="text-xs text-muted-foreground">
                            +{recordTags.length - 3}
                          </span>
                        )}
                      </div>
                    </TableCell>
                  )}
                  
                  {solutionField && (
                    <TableCell className="max-w-xs">
                      <div className="relative group">
                        <span className="cursor-help text-wrap">
                          {truncateText(record[solutionField.key], 80)}
                        </span>
                        {record[solutionField.key]?.length > 80 && (
                          <div className="absolute bottom-full left-0 mb-2 p-3 bg-popover text-popover-foreground border rounded-lg shadow-lg max-w-sm z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none text-wrap">
                            {record[solutionField.key]}
                          </div>
                        )}
                      </div>
                    </TableCell>
                  )}
                  
                  <TableCell className="text-sm text-muted-foreground">
                    {formatDate(record.createdAt)}
                  </TableCell>
                  
                  <TableCell>
                    <div className="flex gap-1 justify-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openDetailsModal(record)}
                        className="h-8 w-8 p-0 hover:bg-primary/10"
                      >
                        <Eye className="h-4 w-4 text-primary" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit(record)}
                        className="h-8 w-8 p-0 hover:bg-primary/10"
                      >
                        <Edit className="h-4 w-4 text-primary" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDelete(record.id)}
                        className="h-8 w-8 p-0 hover:bg-destructive/10"
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      <ImageModal
        isOpen={imageModal.isOpen}
        imageSrc={imageModal.src}
        onClose={() => setImageModal({ isOpen: false })}
      />

      <RecordDetailsModal
        isOpen={detailsModal.isOpen}
        recordId={detailsModal.record?.id}
        records={records}
        project={project}
        tags={tags}
        onClose={() => setDetailsModal({ isOpen: false })}
        onEdit={() => {
          if (detailsModal.record) {
            onEdit(detailsModal.record);
            setDetailsModal({ isOpen: false });
          }
        }}
        onAddComment={onAddComment}
      />
    </>
  );
}