"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { siteConfig } from "@/data/siteConfig";
import {
  CameraIcon,
  CheckCircleIcon,
  MessageIcon,
  PhoneIcon,
} from "@/components/Icons";

interface EstimateFormProps {
  defaultProjectType?: string;
  idPrefix?: string;
  compact?: boolean;
}

const PROJECT_TYPES = [
  "Custom Wood / Cedar Deck",
  "Composite / PVC Deck (Trex, TimberTech)",
  "Full Deck Replacement / Tear-Out",
  "Deck Resurfacing Over Existing Framing",
  "Deck Stairs, Railings & Lighting",
  "Structural Deck Repair",
];

interface FormValues {
  name: string;
  phone: string;
  email: string;
  neighborhood: string;
  projectType: string;
  details: string;
}

export function EstimateForm({
  defaultProjectType = PROJECT_TYPES[0],
  idPrefix = "estimate",
  compact = false,
}: EstimateFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: "",
    phone: "",
    email: "",
    neighborhood: "",
    projectType: defaultProjectType,
    details: "",
  });
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted" | "error">("idle");
  const [submitMode, setSubmitMode] = useState<"endpoint" | "direct">("endpoint");
  const [serverError, setServerError] = useState("");

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(e.target.files || []).slice(0, 5);
    setFiles(selected);
  }

  function validate(): boolean {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};
    if (!values.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    const digits = values.phone.replace(/\D/g, "");
    if (digits.length < 10) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }
    if (!values.neighborhood.trim()) {
      nextErrors.neighborhood = "Please enter your Seattle neighborhood or ZIP code.";
    }
    if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address or leave it blank.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function buildSummaryMessage() {
    const lines = [
      `Deck Estimate Request (${values.projectType})`,
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      values.email.trim() ? `Email: ${values.email.trim()}` : null,
      `Seattle Neighborhood / ZIP: ${values.neighborhood.trim()}`,
      values.details.trim() ? `Details: ${values.details.trim()}` : null,
      files.length > 0
        ? `Photos ready to share: ${files.map((f) => f.name).join(", ")}`
        : null,
    ].filter(Boolean);
    return lines.join("\n");
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError("");

    if (!validate()) {
      return;
    }

    const endpoint = siteConfig.formConfig.endpoint;

    if (!endpoint) {
      setSubmitMode("direct");
      setStatus("submitted");
      return;
    }

    setStatus("submitting");
    try {
      const formData = new FormData();
      if (
        siteConfig.formConfig.provider === "web3forms" &&
        siteConfig.formConfig.web3formsAccessKey
      ) {
        formData.append("access_key", siteConfig.formConfig.web3formsAccessKey);
      }
      formData.append("subject", `Seattle Deck Estimate: ${values.neighborhood.trim()}`);
      formData.append("name", values.name.trim());
      formData.append("phone", values.phone.trim());
      formData.append("email", values.email.trim());
      formData.append("neighborhood", values.neighborhood.trim());
      formData.append("project_type", values.projectType);
      formData.append("details", values.details.trim());
      files.forEach((file) => {
        formData.append("attachment", file);
      });

      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Unable to submit your request right now.");
      }

      setSubmitMode("endpoint");
      setStatus("submitted");
    } catch {
      setStatus("error");
      setServerError(
        `We could not send the form right now. Please call or text ${siteConfig.phoneDisplay} directly.`
      );
    }
  }

  if (status === "submitted") {
    const summaryText = buildSummaryMessage();
    const smsDirectHref = `sms:+12063502525?&body=${encodeURIComponent(summaryText)}`;
    const mailtoDirectHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      `Deck Estimate Request - ${values.neighborhood.trim()}`
    )}&body=${encodeURIComponent(summaryText)}`;

    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-pine-700/25 bg-pine-50 p-6 text-ink"
      >
        <div className="flex items-start gap-3">
          <CheckCircleIcon className="mt-0.5 h-6 w-6 shrink-0 text-pine-700" />
          <div className="space-y-3">
            <h3 className="font-heading text-xl font-bold text-ink">
              {submitMode === "endpoint"
                ? `Thanks, ${values.name.trim()}. We got your request.`
                : `Your estimate details are ready, ${values.name.trim()}.`}
            </h3>
            <p className="text-sm leading-relaxed text-ink-secondary">
              {submitMode === "endpoint"
                ? `${siteConfig.ownerName} reviews every Seattle estimate personally and will reach out to ${values.phone.trim()} shortly to schedule your walkthrough.`
                : `Send your filled summary directly to ${siteConfig.ownerName} by text or email for the fastest reply, or call ${siteConfig.phoneDisplay} right now.`}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={smsDirectHref}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-cedar-600 px-4 text-sm font-bold text-white transition-colors hover:bg-cedar-700"
              >
                <MessageIcon className="h-4 w-4" />
                <span>Send via Text ({siteConfig.phoneDisplay})</span>
              </a>
              <a
                href={mailtoDirectHref}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-line-strong bg-surface px-4 text-sm font-bold text-ink transition-colors hover:bg-surface-muted"
              >
                <span>Open in Email</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setFiles([]);
                }}
                className="inline-flex h-11 items-center px-3 text-sm font-semibold text-ink-muted underline underline-offset-4 hover:text-ink"
              >
                Edit request
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Your Name <span className="text-cedar-600">*</span>
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            placeholder="Alex Morgan"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${idPrefix}-name-error` : undefined}
            className="h-11 w-full rounded-lg border border-line-strong bg-surface px-3.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-cedar-600 focus:outline-none"
          />
          {errors.name && (
            <p id={`${idPrefix}-name-error`} className="mt-1 text-xs font-medium text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Phone Number <span className="text-cedar-600">*</span>
          </label>
          <input
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={values.phone}
            onChange={handleChange}
            placeholder="(206) 555-0194"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${idPrefix}-phone-error` : undefined}
            className="h-11 w-full rounded-lg border border-line-strong bg-surface px-3.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-cedar-600 focus:outline-none"
          />
          {errors.phone && (
            <p id={`${idPrefix}-phone-error`} className="mt-1 text-xs font-medium text-red-700">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className={`grid gap-4 ${compact ? "grid-cols-1" : "sm:grid-cols-2"}`}>
        <div>
          <label
            htmlFor={`${idPrefix}-neighborhood`}
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Seattle Neighborhood or ZIP <span className="text-cedar-600">*</span>
          </label>
          <input
            id={`${idPrefix}-neighborhood`}
            name="neighborhood"
            type="text"
            required
            value={values.neighborhood}
            onChange={handleChange}
            placeholder="Ballard, 98107"
            aria-invalid={Boolean(errors.neighborhood)}
            aria-describedby={
              errors.neighborhood ? `${idPrefix}-neighborhood-error` : undefined
            }
            className="h-11 w-full rounded-lg border border-line-strong bg-surface px-3.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-cedar-600 focus:outline-none"
          />
          {errors.neighborhood && (
            <p
              id={`${idPrefix}-neighborhood-error`}
              className="mt-1 text-xs font-medium text-red-700"
            >
              {errors.neighborhood}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Email <span className="font-normal text-ink-muted">(Optional)</span>
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${idPrefix}-email-error` : undefined}
            className="h-11 w-full rounded-lg border border-line-strong bg-surface px-3.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-cedar-600 focus:outline-none"
          />
          {errors.email && (
            <p id={`${idPrefix}-email-error`} className="mt-1 text-xs font-medium text-red-700">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-projectType`}
          className="mb-1.5 block text-sm font-semibold text-ink"
        >
          Project Type
        </label>
        <select
          id={`${idPrefix}-projectType`}
          name="projectType"
          value={values.projectType}
          onChange={handleChange}
          className="h-11 w-full rounded-lg border border-line-strong bg-surface px-3.5 text-sm text-ink focus:border-cedar-600 focus:outline-none"
        >
          {PROJECT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-details`}
          className="mb-1.5 block text-sm font-semibold text-ink"
        >
          Project Details
        </label>
        <textarea
          id={`${idPrefix}-details`}
          name="details"
          rows={compact ? 3 : 4}
          value={values.details}
          onChange={handleChange}
          placeholder="Approximate size (for example, 12x16 ft), height off the ground, cedar vs. composite preference, and whether an old deck needs demo."
          className="w-full rounded-lg border border-line-strong bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-cedar-600 focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-photos`}
          className="mb-1.5 block text-sm font-semibold text-ink"
        >
          Attach Photos <span className="font-normal text-ink-muted">(Optional, up to 5)</span>
        </label>
        <label
          htmlFor={`${idPrefix}-photos`}
          className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-dashed border-line-strong bg-canvas px-4 py-3 text-sm text-ink-secondary transition-colors hover:border-cedar-600 hover:bg-surface-muted"
        >
          <span className="flex items-center gap-2.5">
            <CameraIcon className="h-4 w-4 shrink-0 text-cedar-600" />
            <span>
              {files.length > 0
                ? `${files.length} photo${files.length > 1 ? "s" : ""} selected: ${files
                    .map((f) => f.name)
                    .join(", ")}`
                : "Add backyard or existing deck photos (JPG, PNG, HEIC)"}
            </span>
          </span>
          <span className="shrink-0 rounded bg-surface px-2.5 py-1 text-xs font-semibold text-ink shadow-2xs">
            Choose Files
          </span>
        </label>
        <input
          id={`${idPrefix}-photos`}
          name="attachment"
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileChange}
          className="sr-only"
        />
      </div>

      {serverError && (
        <p role="alert" className="rounded-lg bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-800">
          {serverError}
        </p>
      )}

      <div
        className={`flex flex-col gap-3 pt-1 ${
          compact ? "" : "sm:flex-row sm:items-center"
        }`}
      >
        <button
          type="submit"
          disabled={status === "submitting"}
          className={`inline-flex h-12 items-center justify-center whitespace-nowrap rounded-lg bg-cedar-600 px-5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-cedar-700 disabled:opacity-60 ${
            compact ? "w-full" : "sm:flex-1"
          }`}
        >
          {status === "submitting" ? "Sending Request..." : "Request Free On-Site Estimate"}
        </button>
        <a
          href={siteConfig.phoneHref}
          className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-line-strong bg-surface px-4 text-sm font-bold text-ink transition-colors hover:bg-surface-muted"
        >
          <PhoneIcon className="h-4 w-4 text-cedar-600" />
          <span>{siteConfig.phoneDisplay}</span>
        </a>
      </div>
    </form>
  );
}
