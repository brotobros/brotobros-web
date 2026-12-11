"use client";

import { useRef, useState, useTransition, type FormEvent } from "react";
import { ChevronDown } from "lucide-react";
import { sendApplication, type CareersResult } from "@/app/actions/careers";
import { Field, FormStatus, Honeypot, inputClass, SubmitButton } from "@/components/shared/FormParts";
import { openRoles } from "@/lib/site";
import { cn } from "@/lib/utils";
import { careersSchema, fieldErrorsFrom, readCareersForm, type CareersField } from "@/lib/validation";

type Errors = Partial<Record<CareersField, string>>;

const GENERAL = "General application";

export function CareersForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState<CareersResult | null>(null);
  const [pending, startTransition] = useTransition();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const parsed = careersSchema.safeParse(readCareersForm(formData));
    if (!parsed.success) {
      const fieldErrors = fieldErrorsFrom<CareersField>(parsed.error);
      setErrors(fieldErrors);
      setResult(null);
      const firstInvalid = Object.keys(fieldErrors)[0];
      if (firstInvalid) form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setErrors({});
    startTransition(async () => {
      const response = await sendApplication(formData);
      setResult(response);
      if (response.status === "success") formRef.current?.reset();
      else if (response.fieldErrors) setErrors(response.fieldErrors);
    });
  };

  const a11y = (field: CareersField) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `apply-${field}-error` : undefined,
    onChange: () => errors[field] && setErrors((prev) => ({ ...prev, [field]: undefined })),
  });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative space-y-6" aria-describedby="careers-status">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="apply-name" label="Name" error={errors.name}>
          <input id="apply-name" name="name" type="text" autoComplete="name" placeholder="Your full name" required {...a11y("name")} className={inputClass} />
        </Field>
        <Field id="apply-email" label="Email address" error={errors.email}>
          <input
            id="apply-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            {...a11y("email")}
            className={inputClass}
          />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="apply-role" label="Role" error={errors.role}>
          <div className="relative">
            <select id="apply-role" name="role" defaultValue={GENERAL} {...a11y("role")} className={cn(inputClass, "appearance-none pr-12")}>
              <option value={GENERAL}>{GENERAL}</option>
              {openRoles.map((role) => (
                <option key={role.slug} value={role.title}>
                  {role.title}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-5 size-4 -translate-y-1/2 text-mist" aria-hidden="true" />
          </div>
        </Field>
        <Field id="apply-portfolio" label="Portfolio, GitHub or LinkedIn" hint="Optional" error={errors.portfolio}>
          <input
            id="apply-portfolio"
            name="portfolio"
            type="url"
            inputMode="url"
            placeholder="https://"
            {...a11y("portfolio")}
            className={inputClass}
          />
        </Field>
      </div>

      <Field id="apply-message" label="Tell us about yourself" error={errors.message}>
        <textarea
          id="apply-message"
          name="message"
          rows={5}
          required
          placeholder="What do you build, what are you great at, and what would you like to learn next?"
          {...a11y("message")}
          className={cn(inputClass, "min-h-36 resize-y")}
        />
      </Field>

      <Honeypot />

      <div className="pt-2">
        <SubmitButton pending={pending} label="Send application" pendingLabel="Sending…" />
      </div>

      <FormStatus id="careers-status" result={result} />
    </form>
  );
}
