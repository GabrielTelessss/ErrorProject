import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ErrorRecord, Project, Tag, DEFAULT_PROJECTS, DEFAULT_TAGS } from '@/types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';
const TAGS_KEY = 'tags';

interface BackendComment {
  id: string;
  text: string;
  author: string;
  createdAt: string;
}

interface BackendErrorRecord {
  id: number;
  criadoEm: string;
  atualizadoEm: string;
  comments?: BackendComment[];
  [key: string]: unknown;
}

export function useErrorRecords() {
  const [projects] = useState<Project[]>(DEFAULT_PROJECTS);
  const [tags, setTags] = useState<Tag[]>(DEFAULT_TAGS);
  const [selectedProject, setSelectedProject] = useState<string>(DEFAULT_PROJECTS[0].id);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const queryClient = useQueryClient();

  // Load tags from localStorage
  useEffect(() => {
    const savedTags = localStorage.getItem(TAGS_KEY);
    if (savedTags) {
      setTags(JSON.parse(savedTags));
    }
  }, []);

  // Save tags to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(TAGS_KEY, JSON.stringify(tags));
  }, [tags]);

  // Fetch error records from backend
  const { data: records = [], isLoading, error } = useQuery({
    queryKey: ['errorRecords', selectedProject],
    queryFn: async (): Promise<ErrorRecord[]> => {
      const response = await fetch(`${API_BASE_URL}/api/erros/${selectedProject}`);
      if (!response.ok) {
        throw new Error('Failed to fetch error records');
      }
      const data: BackendErrorRecord[] = await response.json();
      return data.map((record) => ({
        ...record,
        id: record.id.toString(),
        projectId: selectedProject,
        createdAt: new Date(record.criadoEm),
        updatedAt: new Date(record.criadoEm), // Use criadoEm as updatedAt since backend doesn't have updatedAt
        comments: record.comments ? record.comments.map((comment: BackendComment) => ({
          ...comment,
          createdAt: new Date(comment.createdAt)
        })) : undefined
      }));
    }
  });

  // Mutations for CRUD operations
  const addRecordMutation = useMutation({
    mutationFn: async (recordData: Omit<ErrorRecord, 'id' | 'createdAt' | 'updatedAt' | 'projectId'>) => {
      // Remove projectId and updatedAt from data sent to backend
      const { projectId, updatedAt, ...backendData } = recordData;
      const response = await fetch(`${API_BASE_URL}/api/erros/${selectedProject}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(backendData)
      });
      if (!response.ok) {
        throw new Error('Failed to create error record');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['errorRecords', selectedProject] });
    }
  });

  const updateRecordMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<ErrorRecord> }) => {
      // Remove projectId and updatedAt from data sent to backend
      const { projectId, updatedAt, ...backendData } = updates;
      const response = await fetch(`${API_BASE_URL}/api/erros/${selectedProject}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(backendData)
      });
      if (!response.ok) {
        throw new Error('Failed to update error record');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['errorRecords', selectedProject] });
    }
  });

  const deleteRecordMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`${API_BASE_URL}/api/erros/${selectedProject}/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) {
        throw new Error('Failed to delete error record');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['errorRecords', selectedProject] });
    }
  });

  const addRecord = (recordData: Omit<ErrorRecord, 'id' | 'createdAt' | 'updatedAt'>) => {
    addRecordMutation.mutate(recordData);
  };

  const updateRecord = (id: string, updates: Partial<ErrorRecord>) => {
    updateRecordMutation.mutate({ id, updates });
  };

  const deleteRecord = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este registro?')) {
      deleteRecordMutation.mutate(id);
    }
  };

  const addTag = (name: string, color: string) => {
    const newTag: Tag = {
      id: Date.now().toString(),
      name,
      color
    };
    setTags(prev => [...prev, newTag]);
    return newTag;
  };

  const addComment = (recordId: string, text: string, author: string) => {
    const record = records.find(r => r.id === recordId);
    if (!record) return;

    const newComment = {
      id: Date.now().toString(),
      text,
      author,
      createdAt: new Date()
    };

    const updatedComments = record.comments ? [...record.comments, newComment] : [newComment];

    updateRecordMutation.mutate({
      id: recordId,
      updates: { comments: updatedComments }
    });
  };

  const filteredRecords = records.filter(record => {
    if (record.projectId !== selectedProject) return false;
    
    if (!searchQuery) return true;
    
    const searchLower = searchQuery.toLowerCase();
    const project = projects.find(p => p.id === selectedProject);
    
    return project?.fields.some(field => {
      const value = record[field.key];
      if (field.type === 'tags' && Array.isArray(value)) {
        return value.some(tagId => {
          const tag = tags.find(t => t.id === tagId);
          return tag?.name.toLowerCase().includes(searchLower);
        });
      }
      return value?.toString().toLowerCase().includes(searchLower);
    }) || false;
  });

  return {
    records: filteredRecords,
    allRecords: records,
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
    addComment,
    isLoading,
    error
  };
}