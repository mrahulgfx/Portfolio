"use client";

import { useState } from "react";
import {
  FaEnvelope as Mail,
  FaLinkedin as Linkedin,
  FaGithub as Github,
  FaFile as FileText,
  FaDownload as Download,
  FaCopy as Copy,
  FaCheck as Check,
  FaExternalLinkAlt as ArrowUpRight,
} from "react-icons/fa";
import SectionHead from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { useToast } from "@/lib/toast";
import { contact, profile } from "@/lib/data";
import GlitchText from "@/components/vengeance/GlitchText";

type Errors = { name?: string; email?: string; message?: string };

export default function Contact() {
  const toast = useToast();
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      /* fallback: execCommand path removed; clipboard is available in modern browsers */
    }
    setCopied(true);
    toast("Email copied");
    setTimeout(() => setCopied(false), 2000);
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Add your name so I know who's writing.";
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Add an email address I can reply to.";
    if (!message) next.message = "Add a message.";
    setErrors(next);
    const firstInvalid = Object.keys(next)[0];
    if (firstInvalid) {
      // Take keyboard and screen-reader users straight to the field to fix.
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    const subject = `Portfolio contact — ${name}`;
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("Opening your email app…");
    form.reset();
  }

  const fieldCls = (invalid?: boolean) =>
    `w-full rounded-md border bg-bg px-3.5 py-3 font-ui text-base text-ink placeholder:font-normal placeholder:text-faint transition-[border-color,box-shadow] focus:outline-none focus:border-lime focus:shadow-[0_0_0_3px_rgba(185,241,47,0.18)] ${
      invalid ? "border-danger" : "border-line-strong"
    }`;

  return (
    <section id="contact" className="px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="band-dark relative overflow-hidden rounded-2xl py-24 max-sm:py-16 sm:rounded-3xl">
      <div className="shell relative">
        <SectionHead
          index="07"
          label="Contact"
          meta={
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden
                className="inline-block h-2 w-2 shrink-0 rounded-full bg-lime"
              />
              {profile.availability.shortLabel}
            </span>
          }
          title={contact.title}
          lede={contact.lede}
        />

        <div className="grid gap-15 lg:grid-cols-[1fr_1.2fr]">
          {/* Direct links */}
          <Reveal className="flex h-full min-w-0 flex-col">
            <div className="flex flex-col items-start gap-2 border-b border-line py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-5">
              <p className="flex items-center gap-2 kicker text-faint">
                <Mail size={12} className="text-lime" />
                Email
              </p>
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href={`mailto:${profile.email}`}
                  className="font-semibold text-ink transition-colors hover:text-accent-strong"
                >
                  <GlitchText text={profile.email} />
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3 py-1 text-xs font-semibold text-muted transition-all duration-200 hover:border-lime hover:text-lime"
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  <span aria-hidden>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col items-start gap-2 border-b border-line py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-5">
              <p className="flex items-center gap-2 kicker text-faint">
                <Linkedin size={12} className="text-lime" />
                LinkedIn
              </p>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-ink transition-colors hover:text-accent-strong"
              >
                <GlitchText text={`linkedin.com/in/${profile.linkedinHandle}`} />
                <ArrowUpRight size={11} className="opacity-70" />
              </a>
            </div>

            <div className="flex flex-col items-start gap-2 border-b border-line py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-5">
              <p className="flex items-center gap-2 kicker text-faint">
                <Github size={12} className="text-lime" />
                GitHub
              </p>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-ink transition-colors hover:text-accent-strong"
              >
                <GlitchText text={profile.githubHandle} />
                <ArrowUpRight size={11} className="opacity-70" />
              </a>
            </div>

            <div className="flex flex-col items-start gap-2 border-b border-line py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-5">
              <p className="flex items-center gap-2 kicker text-faint">
                <FileText size={12} className="text-lime" />
                Résumé
              </p>
              <a
                href="/resume"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-ink transition-colors hover:text-accent-strong"
              >
                <Download size={12} />
                Download PDF
              </a>
            </div>

          </Reveal>

          {/* Form */}
          <Reveal delay={0.08} className="min-w-0">
            <form
              noValidate
              onSubmit={onSubmit}
              className="rounded-card border border-line bg-elev p-8 max-sm:p-6"
            >
              <p className="mb-6 font-display text-xl font-semibold tracking-[-0.02em] text-ink">Send a message</p>

              <div className="mb-5">
                <label htmlFor="cf-name" className="mb-1.5 block text-sm font-semibold text-ink">
                  Name
                </label>
                <input
                  id="cf-name"
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="Your name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "cf-name-error" : undefined}
                  className={fieldCls(!!errors.name)}
                />
                {errors.name && (
                  <p id="cf-name-error" className="mt-1.5 text-sm text-danger">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="mb-5">
                <label htmlFor="cf-email" className="mb-1.5 block text-sm font-semibold text-ink">
                  Email
                </label>
                <input
                  id="cf-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "cf-email-error" : undefined}
                  className={fieldCls(!!errors.email)}
                />
                {errors.email && (
                  <p id="cf-email-error" className="mt-1.5 text-sm text-danger">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="mb-5">
                <label
                  htmlFor="cf-message"
                  className="mb-1.5 block text-sm font-semibold text-ink"
                >
                  Message
                </label>
                <textarea
                  id="cf-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about the role, project or problem…"
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "cf-message-error" : undefined}
                  className={`${fieldCls(!!errors.message)} min-h-[110px] resize-y`}
                />
                {errors.message && (
                  <p id="cf-message-error" className="mt-1.5 text-sm text-danger">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-lime px-5 py-3 text-base font-[650] text-teal transition-transform duration-200 hover:-translate-y-0.5"
              >
                Open in email app
              </button>
              <p className="mt-2.5 text-center text-xs text-faint">
                Opens your email app with the message filled in. Nothing is stored here.
              </p>
              <p role="status" aria-live="polite" className="mt-3 min-h-[1.2em] text-center text-sm font-semibold text-accent-strong">
                {status}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
      </div>
    </section>
  );
}
