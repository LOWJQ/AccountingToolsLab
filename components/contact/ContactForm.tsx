"use client";

import Script from "next/script";
import { useRef, useState, type FormEvent, type ReactNode } from "react";

const topics = [
  "Feedback",
  "Report an issue",
  "Suggest a tool",
  "General question"
] as const;

type Topic = (typeof topics)[number];

type FormState = {
  name: string;
  email: string;
  topic: "" | Topic;
  subject: string;
  message: string;
  pageUrl: string;
  companyWebsite: string;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

const initialFormState: FormState = {
  name: "",
  email: "",
  topic: "",
  subject: "",
  message: "",
  pageUrl: "",
  companyWebsite: ""
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

declare global {
  interface Window {
    turnstile?: {
      reset: () => void;
    };
  }
}

function validateForm(form: FormState): FieldErrors {
  const errors: FieldErrors = {};
  const name = form.name.trim();
  const email = form.email.trim();
  const subject = form.subject.trim();
  const message = form.message.trim();
  const pageUrl = form.pageUrl.trim();

  if (name.length < 2 || name.length > 80) {
    errors.name = "Enter a name between 2 and 80 characters.";
  }

  if (!emailPattern.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!form.topic) {
    errors.topic = "Choose a topic.";
  }

  if (subject.length < 3 || subject.length > 120) {
    errors.subject = "Enter a subject between 3 and 120 characters.";
  }

  if (message.length < 10 || message.length > 3000) {
    errors.message = "Enter a message between 10 and 3000 characters.";
  }

  if (pageUrl.length > 300) {
    errors.pageUrl = "Keep the page or tool URL under 300 characters.";
  } else if (pageUrl && !isSafeOptionalUrl(pageUrl)) {
    errors.pageUrl = "Enter a relative path, http URL, or https URL.";
  }

  return errors;
}

function isSafeOptionalUrl(value: string) {
  if (!value) {
    return true;
  }

  if (value.startsWith("/") && !value.startsWith("//")) {
    return true;
  }

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function focusFirstInvalid(form: HTMLFormElement) {
  window.requestAnimationFrame(() => {
    form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  });
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitting = useRef(false);
  const clearButton = useRef<HTMLButtonElement>(null);
  const undoButton = useRef<HTMLButtonElement>(null);
  const [clearedForm, setClearedForm] = useState<FormState | null>(null);
  const [turnstileScriptFailed, setTurnstileScriptFailed] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const isTurnstileConfigured = turnstileSiteKey.trim().length > 0;
  const isTurnstileUnavailable = !isTurnstileConfigured || turnstileScriptFailed;
  const isVerificationError = status?.type === "error" && isVerificationStatus(status.message);
  const generalStatus = status && !isVerificationError ? status : null;
  const showVerificationError = isTurnstileUnavailable || isVerificationError;

  function updateField(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setClearedForm(null);
  }

  function resetTurnstile() {
    window.turnstile?.reset();
  }

  function clearEverything() {
    if (submitting.current || !Object.values(form).some(Boolean)) return;
    setClearedForm(form);
    setForm(initialFormState);
    setErrors({});
    setStatus(null);
    resetTurnstile();
    window.requestAnimationFrame(() => undoButton.current?.focus());
  }

  function restoreClearedForm() {
    if (!clearedForm || submitting.current) return;
    setForm(clearedForm);
    setClearedForm(null);
    window.requestAnimationFrame(() => clearButton.current?.focus());
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const formElement = event.currentTarget;
    setStatus(null);

    const nextErrors = validateForm(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      focusFirstInvalid(formElement);
      return;
    }

    if (isTurnstileUnavailable) {
      setStatus({
        type: "error",
        message: getTurnstileUnavailableMessage(isTurnstileConfigured)
      });
      return;
    }

    const formData = new FormData(formElement);
    const turnstileToken = formData.get("cf-turnstile-response");

    if (typeof turnstileToken !== "string" || !turnstileToken) {
      setStatus({
        type: "error",
        message:
          "Complete the verification before sending your message. If it does not load, please refresh or email directly."
      });
      return;
    }

    submitting.current = true;
    setClearedForm(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...form,
          "cf-turnstile-response": turnstileToken
        })
      });

      const data = (await response.json()) as {
        ok?: boolean;
        sent?: boolean;
        message?: string;
        errors?: FieldErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
          focusFirstInvalid(formElement);
        }
        setStatus({
          type: "error",
          message:
            data.message ||
            "Something went wrong while sending your message. Please try again or email directly."
        });
        resetTurnstile();
        return;
      }

      if (data.sent === false) {
        setForm(initialFormState);
        setErrors({});
        setStatus(null);
        resetTurnstile();
        return;
      }

      setForm(initialFormState);
      setErrors({});
      setStatus({
        type: "success",
        message: "Message sent. Thank you."
      });
      resetTurnstile();
    } catch {
      setStatus({
        type: "error",
        message:
          "The message could not be sent right now. Please try again or email accttoolslab@gmail.com."
      });
      resetTurnstile();
    } finally {
      submitting.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <>
      {isTurnstileConfigured ? (
        <Script
          onError={() => setTurnstileScriptFailed(true)}
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          strategy="afterInteractive"
        />
      ) : null}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <button
          className="min-h-11 rounded-md px-2 text-sm font-medium text-slate-600 hover:bg-surface-subtle hover:text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:opacity-50"
          disabled={isSubmitting || !Object.values(form).some(Boolean)}
          onClick={clearEverything}
          ref={clearButton}
          type="button"
        >
          Clear form
        </button>
        {clearedForm ? (
          <>
            <span className="text-sm text-slate-600" role="status">Form cleared.</span>
            <button
              className="min-h-11 rounded-md px-2 text-sm font-semibold underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              onClick={restoreClearedForm}
              ref={undoButton}
              type="button"
            >
              Undo clear
            </button>
          </>
        ) : null}
      </div>
      <form className="grid gap-5" onSubmit={handleSubmit} noValidate>
        <fieldset aria-busy={isSubmitting} className="grid min-w-0 gap-5" disabled={isSubmitting}>
          <legend className="sr-only">Contact details and message</legend>
          <div className="hidden" aria-hidden="true">
            <label htmlFor="companyWebsite">Company website</label>
            <input
              id="companyWebsite"
              name="companyWebsite"
              tabIndex={-1}
              autoComplete="off"
              value={form.companyWebsite}
              onChange={(event) => updateField("companyWebsite", event.target.value)}
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <FormField
              error={errors.name}
              id="name"
              label="Name"
            >
              <input
                className={inputClassName}
                id="name"
                name="name"
                placeholder="Your name"
                type="text"
                autoComplete="name"
                maxLength={80}
                required
                value={form.name}
                onChange={(event) => updateField("name", event.target.value)}
                aria-describedby={errors.name ? "name-error" : undefined}
                aria-invalid={Boolean(errors.name)}
              />
            </FormField>

            <FormField
              error={errors.email}
              id="email"
              label="Email"
            >
              <input
                className={inputClassName}
                id="email"
                name="email"
                placeholder="Your email address"
                type="email"
                autoComplete="email"
                maxLength={120}
                required
                spellCheck={false}
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                aria-describedby={errors.email ? "email-error" : undefined}
                aria-invalid={Boolean(errors.email)}
              />
            </FormField>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <FormField error={errors.topic} id="topic" label="Topic">
              <select
                aria-describedby={errors.topic ? "topic-error" : undefined}
                aria-invalid={Boolean(errors.topic)}
                className={inputClassName}
                id="topic"
                name="topic"
                onChange={(event) => updateField("topic", event.target.value)}
                required
                value={form.topic}
              >
                <option value="" disabled>Choose a topic</option>
                {topics.map((topic) => <option key={topic} value={topic}>{topic}</option>)}
              </select>
            </FormField>

            <FormField error={errors.pageUrl} id="pageUrl" label="Page or tool URL (optional)">
              <input
                className={inputClassName}
                id="pageUrl"
                name="pageUrl"
                type="text"
                inputMode="url"
                maxLength={300}
                placeholder="e.g. /tools/cash-flow-calculator"
                value={form.pageUrl}
                onChange={(event) => updateField("pageUrl", event.target.value)}
                aria-describedby={errors.pageUrl ? "pageUrl-error" : undefined}
                aria-invalid={Boolean(errors.pageUrl)}
              />
            </FormField>
          </div>

          <FormField error={errors.subject} id="subject" label="Subject">
            <input
              className={inputClassName}
              id="subject"
              name="subject"
              placeholder="Short subject"
              type="text"
              maxLength={120}
              required
              value={form.subject}
              onChange={(event) => updateField("subject", event.target.value)}
              aria-describedby={errors.subject ? "subject-error" : undefined}
              aria-invalid={Boolean(errors.subject)}
            />
          </FormField>

          <FormField error={errors.message} id="message" label="Message">
            <textarea
              className={`${inputClassName} min-h-40 resize-y py-3`}
              id="message"
              name="message"
              maxLength={3000}
              placeholder="Describe your message…"
              required
              value={form.message}
              onChange={(event) => updateField("message", event.target.value)}
              aria-describedby={errors.message ? "message-error" : undefined}
              aria-invalid={Boolean(errors.message)}
            />
          </FormField>
        </fieldset>

        {generalStatus ? (
          <div
            className={`rounded-lg border p-4 text-sm leading-6 ${
              generalStatus.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-rose-200 bg-rose-50 text-rose-800"
            }`}
            role={generalStatus.type === "error" ? "alert" : "status"}
          >
            {generalStatus.message}
          </div>
        ) : null}

        {isTurnstileConfigured ? (
          <div className="cf-turnstile" data-sitekey={turnstileSiteKey} />
        ) : null}

        {showVerificationError ? <VerificationInlineError /> : null}

        <button
          className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-slate-900 px-5 text-sm font-semibold text-white transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none sm:w-fit"
          type="submit"
          disabled={isSubmitting || isTurnstileUnavailable}
        >
          {isSubmitting ? "Sending…" : "Send message"}
        </button>
      </form>
    </>
  );
}

const inputClassName =
  "h-12 w-full rounded-md border border-control-border bg-surface px-4 text-base text-slate-950 outline-none transition-colors placeholder:text-slate-500 enabled:hover:border-focus focus:border-focus focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus aria-[invalid=true]:border-field-error disabled:bg-slate-50 motion-reduce:transition-none sm:text-sm";

function getTurnstileUnavailableMessage(isConfigured: boolean): string {
  if (process.env.NODE_ENV === "development" && !isConfigured) {
    return "Contact verification is not configured. Set NEXT_PUBLIC_TURNSTILE_SITE_KEY in .env.local.";
  }

  if (!isConfigured) {
    return "Contact verification is unavailable. Please email accttoolslab@gmail.com directly.";
  }

  return "Contact verification could not load. Please refresh the page or email accttoolslab@gmail.com directly.";
}

function isVerificationStatus(message: string): boolean {
  return message.toLowerCase().includes("verification");
}

function VerificationInlineError() {
  return (
    <div
      aria-live="polite"
      className="mt-1 flex max-w-[520px] items-start gap-2.5 text-sm"
      role="alert"
    >
      <span
        aria-hidden="true"
        className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-red-600 text-[10px] font-bold leading-none text-red-600"
      >
        !
      </span>
      <div>
        <strong className="block font-bold leading-snug text-slate-950">
          Verification could not connect.
        </strong>
        <p className="mt-1 leading-6 text-slate-600">
          Please refresh the page or try again later.
        </p>
      </div>
    </div>
  );
}

function FormField({
  children,
  error,
  id,
  label
}: {
  children: ReactNode;
  error?: string;
  id: string;
  label: string;
}) {
  return (
    <div className="grid gap-2">
      <label className="text-sm font-semibold text-slate-950" htmlFor={id}>
        {label}
      </label>
      {children}
      {error ? (
        <p className="text-sm text-rose-700" id={`${id}-error`}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
