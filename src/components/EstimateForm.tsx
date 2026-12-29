"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { contactConfig } from "@/data/contactConfig";
import { trackLeadConversion } from "@/lib/analytics";
import {
  CameraIcon,
  CheckCircleIcon,
  MessageIcon,
} from "@/components/Icons";

const WEB3FORMS_HCAPTCHA_SITEKEY = "50b2fe65-b00b-4b9e-ad62-3ba471098be2";

declare global {
  interface Window {
    hcaptcha?: {
      render: (
        container: HTMLElement,
        params: {
          sitekey: string;
          theme?: "light" | "dark";
          size?: "normal" | "compact";
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => string | number;
      reset?: (widgetId?: string | number) => void;
    };
  }
}

interface EstimateFormProps {
  defaultProjectType?: string;
  idPrefix?: string;
  compact?: boolean;
}

const PROJECT_TYPES = [
  "Custom / Other",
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
  address: string;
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
    address: "",
    projectType: defaultProjectType,
    details: "",
  });
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted" | "error">("idle");
  const [submitMode, setSubmitMode] = useState<"endpoint" | "direct">("endpoint");
  const [serverError, setServerError] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const captchaContainerRef = useRef<HTMLDivElement | null>(null);
  const captchaWidgetIdRef = useRef<string | number | null>(null);
  const isWeb3Forms = contactConfig.formConfig.provider === "web3forms";

  useEffect(() => {
    if (!isWeb3Forms) return;
    let cancelled = false;

    const mountWidget = () => {
      if (
        cancelled ||
        !captchaContainerRef.current ||
        captchaWidgetIdRef.current !== null ||
        !window.hcaptcha
      ) {
        return;
      }
      captchaWidgetIdRef.current = window.hcaptcha.render(
        captchaContainerRef.current,
        {
          sitekey: WEB3FORMS_HCAPTCHA_SITEKEY,
          theme: "light",
          size: "normal",
          callback: (token: string) => {
            setCaptchaToken(token);
            setServerError("");
          },
          "expired-callback": () => setCaptchaToken(""),
          "error-callback": () => setCaptchaToken(""),
        }
      );
    };

    if (window.hcaptcha) {
      mountWidget();
    } else {
      const existing = document.querySelector<HTMLScriptElement>(
        'script[src*="js.hcaptcha.com/1/api.js"]'
      );
      if (existing) {
        existing.addEventListener("load", mountWidget);
      } else {
        const script = document.createElement("script");
        script.src = "https://js.hcaptcha.com/1/api.js?render=explicit";
        script.async = true;
        script.defer = true;
        script.addEventListener("load", mountWidget);
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
    };
  }, [isWeb3Forms]);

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
    if (!values.address.trim()) {
      nextErrors.address = "Please enter your address.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function buildSummaryMessage() {
    const lines = [
      `Free Estimate Request (${values.projectType})`,
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Address: ${values.address.trim()}`,
      values.details.trim() ? `Details: ${values.details.trim()}` : null,
      files.length > 0
        ? `Photos: ${files.map((f) => f.name).join(", ")}`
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

    const endpoint = contactConfig.formConfig.endpoint;

    if (!endpoint) {
      trackLeadConversion(values.projectType);
      setSubmitMode("direct");
      setStatus("submitted");
      return;
    }

    if (isWeb3Forms && !captchaToken) {
      setServerError("Please complete the quick verification check below.");
      return;
    }

    setStatus("submitting");
    try {
      let response: Response;

      if (isWeb3Forms && files.length === 0) {
        response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: contactConfig.formConfig.web3formsAccessKey,
            from_name: "Seattle Premium Decks website",
            subject: `Free Estimate: ${values.address.trim()}`,
            name: values.name.trim(),
            phone: values.phone.trim(),
            address: values.address.trim(),
            project_type: values.projectType,
            message: values.details.trim() || "Estimate request from website",
            "h-captcha-response": captchaToken,
          }),
        });
      } else {
        const formData = new FormData();
        if (isWeb3Forms && contactConfig.formConfig.web3formsAccessKey) {
          formData.append("access_key", contactConfig.formConfig.web3formsAccessKey);
          formData.append("from_name", "Seattle Premium Decks website");
          if (captchaToken) {
            formData.append("h-captcha-response", captchaToken);
          }
        }
        formData.append("subject", `Free Estimate: ${values.address.trim()}`);
        formData.append("name", values.name.trim());
        formData.append("phone", values.phone.trim());
        formData.append("address", values.address.trim());
        formData.append("project_type", values.projectType);
        formData.append("message", values.details.trim() || "Estimate request from website");
        files.forEach((file) => {
          formData.append("attachment", file);
        });

        response = await fetch(endpoint, {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        });
      }

      const result = await response.json().catch(() => null);
      if (!response.ok || (result && result.success === false)) {
        const apiMsg =
          result && typeof result.message === "string" ? result.message : "";
        throw new Error(apiMsg || "Unable to submit your request right now.");
      }

      trackLeadConversion(values.projectType);
      setSubmitMode("endpoint");
      setStatus("submitted");
    } catch (err) {
      setStatus("error");
      if (isWeb3Forms && window.hcaptcha?.reset && captchaWidgetIdRef.current !== null) {
        window.hcaptcha.reset(captchaWidgetIdRef.current);
        setCaptchaToken("");
      }
      const detail = err instanceof Error && err.message ? ` (${err.message})` : "";
      setServerError(
        `Could not send right now${detail}. Please call or text ${contactConfig.phoneDisplay}.`
      );
    }
  }

  if (status === "submitted") {
    const summaryText = buildSummaryMessage();
    const smsDirectHref = `sms:+12063502525?&body=${encodeURIComponent(summaryText)}`;
    const mailtoDirectHref = `mailto:${contactConfig.email}?subject=${encodeURIComponent(
      `Free Estimate Request - ${values.address.trim()}`
    )}&body=${encodeURIComponent(summaryText)}`;

    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-md border border-pine-700/30 bg-pine-50 p-5 text-ink"
      >
        <div className="flex items-start gap-3">
          <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-pine-700" />
          <div className="space-y-3">
            <h3 className="font-heading text-lg font-bold text-ink">
              {submitMode === "endpoint"
                ? `Thanks, ${values.name.trim()}. We got your request.`
                : `Ready to send, ${values.name.trim()}.`}
            </h3>
            <p className="text-sm text-ink-secondary">
              {submitMode === "endpoint"
                ? `${contactConfig.ownerName} will reach out to ${values.phone.trim()} shortly.`
                : `Send your summary directly to ${contactConfig.ownerName} by text or email for the fastest reply.`}
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={smsDirectHref}
                className="inline-flex h-10 items-center gap-2 rounded-md bg-cedar-600 px-4 text-sm font-semibold text-white hover:bg-cedar-700"
              >
                <MessageIcon className="h-4 w-4" />
                <span>Send via Text</span>
              </a>
              <a
                href={mailtoDirectHref}
                className="inline-flex h-10 items-center rounded-md border border-line-strong bg-white px-4 text-sm font-semibold text-ink hover:border-ink"
              >
                Email
              </a>
              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setFiles([]);
                }}
                className="inline-flex h-10 items-center px-2 text-xs font-medium text-ink-muted underline underline-offset-4 hover:text-ink"
              >
                Edit
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const inputClass =
    "h-11 w-full rounded-md border border-line bg-white px-3.5 text-sm text-ink placeholder:text-ink-muted/65 focus:border-ink focus:outline-none";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="mb-1 block text-xs font-semibold text-ink-secondary"
          >
            Name <span className="text-cedar-600">*</span>
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${idPrefix}-name-error` : undefined}
            className={inputClass}
          />
          {errors.name && (
            <p id={`${idPrefix}-name-error`} className="mt-1 text-xs text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="mb-1 block text-xs font-semibold text-ink-secondary"
          >
            Phone <span className="text-cedar-600">*</span>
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
            className={inputClass}
          />
          {errors.phone && (
            <p id={`${idPrefix}-phone-error`} className="mt-1 text-xs text-red-700">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className={`grid gap-3.5 ${compact ? "grid-cols-1" : "sm:grid-cols-2"}`}>
        <div>
          <label
            htmlFor={`${idPrefix}-address`}
            className="mb-1 block text-xs font-semibold text-ink-secondary"
          >
            Address <span className="text-cedar-600">*</span>
          </label>
          <input
            id={`${idPrefix}-address`}
            name="address"
            type="text"
            required
            autoComplete="street-address"
            value={values.address}
            onChange={handleChange}
            placeholder="Your Seattle address"
            aria-invalid={Boolean(errors.address)}
            aria-describedby={
              errors.address ? `${idPrefix}-address-error` : undefined
            }
            className={inputClass}
          />
          {errors.address && (
            <p
              id={`${idPrefix}-address-error`}
              className="mt-1 text-xs text-red-700"
            >
              {errors.address}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-projectType`}
            className="mb-1 block text-xs font-semibold text-ink-secondary"
          >
            Project
          </label>
          <select
            id={`${idPrefix}-projectType`}
            name="projectType"
            value={values.projectType}
            onChange={handleChange}
            className={inputClass}
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-details`}
          className="mb-1 block text-xs font-semibold text-ink-secondary"
        >
          Notes <span className="font-normal text-ink-muted">(optional)</span>
        </label>
        <textarea
          id={`${idPrefix}-details`}
          name="details"
          rows={2}
          value={values.details}
          onChange={handleChange}
          placeholder="Approx. size, cedar or composite, old deck removal..."
          className="w-full rounded-md border border-line bg-white px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/65 focus:border-ink focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
        <label
          htmlFor={`${idPrefix}-photos`}
          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
        >
          <CameraIcon className="h-4 w-4 text-cedar-600" />
          <span>
            {files.length > 0
              ? `${files.length} photo${files.length > 1 ? "s" : ""} attached`
              : "Attach yard photos (optional)"}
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

      {isWeb3Forms && (
        <div className="pt-1">
          <div ref={captchaContainerRef} />
        </div>
      )}

      {serverError && (
        <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-xs font-medium text-red-800">
          {serverError}
        </p>
      )}

      <div className="pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          data-cta="estimate-submit"
          className="cta-heartbeat inline-flex h-12 w-full items-center justify-center whitespace-nowrap rounded-md bg-cedar-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-cedar-700 disabled:opacity-60"
        >
          {status === "submitting" ? "Sending..." : "Free Estimate"}
        </button>
      </div>
    </form>
  );
}
