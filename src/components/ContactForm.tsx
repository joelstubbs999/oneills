"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/data/site";

type FieldErrors = Partial<
  Record<"name" | "phone" | "email" | "message", string>
>;

const projectTypes = [
  "Extension groundworks",
  "Drainage",
  "Driveway / block paving",
  "Patio / garden landscaping",
  "Brickwork / repointing",
  "Steps, ramps or concrete",
  "Something else",
];

const inputClasses =
  "w-full border bg-stone px-4 py-3 text-[15px] text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-1 focus:ring-brick";

export function ContactForm() {
  const [values, setValues] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: projectTypes[0],
    message: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function validate(): FieldErrors {
    const next: FieldErrors = {};

    if (!values.name.trim()) {
      next.name = "Let us know your name.";
    }

    const hasPhone = values.phone.trim().length > 0;
    const hasEmail = values.email.trim().length > 0;

    if (!hasPhone && !hasEmail) {
      next.phone = "Add a phone number or an email so Shane can reply.";
    }

    if (hasEmail && !/^\S+@\S+\.\S+$/.test(values.email.trim())) {
      next.email = "That email address doesn't look right.";
    }

    if (values.message.trim().length < 10) {
      next.message = "Give a quick outline of the job — a sentence or two is fine.";
    }

    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    // No backend is wired up yet. This opens the visitor's email client with
    // the enquiry pre-filled to Shane's inbox. Swap this for a POST to
    // Formspree, a serverless function, or similar before launch so
    // enquiries don't depend on the visitor having a configured mail app.
    const subject = encodeURIComponent(
      `Website enquiry — ${values.projectType}`,
    );
    const body = encodeURIComponent(
      `Name: ${values.name}\nPhone: ${values.phone || "-"}\nEmail: ${values.email || "-"}\nProject type: ${values.projectType}\n\n${values.message}`,
    );

    window.location.href = `${site.emailHref}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  function fieldProps(name: keyof typeof values) {
    return {
      value: values[name],
      onChange: (
        e: React.ChangeEvent<
          HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >,
      ) => setValues((v) => ({ ...v, [name]: e.target.value })),
    };
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block font-display text-sm font-semibold uppercase tracking-[0.08em] text-stone"
          >
            Name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={inputClasses}
            style={{
              borderColor: errors.name
                ? "var(--color-brick)"
                : "var(--color-line)",
            }}
            {...fieldProps("name")}
          />
          {errors.name ? (
            <p id="name-error" className="mt-1.5 text-sm text-brick">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="projectType"
            className="mb-1.5 block font-display text-sm font-semibold uppercase tracking-[0.08em] text-stone"
          >
            Project type
          </label>
          <select
            id="projectType"
            className={inputClasses}
            style={{ borderColor: "var(--color-line)" }}
            {...fieldProps("projectType")}
          >
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-1.5 block font-display text-sm font-semibold uppercase tracking-[0.08em] text-stone"
          >
            Phone
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={inputClasses}
            style={{
              borderColor: errors.phone
                ? "var(--color-brick)"
                : "var(--color-line)",
            }}
            {...fieldProps("phone")}
          />
          {errors.phone ? (
            <p id="phone-error" className="mt-1.5 text-sm text-brick">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block font-display text-sm font-semibold uppercase tracking-[0.08em] text-stone"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClasses}
            style={{
              borderColor: errors.email
                ? "var(--color-brick)"
                : "var(--color-line)",
            }}
            {...fieldProps("email")}
          />
          {errors.email ? (
            <p id="email-error" className="mt-1.5 text-sm text-brick">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block font-display text-sm font-semibold uppercase tracking-[0.08em] text-stone"
        >
          Tell us about the job
        </label>
        <textarea
          id="message"
          rows={4}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={inputClasses}
          style={{
            borderColor: errors.message
              ? "var(--color-brick)"
              : "var(--color-line)",
          }}
          {...fieldProps("message")}
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-sm text-brick">
            {errors.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        className="mt-2 inline-flex items-center justify-center bg-brick px-6 py-3.5 font-display text-base font-semibold uppercase tracking-wide text-stone transition-colors hover:bg-brick-dark"
      >
        Send enquiry
      </button>

      {status === "sent" ? (
        <p className="text-sm text-stone/80">
          Opening your email app with this filled in — if it doesn&apos;t
          open, email {site.email} directly or call {site.phone}.
        </p>
      ) : (
        <p className="text-xs text-stone/50">
          Sends straight to Shane&apos;s inbox. Prefer to talk it through?
          Call {site.phone}.
        </p>
      )}
    </form>
  );
}
