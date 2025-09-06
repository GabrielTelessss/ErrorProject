import { useState } from 'react';
import { Tag } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, X } from 'lucide-react';

interface TagSelectorProps {
  availableTags: Tag[];
  selectedTags: string[];
  onTagsChange: (tagIds: string[]) => void;
  onAddTag: (name: string, color: string) => Tag;
}

const PRESET_COLORS = [
  '#ef4444', '#f97316', '#f59e0b', '#eab308',
  '#84cc16', '#22c55e', '#10b981', '#14b8a6',
  '#06b6d4', '#0ea5e9', '#3b82f6', '#6366f1',
  '#8b5cf6', '#a855f7', '#c026d3', '#ec4899'
];

export function TagSelector({ availableTags, selectedTags, onTagsChange, onAddTag }: TagSelectorProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newTagName, setNewTagName] = useState('');
  const [selectedColor, setSelectedColor] = useState(PRESET_COLORS[0]);

  const toggleTag = (tagId: string) => {
    if (selectedTags.includes(tagId)) {
      onTagsChange(selectedTags.filter(id => id !== tagId));
    } else {
      onTagsChange([...selectedTags, tagId]);
    }
  };

  const handleAddTag = () => {
    if (newTagName.trim()) {
      const newTag = onAddTag(newTagName.trim(), selectedColor);
      onTagsChange([...selectedTags, newTag.id]);
      setNewTagName('');
      setIsAdding(false);
    }
  };

  const getTagStyle = (tag: Tag, isSelected: boolean) => ({
    backgroundColor: isSelected ? tag.color : `${tag.color}20`,
    borderColor: tag.color,
    color: isSelected ? '#ffffff' : tag.color
  });

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {availableTags.map(tag => (
          <button
            key={tag.id}
            type="button"
            onClick={() => toggleTag(tag.id)}
            className="tag-chip transition-all duration-200"
            style={getTagStyle(tag, selectedTags.includes(tag.id))}
          >
            {tag.name}
            {selectedTags.includes(tag.id) && (
              <X className="h-3 w-3 ml-1" />
            )}
          </button>
        ))}
        
        {!isAdding && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsAdding(true)}
            className="h-8 px-3 text-xs hover:scale-105 transition-all duration-200"
          >
            <Plus className="h-3 w-3 mr-1" />
            Nova Tag
          </Button>
        )}
      </div>

      {isAdding && (
        <div className="p-4 bg-muted/30 rounded-lg border border-border/50 space-y-3 fade-in">
          <Input
            placeholder="Nome da tag"
            value={newTagName}
            onChange={(e) => setNewTagName(e.target.value)}
            className="h-8"
          />
          
          <div className="flex flex-wrap gap-2">
            {PRESET_COLORS.map(color => (
              <button
                key={color}
                type="button"
                onClick={() => setSelectedColor(color)}
                className={`w-6 h-6 rounded-full border-2 transition-all duration-200 ${
                  selectedColor === color ? 'border-white scale-110' : 'border-gray-300'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          
          <div className="flex gap-2">
            <Button type="button" size="sm" onClick={handleAddTag} disabled={!newTagName.trim()}>
              Adicionar
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={() => setIsAdding(false)}>
              Cancelar
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}