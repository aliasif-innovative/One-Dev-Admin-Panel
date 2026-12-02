"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, Phone, Trash2 } from "lucide-react";
import { EnquiryItem } from "@/lib/types";
import { Card, SectionHeader } from "./AdminPrimitives";

export function InboxView({
  enquiries,
  onUpdateStatus,
  onDelete,
}: {
  enquiries: EnquiryItem[];
  onUpdateStatus: (id: string, status: EnquiryItem["status"]) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [filter, setFilter] = useState<"all" | "unread" | "Booking" | "Contact">(
    "all"
  );

  const filtered = enquiries.filter((item) => {
    if (filter === "unread") return item.status === "unread";
    if (filter === "Booking") return item.type === "Booking";
    if (filter === "Contact")
      return item.type === "Contact" || item.type === "Hero Quick Enquiry";
    return true;
  });

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Inbox"
        description="Messages sent from the Contact form, Hero quick enquiry bar, and One Signature Tower Booking form."
        rightSlot={
          <div className="flex flex-wrap gap-1.5 rounded-lg border border-[#25434b] bg-[#162b30] p-1">
            {(["all", "unread", "Contact", "Booking"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-md px-3 py-1 text-xs font-medium capitalize transition ${
                  filter === tab
                    ? "bg-[#c9b49b] text-[#112226]"
                    : "text-[#a8b8bc] hover:text-[#ede8e0]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        }
      />

      {filtered.length === 0 ? (
        <Card>
          <p className="text-sm text-[#a8b8bc]">No messages match this filter.</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => (
            <Card key={item.id} className="space-y-3">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {item.status === "unread" && (
                      <span className="rounded-full bg-[#c9b49b] px-2 py-0.5 text-[10px] font-bold uppercase text-[#112226]">
                        New
                      </span>
                    )}
                    <span className="text-sm font-semibold text-[#ede8e0]">
                      {item.name}
                    </span>
                    <span className="rounded bg-[#0e1d21] px-2 py-0.5 text-[11px] text-[#dfd7cb]">
                      {item.type}
                    </span>
                    {item.interest && (
                      <span className="rounded bg-[#112226] px-2 py-0.5 text-[11px] text-[#9cb0b5]">
                        {item.interest}
                      </span>
                    )}
                    {item.projectTitle && (
                      <span className="rounded border border-[#c9b49b]/35 bg-[#5b2c36]/40 px-2 py-0.5 text-[11px] text-[#ede8e0]">
                        {item.projectTitle}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#9cb0b5]">
                    {item.email && (
                      <span className="inline-flex items-center gap-1">
                        <Mail className="h-3.5 w-3.5" />
                        {item.email}
                      </span>
                    )}
                    {item.phone && (
                      <span className="inline-flex items-center gap-1">
                        <Phone className="h-3.5 w-3.5" />
                        {item.phone}
                      </span>
                    )}
                    {item.cnic && <span>CNIC: {item.cnic}</span>}
                    <span>
                      {new Date(item.createdAt).toLocaleString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {item.status !== "read" && (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(item.id, "read")}
                      className="inline-flex items-center gap-1 rounded-md border border-[#294851] bg-[#0e1d21] px-2.5 py-1 text-xs text-[#ede8e0] hover:border-[#c9b49b]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#c9b49b]" />
                      Mark Read
                    </button>
                  )}
                  {item.status !== "replied" && (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(item.id, "replied")}
                      className="rounded-md bg-[#6b323e] px-2.5 py-1 text-xs font-semibold text-[#ede8e0] hover:bg-[#823d4c]"
                    >
                      Mark Replied
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    className="inline-flex items-center gap-1 rounded-md border border-[#7c3743]/60 px-2.5 py-1 text-xs text-[#f0b4be] hover:bg-[#5b2c36]/40"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>

              {item.unitDetails && (
                <p className="rounded-md bg-[#0e1d21] px-3 py-2 text-xs text-[#ede8e0]">
                  <strong className="text-[#c9b49b]">Unit:</strong>{" "}
                  {item.unitDetails}
                </p>
              )}
              <p className="text-sm leading-relaxed text-[#dfd7cb]">
                {item.message}
              </p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
