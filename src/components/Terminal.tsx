import { useEffect, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { certifications, education, experience, profile, skills } from '../data/profile';

type Line = { cmd?: string; out: ReactNode };

const link = (href: string, text: string) => (
  <a href={href} className="text-accent underline-offset-2 hover:underline" target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
    {text}
  </a>
);

const commands: Record<string, { help: string; run: () => ReactNode }> = {
  help: {
    help: 'list commands',
    run: () => (
      <div className="grid grid-cols-[auto_1fr] gap-x-4">
        {Object.entries(commands).map(([name, c]) => (
          <div key={name} className="contents">
            <span className="text-white">{name}</span>
            <span>{c.help}</span>
          </div>
        ))}
      </div>
    ),
  },
  whoami: {
    help: 'who I am',
    run: () => `${profile.name.toLowerCase()} · ${education.degree.replace('Bachelor of Science in', 'BS')}, ${education.school}`,
  },
  focus: { help: 'what I work on', run: () => 'security monitoring · networking · IT support' },
  experience: {
    help: 'work history',
    run: () => experience.map((j) => <div key={j.company}>{`${j.period.padEnd(20)} ${j.role} @ ${j.company}`}</div>),
  },
  skills: {
    help: 'technical skills',
    run: () => skills.map((g) => <div key={g.title}><span className="text-white">{g.title}:</span> {g.items.join(', ')}</div>),
  },
  certs: {
    help: 'certifications',
    run: () => certifications.map((c) => <div key={c.name}>✓ {c.name}</div>),
  },
  contact: {
    help: 'how to reach me',
    run: () => (
      <>
        <div>email    {link(`mailto:${profile.email}`, profile.email)}</div>
        <div>linkedin {link(profile.socials.linkedin, 'alvin-lagoras')}</div>
        <div>github   {link(profile.socials.github, 'MrQuby')}</div>
      </>
    ),
  },
  cv: { help: 'download my CV', run: () => <>→ {link(profile.cvUrl, 'Alvin-Lagoras-CV.pdf')}</> },
  clear: { help: 'clear the screen', run: () => null },
};

const intro: Line[] = [
  { cmd: 'whoami', out: commands.whoami.run() },
  { cmd: 'focus', out: commands.focus.run() },
];

const Terminal = () => {
  const [lines, setLines] = useState<Line[]>([]);
  const [input, setInput] = useState('');
  const [booted, setBooted] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Play the intro once, line by line
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setLines(intro);
      setBooted(true);
      return;
    }
    const timers = intro.map((line, i) => window.setTimeout(() => setLines((l) => [...l, line]), 500 + i * 700));
    timers.push(window.setTimeout(() => setBooted(true), 500 + intro.length * 700));
    return () => timers.forEach(clearTimeout);
  }, []);

  // Keep the newest output in view (scrolls the terminal only, not the page)
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const run = (e: FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    setInput('');
    if (!cmd) return;
    if (cmd === 'clear') return setLines([]);
    const c = commands[cmd];
    setLines((l) => [...l, { cmd, out: c ? c.run() : <span className="text-red-400">command not found: {cmd} — try “help”</span> }]);
  };

  return (
    <div
      className="rounded-xl border border-line bg-ink/95 font-mono text-[12.5px] shadow-2xl shadow-black/60 backdrop-blur"
      onClick={() => inputRef.current?.focus({ preventScroll: true })}
    >
      <div className="flex items-center gap-1.5 border-b border-line px-3.5 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
        <span className="ml-2 text-slate-500">alvin@soc: ~</span>
        <span className="ml-auto text-[11px] text-slate-600">type “help”</span>
      </div>
      <div ref={bodyRef} className="h-44 space-y-2 overflow-y-auto p-4 text-slate-400">
        {lines.map((l, i) => (
          <div key={i}>
            {l.cmd && (
              <p>
                <span className="text-ok">$</span> <span className="text-white">{l.cmd}</span>
              </p>
            )}
            <div className="whitespace-pre-wrap">{l.out}</div>
          </div>
        ))}
        {booted && (
          <form onSubmit={run} className="flex items-center gap-2">
            <span className="text-ok">$</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Terminal command"
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              className="flex-1 bg-transparent text-white caret-accent outline-none"
            />
          </form>
        )}
      </div>
    </div>
  );
};

export default Terminal;
