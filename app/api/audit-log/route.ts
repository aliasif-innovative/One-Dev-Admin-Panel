import { NextResponse } from "next/server";
import { clearAuditLog, getAuditLog } from "@/lib/storage";

export async function GET() {
  try {
    const logs = await getAuditLog();
    return NextResponse.json(logs);
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to load audit log", details: String(err) },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    await clearAuditLog();
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to clear audit log", details: String(err) },
      { status: 500 }
    );
  }
}
