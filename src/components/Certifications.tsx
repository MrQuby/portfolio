import { awards, certifications } from '../data/profile';
import Icon from './Icon';
import Section from './Section';

const Certifications = () => (
  <Section
    id="certifications"
    index="05"
    eyebrow="certifications"
    title="Certifications & awards"
    intro="Formal training across cybersecurity, IT support, networking, and electronics."
  >
    <ul className="grid gap-4 sm:grid-cols-2">
      {certifications.map((c) => (
        <li
          key={c.name}
          className={`flex items-start gap-4 rounded-xl border p-5 transition hover:border-slate-600 ${
            c.highlight ? 'border-accent/30 bg-accent/[0.04]' : 'border-line bg-panel'
          }`}
        >
          <div className={`mt-0.5 shrink-0 ${c.highlight ? 'text-accent' : 'text-slate-500'}`}>
            <Icon name="badge" className="h-5 w-5" />
          </div>
          <div>
            <p className="font-medium text-white">{c.name}</p>
            <p className="mt-0.5 text-sm text-slate-500">{c.issuer}</p>
            {c.verifyUrl && (
              <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm text-accent hover:text-cyan-300">
                Verify <Icon name="external" className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>

    <div className="mt-8 flex flex-col gap-4 rounded-xl border border-yellow-400/25 bg-yellow-400/[0.04] p-6 sm:flex-row sm:items-center">
      <div className="text-yellow-300">
        <Icon name="award" className="h-7 w-7" />
      </div>
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-yellow-300/80">Award</p>
        {awards.map((a) => (
          <p key={a} className="font-semibold text-white">
            {a}
          </p>
        ))}
      </div>
    </div>
  </Section>
);

export default Certifications;
