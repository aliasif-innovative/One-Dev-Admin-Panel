import { NextRequest, NextResponse } from "next/server";
import { appendAuditLog, getEnquiries, saveEnquiries } from "@/lib/storage";
import { EnquiryItem } from "@/lib/types";

export async function GET() {
  try {
    const enquiries = await getEnquiries();
    return NextResponse.json(enquiries);
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to load enquiries", details: String(err) },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<EnquiryItem>;
    if (!body.name || !body.message) {
      return NextResponse.json(
        { error: "Name and message are required" },
        { status: 400 }
      );
    }

    const enquiries = await getEnquiries();
    const created: EnquiryItem = {
      id: `enq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type: body.type || "Contact",
      name: body.name,
      email: body.email || "",
      phone: body.phone || "",
      interest: body.interest || "",
      message: body.message,
      projectTitle: body.projectTitle || "",
      unitDetails: body.unitDetails || "",
      cnic: body.cnic || "",
      status: "unread",
      emailDeliveryStatus: "sent",
      createdAt: new Date().toISOString(),
    };

    const next = [created, ...enquiries];
    await saveEnquiries(next);
    await appendAuditLog({
      module: "inbox",
      recordId: created.id,
      summary: `New ${created.type} submission from ${created.name}`,
      payload: { type: created.type, name: created.name, interest: created.interest },
    });

    return NextResponse.json({ ok: true, enquiry: created });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to create enquiry", details: String(err) },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      id: string;
      status: EnquiryItem["status"];
    };
    const enquiries = await getEnquiries();
    const updated = enquiries.map((item) =>
      item.id === body.id ? { ...item, status: body.status } : item
    );
    await saveEnquiries(updated);
    await appendAuditLog({
      module: "inbox",
      recordId: body.id,
      summary: `Marked enquiry as ${body.status}`,
      payload: body,
    });
    return NextResponse.json({ ok: true, enquiries: updated });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to update enquiry", details: String(err) },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Missing enquiry id" }, { status: 400 });
    }
    const enquiries = await getEnquiries();
    const filtered = enquiries.filter((item) => item.id !== id);
    await saveEnquiries(filtered);
    await appendAuditLog({
      module: "inbox",
      recordId: id,
      summary: `Deleted enquiry ${id}`,
      payload: { deleted: id },
    });
    return NextResponse.json({ ok: true, enquiries: filtered });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to delete enquiry", details: String(err) },
      { status: 500 }
    );
  }
}
