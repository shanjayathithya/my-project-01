import { NextResponse } from "next/server";
import { requestSchema } from "@/lib/validation";
import { listRequests, persistRequest } from "@/lib/server/persist-request";
import { checkRateLimit } from "@/lib/server/rate-limit";
import { sanitizePayload } from "@/lib/server/sanitize";
import { uploadFiles } from "@/lib/server/uploads";
import { isEmailConfigured, sendRequestEmails } from "@/lib/server/email";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const key = request.headers.get("x-admin-key") ?? url.searchParams.get("key");

  if (!process.env.ADMIN_API_KEY || key !== process.env.ADMIN_API_KEY) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const requests = await listRequests();
  return NextResponse.json({ requests });
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for") ?? "unknown";
  const ip = forwardedFor.split(",")[0]?.trim() || "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  }

  try {
    const formData = await request.formData();
    const payloadEntry = formData.get("payload");

    if (typeof payloadEntry !== "string") {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    const parsedPayload = JSON.parse(payloadEntry);
    const sanitizedPayload = sanitizePayload(parsedPayload);
    const validated = requestSchema.parse(sanitizedPayload);

    if (validated.website) {
      return NextResponse.json({ error: "Spam detected." }, { status: 400 });
    }

    const files = formData
      .getAll("files")
      .filter((value): value is File => value instanceof File && value.size > 0);
    const uploads = await uploadFiles(files);

    const savedRequest = await persistRequest({
      ...validated,
      files: uploads,
    });

    await sendRequestEmails(savedRequest);

    return NextResponse.json(
      {
        success: true,
        id: savedRequest.id,
        message: "Request submitted successfully.",
        delivery: {
          database: Boolean(process.env.MONGODB_URI),
          email: isEmailConfigured(),
          localInbox: !process.env.MONGODB_URI,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("REQUEST_SUBMISSION_ERROR", error);
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ error: "Unable to process request." }, { status: 500 });
  }
}
