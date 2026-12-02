import fs from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { appendAuditLog } from "@/lib/storage";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadsDir, { recursive: true });

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const fileName = `${Date.now()}-${safeName}`;
    const filePath = path.join(uploadsDir, fileName);

    const arrayBuffer = await file.arrayBuffer();
    await fs.writeFile(filePath, Buffer.from(arrayBuffer));

    const publicUrl = `/uploads/${fileName}`;
    await appendAuditLog({
      module: "media",
      recordId: fileName,
      summary: `Uploaded file ${file.name}`,
      payload: { url: publicUrl, size: file.size, type: file.type },
    });

    return NextResponse.json({ ok: true, url: publicUrl, name: file.name });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to upload file", details: String(err) },
      { status: 500 }
    );
  }
}
