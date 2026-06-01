"use client";

import { useState } from "react";
import { Mail, MapPin, Send, CheckCircle, AlertCircle, Loader2, MessageSquare, Clock } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/SocialIcons";
import { profile } from "@/data/profile";
import { cn } from "@/utils/cn";

const ICON_MAP = { github: GithubIcon, linkedin: LinkedinIcon, twitter: TwitterIcon, mail: Mail };
const INITIAL_FORM   = { name: "", email: "", subject: "", message: "" };
const INITIAL_ERRORS = { name: "", email: "", subject: "", message: "" };

function validate(f) {
  const e = { ...INITIAL_ERRORS };
  if (!f.name    || f.name.trim().length    < 2)  e.name    = "Name must be at least 2 characters";
  if (!f.email   || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Please enter a valid email";
  if (!f.subject || f.subject.trim().length < 5)  e.subject = "Subject must be at least 5 characters";
  if (!f.message || f.message.trim().length < 20) e.message = "Message must be at least 20 characters";
  return e;
}

export default function Contact() {
  const [form,     setForm]     = useState(INITIAL_FORM);
  const [errors,   setErrors]   = useState(INITIAL_ERRORS);
  const [status,   setStatus]   = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: "" }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus("validating");
    const ve = validate(form);
    if (Object.values(ve).some(Boolean)) { setErrors(ve); setStatus("idle"); return; }
    setStatus("sending");
    try {
      const emailjs = (await import("@emailjs/browser")).default;
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID  || "",
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "",
        { from_name: form.name, from_email: form.email, subject: form.subject, message: form.message },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY  || ""
      );
      setStatus("success");
      setTimeout(() => { setStatus("idle"); setForm(INITIAL_FORM); setErrors(INITIAL_ERRORS); }, 5000);
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to send. Please try again or email me directly.");
      setStatus("error");
    }
  };

  const isDisabled = status === "sending";

  return (
    <section id="contact" className="py-16 md:py-24 bg-white dark:bg-[#0a0a0f]" aria-label="Contact section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-50 dark:bg-pink-500/10 border border-pink-200 dark:border-pink-500/25 text-pink-700 dark:text-pink-400 text-xs font-bold uppercase tracking-wider mb-4">
            Contact
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-800 dark:text-[#f0f0f5] mb-3">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-slate-500 dark:text-[#b0b0c0] max-w-lg mx-auto">Have a project in mind? I&apos;d love to hear about it.</p>
          <div className="section-divider" />
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">

          {/* Left: Info (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl p-6 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
              <h3 className="text-xl font-black mb-2">Let&apos;s build something great</h3>
              <p className="text-blue-100 text-sm leading-relaxed">I&apos;m available for freelance projects, collaborations, and full-time opportunities.</p>
            </div>

            {/* Contact details */}
            {[
              { icon: Mail,          label: "Email",          content: profile.email,    href: `mailto:${profile.email}` },
              { icon: MapPin,        label: "Location",       content: profile.location, href: null },
              { icon: MessageSquare, label: "Response time",  content: "Within 24 hours", href: null },
              { icon: Clock,         label: "Availability",   content: "Open to work",   href: null },
            ].map(({ icon: Icon, label, content, href }) => (
              <div key={label} className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-[#12121a] border border-slate-200 dark:border-[#2a2a3a] hover:border-blue-400/50 dark:hover:border-blue-500/40 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shrink-0 shadow-md shadow-blue-500/20">
                  <Icon size={17} className="text-white" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 dark:text-[#707080] font-semibold">{label}</p>
                  {href
                    ? <a href={href} className="text-sm font-bold text-slate-800 dark:text-[#f0f0f5] hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{content}</a>
                    : <p className="text-sm font-bold text-slate-800 dark:text-[#f0f0f5]">{content}</p>}
                </div>
              </div>
            ))}

            {/* Social */}
            <div>
              <p className="text-xs font-bold text-slate-500 dark:text-[#707080] uppercase tracking-wider mb-3">Find me on</p>
              <div className="flex gap-3">
                {profile.socialLinks.map(({ platform, url, icon }) => {
                  const Icon = ICON_MAP[icon] || Mail;
                  return (
                    <a key={platform} href={url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${platform}`}
                      className="w-10 h-10 rounded-xl flex items-center justify-center bg-white dark:bg-[#12121a] border border-slate-200 dark:border-[#2a2a3a] text-slate-500 dark:text-[#b0b0c0] hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-400 dark:hover:border-blue-500/50 hover:scale-110 transition-all duration-200 shadow-sm">
                      <Icon size={17} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Form (3 cols) */}
          <div className="lg:col-span-3">
            {status === "success" ? (
              <div className="rounded-2xl p-10 bg-white dark:bg-[#12121a] border border-green-200 dark:border-green-500/25 flex flex-col items-center text-center gap-4 min-h-[480px] justify-center">
                <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-500/10 flex items-center justify-center">
                  <CheckCircle size={40} className="text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-2xl font-black text-slate-800 dark:text-[#f0f0f5]">Message Sent! 🎉</h3>
                <p className="text-slate-500 dark:text-[#b0b0c0] max-w-xs">Thanks for reaching out! I&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="rounded-2xl p-6 md:p-8 bg-white dark:bg-[#12121a] border border-slate-200 dark:border-[#2a2a3a] space-y-5 shadow-sm" aria-label="Contact form">
                {status === "error" && (
                  <div role="alert" className="flex items-start gap-3 p-4 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/25 text-red-700 dark:text-red-400 text-sm">
                    <AlertCircle size={16} className="shrink-0 mt-0.5" /> {errorMsg}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Name"  id="name"  name="name"  type="text"  value={form.name}  error={errors.name}  onChange={handleChange} disabled={isDisabled} placeholder="Sana Ullah"       required minLength={2} />
                  <Field label="Email" id="email" name="email" type="email" value={form.email} error={errors.email} onChange={handleChange} disabled={isDisabled} placeholder="you@example.com" required />
                </div>
                <Field label="Subject" id="subject" name="subject" type="text"     value={form.subject} error={errors.subject} onChange={handleChange} disabled={isDisabled} placeholder="Project inquiry" required minLength={5} />
                <Field label="Message" id="message" name="message" type="textarea" value={form.message} error={errors.message} onChange={handleChange} disabled={isDisabled} placeholder="Tell me about your project, timeline, and budget..." required minLength={20} rows={5} />

                <button type="submit" disabled={isDisabled}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-black text-sm shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
                  aria-busy={status === "sending"}>
                  {status === "sending"
                    ? <><Loader2 size={16} className="animate-spin" /> Sending…</>
                    : <><Send size={16} /> Send Message</>}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, id, name, type, value, error, onChange, disabled, placeholder, required, minLength, rows }) {
  const base = cn(
    "w-full px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60 disabled:cursor-not-allowed",
    "bg-slate-50 dark:bg-[#1a1a26] text-slate-800 dark:text-[#f0f0f5] placeholder-slate-400 dark:placeholder-[#707080]",
    error ? "border border-red-400 dark:border-red-500" : "border border-slate-200 dark:border-[#2a2a3a] hover:border-blue-400 dark:hover:border-blue-500/50 focus:border-blue-500"
  );
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-bold text-slate-700 dark:text-[#b0b0c0] mb-1.5">
        {label}{required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {type === "textarea"
        ? <textarea id={id} name={name} value={value} onChange={onChange} disabled={disabled} placeholder={placeholder} required={required} minLength={minLength} rows={rows || 4} className={cn(base, "resize-none")} aria-describedby={error ? `${id}-error` : undefined} aria-invalid={!!error} />
        : <input    id={id} name={name} type={type} value={value} onChange={onChange} disabled={disabled} placeholder={placeholder} required={required} minLength={minLength} className={base} aria-describedby={error ? `${id}-error` : undefined} aria-invalid={!!error} />}
      {error && <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1"><AlertCircle size={11} /> {error}</p>}
    </div>
  );
}
