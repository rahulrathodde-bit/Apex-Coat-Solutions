"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send, X } from "lucide-react";
import { WhatsAppIcon } from "./BrandIcons";
import { services } from "@/lib/services";
import { mailLink, site, whatsappLink } from "@/lib/site";

/** Same free Web3Forms delivery as the contact form. Set NEXT_PUBLIC_WEB3FORMS_KEY (see README). */
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

/** How long after the landing page opens the pop-up appears. */
const OPEN_DELAY_MS = 1500;
/** Once closed or submitted, the pop-up stays hidden for the rest of the browser session. */
const SEEN_KEY = "apex-enquiry-popup-seen";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "handoff"; summary: string } | { kind: "error"; message: string };
type Errors = Partial<Record<"name" | "phone" | "service" | "location", string>>;

const selectArrow =
  "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2307182f%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_14px_center] bg-no-repeat pr-10";

export default function EnquiryPopup() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Errors>({});
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  // Open shortly after the landing page loads, once per browser session.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      /* storage blocked: still show it */
    }
    if (seen) return;
    const t = window.setTimeout(() => setOpen(true), OPEN_DELAY_MS);
    return () => window.clearTimeout(t);
  }, []);

  function close() {
    setOpen(false);
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* ignore */
    }
  }

  // Esc closes, focus moves into the dialog, and the page behind stops scrolling.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const prevFocus = document.activeElement as HTMLElement | null;
    firstFieldRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && dialogRef.current) {
        const items = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input:not([type=checkbox]), select, textarea");
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [open]);

  function validate(data: FormData): Errors {
    const e: Errors = {};
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").replace(/[\s()-]/g, "");
    const location = String(data.get("location") ?? "").trim();
    if (name.length < 2) e.name = "Please enter your name.";
    if (!/^(\+?91)?[6-9]\d{9}$/.test(phone)) e.phone = "Please enter a valid 10-digit mobile number.";
    if (!data.get("service")) e.service = "Please choose a service.";
    if (location.length < 2) e.location = "Please enter your area or city.";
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
      (form.elements.namedItem(`popup-${Object.keys(errs)[0]}`) as HTMLElement | null)?.focus();
      return;
    }

    const fields = {
      Name: String(data.get("name")).trim(),
      "Mobile Number": String(data.get("phone")).trim(),
      "Service Required": String(data.get("service")),
      Location: String(data.get("location")).trim(),
    };
    const summary = Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join("\n");

    if (!WEB3FORMS_KEY) {
      // No delivery service configured yet: hand the enquiry to the visitor's email app.
      window.location.href = mailLink(`Website enquiry: ${fields["Service Required"]}`, summary);
      setStatus({ kind: "handoff", summary });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New website enquiry (pop-up): ${fields["Service Required"]}`,
          from_name: "Apex Coat Solutions Website",
          ...fields,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) throw new Error(json.message || "Submission failed");
      setStatus({ kind: "sent" });
    } catch {
      setStatus({ kind: "error", message: "Sorry, your enquiry could not be sent right now. Please call us or send it on WhatsApp." });
    }
  }

  if (!open) return null;

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`popup-${k}-error`} className="mt-1 text-xs font-medium text-red-600">{errors[k]}</p>
    ) : null;
  const done = status.kind === "sent" || status.kind === "handoff";

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center p-3 sm:items-center sm:p-6" role="presentation">
      <div className="animate-popup-fade absolute inset-0 bg-navy/70 backdrop-blur-sm" onClick={close} aria-hidden />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-title"
        className="animate-popup-rise relative max-h-[calc(100dvh-1.5rem)] w-full max-w-md overflow-y-auto rounded-3xl bg-white shadow-[0_30px_80px_-20px_rgba(35,53,64,0.6)]"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close enquiry form"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>

        <div className="bg-navy px-6 pb-6 pt-7 text-white sm:px-8">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">{site.tagline}</p>
          <h2 id="popup-title" className="heading mt-2 text-2xl sm:text-[1.7rem]">Get a Free Painting Estimate</h2>
          <p className="mt-2 text-sm text-white/70">Share a few details and our team will call you back.</p>
        </div>

        {done ? (
          <div role="status" className="flex flex-col items-center px-6 py-8 text-center sm:px-8">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/15">
              <CheckCircle2 className="h-8 w-8 text-gold-dark" aria-hidden />
            </span>
            <h3 className="heading mt-4 text-xl text-navy">
              {status.kind === "handoff" ? "Your enquiry is ready to send" : "Thank you! We will call you shortly."}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              {status.kind === "handoff"
                ? "We opened your email app with your details filled in. Just press send, or share them on WhatsApp."
                : "Your enquiry has reached Apex Coat Solutions."}
            </p>
            <div className="mt-6 flex w-full flex-col gap-3">
              {status.kind === "handoff" && (
                <a href={whatsappLink(`Hello Apex Coat Solutions, I would like an estimate.\n\n${status.summary}`)} target="_blank" rel="noopener noreferrer" className="btn w-full bg-[#25D366] text-white hover:bg-[#1fb757]">
                  <WhatsAppIcon className="h-5 w-5" /> Send on WhatsApp
                </a>
              )}
              <button type="button" onClick={close} className="btn-outline-navy w-full">Continue to website</button>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="space-y-4 px-6 py-6 sm:px-8">
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
            <div>
              <label htmlFor="popup-name" className="label">Name *</label>
              <input ref={firstFieldRef} id="popup-name" name="name" type="text" autoComplete="name" className="field" placeholder="Your full name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "popup-name-error" : undefined} />
              {err("name")}
            </div>
            <div>
              <label htmlFor="popup-phone" className="label">Mobile Number *</label>
              <input id="popup-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className="field" placeholder="98765 43210" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "popup-phone-error" : undefined} />
              {err("phone")}
            </div>
            <div>
              <label htmlFor="popup-service" className="label">Service *</label>
              <select id="popup-service" name="service" defaultValue="" className={`field ${selectArrow}`} aria-invalid={!!errors.service} aria-describedby={errors.service ? "popup-service-error" : undefined}>
                <option value="" disabled>Select a service</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.title}>{s.title}</option>
                ))}
                <option value="Other / Not sure">Other / Not sure</option>
              </select>
              {err("service")}
            </div>
            <div>
              <label htmlFor="popup-location" className="label">Location *</label>
              <input id="popup-location" name="location" type="text" autoComplete="address-level2" className="field" placeholder="Area / city" aria-invalid={!!errors.location} aria-describedby={errors.location ? "popup-location-error" : undefined} />
              {err("location")}
            </div>

            {status.kind === "error" && (
              <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{status.message}</p>
            )}

            <button type="submit" disabled={status.kind === "sending"} className="btn-gold w-full">
              {status.kind === "sending" ? (
                <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending...</>
              ) : (
                <><Send className="h-4 w-4" aria-hidden /> Get My Free Estimate</>
              )}
            </button>
            <p className="text-center text-xs text-ink/50">Your details are only used to respond to your enquiry.</p>
          </form>
        )}
      </div>
    </div>
  );
}
