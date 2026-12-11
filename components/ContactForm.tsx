"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { WhatsAppIcon } from "./BrandIcons";
import { services } from "@/lib/services";
import { mailLink, whatsappLink } from "@/lib/site";
import { SELECT_SERVICE_EVENT } from "@/lib/events";

const propertyTypes = [
  "Apartment / Flat",
  "Independent House",
  "Villa / Bungalow",
  "Office",
  "Shop / Showroom",
  "Hotel / Hospitality",
  "Industrial / Factory",
  "Other",
];

/** Free form delivery via Web3Forms. Set NEXT_PUBLIC_WEB3FORMS_KEY (see README). */
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "handoff"; summary: string } | { kind: "error"; message: string };

type Errors = Partial<Record<"name" | "phone" | "email" | "service", string>>;

export default function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [service, setService] = useState(defaultService);
  const [errors, setErrors] = useState<Errors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onSelect = (e: Event) => {
      setService((e as CustomEvent<string>).detail);
      setStatus((s) => (s.kind === "sent" || s.kind === "handoff" ? { kind: "idle" } : s));
    };
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, []);

  useEffect(() => {
    if (status.kind === "sent" || status.kind === "handoff") successRef.current?.focus();
  }, [status.kind]);

  function validate(data: FormData): Errors {
    const e: Errors = {};
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").replace(/[\s()-]/g, "");
    const email = String(data.get("email") ?? "").trim();
    if (name.length < 2) e.name = "Please enter your full name.";
    if (!/^\+?\d{10,13}$/.test(phone)) e.phone = "Please enter a valid phone number.";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email address.";
    if (!data.get("service")) e.service = "Please choose a service.";
    return e;
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return; // spam honeypot

    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    const fields = {
      "Full Name": String(data.get("name")).trim(),
      "Phone Number": String(data.get("phone")).trim(),
      "Email Address": String(data.get("email") || "Not provided").trim(),
      "Service Required": String(data.get("service")),
      "Property Type": String(data.get("property") || "Not specified"),
      "Project Location": String(data.get("location") || "Not specified").trim(),
      Message: String(data.get("message") || "-").trim(),
    };
    const summary = Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join("\n");

    if (!WEB3FORMS_KEY) {
      // No delivery service configured yet: hand the enquiry to the visitor's email app.
      window.location.href = mailLink(`Website enquiry: ${fields["Service Required"]}`, summary);
      setStatus({ kind: "handoff", summary });
      form.reset();
      setService("");
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New website enquiry: ${fields["Service Required"]}`,
          from_name: "Apex Coat Solutions Website",
          replyto: data.get("email") || undefined,
          ...fields,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) throw new Error(json.message || "Submission failed");
      setStatus({ kind: "sent" });
      form.reset();
      setService("");
    } catch {
      setStatus({
        kind: "error",
        message: "Sorry, your enquiry could not be sent right now. Please call us or send your enquiry on WhatsApp.",
      });
    }
  }

  if (status.kind === "sent" || status.kind === "handoff") {
    const handoff = status.kind === "handoff";
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="flex min-h-[28rem] flex-col items-center justify-center rounded-3xl bg-white p-8 text-center outline-none sm:p-12">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-gold/15">
          <CheckCircle2 className="h-10 w-10 text-gold-dark" aria-hidden />
        </span>
        <h3 className="heading mt-6 text-2xl text-navy sm:text-3xl">
          {handoff ? "Your enquiry is ready to send" : "Thank you! Your enquiry has been sent."}
        </h3>
        <p className="mt-4 max-w-md leading-relaxed text-ink/70">
          {handoff
            ? "We have opened your email app with your enquiry details filled in. Just press send, or share the same details with us instantly on WhatsApp."
            : "Thank you for contacting Apex Coat Solutions. Our team will get back to you shortly to discuss your project and arrange your estimate."}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {handoff && (
            <a href={whatsappLink(`Hello Apex Coat Solutions, I would like an estimate.\n\n${status.summary}`)} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white hover:bg-[#1fb757]">
              <WhatsAppIcon className="h-5 w-5" /> Send on WhatsApp
            </a>
          )}
          <button type="button" onClick={() => setStatus({ kind: "idle" })} className="btn-outline-navy">
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-xs font-medium text-red-600">{errors[k]}</p>
    ) : null;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="rounded-3xl bg-white p-6 shadow-[0_30px_80px_-40px_rgba(35,53,64,0.45)] sm:p-10" aria-labelledby="form-title">
      <h3 id="form-title" className="heading text-2xl text-navy sm:text-3xl">Request a Free Estimate</h3>
      <p className="mt-2 text-sm text-ink/60">Fields marked * are required. We respond to every enquiry personally.</p>

      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label">Full Name *</label>
          <input id="name" name="name" type="text" autoComplete="name" required className="field" placeholder="Your full name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="phone" className="label">Phone Number *</label>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required className="field" placeholder="+91 98765 43210" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="email" className="label">Email Address</label>
          <input id="email" name="email" type="email" autoComplete="email" className="field" placeholder="you@example.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="service" className="label">Service Required *</label>
          <select id="service" name="service" required value={service} onChange={(e) => setService(e.target.value)} className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2307182f%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_14px_center] bg-no-repeat pr-10" aria-invalid={!!errors.service} aria-describedby={errors.service ? "service-error" : undefined}>
            <option value="" disabled>Select a service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>{s.title}</option>
            ))}
            <option value="Other / Not sure">Other / Not sure</option>
          </select>
          {err("service")}
        </div>
        <div>
          <label htmlFor="property" className="label">Property Type</label>
          <select id="property" name="property" defaultValue="" className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2307182f%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_14px_center] bg-no-repeat pr-10">
            <option value="" disabled>Select property type</option>
            {propertyTypes.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="location" className="label">Project Location</label>
          <input id="location" name="location" type="text" autoComplete="address-level2" className="field" placeholder="Area / city" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="label">Message</label>
          <textarea id="message" name="message" rows={4} className="field resize-y" placeholder="Tell us about your project: rooms, approximate area, preferred timeline..." />
        </div>
      </div>

      {status.kind === "error" && (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{status.message}</p>
      )}

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status.kind === "sending"} className="btn-gold w-full px-8 sm:w-auto">
          {status.kind === "sending" ? (
            <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending...</>
          ) : (
            <>{WEB3FORMS_KEY ? <Send className="h-4 w-4" aria-hidden /> : <Mail className="h-4 w-4" aria-hidden />} Send Enquiry</>
          )}
        </button>
        <p className="text-xs text-ink/50">Your details are only used to respond to your enquiry.</p>
      </div>
    </form>
  );
}
