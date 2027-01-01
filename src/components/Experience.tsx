import { experience } from '../data/profile';
import Section from './Section';

const Experience = () => (
  <Section
    id="experience"
    index="02"
    eyebrow="experience"
    title="Where I've worked"
    intro="Front-line IT work: supporting users, keeping networks up, and bringing hardware back to life."
    className="bg-panel/40"
  >
    <ol className="relative space-y-6 border-l border-line pl-8 md:pl-10">
      {experience.map((job, i) => (
        <li key={`${job.company}-${job.role}`} className="relative">
          <span
            className={`absolute -left-[37px] top-6 h-3 w-3 rounded-full ring-4 ring-ink md:-left-[45px] ${
              i === 0 ? 'bg-accent' : 'bg-slate-600'
            }`}
          />
          <article className="hud rounded-xl border border-line bg-panel p-6 transition hover:border-slate-600 md:p-7">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg font-semibold text-white">
                {job.role} <span className="text-slate-500">·</span>{' '}
                <span className="text-accent">{job.company}</span>
              </h3>
              <p className="shrink-0 font-mono text-sm text-slate-500">{job.period}</p>
            </div>
            <p className="mt-0.5 text-sm text-slate-500">{job.location}</p>
            <ul className="mt-4 space-y-2">
              {job.points.map((p) => (
                <li key={p} className="flex gap-3 text-slate-400">
                  <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-slate-500" />
                  {p}
                </li>
              ))}
            </ul>
          </article>
        </li>
      ))}
    </ol>
  </Section>
);

export default Experience;
