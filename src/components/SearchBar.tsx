import { Search, Download, FileText } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  resultsCount: number;
  onExportCSV: () => void;
  onExportPDF: () => void;
}

export function SearchBar({ 
  searchQuery, 
  onSearchChange, 
  resultsCount,
  onExportCSV,
  onExportPDF 
}: SearchBarProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 p-6 bg-card rounded-lg border border-border/50 shadow-card">
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder="Buscar em todos os campos..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 border-border/50 focus:border-primary transition-colors"
        />
        {searchQuery && (
          <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-muted-foreground">
            {resultsCount} resultado{resultsCount !== 1 ? 's' : ''}
          </span>
        )}
      </div>
      
      <div className="flex gap-2">
        <Button
          variant="outline"
          onClick={onExportCSV}
          className="hover:border-primary/50 hover:scale-105 transition-all duration-200"
        >
          <Download className="h-4 w-4 mr-2" />
          CSV
        </Button>
        <Button
          variant="outline"
          onClick={onExportPDF}
          className="hover:border-primary/50 hover:scale-105 transition-all duration-200"
        >
          <FileText className="h-4 w-4 mr-2" />
          PDF
        </Button>
      </div>
    </div>
  );
}