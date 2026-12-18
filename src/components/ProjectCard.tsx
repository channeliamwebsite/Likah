import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '../types';
import { ArchitecturalImage } from './ArchitecturalImage';

interface ProjectCardProps {
  project: Project;
  aspectClass?: string;
  priority?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  aspectClass = 'aspect-[16/10]',
  priority = false,
}) => {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group block focus-visible:outline-none"
    >
      <div className="relative overflow-hidden bg-[#E8E3DA]">
        <ArchitecturalImage
          src={project.coverImage}
          alt={project.title}
          aspectClass={aspectClass}
          priority={priority}
          imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.045]"
        />
        {/* Subtle hover vignette & editorial prompt */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-end p-6"
        >
          <span className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#F7F5F0] translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
            <span>View Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </div>

      <div className="pt-5 flex items-start justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <p className="text-xs text-[#A58B6B] tracking-[0.06em]">
            <span>{project.category}</span>
            {project.location && (
              <>
                <span aria-hidden="true" className="mx-2 text-[#A99B89]">
                  ·
                </span>
                <span className="text-[#252522]/60">{project.location}</span>
              </>
            )}
          </p>
          <h3 className="font-serif text-2xl md:text-[28px] font-normal text-[#252522] leading-snug group-hover:text-[#A58B6B] transition-colors duration-200">
            {project.title}
          </h3>
        </div>

        <span
          aria-hidden="true"
          className="mt-2 text-[#252522]/45 group-hover:text-[#252522] transition-colors duration-200 shrink-0"
        >
          <ArrowUpRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
};
