import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useErrorRecords } from '@/hooks/useErrorRecords';
import { ErrorRecord } from '@/types';
import { exportToCSV, exportToPDF } from '@/utils/exportUtils';

import { ProjectSelector } from './ProjectSelector';
import { SearchBar } from './SearchBar';
import { RecordForm } from './RecordForm';
import { RecordsTable } from './RecordsTable';
import { Button } from '@/components/ui/button';

export function ErrorManager() {
  const {
    records,
    projects,
    tags,
    selectedProject,
    setSelectedProject,
    searchQuery,
    setSearchQuery,
    addRecord,
    updateRecord,
    deleteRecord,
    addTag,
    addComment
  } = useErrorRecords();

  const [showForm, setShowForm] = useState(false);
  const [editingRecord, setEditingRecord] = useState<ErrorRecord | undefined>();

  const currentProject = projects.find(p => p.id === selectedProject);

  const handleAddRecord = () => {
    setEditingRecord(undefined);
    setShowForm(true);
  };

  const handleEditRecord = (record: ErrorRecord) => {
    setEditingRecord(record);
    setShowForm(true);
  };

  const handleSubmitRecord = (data: Omit<ErrorRecord, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingRecord) {
      updateRecord(editingRecord.id, data);
    } else {
      addRecord(data);
    }
    setShowForm(false);
    setEditingRecord(undefined);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingRecord(undefined);
  };

  const handleExportCSV = () => {
    if (currentProject) {
      exportToCSV(records, currentProject, tags);
    }
  };

  const handleExportPDF = () => {
    if (currentProject) {
      exportToPDF(records, currentProject, tags);
    }
  };

  if (!currentProject) {
    return <div>Projeto não encontrado</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-primary/5 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <header className="text-center py-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
            Sistema de Gestão de Erros
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Registre, organize e solucione problemas de forma eficiente
          </p>
        </header>

        {/* Project Selector */}
        <ProjectSelector
          projects={projects}
          selectedProject={selectedProject}
          onProjectChange={setSelectedProject}
        />

        {/* Search and Export */}
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          resultsCount={records.length}
          onExportCSV={handleExportCSV}
          onExportPDF={handleExportPDF}
        />

        {/* Add Record Button */}
        {!showForm && (
          <div className="flex justify-center">
            <Button
              onClick={handleAddRecord}
              className="btn-primary text-lg px-8 py-3 h-auto"
            >
              <Plus className="h-5 w-5 mr-2" />
              Novo Registro
            </Button>
          </div>
        )}

        {/* Form */}
        {showForm && (
          <div className="fade-in">
            <RecordForm
              project={currentProject}
              tags={tags}
              editingRecord={editingRecord}
              onSubmit={handleSubmitRecord}
              onCancel={handleCancelForm}
              onAddTag={addTag}
            />
          </div>
        )}

        {/* Records Table */}
        {!showForm && (
          <div className="fade-in">
            <RecordsTable
              records={records}
              project={currentProject}
              tags={tags}
              onEdit={handleEditRecord}
              onDelete={deleteRecord}
              onAddComment={addComment}
            />
          </div>
        )}

        {/* Footer */}
        <footer className="text-center py-8 text-muted-foreground">
          <p className="text-sm">
            Sistema desenvolvido para organização e controle de registros de erros
          </p>
        </footer>
      </div>
    </div>
  );
}