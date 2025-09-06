import { useState, useEffect } from 'react';
import { ErrorRecord, Project, Tag, DEFAULT_PROJECTS, DEFAULT_TAGS } from '@/types';

const STORAGE_KEY = 'error-records';
const PROJECTS_KEY = 'projects';
const TAGS_KEY = 'tags';

export function useErrorRecords() {
  const [records, setRecords] = useState<ErrorRecord[]>([]);
  const [projects] = useState<Project[]>(DEFAULT_PROJECTS);
  const [tags, setTags] = useState<Tag[]>(DEFAULT_TAGS);
  const [selectedProject, setSelectedProject] = useState<string>(DEFAULT_PROJECTS[0].id);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Load data from localStorage on mount
  useEffect(() => {
    const savedRecords = localStorage.getItem(STORAGE_KEY);
    if (savedRecords) {
      const parsed = JSON.parse(savedRecords);
      setRecords(parsed.map((r: any) => ({
        ...r,
        createdAt: new Date(r.createdAt),
        updatedAt: new Date(r.updatedAt)
      })));
    }

    const savedTags = localStorage.getItem(TAGS_KEY);
    if (savedTags) {
      setTags(JSON.parse(savedTags));
    }
  }, []);

  // Save records to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }, [records]);

  // Save tags to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(TAGS_KEY, JSON.stringify(tags));
  }, [tags]);

  const addRecord = (recordData: Omit<ErrorRecord, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newRecord: ErrorRecord = {
      ...recordData,
      id: Date.now().toString(),
      projectId: recordData.projectId || selectedProject,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setRecords(prev => [newRecord, ...prev]);
  };

  const updateRecord = (id: string, updates: Partial<ErrorRecord>) => {
    setRecords(prev => prev.map(record => 
      record.id === id 
        ? { ...record, ...updates, updatedAt: new Date() }
        : record
    ));
  };

  const deleteRecord = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este registro?')) {
      setRecords(prev => prev.filter(record => record.id !== id));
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
    const newComment = {
      id: Date.now().toString(),
      text,
      author,
      createdAt: new Date()
    };
    setRecords(prev => prev.map(record =>
      record.id === recordId
        ? { ...record, comments: [...(record.comments || []), newComment], updatedAt: new Date() }
        : record
    ));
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
    addComment
  };
}