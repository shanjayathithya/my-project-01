import DOMPurify from "isomorphic-dompurify";

function sanitizeString(value: unknown) {
  if (typeof value !== "string") return value;
  return DOMPurify.sanitize(value.trim());
}

export function sanitizePayload(payload: Record<string, unknown>) {
  return {
    ...payload,
    name: sanitizeString(payload.name),
    email: sanitizeString(payload.email),
    phone: sanitizeString(payload.phone),
    serviceType: sanitizeString(payload.serviceType),
    description: sanitizeString(payload.description),
    deadline: sanitizeString(payload.deadline),
    captchaToken: sanitizeString(payload.captchaToken),
    website: sanitizeString(payload.website),
    options: Array.isArray(payload.options) ? payload.options.map(sanitizeString) : [],
    referenceLinks: Array.isArray(payload.referenceLinks)
      ? payload.referenceLinks.map(sanitizeString).filter(Boolean)
      : [],
    files: Array.isArray(payload.files)
      ? payload.files.map((file) =>
          typeof file === "object" && file
            ? {
                name: sanitizeString((file as Record<string, unknown>).name),
                type: sanitizeString((file as Record<string, unknown>).type),
                size: Number((file as Record<string, unknown>).size ?? 0),
                url: sanitizeString((file as Record<string, unknown>).url),
                isImage: Boolean((file as Record<string, unknown>).isImage),
                storage:
                  (file as Record<string, unknown>).storage === "cloudinary" ? "cloudinary" : "local",
              }
            : null,
        ).filter(Boolean)
      : [],
    budget: Number(payload.budget),
  };
}
