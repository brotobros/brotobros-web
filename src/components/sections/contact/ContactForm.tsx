"use client";

import { useRef, useState, useTransition, type FormEvent } from "react";
import { sendContact, type ContactResult } from "@/app/actions/contact";
import { Field, FormStatus, Honeypot, inputClass, SubmitButton } from "@/components/shared/FormParts";
import { serviceOptions, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { contactSchema, fieldErrorsFrom, readContactForm, type ContactField } from "@/lib/validation";

type Errors = Partial<Record<ContactField, string>>;

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState<ContactResult | null>(null);
  const [pending, startTransition] = useTransition();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const parsed = contactSchema.safeParse(readContactForm(formData));
    if (!parsed.success) {
      const fieldErrors = fieldErrorsFrom<ContactField>(parsed.error);
      setErrors(fieldErrors);
      setResult(null);
      const firstInvalid = Object.keys(fieldErrors)[0];
      if (firstInvalid) form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setErrors({});
    startTransition(async () => {
      const response = await sendContact(formData);
      setResult(response);
      if (response.status === "success") formRef.current?.reset();
      else if (response.fieldErrors) setErrors(response.fieldErrors);
    });
  };

  const clearError = (field: ContactField) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const a11y = (field: ContactField) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    onChange: () => clearError(field),
  });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative space-y-6" aria-describedby="contact-status">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}>
          <input id="name" name="name" type="text" autoComplete="name" placeholder="Your full name" required {...a11y("name")} className={inputClass} />
        </Field>
        <Field id="email" label="Email address" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@company.com"
            required
            {...a11y("email")}
            className={inputClass}
          />
        </Field>
      </div>

      <Field id="phone" label="Mobile number" hint="Optional" error={errors.phone}>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+971 50 123 4567"
          {...a11y("phone")}
          className={inputClass}
        />
      </Field>

      <fieldset>
        <legend className="mb-3 text-sm text-snow/90">
          What do you need? <span className="text-xs text-mist/70">Pick any that apply</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {serviceOptions.map((option) => (
            <label key={option} className="cursor-pointer">
              <input type="checkbox" name="services" value={option} className="peer sr-only" />
              <span className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm text-snow/80 transition-[background-color,border-color,color] duration-300 select-none peer-checked:border-transparent peer-checked:bg-brand peer-checked:text-snow peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-aurora hover:border-white/30">
                {option}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field id="message" label="Tell us about the project" error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="What are you building, who is it for, and when would you like to launch?"
          {...a11y("message")}
          className={cn(inputClass, "min-h-36 resize-y")}
        />
      </Field>

      <Honeypot />

      <div className="flex flex-col gap-5 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <SubmitButton pending={pending} label="Send project details" pendingLabel="Sending…" />
        <p className="text-sm text-mist/80">
          Prefer chat?{" "}
          <a
            href={site.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-snow underline decoration-white/30 underline-offset-4 hover:decoration-magenta"
          >
            Message us on WhatsApp
          </a>
        </p>
      </div>

      <FormStatus id="contact-status" result={result} />
    </form>
  );
}
