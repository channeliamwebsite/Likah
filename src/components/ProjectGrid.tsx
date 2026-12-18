import React from 'react';
import { Project } from '../types';
import { ProjectCard } from './ProjectCard';
import { ScrollReveal } from './ScrollReveal';

interface ProjectGridProps {
  projects: Project[];
  asymmetric?: boolean;
}

export const ProjectGrid: React.FC<ProjectGridProps> = ({
  projects,
  asymmetric = true,
}) => {
  if (projects.length === 0) {
    return (
      <div className="py-20 text-center border border-[#E8E3DA] bg-white">
        <p className="font-serif text-2xl text-[#252522]">
          No projects match this discipline yet.
        </p>
        <p className="text-sm text-[#252522]/60 mt-2">
          Select another category or explore our complete portfolio.
        </p>
      </div>
    );
  }

  if (!asymmetric) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
        {projects.map((project, idx) => (
          <ScrollReveal key={project.id} delay={(idx % 2) * 0.08}>
            <ProjectCard project={project} aspectClass="aspect-[16/11]" />
          </ScrollReveal>
        ))}
      </div>
    );
  }

  // Asymmetric architectural editorial rhythm: alternates 7/5 & 5/7 spans with mixed landscape/portrait frames
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 lg:gap-x-12 gap-y-16 lg:gap-y-24 items-start">
      {projects.map((project, index) => {
        const pattern = index % 4;
        let colClass = 'lg:col-span-7';
        let aspectClass = 'aspect-[16/10]';

        if (pattern === 0) {
          colClass = 'lg:col-span-7';
          aspectClass = 'aspect-[16/10]';
        } else if (pattern === 1) {
          colClass = 'lg:col-span-5 lg:mt-16';
          aspectClass = 'aspect-[4/5]';
        } else if (pattern === 2) {
          colClass = 'lg:col-span-5';
          aspectClass = 'aspect-[4/3]';
        } else {
          colClass = 'lg:col-span-7 lg:-mt-8';
          aspectClass = 'aspect-[16/10]';
        }

        return (
          <ScrollReveal
            key={project.id}
            delay={(index % 2) * 0.08}
            className={colClass}
          >
            <ProjectCard
              project={project}
              aspectClass={aspectClass}
              priority={index === 0}
            />
          </ScrollReveal>
        );
      })}
    </div>
  );
};
