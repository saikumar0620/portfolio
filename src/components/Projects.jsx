import { useState } from 'react';
import { projects } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ExternalLink, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './icons/SocialIcons';

/**
 * Individual Project Card Component
 * Extracted for better readability and maintainability.
 */
function ProjectCard({ project, isVisible, index }) {
  const { title, description, tech, highlights, githubUrl, liveUrl, featured, image } = project;
  const [imgError, setImgError] = useState(false);

  return (
    <article
      style={{ '--reveal-delay': `${index * 90}ms` }}
      className={`reveal ${isVisible ? 'reveal-visible' : ''} card-elevate group relative flex flex-col bg-[var(--bg-secondary)] border border-[var(--border)]`}
    >
      {/* Visual Header / Icon Area */}
      <div className="relative aspect-[16/10] bg-[var(--bg-primary)] flex items-center justify-center overflow-hidden border-b border-[var(--border)] group-hover:bg-[var(--bg-secondary)] transition-colors duration-700">
        <div className="blueprint-grid opacity-[0.04]" aria-hidden="true" />

        {image && !imgError ? (
          <img
            src={image}
            alt={title}
            onError={() => setImgError(true)}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="transition-all duration-700 group-hover:scale-110 opacity-10 group-hover:opacity-30">
            <svg className="w-16 h-16 text-[var(--text-strong)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
            </svg>
          </div>
        )}

        {/* Hover Links Overlay */}
        <div className="absolute inset-0 bg-[var(--text-strong)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center bg-[var(--bg-primary)] text-[var(--text-strong)] border border-[var(--border)] hover:text-[var(--accent)] transition-all duration-300"
              aria-label={`View ${title} source code on GitHub`}
            >
              <GithubIcon size={20} />
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center bg-[var(--bg-primary)] text-[var(--text-strong)] border border-[var(--border)] hover:text-[var(--accent)] transition-all duration-300"
              aria-label={`View ${title} live demo`}
            >
              <ExternalLink size={20} />
            </a>
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-8 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-bold text-[var(--text-strong)] group-hover:text-[var(--accent)] transition-colors duration-300">
            {title}
          </h3>
          {featured && (
            <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--accent)] border border-[var(--accent)]/30 px-2 py-1">
              Featured
            </span>
          )}
        </div>

        <p className="text-[var(--text-faint)] leading-relaxed mb-6 font-light">
          {description}
        </p>

        {highlights?.length > 0 && (
          <ul className="space-y-2 mb-6 flex-1">
            {highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-[var(--text-faint)] font-light leading-relaxed">
                <CheckCircle2 size={13} className="mt-0.5 text-[var(--accent)] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-2 mt-auto mb-6">
          {tech.map((techName) => (
            <span
              key={techName}
              className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-faint)] px-3 py-1 bg-[var(--bg-primary)]/50 border border-[var(--border)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--text-strong)]"
            >
              {techName}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-[var(--border)]">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--text-strong)] text-[var(--bg-primary)] hover:bg-[var(--accent)] text-[10px] font-bold uppercase tracking-widest transition-all duration-300 active:scale-95"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
              <span>Live Demo</span>
              <ExternalLink size={13} className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--border)] bg-[var(--bg-primary)]/40 text-[var(--text-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] text-[10px] font-bold uppercase tracking-widest transition-all duration-300 active:scale-95"
            >
              <GithubIcon size={13} className="transition-transform duration-300 group-hover/link:scale-110" />
              <span>Source Code</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [sectionRef, isVisible] = useScrollReveal(0.1);
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" ref={sectionRef} className="py-24 bg-[var(--bg-primary)]">
      <div className="container mx-auto px-6">
        <header className={`section-header reveal ${isVisible ? 'reveal-visible' : ''}`}>
          <span className="section-header-comment">// Projects</span>
          <h2 className="section-header-title">Featured Work</h2>
          <div className="h-[1px] w-32 bg-[var(--accent)] opacity-20 mt-4" />
        </header>

        <div className="grid md:grid-cols-2 gap-12">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} isVisible={isVisible} index={index} />
          ))}
        </div>

        {otherProjects.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[var(--border)]">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--text-faint)] mb-8">
              Additional Frontend Work
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {otherProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  isVisible={isVisible}
                  index={featuredProjects.length + index}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
