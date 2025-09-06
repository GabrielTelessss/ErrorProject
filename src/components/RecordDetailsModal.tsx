import { useState } from 'react';
import { ErrorRecord, Project, Tag, Comment } from '@/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Edit, Calendar, Image as ImageIcon, MessageSquare, Send } from 'lucide-react';

interface RecordDetailsModalProps {
  isOpen: boolean;
  recordId?: string;
  records: ErrorRecord[];
  project: Project;
  tags: Tag[];
  onClose: () => void;
  onEdit: () => void;
  onAddComment: (recordId: string, text: string, author: string) => void;
}

export function RecordDetailsModal({
  isOpen,
  recordId,
  records,
  project,
  tags,
  onClose,
  onEdit,
  onAddComment
}: RecordDetailsModalProps) {
  const [newComment, setNewComment] = useState('');
  const [commentAuthor, setCommentAuthor] = useState('');

  const record = records.find(r => r.id === recordId);

  if (!record) return null;

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const handleAddComment = () => {
    if (newComment.trim() && commentAuthor.trim()) {
      onAddComment(record.id, newComment, commentAuthor);
      setNewComment('');
      setCommentAuthor('');
    }
  };

  const getTagsForRecord = (tagIds: string[]) => {
    return tags.filter(tag => tagIds?.includes(tag.id));
  };

  const recordTags = getTagsForRecord(record.tags || []);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="text-xl">
            Detalhes do Registro - {project.name}
          </DialogTitle>
          <Button variant="outline" onClick={onEdit}>
            <Edit className="h-4 w-4 mr-2" />
            Editar
          </Button>
        </DialogHeader>
        
        <div className="space-y-6">
          {project.fields.map(field => {
            if (field.key === 'createdAt' || field.key === 'updatedAt') return null;
            
            const value = record[field.key];
            if (!value && field.type !== 'tags') return null;

            return (
              <div key={field.key} className="space-y-2">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  {field.label}
                  {field.required && <span className="text-destructive">*</span>}
                </h3>
                
                {field.type === 'tags' ? (
                  <div className="flex flex-wrap gap-2">
                    {recordTags.length > 0 ? (
                      recordTags.map(tag => (
                        <Badge
                          key={tag.id}
                          variant="outline"
                          className="tag-chip"
                          style={{
                            backgroundColor: `${tag.color}20`,
                            borderColor: tag.color,
                            color: tag.color
                          }}
                        >
                          {tag.name}
                        </Badge>
                      ))
                    ) : (
                      <span className="text-muted-foreground italic">Nenhuma tag selecionada</span>
                    )}
                  </div>
                ) : field.type === 'file' && value ? (
                  <div className="border rounded-lg overflow-hidden bg-muted/30">
                    <img
                      src={value}
                      alt="Print do erro"
                      className="w-full max-h-64 object-contain"
                    />
                    <div className="p-3 bg-card flex items-center gap-2">
                      <ImageIcon className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">
                        Imagem do erro/print
                      </span>
                    </div>
                  </div>
                ) : field.type === 'textarea' ? (
                  <div className="bg-muted/30 p-4 rounded-lg border">
                    <p className="text-foreground text-wrap leading-relaxed">
                      {value}
                    </p>
                  </div>
                ) : (
                  <p className="text-foreground bg-muted/30 p-3 rounded border text-wrap">
                    {value}
                  </p>
                )}
              </div>
            );
          })}
          
          {/* Comments Section */}
          <div className="pt-6 border-t border-border">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Comentários
            </h3>

            {/* Existing Comments */}
            {record.comments && record.comments.length > 0 && (
              <div className="space-y-3 mb-4">
                {record.comments.map((comment) => (
                  <div key={comment.id} className="bg-muted/30 p-3 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm">{comment.author}</span>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(comment.createdAt)}
                      </span>
                    </div>
                    <p className="text-sm text-foreground">{comment.text}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Add New Comment */}
            <div className="space-y-3">
              <Input
                placeholder="Seu nome"
                value={commentAuthor}
                onChange={(e) => setCommentAuthor(e.target.value)}
                className="text-sm"
              />
              <Textarea
                placeholder="Adicione um comentário..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="text-sm min-h-[80px]"
              />
              <Button
                onClick={handleAddComment}
                disabled={!newComment.trim() || !commentAuthor.trim()}
                className="w-full"
                size="sm"
              >
                <Send className="h-4 w-4 mr-2" />
                Adicionar Comentário
              </Button>
            </div>
          </div>

          <div className="flex gap-4 pt-4 border-t border-border text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>Criado: {formatDate(record.createdAt)}</span>
            </div>
            {record.updatedAt && record.updatedAt.getTime() !== record.createdAt.getTime() && (
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>Atualizado: {formatDate(record.updatedAt)}</span>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}