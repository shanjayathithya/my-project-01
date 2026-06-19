import { randomUUID } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { v2 as cloudinary } from "cloudinary";
import type { UploadedFile } from "@/lib/types";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/svg+xml"];
const uploadsDir = path.join(process.cwd(), "data", "uploads");

function getCloudinaryEnabled() {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET,
  );
}

function configureCloudinary() {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

function sanitizeFilename(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "-");
}

async function saveLocalFile(file: File): Promise<UploadedFile> {
  await mkdir(uploadsDir, { recursive: true });
  const filename = `${randomUUID()}-${sanitizeFilename(file.name)}`;
  const filePath = path.join(uploadsDir, filename);
  const buffer = Buffer.from(await file.arrayBuffer());

  await writeFile(filePath, buffer);

  return {
    name: file.name,
    type: file.type,
    size: file.size,
    url: `/api/uploads/${filename}`,
    isImage: file.type.startsWith("image/"),
    storage: "local",
  };
}

export async function uploadFiles(files: File[]): Promise<UploadedFile[]> {
  if (!files.length) return [];

  const validFiles = files.filter((file) => file.size <= MAX_FILE_SIZE && ALLOWED_TYPES.includes(file.type));

  if (validFiles.length !== files.length) {
    throw new Error("One or more files are invalid. Please upload PDF, JPG, PNG, or SVG files up to 10MB.");
  }

  if (!getCloudinaryEnabled()) {
    return Promise.all(validFiles.map(saveLocalFile));
  }

  configureCloudinary();

  const uploads = await Promise.all(
    validFiles.map(async (file) => {
      const arrayBuffer = await file.arrayBuffer();
      const base64 = Buffer.from(arrayBuffer).toString("base64");
      const dataUri = `data:${file.type};base64,${base64}`;

      const result = await cloudinary.uploader.upload(dataUri, {
        folder: "blueframe-requests",
        resource_type: "auto",
        use_filename: true,
      });

      return {
        name: file.name,
        type: file.type,
        size: file.size,
        url: result.secure_url,
        isImage: file.type.startsWith("image/"),
        storage: "cloudinary" as const,
      };
    }),
  );

  return uploads;
}
