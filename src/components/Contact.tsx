import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleComposeSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setFormNotice('Please complete your name, email, and message.');
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFormNotice('Opened your email application with the pre-filled message.');
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 border-t border-slate-800/70 bg-[#070B16]/60"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium text-violet-400 tracking-wide">
                Contact
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Get in touch
              </h2>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                Open to internship opportunities, collaborative student projects,
                and software development discussions.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="rounded-xl border border-slate-800/90 bg-[#0B1120] p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail
                    className="w-4 h-4 text-blue-400 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-slate-100 hover:text-blue-400 transition-colors truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white border border-slate-700/80 hover:border-slate-500 rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check
                        className="w-3.5 h-3.5 text-blue-400"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-xl border border-slate-800/90 bg-[#0B1120] p-4 flex items-center gap-3">
                <Phone
                  className="w-4 h-4 text-blue-400 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs text-slate-400">Phone</p>
                  <a
                    href={`tel:+91${PROFILE.phone}`}
                    className="font-mono text-sm font-medium text-slate-100 hover:text-blue-400 transition-colors tabular-nums"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800/90 bg-[#0B1120] p-4 flex items-center gap-3">
                <MapPin
                  className="w-4 h-4 text-violet-400 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs text-slate-400">Location</p>
                  <p className="text-sm font-medium text-slate-100">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold text-slate-100 bg-[#0B1120] hover:bg-slate-800 border border-slate-800 hover:border-blue-500/50 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>GitHub</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold text-slate-100 bg-[#0B1120] hover:bg-slate-800 border border-slate-800 hover:border-violet-500/50 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Direct Message Composer */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-800/90 bg-[#0B1120] p-6 sm:p-8">
            <h3 className="font-display text-lg font-semibold text-white mb-1">
              Send a message
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Composes an email addressed directly to {PROFILE.email}.
            </p>

            <form onSubmit={handleComposeSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-white placeholder-slate-500 bg-[#050811] border border-slate-800 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-white placeholder-slate-500 bg-[#050811] border border-slate-800 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full px-3.5 py-2.5 text-sm text-white placeholder-slate-500 bg-[#050811] border border-slate-800 rounded-lg focus:border-blue-500 focus:outline-none transition-colors resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </button>

                {formNotice && (
                  <p className="text-xs text-blue-300" role="status">
                    {formNotice}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
