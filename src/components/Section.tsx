import type { ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';

type Props = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
};

const Section = ({ id, index, eyebrow, title, intro, children, className = '' }: Props) => {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id={id} className={`relative py-24 md:py-32 ${className}`}>
      <div ref={ref} className="reveal mx-auto max-w-6xl px-5 sm:px-8">
        <header className="mb-14 max-w-2xl">
          <p className="sr-only">{eyebrow}</p>
          <p className="mb-3 font-mono text-sm text-slate-500" aria-hidden="true">
            <span className="text-slate-600">[{index}]</span> <span className="text-ok">alvin@soc</span>:
            <span className="text-accent">~/{id}</span>$ <span className="text-slate-300">cat README.md</span>
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">{title}</h2>
          {intro && <p className="mt-4 text-lg leading-relaxed text-slate-400">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
};

export default Section;
