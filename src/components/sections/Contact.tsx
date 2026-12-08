import { useState, type FormEvent } from 'react';
import { CheckCircle2, Github, Linkedin, Mail, Send } from 'lucide-react';
import { isPlaceholderValue, siteConfig } from '../../data/site';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

interface ContactProps {
  onPlaceholderLink: (message: string) => void;
}

export function Contact({ onPlaceholderLink }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [preparedDraft, setPreparedDraft] = useState<{
    name: string;
    email: string;
    message: string;
  } | null>(null);

  const handleSocialAction = (label: string, value: string, isEmail = false) => {
    if (isPlaceholderValue(value)) {
      onPlaceholderLink(
        `${label} is currently set to "${value}". Update it in src/data/site.ts to enable direct linking.`,
      );
      return;
    }
    if (isEmail) {
      window.location.href = `mailto:${value}`;
      return;
    }
    window.open(value, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setPreparedDraft({
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage,
    });

    if (!isPlaceholderValue(siteConfig.email)) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
      const body = encodeURIComponent(
        `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`,
      );
      window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left CTA Column */}
          <div className="lg:col-span-5">
            <SectionHeading
              number="06"
              label="Contact"
              title="Let's Build Something Great"
              description="Have an idea, project, or opportunity? Let's talk."
            />

            <Reveal delay={0.08} className="mt-8 space-y-6">
              <div className="flex flex-wrap gap-3">
                <Button
                  variant="primary"
                  onClick={() => handleSocialAction('Email', siteConfig.email, true)}
                >
                  <Mail className="h-4 w-4" />
                  <span>Email Me</span>
                </Button>

                <Button
                  variant="secondary"
                  onClick={() => handleSocialAction('LinkedIn', siteConfig.linkedin)}
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </Button>

                <Button
                  variant="secondary"
                  onClick={() => handleSocialAction('GitHub', siteConfig.github)}
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </Button>
              </div>

              <dl className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] text-sm">
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-[var(--text-muted)]">Email</dt>
                  <dd className="font-mono text-xs text-[var(--text-primary)]">
                    {siteConfig.email}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-[var(--text-muted)]">GitHub</dt>
                  <dd className="font-mono text-xs text-[var(--text-primary)]">
                    {siteConfig.github}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-[var(--text-muted)]">LinkedIn</dt>
                  <dd className="font-mono text-xs text-[var(--text-primary)]">
                    {siteConfig.linkedin}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* Right Form Column */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      required
                      className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share project details, timeline, or collaboration ideas..."
                    required
                    className="mt-2 w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>

                {error ? (
                  <p role="alert" className="text-xs font-medium text-rose-400">
                    {error}
                  </p>
                ) : null}

                {preparedDraft ? (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">
                        Message prepared locally for {preparedDraft.name}
                      </p>
                      <p className="mt-1">
                        {isPlaceholderValue(siteConfig.email)
                          ? 'No backend email endpoint is connected yet, and siteConfig.email is still a placeholder. Connect Formspree, Resend, or update src/data/site.ts to receive submissions directly.'
                          : 'Your email client has been opened with your formatted inquiry.'}
                      </p>
                    </div>
                  </div>
                ) : null}

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-[var(--text-muted)]">
                    Static form preview — ready to connect to an API endpoint or mail service.
                  </p>
                  <Button type="submit" variant="primary">
                    <Send className="h-4 w-4" />
                    <span>Prepare Message</span>
                  </Button>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
