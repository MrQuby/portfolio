import { useEffect, useState } from 'react';
import photo from '../assets/alvin.jpg';
import { profile } from '../data/profile';
import Icon from './Icon';

/** Cycles through the role titles with a typing effect. */
function useTypewriter(words: string[]) {
  const [text, setText] = useState('');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(words[0]);
      return;
    }
    let word = 0;
    let char = 0;
    let deleting = false;
    let timer: number;

    const tick = () => {
      const current = words[word];
      char += deleting ? -1 : 1;
      setText(current.slice(0, char));

      let delay = deleting ? 45 : 85;
      if (!deleting && char === current.length) {
        deleting = true;
        delay = 1800;
      } else if (deleting && char === 0) {
        deleting = false;
        word = (word + 1) % words.length;
        delay = 400;
      }
      timer = window.setTimeout(tick, delay);
    };

    timer = window.setTimeout(tick, 600);
    return () => window.clearTimeout(timer);
  }, [words]);

  return text;
}

const terminalLines = [
  { cmd: 'whoami', out: 'alvin.lagoras — BSIT, St. Cecilia\'s College Cebu' },
  { cmd: 'cat focus.txt', out: 'security monitoring · networking · IT support' },
  { cmd: 'uptime', out: '4+ years hands-on with hardware & networks' },
];

const Hero = () => {
  const role = useTypewriter(profile.roles);

  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-brand/20 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-ok/30 bg-ok/10 px-3.5 py-1.5 text-sm text-ok">
            <span className="status-dot h-2 w-2 rounded-full bg-ok" />
            Open to SOC Analyst L1 roles
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
            Hi, I'm {profile.shortName.split(' ')[0]}.
          </h1>
          <p className="mt-4 h-9 font-mono text-xl text-accent sm:text-2xl" aria-label={profile.headline}>
            <span className="text-slate-500">&gt; </span>
            {role}
            <span className="caret ml-0.5 inline-block h-6 w-2.5 translate-y-1 bg-accent" />
          </p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
            An IT technician with 4+ years of hands-on work in hardware, networks, and technical support, now
            moving into security operations, where that troubleshooting discipline matters most.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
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
          </div>

          <div className="mt-10 flex items-center gap-5 text-slate-500">
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition hover:text-white">
              <Icon name="github" />
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition hover:text-white">
              <Icon name="linkedin" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="transition hover:text-white">
              <Icon name="mail" />
            </a>
            <span className="h-px w-10 bg-line" />
            <span className="flex items-center gap-1.5 text-sm">
              <Icon name="pin" className="h-4 w-4" />
              Cebu, Philippines
            </span>
          </div>
        </div>

        {/* Photo + terminal card */}
        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-brand/40 via-accent/20 to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-line bg-panel">
            <img src={photo} alt={profile.name} className="aspect-[4/4] w-full object-cover object-top" />
          </div>

          <div className="relative -mt-16 ml-auto mr-[-0.5rem] w-[92%] rounded-xl border border-line bg-ink/95 font-mono text-[12.5px] shadow-2xl shadow-black/60 backdrop-blur sm:mr-[-1.5rem]">
            <div className="flex items-center gap-1.5 border-b border-line px-3.5 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
              <span className="ml-2 text-slate-500">alvin@soc: ~</span>
            </div>
            <div className="space-y-2 p-4">
              {terminalLines.map((l) => (
                <div key={l.cmd}>
                  <p>
                    <span className="text-ok">$</span> <span className="text-white">{l.cmd}</span>
                  </p>
                  <p className="text-slate-400">{l.out}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
