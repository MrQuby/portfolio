import { education, profile, stats } from '../data/profile';
import Icon from './Icon';
import Section from './Section';

const About = () => (
  <Section id="about" index="01" eyebrow="about" title="From the repair bench to the SOC">
    <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-5 text-lg leading-relaxed text-slate-400">
        <p>{profile.summary}</p>
        <p>
          Years of fixing machines and networks taught me to work methodically: reproduce the problem, read the
          evidence, isolate the cause, and document it so it doesn't come back. Those are the same habits a
          security analyst relies on when an alert fires.
        </p>
        <p className="text-slate-300">{profile.goal}</p>
      </div>

      <div className="space-y-4">
        <div className="rounded-xl border border-line bg-panel p-6">
          <div className="flex items-start gap-4">
            <div className="rounded-lg bg-brand/15 p-2.5 text-brand">
              <Icon name="cap" className="h-6 w-6" />
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-slate-500">Education · {education.date}</p>
              <p className="mt-1 font-semibold text-white">{education.degree}</p>
              <p className="text-sm text-slate-400">{education.school}</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-line bg-panel p-6">
          <div className="flex items-start gap-4">
            <div className="rounded-lg bg-ok/15 p-2.5 text-ok">
              <Icon name="pin" className="h-6 w-6" />
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-slate-500">Based in</p>
              <p className="mt-1 font-semibold text-white">{profile.location}</p>
              <p className="text-sm text-slate-400">Philippine Standard Time (UTC+8)</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="bg-panel px-6 py-7">
          <dt className="text-sm text-slate-400">{s.label}</dt>
          <dd className="mt-1 text-3xl font-bold tracking-tight text-white md:text-4xl">{s.value}</dd>
        </div>
      ))}
    </dl>
  </Section>
);

export default About;
