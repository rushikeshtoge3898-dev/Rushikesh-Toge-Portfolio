import React from 'react';
import { FolderGit2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { PageHeader } from '../components/PageHeader';
import { Projects } from '../components/Projects';

export const ProjectsPage: React.FC = () => {
  const { projects } = usePortfolio();

  return (
    <>
      <PageHeader
        eyebrow="Engineering Builds"
        title="Projects"
        description="Featured platforms and software development work with architecture previews, key features, technology stacks, GitHub links, and live demos."
        currentLabel="Projects"
        icon={<FolderGit2 className="w-3.5 h-3.5" />}
        rightSlot={
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-600 dark:text-slate-300">
            {projects.length} Published {projects.length === 1 ? 'Project' : 'Projects'}
          </span>
        }
      />
      <Projects />
    </>
  );
};
