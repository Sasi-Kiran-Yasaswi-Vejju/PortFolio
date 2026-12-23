"use client";

import { motion } from "framer-motion";
import {
  Check,
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { SITE_CONFIG } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

type SubmitState = "idle" | "submitting" | "sent" | "mailto_fallback" | "error";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<SubmitState>("idle");
  const [errorText, setErrorText] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorText("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorText("Please fill in your name, email, and message.");
      setStatus("error");
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
    const web3Key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    setStatus("submitting");

    try {
      if (web3Key) {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            access_key: web3Key,
            name,
            email,
            subject: subject || `Portfolio inquiry from ${name}`,
            message,
          }),
        });
        if (!res.ok) throw new Error("Submission failed");
        setStatus("sent");
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        return;
      }

      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            subject: subject || `Portfolio inquiry from ${name}`,
            message,
          }),
        });
        if (!res.ok) throw new Error("Submission failed");
        setStatus("sent");
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        return;
      }

      // No form service key configured yet — open a pre-filled mailto draft honestly
      const mailSubject = encodeURIComponent(
        subject || `Portfolio Inquiry from ${name}`
      );
      const mailBody = encodeURIComponent(
        `Hi Yasaswi,\n\n${message}\n\n— ${name}\n${email}`
      );
      window.location.href = `mailto:${SITE_CONFIG.email}?subject=${mailSubject}&body=${mailBody}`;
      setStatus("mailto_fallback");
    } catch {
      setErrorText(
        "Unable to send right now. Please email me directly using the address on the left."
      );
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          highlight="meaningful together"
          description="Open to software engineering internships, AI/ML collaborations, research discussions, and full-time graduate opportunities."
          align="center"
        />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Contact info card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-card flex flex-col justify-between rounded-3xl p-6 sm:p-8"
          >
            <div>
              <h3 className="font-display text-xl font-bold text-[var(--text)]">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                Recruiters, hiring managers, and fellow engineers—feel free to
                reach out via email, LinkedIn, or the message form. I typically
                respond promptly.
              </p>

              <div className="mt-6 space-y-3">
                {/* Email row */}
                <div className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/75 p-3.5">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="focus-ring flex min-w-0 items-center gap-3 rounded-lg"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-cyan)]/12 text-[var(--accent-cyan)]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">
                        Email
                      </span>
                      <span className="block truncate text-sm font-medium text-[var(--text)]">
                        {SITE_CONFIG.email}
                      </span>
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleCopyEmail()}
                    aria-label="Copy email address"
                    className="focus-ring flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {/* Phone row */}
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="focus-ring flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/75 p-3.5 transition-colors hover:border-[var(--border-strong)]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-blue)]/12 text-[var(--accent-blue)]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">
                      Phone
                    </span>
                    <span className="block text-sm font-medium text-[var(--text)]">
                      {SITE_CONFIG.phone}
                    </span>
                  </span>
                </a>
              </div>
            </div>

            <div className="mt-8 border-t border-[var(--border)] pt-6">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-[var(--text-subtle)]">
                Online Profiles
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/80 px-4 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/80 px-4 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={SITE_CONFIG.leetcodeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/80 px-4 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:text-amber-400"
                >
                  <Code2 className="h-4 w-4" />
                  LeetCode
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass-card rounded-3xl p-6 sm:p-8"
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--text-subtle)]"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Sharma"
                  className="focus-ring w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/85 px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)]"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--text-subtle)]"
                >
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="focus-ring w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/85 px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)]"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--text-subtle)]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Software Engineering Internship / Research Collaboration"
                className="focus-ring w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/85 px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)]"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--text-subtle)]"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a bit about the role, project, or collaboration you have in mind..."
                className="focus-ring w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/85 px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)]"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="gradient-btn focus-ring inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </span>
              </button>

              {status === "sent" ? (
                <p className="text-xs font-medium text-emerald-400">
                  Message sent successfully! Thank you for reaching out.
                </p>
              ) : status === "mailto_fallback" ? (
                <p className="max-w-xs text-xs text-[var(--accent-cyan)]">
                  Opening your email client with a pre-filled draft. Set{" "}
                  <code className="font-mono">NEXT_PUBLIC_WEB3FORMS_KEY</code>{" "}
                  or{" "}
                  <code className="font-mono">
                    NEXT_PUBLIC_CONTACT_ENDPOINT
                  </code>{" "}
                  for direct form delivery.
                </p>
              ) : status === "error" ? (
                <p className="text-xs font-medium text-rose-400">{errorText}</p>
              ) : (
                <p className="text-[11px] text-[var(--text-subtle)]">
                  Supports Web3Forms / Formspree or direct mailto draft.
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
