import { useState } from 'react';
import { ErrorManager } from '@/components/ErrorManager';
import { useErrorRecords } from '@/hooks/useErrorRecords';
import { RecordDetailsModal } from '@/components/RecordDetailsModal';

interface IndexProps {
  currentUser: string;
}

const Index = ({ currentUser }: IndexProps) => {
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

  const [detailsModal, setDetailsModal] = useState<{ isOpen: boolean; recordId?: string }>({ isOpen: false });

  const openDetailsModal = (recordId: string) => {
    setDetailsModal({ isOpen: true, recordId });
  };

  const closeDetailsModal = () => {
    setDetailsModal({ isOpen: false });
  };

  const currentRecord = records.find(r => r.id === detailsModal.recordId);

  return (
    <>
      <ErrorManager
        records={records}
        projects={projects}
        tags={tags}
        selectedProject={selectedProject}
        setSelectedProject={setSelectedProject}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        addRecord={addRecord}
        updateRecord={updateRecord}
        deleteRecord={deleteRecord}
        addTag={addTag}
        onOpenDetails={openDetailsModal}
      />
      {currentRecord && (
        <RecordDetailsModal
          isOpen={detailsModal.isOpen}
          recordId={currentRecord.id}
          records={records}
          project={projects.find(p => p.id === currentRecord.projectId)!}
          tags={tags}
          currentUser={currentUser}
          onClose={closeDetailsModal}
          onEdit={() => {}}
          onAddComment={addComment}
        />
      )}
    </>
  );
};

export default Index;
