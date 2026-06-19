import { NextResponse } from "next/server";
import { updateRequestStatus } from "@/lib/server/persist-request";

export const runtime = "nodejs";

const allowedStatuses = ["pending", "in progress", "completed"] as const;

function isAuthorized(request: Request) {
  const key = request.headers.get("x-admin-key");
  return Boolean(process.env.ADMIN_API_KEY && key === process.env.ADMIN_API_KEY);
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const body = (await request.json()) as { status?: string };

  if (!body.status || !allowedStatuses.includes(body.status as (typeof allowedStatuses)[number])) {
    return NextResponse.json({ error: "Invalid status." }, { status: 400 });
  }

  const { id } = await params;
  const updated = await updateRequestStatus(id, body.status as (typeof allowedStatuses)[number]);

  if (!updated) {
    return NextResponse.json({ error: "Request not found." }, { status: 404 });
  }

  return NextResponse.json({ request: updated });
}
