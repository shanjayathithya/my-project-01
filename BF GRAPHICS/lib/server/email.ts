import nodemailer from "nodemailer";

import type { UploadedFile } from "@/lib/types";

type EmailReadyRequest = {
  id: string;
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  description: string;
  budget: number;
  deadline: string;
  options: string[];
  referenceLinks?: string[];
  files?: UploadedFile[];
};

function createTransport() {
  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : undefined;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !port || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

export function isEmailConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_PORT &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.ADMIN_EMAIL &&
      (process.env.MAIL_FROM || process.env.SMTP_USER),
  );
}

export async function sendRequestEmails(payload: EmailReadyRequest) {
  const transporter = createTransport();
  const adminEmail = process.env.ADMIN_EMAIL;
  const sender = process.env.MAIL_FROM ?? process.env.SMTP_USER;

  if (!transporter || !adminEmail || !sender) {
    return;
  }

  await Promise.all([
    transporter.sendMail({
      from: sender,
      to: adminEmail,
      replyTo: payload.email,
      subject: `New BlueFrame request: ${payload.serviceType}`,
      text: [
        `Request ID: ${payload.id}`,
        `Name: ${payload.name}`,
        `Email: ${payload.email}`,
        `Phone: ${payload.phone}`,
        `Service: ${payload.serviceType}`,
        `Budget: ${payload.budget}`,
        `Deadline: ${payload.deadline}`,
        `Options: ${payload.options.join(", ") || "None"}`,
        `Files: ${payload.files?.map((file) => `${file.name} (${file.url})`).join(", ") || "None"}`,
        `References: ${payload.referenceLinks?.join(", ") || "None"}`,
        `Description: ${payload.description}`,
      ].join("\n"),
    }),
    transporter.sendMail({
      from: sender,
      to: payload.email,
      replyTo: adminEmail,
      subject: "We received your BlueFrame Graphics request",
      text: `Hi ${payload.name},\n\nThanks for reaching out to BlueFrame Graphics. We received your request for ${payload.serviceType} and will review it shortly.\n\nRequest ID: ${payload.id}\n\nRegards,\nBlueFrame Graphics`,
    }),
  ]);
}
