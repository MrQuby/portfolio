import { useEffect, useState } from 'react';
import Logo from './Logo';
import { profile } from '../data/profile';
import Icon from './Icon';

const cebuTime = () =>
  new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Manila', hour: '2-digit', minute: '2-digit' });

const Status = () => {
  const [time, setTime] = useState(cebuTime);
  useEffect(() => {
    const t = window.setInterval(() => setTime(cebuTime()), 30_000);
    return () => window.clearInterval(t);
  }, []);
  return (
    <p className="flex items-center gap-2 font-mono text-xs text-slate-500">
      <span className="status-dot h-1.5 w-1.5 rounded-full bg-ok" />
      all systems operational · Cebu {time} PHT
    </p>
  );
};

const Footer = () => (
  <footer className="border-t border-line">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8">
      <div className="flex items-center gap-3">
        <Logo className="h-7 w-7" />
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
      <Status />
      <div className="flex items-center gap-5 text-slate-500">
        <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-white">
          <Icon name="github" />
        </a>
        <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white">
          <Icon name="linkedin" />
        </a>
        <a href={profile.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-white">
          <Icon name="facebook" />
        </a>
        <a href="#home" className="ml-2 font-mono text-xs hover:text-accent">
          back to top ↑
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
