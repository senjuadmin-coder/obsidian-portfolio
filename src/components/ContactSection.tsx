import { useState, FormEvent, useRef } from 'react';
import { Check, Copy, ExternalLink, Terminal } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { useCursor } from '../context/CursorContext';

interface FormErrors {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}

export function ContactSection() {
  const { setCursor, resetCursor } = useCursor();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [preparedDraft, setPreparedDraft] = useState<string | null>(null);

  // Refs to track pending feedback timers so they can be cleared on repeated clicks
  const copyEmailTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyDraftTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copyText = async (text: string, onSuccess: () => void) => {
    try {
      await navigator.clipboard.writeText(text);
      onSuccess();
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        onSuccess();
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleCopyEmail = () => {
    copyText(PORTFOLIO_CONFIG.contact.email, () => {
      setCopiedEmail(true);
      // Clear any in-flight timer before setting a new one
      if (copyEmailTimerRef.current) clearTimeout(copyEmailTimerRef.current);
      copyEmailTimerRef.current = setTimeout(() => {
        setCopiedEmail(false);
        copyEmailTimerRef.current = null;
      }, 2200);
    });
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      next.email = 'Enter a valid reply email address.';
    }
    if (!topic.trim()) {
      next.topic = 'Specify a subject or project scope.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Include a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setPreparedDraft(null);
      return;
    }

    const formatted = [
      `TO: ${PORTFOLIO_CONFIG.contact.email}`,
      `FROM: ${name.trim()} <${email.trim()}>`,
      `SUBJECT: ${topic.trim()}`,
      `---`,
      message.trim(),
    ].join('\n');

    setPreparedDraft(formatted);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic('');
    setMessage('');
    setErrors({});
    setPreparedDraft(null);
  };

  const mailtoHref = `mailto:${encodeURIComponent(
    PORTFOLIO_CONFIG.contact.email
  )}?subject=${encodeURIComponent(topic.trim() || 'Portfolio Inquiry')}&body=${encodeURIComponent(
    `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-[#232730] bg-[#0B0C0E]"
    >
      <div className="kinetic-grid-container py-16 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Channels & Context */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#8E929E]">
                04 / Contact Terminal
              </p>
              <h2
                id="contact-heading"
                className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#F5F5F7] md:text-5xl [text-wrap:balance]"
              >
                Start a Conversation
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-7 text-[#E1E2E8]">
                {PORTFOLIO_CONFIG.contact.availabilityNote}
              </p>
            </div>

            {/* Direct Copy Address Card */}
            <div className="mt-8 border border-[#232730] bg-[#111318] p-5">
              <p className="font-mono-tech text-[10px] tracking-[0.08em] uppercase text-[#8E929E]">
                Direct Address
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono-tech text-sm text-[#F5F5F7] break-all">
                  {PORTFOLIO_CONFIG.contact.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  onMouseEnter={() => setCursor('copy', 'COPY')}
                  onMouseLeave={resetCursor}
                  aria-label={copiedEmail ? 'Email address copied' : 'Copy email address'}
                  className="btn-kinetic-ghost inline-flex items-center gap-1.5 px-3 py-1.5 whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#D4FF32]" aria-hidden="true" />
                      <span className="text-[#D4FF32]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Terminal-Styled Form */}
          <div className="border border-[#232730] bg-[#111318] lg:col-span-7">
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between border-b border-[#232730] px-5 py-3 font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#8E929E]">
              <span className="inline-flex items-center gap-2 text-[#E1E2E8]">
                <Terminal className="h-3.5 w-3.5 text-[#D4FF32]" aria-hidden="true" />
                <span>Inquiry Composer</span>
              </span>
              <span>Client-Side Draft</span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="p-6 md:p-8 space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Name Field */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#8E929E]"
                  >
                    01 · Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="mt-2 w-full border-0 border-b border-[#232730] bg-[#0B0C0E] px-3.5 py-3 font-mono-tech text-sm text-[#F5F5F7] placeholder:text-[#8E929E]/60 transition-colors focus:border-[#D4FF32] focus:outline-none focus:shadow-[0_4px_16px_-6px_rgba(212,255,50,0.35)]"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 font-mono-tech text-[11px] text-[#FFB4AB]">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#8E929E]"
                  >
                    02 · Reply Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="mt-2 w-full border-0 border-b border-[#232730] bg-[#0B0C0E] px-3.5 py-3 font-mono-tech text-sm text-[#F5F5F7] placeholder:text-[#8E929E]/60 transition-colors focus:border-[#D4FF32] focus:outline-none focus:shadow-[0_4px_16px_-6px_rgba(212,255,50,0.35)]"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 font-mono-tech text-[11px] text-[#FFB4AB]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Topic Field */}
              <div>
                <label
                  htmlFor="contact-topic"
                  className="block font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#8E929E]"
                >
                  03 · Subject / Scope
                </label>
                <input
                  id="contact-topic"
                  name="topic"
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Project collaboration, systems inquiry, or creative build"
                  aria-invalid={Boolean(errors.topic)}
                  aria-describedby={errors.topic ? 'contact-topic-error' : undefined}
                  className="mt-2 w-full border-0 border-b border-[#232730] bg-[#0B0C0E] px-3.5 py-3 font-mono-tech text-sm text-[#F5F5F7] placeholder:text-[#8E929E]/60 transition-colors focus:border-[#D4FF32] focus:outline-none focus:shadow-[0_4px_16px_-6px_rgba(212,255,50,0.35)]"
                />
                {errors.topic && (
                  <p id="contact-topic-error" className="mt-1.5 font-mono-tech text-[11px] text-[#FFB4AB]">
                    {errors.topic}
                  </p>
                )}
              </div>

              {/* Message Field */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#8E929E]"
                >
                  04 · Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share context, goals, or technical details..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="mt-2 w-full resize-y border-0 border-b border-[#232730] bg-[#0B0C0E] px-3.5 py-3 font-mono-tech text-sm text-[#F5F5F7] placeholder:text-[#8E929E]/60 transition-colors focus:border-[#D4FF32] focus:outline-none focus:shadow-[0_4px_16px_-6px_rgba(212,255,50,0.35)]"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 font-mono-tech text-[11px] text-[#FFB4AB]">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Form Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    onMouseEnter={() => setCursor('exec', 'DRAFT')}
                    onMouseLeave={resetCursor}
                    className="btn-kinetic-primary px-6 py-3 whitespace-nowrap shrink-0"
                  >
                    Prepare Message Draft
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn-kinetic-ghost px-4 py-3 whitespace-nowrap shrink-0"
                  >
                    Clear
                  </button>
                </div>

                <span className="font-mono-tech text-[11px] text-[#8E929E]">
                  Composes a local draft — no data is sent
                </span>
              </div>

              {/* Local Draft Output */}
              {preparedDraft && (
                <div
                  role="status"
                  aria-live="polite"
                  className="border border-[#D4FF32] bg-[#0B0C0E] p-5 laser-glow-subtle"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#232730] pb-3">
                    <span className="font-mono-tech text-xs font-medium text-[#D4FF32]">
                      Draft Ready — Copy or open your email client to send
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase text-[#8E929E]">
                      Not sent automatically
                    </span>
                  </div>

                  <pre className="mt-3 overflow-x-auto whitespace-pre-wrap font-mono-tech text-xs leading-6 text-[#E1E2E8]">
                    {preparedDraft}
                  </pre>

                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#232730] pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        copyText(preparedDraft, () => {
                          setCopiedDraft(true);
                          if (copyDraftTimerRef.current) clearTimeout(copyDraftTimerRef.current);
                          copyDraftTimerRef.current = setTimeout(() => {
                            setCopiedDraft(false);
                            copyDraftTimerRef.current = null;
                          }, 2200);
                        })
                      }
                      onMouseEnter={() => setCursor('copy', 'COPY')}
                      onMouseLeave={resetCursor}
                      aria-label={copiedDraft ? 'Draft copied to clipboard' : 'Copy formatted draft to clipboard'}
                      className="btn-kinetic-primary inline-flex items-center gap-2 px-4 py-2"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Draft Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Formatted Draft</span>
                        </>
                      )}
                    </button>

                    <a
                      href={mailtoHref}
                      onMouseEnter={() => setCursor('link', 'MAIL')}
                      onMouseLeave={resetCursor}
                      className="btn-kinetic-ghost inline-flex items-center gap-2 px-4 py-2"
                    >
                      <span>Open in Email Client</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
