import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { profile } from '../data/profile';
import Icon from './Icon';
import Section from './Section';

const field =
  'w-full rounded-lg border border-line bg-ink px-4 py-3 text-white placeholder:text-slate-600 transition focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [opened, setOpened] = useState(false);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // No backend: compose the message in the visitor's email client.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const body = `${form.message}\n\n— ${form.name} (${form.email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  const channels = [
    { icon: 'mail' as const, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: 'linkedin' as const, label: 'LinkedIn', value: 'alvin-lagoras', href: profile.socials.linkedin },
    { icon: 'github' as const, label: 'GitHub', value: 'MrQuby', href: profile.socials.github },
    { icon: 'facebook' as const, label: 'Facebook', value: 'Alvin Lagoras', href: profile.socials.facebook },
  ];

  return (
    <Section
      id="contact"
      index="06"
      eyebrow="contact"
      title="Let's talk"
      intro="Hiring for a SOC or IT support role, or need a hand with a network? I'd like to hear from you."
      className="bg-panel/40"
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-3">
          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-xl border border-line bg-panel p-5 transition hover:border-accent/40"
            >
              <div className="rounded-lg bg-white/5 p-2.5 text-slate-300 transition group-hover:text-accent">
                <Icon name={c.icon} className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm text-slate-500">{c.label}</p>
                <p className="truncate font-medium text-white">{c.value}</p>
              </div>
              <Icon name="arrow" className="ml-auto h-4 w-4 shrink-0 text-slate-600 transition group-hover:translate-x-1 group-hover:text-accent" />
            </a>
          ))}
        </div>

        <form onSubmit={onSubmit} className="rounded-xl border border-line bg-panel p-6 md:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm text-slate-400">Name</span>
              <input name="name" value={form.name} onChange={onChange} required placeholder="Jane Doe" className={field} />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-slate-400">Email</span>
              <input type="email" name="email" value={form.email} onChange={onChange} required placeholder="jane@company.com" className={field} />
            </label>
          </div>
          <label className="mt-5 block">
            <span className="mb-2 block text-sm text-slate-400">Subject</span>
            <input name="subject" value={form.subject} onChange={onChange} required placeholder="SOC Analyst opening" className={field} />
          </label>
          <label className="mt-5 block">
            <span className="mb-2 block text-sm text-slate-400">Message</span>
            <textarea name="message" value={form.message} onChange={onChange} required rows={5} placeholder="Tell me a bit about the role or project…" className={`${field} resize-none`} />
          </label>
          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-ink transition hover:bg-cyan-300"
          >
            Send message
            <Icon name="arrow" className="h-4 w-4" />
          </button>
          {opened && (
            <p className="mt-4 text-center text-sm text-slate-400" role="status">
              Your email app should have opened with the message ready. If not, write to{' '}
              <a href={`mailto:${profile.email}`} className="text-accent hover:underline">{profile.email}</a>.
            </p>
          )}
        </form>
      </div>
    </Section>
  );
};

export default Contact;
