import { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Mail, MessageSquare, ArrowRight, Copy, Check, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons/SocialIcons';

export default function Contact() {
  const [sectionRef, isVisible] = useScrollReveal(0.1);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setFeedback({ type: 'info', text: `Email: ${personalInfo.email}` });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFeedback({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(`Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`);
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setFeedback({
      type: 'success',
      text: 'Opening your email client to send the message. You can also copy my email directly.',
    });
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" ref={sectionRef} className="py-24 bg-[var(--bg-primary)]">
      <div className="container mx-auto px-6">
        <div className={`section-header reveal ${isVisible ? 'reveal-visible' : ''}`}>
          <span className="section-header-comment">// Contact</span>
          <h2 className="section-header-title">Let's Collaborate</h2>
          <div className="h-[1px] w-32 bg-[var(--accent)] opacity-20 mt-4" />
        </div>

        <div className={`grid lg:grid-cols-2 gap-16 items-start reveal ${isVisible ? 'reveal-visible' : ''}`}>
          <div>
            <p className="text-xl text-[var(--text-faint)] font-light leading-relaxed mb-8">
              Looking for a frontend or full-stack developer, or have a project in mind?
              Send me a message or reach out directly—I usually reply within a day.
            </p>

            <div className="inline-flex items-center gap-3 px-4 py-2.5 mb-8 bg-[var(--bg-secondary)] border border-[var(--border)] text-xs text-[var(--text-strong)]">
              <MapPin size={14} className="text-[var(--accent)] shrink-0" />
              <span>{personalInfo.location}</span>
              <span className="text-[var(--border)]">·</span>
              <span className="text-[var(--accent)] font-semibold">Open to Full-Time & Remote</span>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-6 bg-[var(--bg-secondary)] border border-[var(--border)] group hover:border-[var(--accent)] transition-all duration-500">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-4 flex-1 min-w-0"
                >
                  <div className="p-3 bg-[var(--bg-primary)] text-[var(--accent)] shrink-0">
                    <Mail size={24} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-widest font-bold text-[var(--text-faint)] mb-1">Email Me</span>
                    <span className="text-[var(--text-strong)] font-bold truncate block">{personalInfo.email}</span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-[10px] font-bold uppercase tracking-widest border border-[var(--border)] bg-[var(--bg-primary)] text-[var(--text-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors shrink-0"
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-5 bg-[var(--bg-secondary)] border border-[var(--border)] group hover:border-[var(--accent)] transition-all duration-500"
                >
                  <div className="p-2.5 bg-[var(--bg-primary)] text-[var(--accent)]">
                    <LinkedinIcon size={20} />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest font-bold text-[var(--text-faint)]">LinkedIn</span>
                    <span className="text-sm text-[var(--text-strong)] font-bold">Connect</span>
                  </div>
                  <ArrowRight size={16} className="ml-auto text-[var(--border)] group-hover:text-[var(--accent)] group-hover:translate-x-1 transition-all" />
                </a>

                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-5 bg-[var(--bg-secondary)] border border-[var(--border)] group hover:border-[var(--accent)] transition-all duration-500"
                >
                  <div className="p-2.5 bg-[var(--bg-primary)] text-[var(--accent)]">
                    <GithubIcon size={20} />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest font-bold text-[var(--text-faint)]">GitHub</span>
                    <span className="text-sm text-[var(--text-strong)] font-bold">@saikumar0620</span>
                  </div>
                  <ArrowRight size={16} className="ml-auto text-[var(--border)] group-hover:text-[var(--accent)] group-hover:translate-x-1 transition-all" />
                </a>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-8 bg-[var(--bg-secondary)] p-8 md:p-12 border border-[var(--border)]">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label htmlFor="contact-name" className="text-[10px] uppercase tracking-widest font-bold text-[var(--text-strong)]">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Your Name"
                  required
                  className="w-full bg-transparent border-b border-[var(--border)] py-3 outline-none focus:border-[var(--accent)] transition-all duration-500 text-[var(--text-strong)] placeholder:text-[var(--text-faint)]/20"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-email" className="text-[10px] uppercase tracking-widest font-bold text-[var(--text-strong)]">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="hello@example.com"
                  required
                  className="w-full bg-transparent border-b border-[var(--border)] py-3 outline-none focus:border-[var(--accent)] transition-all duration-500 text-[var(--text-strong)] placeholder:text-[var(--text-faint)]/20"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="contact-message" className="text-[10px] uppercase tracking-widest font-bold text-[var(--text-strong)]">Message</label>
              <textarea
                id="contact-message"
                rows="4"
                value={formData.message}
                onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Tell me about your project..."
                required
                className="w-full bg-transparent border-b border-[var(--border)] py-3 outline-none focus:border-[var(--accent)] transition-all duration-500 text-[var(--text-strong)] resize-none placeholder:text-[var(--text-faint)]/20"
              ></textarea>
            </div>
            {feedback && (
              <p
                role="status"
                className={`text-xs font-medium ${
                  feedback.type === 'error' ? 'text-red-500' : 'text-[var(--accent)]'
                }`}
              >
                {feedback.text}
              </p>
            )}
            <button
              type="submit"
              className="btn-arch w-full bg-[var(--text-strong)] !text-[var(--bg-primary)] flex items-center justify-center gap-3"
            >
              <span>Send Message</span>
              <MessageSquare size={14} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}