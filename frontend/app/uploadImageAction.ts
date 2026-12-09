"use server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { Buffer } from "buffer";

export async function uploadImageAction(
  formData: FormData,
  id: number,
): Promise<string | null> {
  const file = formData.get("file") as File;
  if (!file?.size) return null;
  const bytes = await file.arrayBuffer();
  /* const ext = file.name.split(".").pop(); */
  const filename = `${id}`;
  const uploadDir = path.join(process.cwd(), "public", "avatars");
  await mkdir(uploadDir, { recursive: true });
  await writeFile(path.join(uploadDir, filename), Buffer.from(bytes));
  return `/avatars/${filename}`;
}
