"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, LoaderCircle, UploadCloud } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { requestSteps, services } from "@/lib/constants";
import { requestSchema, type RequestFormValues } from "@/lib/validation";
import { formatCurrency } from "@/lib/utils";

const serviceOptions = services.map((service) => service.title);
const extraOptions = [
  "Mockups",
  "Print-ready exports",
  "Brand strategy",
  "Social kit",
  "Packaging dielines",
  "Video cutdowns",
];
const stepFields: Array<Array<keyof RequestFormValues>> = [
  ["name", "email", "phone"],
  ["serviceType"],
  ["description", "referenceLinks"],
  ["budget", "deadline"],
  [],
];
const maxFileSize = 10 * 1024 * 1024;
const allowedFileTypes = ["application/pdf", "image/jpeg", "image/png", "image/svg+xml"];

type ApiSuccess = {
  message: string;
  delivery?: {
    database?: boolean;
    email?: boolean;
    localInbox?: boolean;
  };
};

export function RequestForm() {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const form = useForm<RequestFormValues>({
    resolver: zodResolver(requestSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      serviceType: "Customized T-Shirt Printing",
      options: [],
      description: "",
      referenceLinks: [],
      budget: 50000,
      deadline: "",
      files: [],
      captchaToken: "",
      website: "",
    },
    mode: "onChange",
  });

  const currentValues = form.watch();
  const reviewLinks = useMemo(
    () => currentValues.referenceLinks.filter(Boolean),
    [currentValues.referenceLinks],
  );

  async function onSubmit(values: RequestFormValues) {
    setSubmitting(true);
    form.clearErrors("root");

    try {
      const formData = new FormData();
      formData.append("payload", JSON.stringify(values));
      selectedFiles.forEach((file) => formData.append("files", file));

      const response = await fetch("/api/requests", {
        method: "POST",
        body: formData,
      });

      const result = (await response.json()) as ApiSuccess | { error?: string };

      if (!response.ok) {
        throw new Error("error" in result && result.error ? result.error : "Unable to submit request.");
      }

      const successResult = result as ApiSuccess;
      const channels = [];
      if (successResult.delivery?.database) channels.push("database");
      if (successResult.delivery?.email) channels.push("email");
      if (successResult.delivery?.localInbox) channels.push("local backend inbox");

      setSubmittedMessage(
        channels.length > 0
          ? `Request received and delivered via ${channels.join(", ")}.`
          : "Request received successfully.",
      );
      form.reset();
      setSelectedFiles([]);
      setStep(0);
    } catch (error) {
      form.setError("root", {
        message:
          error instanceof Error
            ? error.message
            : "We couldn't submit your request right now. Please try again in a moment.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function nextStep() {
    const valid = await form.trigger(stepFields[step], { shouldFocus: true });
    if (valid) {
      setStep((value) => Math.min(value + 1, requestSteps.length - 1));
    }
  }

  function previousStep() {
    setStep((value) => Math.max(value - 1, 0));
  }

  function handleFiles(files: File[]) {
    const invalidFile = files.find((file) => file.size > maxFileSize || !allowedFileTypes.includes(file.type));

    if (invalidFile) {
      form.setError("root", {
        message: "Only PDF, JPG, PNG, and SVG files up to 10MB are allowed.",
      });
      return;
    }

    setSelectedFiles(files);
  }

  return (
    <div className="glass-panel rounded-[34px] p-5 sm:p-8">
      <div className="mb-8 flex flex-wrap gap-3">
        {requestSteps.map((label, index) => (
          <div
            key={label}
            className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.18em] transition ${
              index === step ? "bg-blueframe text-white" : "border border-slate-200 bg-white/80 text-slate-700"
            }`}
          >
            {label}
          </div>
        ))}
      </div>

      {submittedMessage ? (
        <div className="rounded-[28px] border border-emerald-300 bg-emerald-50 p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100">
            <Check className="h-6 w-6 text-emerald-600" />
          </div>
          <h3 className="mt-5 font-display text-3xl text-slate-950">Request received</h3>
          <p className="mt-3 text-sm leading-7 text-slate-700">{submittedMessage}</p>
          <button
            type="button"
            onClick={() => setSubmittedMessage(null)}
            className="mt-6 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-900"
          >
            Submit another request
          </button>
        </div>
      ) : (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <input
            {...form.register("website")}
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.24 }}
              className="space-y-5"
            >
              {step === 0 && (
                <>
                  <Field label="Full Name" error={form.formState.errors.name?.message}>
                    <input {...form.register("name")} className={inputClass} placeholder="Your full name" />
                  </Field>
                  <Field label="Email Address" error={form.formState.errors.email?.message}>
                    <input {...form.register("email")} className={inputClass} placeholder="name@example.com" />
                  </Field>
                  <Field label="Phone Number" error={form.formState.errors.phone?.message}>
                    <input {...form.register("phone")} className={inputClass} placeholder="+91 98765 43210" />
                  </Field>
                </>
              )}

              {step === 1 && (
                <>
                  <Field label="Selected Service" error={form.formState.errors.serviceType?.message}>
                    <select {...form.register("serviceType")} className={inputClass}>
                      {serviceOptions.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Additional Needs">
                    <div className="grid gap-3 sm:grid-cols-2">
                      {extraOptions.map((option) => (
                        <label
                          key={option}
                          className="flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-200 bg-white/75 px-4 py-3 text-sm text-slate-700"
                        >
                          <input
                            type="checkbox"
                            value={option}
                            checked={currentValues.options.includes(option)}
                            onChange={(event) => {
                              const next = event.target.checked
                                ? [...currentValues.options, option]
                                : currentValues.options.filter((item) => item !== option);
                              form.setValue("options", next, { shouldValidate: true });
                            }}
                            className="h-4 w-4 accent-[#4db2ff]"
                          />
                          {option}
                        </label>
                      ))}
                    </div>
                  </Field>
                </>
              )}

              {step === 2 && (
                <>
                  <Field label="Project Description" error={form.formState.errors.description?.message}>
                    <textarea
                      {...form.register("description")}
                      className={`${inputClass} min-h-36 resize-none`}
                      placeholder="Tell us what you need, the audience, references, and any production constraints."
                    />
                  </Field>
                  <Field label="Reference Links">
                    <div className="space-y-3">
                      {[0, 1, 2].map((index) => (
                        <input
                          key={index}
                          value={currentValues.referenceLinks[index] ?? ""}
                          onChange={(event) => {
                            const next = [...currentValues.referenceLinks];
                            next[index] = event.target.value.trim();
                            form.setValue(
                              "referenceLinks",
                              next.filter((item) => item !== undefined && item !== ""),
                              {
                                shouldValidate: true,
                              },
                            );
                          }}
                          className={inputClass}
                          placeholder="https://"
                        />
                      ))}
                    </div>
                  </Field>
                  <Field label="File Upload">
                    <label className="flex cursor-pointer flex-col items-center justify-center rounded-[24px] border border-dashed border-blueframe/30 bg-blueframe/5 px-6 py-10 text-center transition hover:border-blueframe/60 hover:bg-blueframe/10">
                      <UploadCloud className="h-7 w-7 text-blueframe" />
                      <span className="mt-4 text-sm text-slate-900">Drop files or browse</span>
                      <span className="mt-2 text-xs text-slate-700">PDF, JPG, PNG, SVG up to 10MB each</span>
                      <input
                        type="file"
                        multiple
                        className="hidden"
                        accept=".pdf,.jpg,.jpeg,.png,.svg"
                        onChange={(event) => handleFiles(Array.from(event.target.files ?? []))}
                      />
                    </label>
                    {selectedFiles.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {selectedFiles.map((file) => (
                          <span
                            key={`${file.name}-${file.size}`}
                            className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-700"
                          >
                            {file.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </Field>
                </>
              )}

              {step === 3 && (
                <>
                  <Field label="Budget Range">
                    <div className="rounded-[24px] border border-slate-200 bg-white/75 px-5 py-5">
                      <div className="flex items-center justify-between text-sm text-slate-700">
                        <span>Estimated budget</span>
                        <span className="font-medium text-slate-950">{formatCurrency(currentValues.budget)}</span>
                      </div>
                      <input
                        type="range"
                        min={2000}
                        max={500000}
                        step={1000}
                        value={currentValues.budget}
                        onChange={(event) =>
                          form.setValue("budget", Number(event.target.value), { shouldValidate: true })
                        }
                        className="mt-5 w-full accent-[#4db2ff]"
                      />
                    </div>
                  </Field>
                  <Field label="Deadline" error={form.formState.errors.deadline?.message}>
                    <input {...form.register("deadline")} type="date" className={inputClass} />
                  </Field>
                </>
              )}

              {step === 4 && (
                <div className="space-y-4 rounded-[28px] border border-slate-200 bg-white/70 p-5">
                  <ReviewItem label="Name" value={currentValues.name} />
                  <ReviewItem label="Email" value={currentValues.email} />
                  <ReviewItem label="Phone" value={currentValues.phone} />
                  <ReviewItem label="Service" value={currentValues.serviceType} />
                  <ReviewItem label="Extras" value={currentValues.options.join(", ") || "None selected"} />
                  <ReviewItem label="Budget" value={formatCurrency(currentValues.budget)} />
                  <ReviewItem label="Deadline" value={currentValues.deadline || "Flexible"} />
                  <ReviewItem label="References" value={reviewLinks.join(", ") || "None added"} />
                  <ReviewItem label="Files" value={selectedFiles.map((file) => file.name).join(", ") || "None uploaded"} />
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-7 text-slate-700">
                    {currentValues.description || "No description entered."}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {form.formState.errors.root?.message && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">
              {form.formState.errors.root.message}
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
            <button
              type="button"
              onClick={previousStep}
              disabled={step === 0}
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-900 transition disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </button>

            {step < requestSteps.length - 1 ? (
              <button
                type="button"
                onClick={nextStep}
                className="inline-flex items-center justify-center rounded-full bg-blueframe px-5 py-3 text-sm font-medium text-white transition hover:shadow-glow"
              >
                Continue
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center rounded-full bg-blueframe px-5 py-3 text-sm font-medium text-white transition hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : null}
                Submit request
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-3 block text-sm font-medium text-slate-800">{label}</span>
      {children}
      {error ? <span className="mt-2 block text-xs text-rose-500">{error}</span> : null}
    </label>
  );
}

function ReviewItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-xs uppercase tracking-[0.18em] text-slate-700">{label}</span>
      <span className="text-sm text-slate-700">{value}</span>
    </div>
  );
}

const inputClass =
  "w-full rounded-[22px] border border-slate-200 bg-white/85 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blueframe/60 focus:bg-white";
