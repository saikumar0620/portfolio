import { skills } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

function getSkillTier(level) {
  if (level >= 88) return 'Core Stack';
  if (level >= 80) return 'Production';
  return 'Working Knowledge';
}

function SkillCard({ skill, isVisible, index }) {
  const { name, icon, description, level, category } = skill;

  return (
    <div
      style={{ '--reveal-delay': `${index * 60}ms` }}
      className={`reveal ${isVisible ? 'reveal-visible' : ''} card-elevate bg-[var(--bg-secondary)] border border-[var(--border)] p-8 group`}
    >
      <div className="flex items-start gap-4 mb-6">
        <div className="text-2xl text-[var(--accent)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
          {icon}
        </div>
        <div>
          <h3 className="text-lg font-bold text-[var(--text-strong)] uppercase tracking-wider group-hover:text-[var(--accent)] transition-colors duration-300">
            {name}
          </h3>
          <p className="text-sm text-[var(--text-faint)] font-light mt-1">
            {description}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold text-[var(--text-faint)]">
          <span>{category}</span>
          <span className="text-[var(--text-strong)]">{getSkillTier(level)}</span>
        </div>
        <div className="h-[2px] w-full bg-[var(--border)] relative overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-[var(--accent)] transition-all duration-1000 ease-out"
            style={{ width: isVisible ? `${level}%` : '0%' }}
          />
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  const [sectionRef, isVisible] = useScrollReveal(0.12);

  return (
    <section id="skills" ref={sectionRef} className="py-24 bg-[var(--bg-primary)]">
      <div className="container mx-auto px-6">
        <header className={`section-header reveal ${isVisible ? 'reveal-visible' : ''}`}>
          <span className="section-header-comment">// Skills</span>
          <h2 className="section-header-title">My Tech Stack</h2>
          <div className="h-[1px] w-32 bg-[var(--accent)] opacity-20 mt-4" />
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} isVisible={isVisible} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
