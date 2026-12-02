import { NextRequest, NextResponse } from "next/server";
import {
  appendAuditLog,
  getSiteContent,
  resetSiteContent,
  saveSiteContent,
} from "@/lib/storage";
import { SiteContent } from "@/lib/types";

export async function GET() {
  try {
    const content = await getSiteContent();
    return NextResponse.json(content);
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to load site content", details: String(err) },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      content?: SiteContent;
      module?: string;
      recordId?: string;
      summary?: string;
      payload?: unknown;
    };

    if (!body.content) {
      return NextResponse.json({ error: "Missing content payload" }, { status: 400 });
    }

    const saved = await saveSiteContent(body.content);
    await appendAuditLog({
      module: body.module || "content",
      recordId: body.recordId || "1",
      summary: body.summary || "Updated website content",
      payload: body.payload ?? { updated: body.module || "siteContent" },
    });

    return NextResponse.json({ ok: true, content: saved });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to save site content", details: String(err) },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    if (searchParams.get("action") === "reset") {
      const fresh = await resetSiteContent();
      return NextResponse.json({ ok: true, content: fresh });
    }
    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to reset site content", details: String(err) },
      { status: 500 }
    );
  }
}
