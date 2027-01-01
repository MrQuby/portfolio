import photo from '../assets/alvin-cutout.webp';
import { credentials, profile } from '../data/profile';
import Icon from './Icon';
import Terminal from './Terminal';

const Hero = () => (
  <section id="home" className="relative overflow-hidden pt-28 pb-16 md:pt-32 md:pb-24">
    <div className="bg-grid pointer-events-none absolute inset-0" />
    <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-brand/20 blur-[120px]" />

    <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-ok/30 bg-ok/10 px-3.5 py-1.5 text-sm text-ok">
          <span className="status-dot h-2 w-2 rounded-full bg-ok" />
          Open to SOC Analyst L1 roles
        </div>

        <h1 data-text={profile.shortName} className="glitch text-5xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl">{profile.shortName}</h1>
        <p className="mt-4 font-mono text-base text-accent sm:text-lg">
          SOC Analyst L1 <span className="text-slate-600">·</span> IT Support <span className="text-slate-600">·</span> Networking
        </p>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
          An IT technician with 4+ years of hands-on work in hardware, networks, and technical support, now moving into
          security operations, where that troubleshooting discipline matters most.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-ink shadow-lg shadow-accent/20 transition hover:-translate-y-0.5 hover:bg-cyan-300"
          >
            Get in touch
            <Icon name="arrow" className="h-4 w-4" />
          </a>
          <a
            href={profile.cvUrl}
            download
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-white/[0.03] px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:border-slate-500"
          >
            <Icon name="download" className="h-4 w-4" />
            Download CV
          </a>
          <div className="flex items-center gap-4 pl-2 text-slate-500">
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition hover:text-white">
              <Icon name="github" />
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition hover:text-white">
              <Icon name="linkedin" />
            </a>
          </div>
        </div>

        {/* Proof points */}
        <ul className="mt-10 grid max-w-xl grid-cols-2 gap-3">
          {credentials.map((c) => (
            <li key={c.label} className="hud rounded-lg border border-line bg-panel/70 px-3.5 py-3">
              <div className="flex items-center gap-1.5 text-sm font-semibold text-white">
                <Icon name="badge" className="h-4 w-4 shrink-0 text-accent" />
                {c.label}
              </div>
              <p className="mt-0.5 text-xs text-slate-500">{c.sub}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Portrait: cut-out that rises out of a glowing card */}
      <div className="relative mx-auto w-full max-w-[420px]">
        <div className="relative aspect-[5/6]">
          <div className="absolute inset-x-0 bottom-0 h-[80%] overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-brand/45 via-panel to-panel">
            <div className="bg-grid absolute inset-0" />
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-accent/25 blur-3xl" />
          </div>
          <img
            src={photo}
            alt={profile.name}
            width={760}
            height={769}
            fetchPriority="high"
            className="absolute bottom-0 left-1/2 w-[94%] -translate-x-1/2 drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)] [clip-path:inset(-50%_0_0_0_round_0_0_2rem_2rem)]"
          />
        </div>
        <div className="relative -mt-12 px-2 sm:-mx-6 sm:px-0 lg:-ml-14 lg:mr-0">
          <Terminal />
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
