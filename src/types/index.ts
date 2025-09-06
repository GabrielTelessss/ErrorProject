export interface Project {
  id: string;
  name: string;
  fields: ProjectField[];
}

export interface ProjectField {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'date' | 'tags' | 'file';
  required?: boolean;
  options?: string[];
}

export interface Comment {
  id: string;
  text: string;
  author: string;
  createdAt: Date;
}

export interface ErrorRecord {
  id: string;
  projectId: string;
  createdAt: Date;
  updatedAt: Date;
  comments?: Comment[];
  [key: string]: any; // Dynamic fields based on project
}

export interface Tag {
  id: string;
  name: string;
  color: string;
}

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: 'service',
    name: 'Service',
    fields: [
      { key: 'tela', label: 'Tela/Módulo', type: 'text', required: true },
      { key: 'erro', label: 'Erro', type: 'textarea', required: true },
      { key: 'solucao', label: 'Solução', type: 'textarea', required: true },
      { key: 'tags', label: 'Tags', type: 'tags' },
      { key: 'print', label: 'Print/Imagem', type: 'file' }
    ]
  },
  {
    id: 'nfse',
    name: 'NFSe',
    fields: [
      { key: 'prefeitura', label: 'Prefeitura', type: 'text', required: true },
      { key: 'prestadora', label: 'Prestadora', type: 'text', required: true },
      { key: 'erro', label: 'Erro', type: 'textarea', required: true },
      { key: 'solucao', label: 'Solução', type: 'textarea', required: true },
      { key: 'tags', label: 'Tags', type: 'tags' },
      { key: 'print', label: 'Print/Imagem', type: 'file' }
    ]
  },
  {
    id: 'portal-cliente',
    name: 'Portal do Cliente',
    fields: [
      { key: 'tela', label: 'Tela/Funcionalidade', type: 'text', required: true },
      { key: 'erro', label: 'Erro', type: 'textarea', required: true },
      { key: 'solucao', label: 'Solução', type: 'textarea', required: true },
      { key: 'tags', label: 'Tags', type: 'tags' },
      { key: 'print', label: 'Print/Imagem', type: 'file' }
    ]
  },
  {
    id: 'os-mobile',
    name: 'OS Mobile/OS Supervisor',
    fields: [
      { key: 'aplicacao', label: 'Aplicação', type: 'select', required: true, options: ['OS Mobile', 'OS Supervisor'] },
      { key: 'tela', label: 'Tela/Funcionalidade', type: 'text', required: true },
      { key: 'erro', label: 'Erro', type: 'textarea', required: true },
      { key: 'solucao', label: 'Solução', type: 'textarea', required: true },
      { key: 'tags', label: 'Tags', type: 'tags' },
      { key: 'print', label: 'Print/Imagem', type: 'file' }
    ]
  },
  {
    id: 'prospect-mobile',
    name: 'Prospect Mobile',
    fields: [
      { key: 'tela', label: 'Tela/Funcionalidade', type: 'text', required: true },
      { key: 'erro', label: 'Erro', type: 'textarea', required: true },
      { key: 'solucao', label: 'Solução', type: 'textarea', required: true },
      { key: 'tags', label: 'Tags', type: 'tags' },
      { key: 'print', label: 'Print/Imagem', type: 'file' }
    ]
  },
  {
    id: 'horus',
    name: 'Horus',
    fields: [
      { key: 'modulo', label: 'Módulo', type: 'text', required: true },
      { key: 'erro', label: 'Erro', type: 'textarea', required: true },
      { key: 'solucao', label: 'Solução', type: 'textarea', required: true },
      { key: 'tags', label: 'Tags', type: 'tags' },
      { key: 'print', label: 'Print/Imagem', type: 'file' }
    ]
  },
  {
    id: 'conversor-padrao',
    name: 'Conversor Padrão',
    fields: [
      { key: 'tipo', label: 'Tipo de Conversão', type: 'text', required: true },
      { key: 'erro', label: 'Erro', type: 'textarea', required: true },
      { key: 'solucao', label: 'Solução', type: 'textarea', required: true },
      { key: 'tags', label: 'Tags', type: 'tags' },
      { key: 'print', label: 'Print/Imagem', type: 'file' }
    ]
  },
  {
    id: 'all-manager',
    name: 'All Manager',
    fields: [
      { key: 'modulo', label: 'Módulo/Tela', type: 'text', required: true },
      { key: 'erro', label: 'Erro', type: 'textarea', required: true },
      { key: 'solucao', label: 'Solução', type: 'textarea', required: true },
      { key: 'tags', label: 'Tags', type: 'tags' },
      { key: 'print', label: 'Print/Imagem', type: 'file' }
    ]
  },
  {
    id: 'gerar-relatorios',
    name: 'Gerar de Relatórios',
    fields: [
      { key: 'relatorio', label: 'Tipo de Relatório', type: 'text', required: true },
      { key: 'erro', label: 'Erro', type: 'textarea', required: true },
      { key: 'solucao', label: 'Solução', type: 'textarea', required: true },
      { key: 'tags', label: 'Tags', type: 'tags' },
      { key: 'print', label: 'Print/Imagem', type: 'file' }
    ]
  },
  {
    id: 'painel-indicadores',
    name: 'Painel de Indicadores',
    fields: [
      { key: 'indicador', label: 'Indicador/Dashboard', type: 'text', required: true },
      { key: 'erro', label: 'Erro', type: 'textarea', required: true },
      { key: 'solucao', label: 'Solução', type: 'textarea', required: true },
      { key: 'tags', label: 'Tags', type: 'tags' },
      { key: 'print', label: 'Print/Imagem', type: 'file' }
    ]
  }
];

export const DEFAULT_TAGS: Tag[] = [
  { id: '1', name: 'Atualizar o Service', color: '#ef4444' },
  { id: '2', name: 'Atualizar os projetos', color: '#3b82f6' },
  { id: '3', name: 'AR', color: '#8b5cf6' },
  { id: '4', name: 'Omega', color: '#10b981' },
  { id: '5', name: 'Erro cliente', color: '#f59e0b' },
  { id: '6', name: 'faltando dados', color: '#ec4899' },
  { id: '7', name: 'Configuração', color: '#6366f1' },
  { id: '8', name: 'Usuário', color: '#14b8a6' }
];