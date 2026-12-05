import { useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { profileData } from '../data/profile';

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface SubmissionReceipt {
  referenceId: string;
  receivedAt: string;
  fullName: string;
  subject: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  const validateClient = (): boolean => {
    const errors: Partial<Record<keyof FormState, string>> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name (minimum 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      errors.subject = 'Please provide a concise subject.';
    }
    if (form.message.trim().length < 10) {
      errors.message = 'Please enter a message of at least 10 characters.';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage('');
    if (!validateClient()) return;

    setStatus('submitting');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setErrorMessage(data.error || 'Unable to submit inquiry. Please verify your entries.');
        setStatus('error');
        return;
      }

      setReceipt({
        referenceId: data.referenceId,
        receivedAt: data.receivedAt,
        fullName: data.summary.fullName,
        subject: data.summary.subject,
      });
      setForm({ fullName: '', email: '', subject: '', message: '' });
      setFieldErrors({});
      setStatus('success');
    } catch {
      setErrorMessage('Network error while contacting the server. Please try again.');
      setStatus('error');
    }
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
      {/* Left Institutional Coordinates */}
      <div className="lg:col-span-5 space-y-6">
        <div className="border border-[#263F35]/12 bg-white p-6 sm:p-8">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#263F35]">
            Institutional Coordinates
          </p>
          <h3 className="mt-2 font-serif text-2xl font-semibold text-[#14243A]">
            Academic &amp; Administrative Office
          </h3>

          <dl className="mt-6 space-y-5 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#68717C]">
                Primary Affiliation
              </dt>
              <dd className="mt-1 leading-relaxed text-[#25282D]">
                {profileData.contact.institutionalAddress}
              </dd>
            </div>

            <div className="border-t border-[#263F35]/10 pt-4">
              <dt className="text-xs uppercase tracking-wider text-[#68717C]">
                {profileData.contact.officialEmail.label}
              </dt>
              <dd className="mt-1 font-mono text-xs text-[#263F35]">
                <a
                  href={profileData.contact.officialEmail.href}
                  className="hover:underline"
                >
                  {profileData.contact.officialEmail.value}
                </a>
              </dd>
            </div>

            <div className="border-t border-[#263F35]/10 pt-4">
              <dt className="text-xs uppercase tracking-wider text-[#68717C]">
                {profileData.contact.officePhone.label}
              </dt>
              <dd className="mt-1 font-mono text-xs text-[#25282D]">
                <a href={profileData.contact.officePhone.href} className="hover:underline">
                  {profileData.contact.officePhone.value}
                </a>
              </dd>
            </div>

            <div className="border-t border-[#263F35]/10 pt-4">
              <dt className="text-xs uppercase tracking-wider text-[#68717C]">
                Academic &amp; Professional Profiles
              </dt>
              <dd className="mt-2 space-y-1.5 text-xs text-[#263F35]">
                <p>
                  <a
                    href={profileData.contact.linkedIn.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {profileData.contact.linkedIn.label} · {profileData.contact.linkedIn.value}
                  </a>
                </p>
                {profileData.contact.academicProfiles.map((prof) => (
                  <p key={prof.label}>
                    <a
                      href={prof.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {prof.label} · {prof.value}
                    </a>
                  </p>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Right Functional Inquiry Form */}
      <div className="lg:col-span-7">
        <div className="border border-[#263F35]/12 bg-white p-6 sm:p-9">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#263F35]">
            Direct Correspondence
          </p>
          <h3 className="mt-2 font-serif text-2xl font-semibold text-[#14243A]">
            Send an Academic or Institutional Inquiry
          </h3>
          <p className="mt-2 text-sm text-[#68717C]">
            For Ph.D. guidance inquiries, conference keynote invitations, NAAC academic consulting,
            or publishing correspondence.
          </p>

          {status === 'success' && receipt ? (
            <div
              role="status"
              className="mt-6 border border-[#263F35]/30 bg-[#FBF9F5] p-6"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#263F35]" />
                <div>
                  <h4 className="font-serif text-lg font-semibold text-[#14243A]">
                    Inquiry Recorded Successfully
                  </h4>
                  <p className="mt-1.5 text-sm text-[#25282D]/85">
                    Thank you, {receipt.fullName}. Your correspondence regarding{' '}
                    <span className="font-medium">&ldquo;{receipt.subject}&rdquo;</span> has been
                    logged by the server.
                  </p>
                  <p className="mt-3 font-mono text-xs text-[#263F35] tabular-nums">
                    Reference ID: {receipt.referenceId}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setReceipt(null);
                      setStatus('idle');
                    }}
                    className="mt-5 border border-[#263F35] px-4 py-2 text-xs font-medium text-[#263F35] hover:bg-[#263F35] hover:text-[#F7F5F0] transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {status === 'error' && errorMessage && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 border border-[#9A3412]/30 bg-[#9A3412]/5 p-3.5 text-sm text-[#9A3412]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-xs font-medium uppercase tracking-wider text-[#25282D]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({ ...form, fullName: e.target.value });
                      if (fieldErrors.fullName) {
                        setFieldErrors({ ...fieldErrors, fullName: undefined });
                      }
                    }}
                    aria-invalid={Boolean(fieldErrors.fullName)}
                    className="mt-2 w-full border border-[#263F35]/20 bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#25282D] focus:border-[#263F35] focus:bg-white focus:outline-none"
                    placeholder="Dr. / Prof. / Ms. / Mr."
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1.5 text-xs text-[#9A3412]">{fieldErrors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-wider text-[#25282D]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (fieldErrors.email) {
                        setFieldErrors({ ...fieldErrors, email: undefined });
                      }
                    }}
                    aria-invalid={Boolean(fieldErrors.email)}
                    className="mt-2 w-full border border-[#263F35]/20 bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#25282D] focus:border-[#263F35] focus:bg-white focus:outline-none"
                    placeholder="name@institution.edu"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-[#9A3412]">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium uppercase tracking-wider text-[#25282D]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (fieldErrors.subject) {
                      setFieldErrors({ ...fieldErrors, subject: undefined });
                    }
                  }}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  className="mt-2 w-full border border-[#263F35]/20 bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#25282D] focus:border-[#263F35] focus:bg-white focus:outline-none"
                  placeholder="Research Collaboration / Keynote Invitation / Ph.D. Inquiry"
                />
                {fieldErrors.subject && (
                  <p className="mt-1.5 text-xs text-[#9A3412]">{fieldErrors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium uppercase tracking-wider text-[#25282D]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (fieldErrors.message) {
                      setFieldErrors({ ...fieldErrors, message: undefined });
                    }
                  }}
                  aria-invalid={Boolean(fieldErrors.message)}
                  className="mt-2 w-full border border-[#263F35]/20 bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#25282D] focus:border-[#263F35] focus:bg-white focus:outline-none"
                  placeholder="Share details regarding your academic, administrative, or research inquiry..."
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-[#9A3412]">{fieldErrors.message}</p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2 bg-[#263F35] px-6 py-3 text-sm font-medium text-[#F7F5F0] hover:bg-[#14243A] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{status === 'submitting' ? 'Submitting Inquiry...' : 'Submit Inquiry'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
