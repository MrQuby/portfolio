import { builds, labs, profile } from '../data/profile';
import type { Project } from '../data/profile';
import Icon from './Icon';
import Section from './Section';

const Tags = ({ tags }: { tags: string[] }) => (
  <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-slate-500">
    {tags.map((t) => (
      <li key={t}>#{t.toLowerCase().replace(/\s+/g, '-')}</li>
    ))}
  </ul>
);

const LabCard = ({ p }: { p: Project }) => (
  <article className="relative overflow-hidden rounded-xl border border-line bg-panel p-7 transition hover:border-accent/40">
    <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />
    <span className="inline-block rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-xs text-accent">
      {p.kind}
    </span>
    <h3 className="mt-4 text-xl font-semibold text-white">{p.title}</h3>
    <p className="mt-3 leading-relaxed text-slate-400">{p.description}</p>
    <div className="mt-5">
      <Tags tags={p.tags} />
    </div>
  </article>
);

const BuildCard = ({ p }: { p: Project }) => (
  <article className="group flex flex-col overflow-hidden rounded-xl border border-line bg-panel transition hover:-translate-y-1 hover:border-slate-600">
    <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-ink">
      {p.image && (
        <img
          src={p.image}
          alt={`${p.title} screenshot`}
          loading="lazy"
          className="h-full w-full object-cover object-top opacity-90 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
        />
      )}
    </div>
    <div className="flex flex-1 flex-col p-6">
      <h3 className="text-lg font-semibold text-white">{p.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{p.description}</p>
      <div className="mt-4">
        <Tags tags={p.tags} />
      </div>
      <div className="mt-5 flex gap-4 text-sm font-medium">
        {p.demoLink && (
          <a href={p.demoLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-accent hover:text-cyan-300">
            Live demo <Icon name="external" className="h-3.5 w-3.5" />
          </a>
        )}
        {p.codeLink && (
          <a href={p.codeLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white">
            <Icon name="github" className="h-4 w-4" /> Code
          </a>
        )}
      </div>
    </div>
  </article>
);

const Projects = () => (
  <Section
    id="projects"
    index="04"
    eyebrow="projects & labs"
    title="Hands-on work"
    intro="Home lab infrastructure, security training, and a few things I've built along the way."
    className="bg-panel/40"
  >
    <div className="grid gap-5 md:grid-cols-2">
      {labs.map((p) => (
        <LabCard key={p.title} p={p} />
      ))}
    </div>

    <h3 className="mb-6 mt-16 font-mono text-sm text-slate-500">// builds</h3>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {builds.map((p) => (
        <BuildCard key={p.title} p={p} />
      ))}
    </div>

    <div className="mt-12 text-center">
      <a
        href={profile.socials.github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white"
      >
        More on GitHub <Icon name="arrow" className="h-4 w-4" />
      </a>
    </div>
  </Section>
);

export default Projects;
