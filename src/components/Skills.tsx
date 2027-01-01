import { skills } from '../data/profile';
import Icon from './Icon';
import Section from './Section';

const Skills = () => (
  <Section
    id="skills"
    index="03"
    eyebrow="skills"
    title="Technical toolkit"
    intro="Security fundamentals on top of a solid base in systems, networking, and hardware."
  >
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {skills.map((group) => (
        <div
          key={group.title}
          className="hud group rounded-xl border border-line bg-panel p-6 transition hover:-translate-y-1 hover:border-accent/40"
        >
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-lg bg-accent/10 p-2.5 text-accent transition group-hover:bg-accent/20">
              <Icon name={group.icon} className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-white">{group.title}</h3>
          </div>
          <ul className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li
                key={item}
                className="rounded-md border border-line bg-ink/60 px-2.5 py-1 font-mono text-[12.5px] text-slate-300"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
);

export default Skills;
