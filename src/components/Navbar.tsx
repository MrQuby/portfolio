import { useEffect, useState } from 'react';
import Logo from './Logo';
import { profile } from '../data/profile';
import Icon from './Icon';

const links = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Highlight the section that occupies the middle of the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ['home', ...links.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'border-b border-line bg-ink/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Logo className="h-8 w-8" />
          <span className="font-semibold tracking-tight text-white">{profile.shortName}</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`rounded-md px-3 py-2 font-mono text-[13px] transition-colors ${
                active === l.id ? 'text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span className={active === l.id ? 'text-accent' : 'text-slate-600'}>./</span>
              {l.label.toLowerCase()}
            </a>
          ))}
          <a
            href={profile.cvUrl}
            download
            className="ml-3 inline-flex items-center gap-2 rounded-lg border border-accent/40 px-4 py-2 text-sm font-medium text-accent transition hover:bg-accent/10"
          >
            <Icon name="download" className="h-4 w-4" />
            Resume
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-md p-2 text-slate-300 hover:text-white lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {open ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-line px-5 pb-5 pt-2 lg:hidden">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className={`block rounded-md px-3 py-2.5 ${active === l.id ? 'bg-white/5 text-white' : 'text-slate-400'}`}
            >
              {l.label}
            </a>
          ))}
          <a
            href={profile.cvUrl}
            download
            className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 font-medium text-ink"
          >
            <Icon name="download" className="h-4 w-4" />
            Download Resume
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
