import { FormEvent, useState } from 'react';
import { CheckCircle2, ExternalLink, Mail, Send } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolioData';
import { ContactFormPayload, validateContactForm } from '../utils/portfolioLogic';
import { SectionHeader } from './SectionHeader';

const INITIAL_FORM: ContactFormPayload = {
  name: '',
  email: '',
  topic: 'Security Research Collaboration',
  message: '',
};

export function ConnectionSection() {
  const [form, setForm] = useState<ContactFormPayload>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormPayload, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateContactForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <section
      id="connection"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <SectionHeader
        identifier="[05] // CONNECTION"
        title="Initiate Direct Communication"
        description="Open for authorized security assessments, red-team collaboration, and vulnerability research discussions."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Direct Channels */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#DC0000]/25 bg-[#FAF6F6]/92 p-6 sm:p-8 dark:bg-[#100307]/88">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#DC0000] dark:text-[#FF3B3B]">
              DIRECT CHANNELS
            </p>
            <h3 className="mt-3 font-display text-2xl font-bold text-[#140508] dark:text-[#F5F5F5]">
              MD Labib Khan
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#523B40] dark:text-[#A1A1AA]">
              Ethical Hacker · Offensive Security Practitioner · Aspiring Red Teamer · Security Researcher.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="flex items-center justify-between rounded-xl border border-[#DC0000]/25 p-4 transition-colors hover:border-[#FF3B3B] hover:bg-[#DC0000]/5 focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
              >
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#DC0000] dark:text-[#FF3B3B]" />
                  <div>
                    <div className="font-mono text-xs font-semibold text-[#140508] dark:text-[#F5F5F5]">
                      Email
                    </div>
                    <div className="font-mono text-xs text-[#523B40] dark:text-[#A1A1AA]">
                      {SOCIAL_LINKS.email}
                    </div>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#523B40] dark:text-[#A1A1AA]" />
              </a>

              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#DC0000]/25 p-4 transition-colors hover:border-[#FF3B3B] hover:bg-[#DC0000]/5 focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
              >
                <div>
                  <div className="font-mono text-xs font-semibold text-[#140508] dark:text-[#F5F5F5]">
                    GitHub
                  </div>
                  <div className="font-mono text-xs text-[#523B40] dark:text-[#A1A1AA]">
                    github.com/mrdeluxe-cb
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#523B40] dark:text-[#A1A1AA]" />
              </a>

              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#DC0000]/25 p-4 transition-colors hover:border-[#FF3B3B] hover:bg-[#DC0000]/5 focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
              >
                <div>
                  <div className="font-mono text-xs font-semibold text-[#140508] dark:text-[#F5F5F5]">
                    LinkedIn
                  </div>
                  <div className="font-mono text-xs text-[#523B40] dark:text-[#A1A1AA]">
                    linkedin.com/in/md-labib-khan-811b32346
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#523B40] dark:text-[#A1A1AA]" />
              </a>

              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#DC0000]/25 p-4 transition-colors hover:border-[#FF3B3B] hover:bg-[#DC0000]/5 focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
              >
                <div>
                  <div className="font-mono text-xs font-semibold text-[#140508] dark:text-[#F5F5F5]">
                    Facebook
                  </div>
                  <div className="font-mono text-xs text-[#523B40] dark:text-[#A1A1AA]">
                    MD Labib Khan · Facebook
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#523B40] dark:text-[#A1A1AA]" />
              </a>
            </div>
          </div>

          <p className="mt-8 border-t border-[#DC0000]/20 pt-4 font-mono text-[11px] text-[#523B40] dark:text-[#A1A1AA]">
            Authorized security inquiries and responsible disclosures only.
          </p>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 rounded-2xl border border-[#DC0000]/30 bg-[#FAF6F6]/95 p-6 sm:p-8 dark:bg-[#100307]/92">
          {submitted ? (
            <div
              role="status"
              data-testid="contact-success-banner"
              className="flex flex-col items-start gap-4 rounded-xl border border-[#DC0000]/40 bg-[#DC0000]/10 p-6"
            >
              <CheckCircle2 className="h-7 w-7 text-[#DC0000] dark:text-[#FF3B3B]" />
              <div>
                <h3 className="font-display text-xl font-bold text-[#140508] dark:text-[#F5F5F5]">
                  Message Queued for MD Labib Khan
                </h3>
                <p className="mt-2 text-sm text-[#3A2226] dark:text-[#A1A1AA]">
                  Your inquiry has been validated and prepared. You can also reach out directly at{' '}
                  <span className="font-mono text-[#DC0000] dark:text-[#FF3B3B]">
                    {SOCIAL_LINKS.email}
                  </span>
                  .
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="inline-flex h-10 items-center rounded-xl border border-[#DC0000]/40 px-4 font-mono text-xs font-semibold text-[#140508] dark:text-[#F5F5F5]"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-medium text-[#140508] dark:text-[#F5F5F5]"
                  >
                    Name or Handle
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Mercer"
                    className="mt-2 h-11 w-full rounded-xl border border-[#DC0000]/30 bg-white px-3.5 text-sm text-[#140508] focus:border-[#FF3B3B] focus:outline-none dark:bg-[#080204] dark:text-[#F5F5F5]"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 font-mono text-xs text-[#DC0000] dark:text-[#FF3B3B]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-medium text-[#140508] dark:text-[#F5F5F5]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="alex@organization.org"
                    className="mt-2 h-11 w-full rounded-xl border border-[#DC0000]/30 bg-white px-3.5 text-sm text-[#140508] focus:border-[#FF3B3B] focus:outline-none dark:bg-[#080204] dark:text-[#F5F5F5]"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 font-mono text-xs text-[#DC0000] dark:text-[#FF3B3B]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block font-mono text-xs font-medium text-[#140508] dark:text-[#F5F5F5]"
                >
                  Engagement Scope
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="mt-2 h-11 w-full rounded-xl border border-[#DC0000]/30 bg-white px-3.5 text-sm text-[#140508] focus:border-[#FF3B3B] focus:outline-none dark:bg-[#080204] dark:text-[#F5F5F5]"
                >
                  <option value="Security Research Collaboration">Security Research Collaboration</option>
                  <option value="Authorized Penetration Testing">Authorized Penetration Testing</option>
                  <option value="Red Team Role / Opportunity">Red Team Role / Opportunity</option>
                  <option value="Responsible Vulnerability Disclosure">Responsible Vulnerability Disclosure</option>
                </select>
                {errors.topic && (
                  <p role="alert" className="mt-1.5 font-mono text-xs text-[#DC0000] dark:text-[#FF3B3B]">
                    {errors.topic}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-medium text-[#140508] dark:text-[#F5F5F5]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share authorized scope details, research topic, or collaboration opportunity..."
                  className="mt-2 w-full rounded-xl border border-[#DC0000]/30 bg-white p-3.5 text-sm text-[#140508] focus:border-[#FF3B3B] focus:outline-none dark:bg-[#080204] dark:text-[#F5F5F5]"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 font-mono text-xs text-[#DC0000] dark:text-[#FF3B3B]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex h-12 items-center gap-2.5 rounded-xl border border-[#FF3B3B]/70 bg-[#DC0000] px-6 font-mono text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase shadow-[0_0_24px_rgba(220,0,0,0.4)] transition-colors hover:bg-[#FF2020] focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
              >
                <Send className="h-4 w-4" />
                <span>Send Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
