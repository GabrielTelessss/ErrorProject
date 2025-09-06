import { Project } from '@/types';
import { Button } from '@/components/ui/button';

interface ProjectSelectorProps {
  projects: Project[];
  selectedProject: string;
  onProjectChange: (projectId: string) => void;
}

export function ProjectSelector({ projects, selectedProject, onProjectChange }: ProjectSelectorProps) {
  return (
    <div className="flex flex-wrap gap-3 p-6 bg-card rounded-lg border border-border/50 shadow-card">
      <h2 className="w-full text-lg font-semibold text-foreground mb-2">
        Selecionar Projeto
      </h2>
      <div className="flex flex-wrap gap-2">
        {projects.map(project => (
          <Button
            key={project.id}
            variant={selectedProject === project.id ? "default" : "outline"}
            onClick={() => onProjectChange(project.id)}
            className={`transition-all duration-200 ${
              selectedProject === project.id 
                ? 'btn-primary scale-105' 
                : 'hover:scale-105 hover:border-primary/50'
            }`}
          >
            {project.name}
          </Button>
        ))}
      </div>
    </div>
  );
}