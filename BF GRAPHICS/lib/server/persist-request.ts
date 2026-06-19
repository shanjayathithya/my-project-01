import { randomUUID } from "crypto";
import { connectToDatabase } from "@/lib/server/mongodb";
import { appendRequestFile, readRequestsFile, updateRequestFile } from "@/lib/server/file-store";
import { RequestModel } from "@/lib/server/models/request";
import type { UploadedFile } from "@/lib/types";
import type { RequestFormValues } from "@/lib/validation";

type StoredRequest = RequestFormValues & {
  id: string;
  status: "pending" | "in progress" | "completed";
  createdAt: string;
};

type StoredRecordShape = {
  _id: unknown;
  name: string;
  email: string;
  phone: string;
  serviceType: RequestFormValues["serviceType"];
  options?: string[];
  description: string;
  referenceLinks?: string[];
  files?: unknown[];
  budget: number;
  deadline: string;
  status: StoredRequest["status"];
  createdAt: string | Date;
};

export async function persistRequest(payload: RequestFormValues): Promise<StoredRequest> {
  const database = await connectToDatabase();

  if (!database) {
    const fileRecord: StoredRequest = {
      ...payload,
      id: randomUUID(),
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    await appendRequestFile(fileRecord);
    return fileRecord;
  }

  const record = await RequestModel.create({
    ...payload,
    status: "pending",
  });

  return {
    ...payload,
    id: String(record._id),
    status: record.status,
    createdAt: record.createdAt.toISOString(),
  };
}

export async function listRequests(): Promise<StoredRequest[]> {
  const database = await connectToDatabase();

  if (!database) {
    const records = await readRequestsFile<StoredRequest>();
    return records.map((record) => ({
      ...record,
      files: normalizeFiles(record.files as unknown[]),
    }));
  }

  const records = await RequestModel.find().sort({ createdAt: -1 }).lean();

  return (records as unknown as StoredRecordShape[]).map((record) => mapStoredRecord(record));
}

export async function updateRequestStatus(
  id: string,
  status: StoredRequest["status"],
): Promise<StoredRequest | null> {
  const database = await connectToDatabase();

  if (!database) {
    const updated = await updateRequestFile<StoredRequest>(id, (entry) => ({
      ...entry,
      status,
    }));

    return updated
      ? {
          ...updated,
          files: normalizeFiles(updated.files as unknown[]),
        }
      : null;
  }

  const record = await RequestModel.findByIdAndUpdate(id, { status }, { new: true }).lean();

  if (!record) {
    return null;
  }

  return mapStoredRecord(record as unknown as StoredRecordShape);
}

function mapStoredRecord(record: StoredRecordShape): StoredRequest {
  return {
    name: record.name,
    email: record.email,
    phone: record.phone,
    serviceType: record.serviceType as RequestFormValues["serviceType"],
    options: record.options ?? [],
    description: record.description,
    referenceLinks: record.referenceLinks ?? [],
    files: normalizeFiles(record.files ?? []),
    budget: record.budget,
    deadline: record.deadline,
    captchaToken: undefined,
    website: undefined,
    id: String(record._id),
    status: record.status,
    createdAt: new Date(record.createdAt).toISOString(),
  };
}

function normalizeFiles(files: unknown[]): UploadedFile[] {
  return files.flatMap((file) => {
    if (typeof file === "string") {
      return [
        {
          name: file.split("/").pop() ?? file,
          type: "application/octet-stream",
          size: 0,
          url: file,
          isImage: false,
          storage: file.startsWith("http") ? "cloudinary" : "local",
        },
      ];
    }

    if (typeof file === "object" && file) {
      const item = file as Partial<UploadedFile>;
      return [
        {
          name: item.name ?? "file",
          type: item.type ?? "application/octet-stream",
          size: item.size ?? 0,
          url: item.url ?? "",
          isImage: item.isImage ?? false,
          storage: item.storage === "cloudinary" ? "cloudinary" : "local",
        },
      ];
    }

    return [];
  });
}
