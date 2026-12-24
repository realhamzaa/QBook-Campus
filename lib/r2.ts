import { S3Client, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";

let client: S3Client | null = null;

function cfg() {
  return {
    endpoint: process.env.R2_ENDPOINT!,
    bucket: process.env.R2_BUCKET_NAME!,
    publicUrl: (process.env.R2_PUBLIC_URL ?? "").replace(/\/$/, ""),
    accessKey: process.env.R2_ACCESS_KEY_ID!,
    secretKey: process.env.R2_SECRET_ACCESS_KEY!,
  };
}

export function r2Client(): S3Client {
  if (client) return client;
  const c = cfg();
  if (!c.accessKey || !c.secretKey) throw new Error("R2 credentials missing");
  client = new S3Client({
    region: "auto",
    endpoint: c.endpoint,
    forcePathStyle: true,
    credentials: { accessKeyId: c.accessKey, secretAccessKey: c.secretKey },
  });
  return client;
}

export function r2PublicUrl(key: string): string {
  return `${cfg().publicUrl}/${key.replace(/^\//, "")}`;
}

export function r2KeyFromUrl(urlOrKey: string): string {
  const base = cfg().publicUrl + "/";
  if (urlOrKey.startsWith(base)) return urlOrKey.slice(base.length);
  return urlOrKey.replace(/^\//, "");
}

export async function r2Upload(buffer: Buffer, key: string, contentType: string): Promise<string> {
  await r2Client().send(new PutObjectCommand({ Bucket: cfg().bucket, Key: key, Body: buffer, ContentType: contentType }));
  return r2PublicUrl(key);
}

export async function r2Delete(urlOrKey: string): Promise<void> {
  const key = r2KeyFromUrl(urlOrKey);
  if (!key) return;
  await r2Client().send(new DeleteObjectCommand({ Bucket: cfg().bucket, Key: key })).catch(() => {});
}

export function mimeForExt(ext?: string): string {
  const m: Record<string, string> = {
    pdf: "application/pdf", doc: "application/msword",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ppt: "application/vnd.ms-powerpoint", pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp",
  };
  return m[(ext ?? "").toLowerCase().replace(".", "")] ?? "application/octet-stream";
}
