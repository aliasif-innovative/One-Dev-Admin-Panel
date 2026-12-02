"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
  Menu,
  X,
} from "lucide-react";
import { AuditLogEntry, EnquiryItem, SiteContent } from "@/lib/types";
import { AdminTabId, DashboardView } from "./DashboardView";
import { InboxView } from "./InboxView";
import { ProjectsEditor } from "./ProjectsEditor";
import {
  AboutPurposeEditor,
  EvidenceVideoEditor,
  HeroMarqueeEditor,
  StandardEditor,
} from "./HomeSectionEditors";
import { HomeSectionEditor } from "./HomeSectionEditor";
import {
  BookingFormEditor,
  ChromeAnd404Editor,
  ContactSectionEditor,
} from "./FormsAndChromeEditors";
import {
  AuditLogView,
  SeoManagerView,
  SettingsThemeEditor,
} from "./ConfigEditors";

export function AdminApp({
  initialAuthenticated,
  initialContent,
  initialEnquiries,
  initialLogs,
}: {
  initialAuthenticated: boolean;
  initialContent: SiteContent;
  initialEnquiries: EnquiryItem[];
  initialLogs: AuditLogEntry[];
}) {
  const [signedIn, setSignedIn] = useState(initialAuthenticated);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [fieldsUnlocked, setFieldsUnlocked] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTabId>("dashboard");
  const [selectedProjectSlug, setSelectedProjectSlug] = useState<string | null>(
    null
  );
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [content, setContent] = useState<SiteContent>(initialContent);
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>(initialEnquiries);
  const [logs, setLogs] = useState<AuditLogEntry[]>(initialLogs);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoginError("");
    const formData = new FormData(e.currentTarget);
    const emailValue = String(formData.get("admin_email") ?? loginEmail).trim();
    const passwordValue = String(formData.get("admin_password") ?? loginPassword);

    if (!emailValue || !passwordValue) {
      setLoginError("Please enter both email and password.");
      return;
    }
    setLoggingIn(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailValue, password: passwordValue }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Invalid email or password.");
        return;
      }
      setSignedIn(true);
    } catch {
      setLoginError("Could not reach authentication server.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth", { method: "DELETE" });
    setSignedIn(false);
    setLoginEmail("");
    setLoginPassword("");
    setLoginError("");
  }

  async function refreshAuditLogs() {
    try {
      const res = await fetch("/api/audit-log");
      if (res.ok) {
        setLogs(await res.json());
      }
    } catch {
      // ignore
    }
  }

  async function handleSaveContent(
    nextContent: SiteContent,
    moduleName: string,
    recordId: string,
    summary: string
  ) {
    setSaving(true);
    try {
      const res = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: nextContent,
          module: moduleName,
          recordId,
          summary,
          payload: { module: moduleName, recordId, summary },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save");
      setContent(data.content);
      await refreshAuditLogs();
      showToast("Saved! Live website & SEO updated.");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error saving changes");
    } finally {
      setSaving(false);
    }
  }

  async function handleResetContent() {
    if (
      !window.confirm(
        "Restore all website text, images, and SEO settings back to the original live One Developers site?"
      )
    ) {
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/content?action=reset", { method: "POST" });
      const data = await res.json();
      if (res.ok && data.content) {
        setContent(data.content);
        await refreshAuditLogs();
        showToast("Restored original live site defaults.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdateEnquiry(
    id: string,
    status: EnquiryItem["status"]
  ) {
    const res = await fetch("/api/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    const data = await res.json();
    if (res.ok && data.enquiries) {
      setEnquiries(data.enquiries);
      await refreshAuditLogs();
      showToast(`Marked enquiry as ${status}.`);
    }
  }

  async function handleDeleteEnquiry(id: string) {
    const res = await fetch(`/api/enquiries?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (res.ok && data.enquiries) {
      setEnquiries(data.enquiries);
      await refreshAuditLogs();
      showToast("Enquiry deleted.");
    }
  }

  async function handleClearLogs() {
    const res = await fetch("/api/audit-log", { method: "DELETE" });
    if (res.ok) {
      setLogs([]);
      showToast("Audit log cleared.");
    }
  }

  const unreadCount = enquiries.filter((e) => e.status === "unread").length;

  const contentNav: Array<{ id: AdminTabId; label: string }> = [
    { id: "home", label: "Home" },
    { id: "projects", label: "Projects" },
    { id: "hero", label: "Hero & Marquee" },
    { id: "about", label: "About & Purpose" },
    { id: "standard", label: "Our Standard" },
    { id: "evidence", label: "Evidence & Video" },
    { id: "contact", label: "Contact Section" },
    { id: "booking", label: "Booking Form" },
    { id: "chrome", label: "Header, Footer & 404" },
  ];

  const configNav: Array<{ id: AdminTabId; label: string }> = [
    { id: "seo", label: "SEO & Meta" },
    { id: "settings", label: "Settings" },
    { id: "audit", label: "Audit log" },
  ];

  function selectTab(id: AdminTabId) {
    setActiveTab(id);
    if (id !== "projects") {
      setSelectedProjectSlug(null);
    }
    setMobileNavOpen(false);
  }

  // LOGIN GATE — styled in One Developers Petrol + Rosewood + Sandstone + Bone + Outfit font
  if (!signedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#112226] p-4 font-[family-name:var(--font-outfit)]">
        <div className="w-full max-w-md rounded-2xl border border-[#25434b] bg-[#162b30] p-8 shadow-2xl">
          <div className="mb-6 flex items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={content.siteSettings.footer.logoFullUrl}
              alt={content.siteSettings.brandName}
              className="h-11 w-auto rounded-md bg-white p-1.5"
            />
          </div>

          <h1 className="text-xl font-semibold text-[#ede8e0]">
            Welcome back
          </h1>
          <p className="mt-1 text-sm text-[#9cb0b5]">
            Sign in to manage your website content, projects, and SEO.
          </p>

          <form onSubmit={handleLogin} noValidate autoComplete="off" className="mt-6 space-y-4">
            {loginError && (
              <div className="rounded-lg border border-[#b95365]/60 bg-[#5b2c36]/40 px-3.5 py-2.5 text-xs text-[#f5ccd3]">
                {loginError}
              </div>
            )}

            <label className="block space-y-1.5">
              <span className="block text-xs font-medium text-[#dfd7cb]">
                Email
              </span>
              <input
                type="text"
                inputMode="email"
                name="admin_email"
                autoComplete="off"
                readOnly={!fieldsUnlocked}
                onFocus={() => setFieldsUnlocked(true)}
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@onedevelopers.pk"
                className="w-full rounded-lg border border-[#c9b49b]/50 bg-[#ede8e0] px-3.5 py-2.5 text-sm font-medium text-[#112226] placeholder-[#6e6a63] outline-none transition focus:border-[#5b2c36]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="block text-xs font-medium text-[#dfd7cb]">
                Password
              </span>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="admin_password"
                  autoComplete="new-password"
                  readOnly={!fieldsUnlocked}
                  onFocus={() => setFieldsUnlocked(true)}
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-[#c9b49b]/50 bg-[#ede8e0] py-2.5 pl-3.5 pr-10 text-sm font-medium text-[#112226] placeholder-[#6e6a63] outline-none transition focus:border-[#5b2c36]"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-2.5 text-black transition hover:opacity-70"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-black" />
                  ) : (
                    <Eye className="h-4 w-4 text-black" />
                  )}
                </button>
              </div>
            </label>

            <button
              type="submit"
              disabled={loggingIn}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#6b323e] py-2.5 text-sm font-semibold text-[#ede8e0] ring-1 ring-[#c9b49b]/30 transition hover:bg-[#823d4c] disabled:opacity-60"
            >
              {loggingIn && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{loggingIn ? "Signing in..." : "Sign in"}</span>
            </button>
          </form>

          <p className="mt-6 border-t border-[#25434b] pt-4 text-center text-[11px] text-[#8ea3a8]">
            {content.siteSettings.locationTag} · Content Management System
          </p>
        </div>
      </div>
    );
  }

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#0d1b1e] px-4 py-5">
      <div className="space-y-6">
        {/* Official One Developers Logo in Sidebar */}
        <div className="flex items-center justify-between px-1">
          <button
            type="button"
            onClick={() => selectTab("dashboard")}
            className="flex items-center text-left"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={content.siteSettings.footer.logoFullUrl}
              alt={content.siteSettings.brandName}
              className="h-9 w-auto rounded-md bg-white p-1"
            />
          </button>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            className="rounded p-1 text-[#9cb0b5] hover:text-[#ede8e0] lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Primary */}
        <nav className="space-y-1">
          <button
            type="button"
            onClick={() => selectTab("dashboard")}
            className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-xs font-medium transition ${
              activeTab === "dashboard"
                ? "bg-[#1a3339] text-[#c9b49b]"
                : "text-[#b6c5c9] hover:text-[#ede8e0]"
            }`}
          >
            <span>Dashboard</span>
          </button>

          <button
            type="button"
            onClick={() => selectTab("inbox")}
            className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-xs font-medium transition ${
              activeTab === "inbox"
                ? "bg-[#1a3339] text-[#c9b49b]"
                : "text-[#b6c5c9] hover:text-[#ede8e0]"
            }`}
          >
            <span>Inbox</span>
            {unreadCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#c9b49b] px-1.5 text-[10px] font-bold text-[#112226]">
                {unreadCount}
              </span>
            )}
          </button>
        </nav>

        {/* CONTENT */}
        <div>
          <p className="mb-2 px-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#758d93]">
            Content
          </p>
          <nav className="space-y-0.5">
            {contentNav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTab(item.id)}
                className={`flex w-full items-center rounded-md px-2.5 py-1.5 text-left text-xs font-medium transition ${
                  activeTab === item.id
                    ? "bg-[#1a3339] text-[#c9b49b]"
                    : "text-[#b6c5c9] hover:text-[#ede8e0]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* CONFIG */}
        <div>
          <p className="mb-2 px-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#758d93]">
            Config
          </p>
          <nav className="space-y-0.5">
            {configNav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTab(item.id)}
                className={`flex w-full items-center rounded-md px-2.5 py-1.5 text-left text-xs font-medium transition ${
                  activeTab === item.id
                    ? "bg-[#1a3339] text-[#c9b49b]"
                    : "text-[#b6c5c9] hover:text-[#ede8e0]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Preview Link */}
        <div className="px-1">
          <a
            href="/preview"
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center justify-between rounded-lg border border-[#c9b49b]/35 bg-[#162b30] px-3 py-2 text-xs font-medium text-[#c9b49b] transition hover:border-[#c9b49b] hover:bg-[#1a3339]"
          >
            <span>Preview Live Site</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Bottom user section */}
      <div className="border-t border-[#213940] px-2 pt-4">
        <p className="truncate text-[11px] text-[#8ea3a8]">
          admin@onedevelopers.pk
        </p>
        <button
          type="button"
          onClick={handleLogout}
          className="mt-1.5 text-xs text-[#c9b49b] hover:text-[#ede8e0]"
        >
          Sign out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#112226] font-[family-name:var(--font-outfit)] text-[#ede8e0]">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-60 shrink-0 border-r border-[#213940] lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">
          {sidebarContent}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-64 border-r border-[#213940] bg-[#0d1b1e]">
            {sidebarContent}
          </div>
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMobileNavOpen(false)}
            className="flex-1 bg-black/60"
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Top Bar */}
        <header className="flex items-center justify-between border-b border-[#213940] bg-[#0d1b1e] px-4 py-3 lg:hidden">
          <div className="flex items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={content.siteSettings.footer.logoFullUrl}
              alt={content.siteSettings.brandName}
              className="h-8 w-auto rounded-md bg-white p-1"
            />
          </div>
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            className="rounded-md border border-[#25434b] p-1.5 text-[#ede8e0]"
          >
            <Menu className="h-4 w-4" />
          </button>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-8 sm:px-8">
          {activeTab === "dashboard" && (
            <DashboardView
              content={content}
              enquiries={enquiries}
              onNavigate={selectTab}
              onSelectProject={(slug) => setSelectedProjectSlug(slug)}
            />
          )}
          {activeTab === "inbox" && (
            <InboxView
              enquiries={enquiries}
              onUpdateStatus={handleUpdateEnquiry}
              onDelete={handleDeleteEnquiry}
            />
          )}
          {activeTab === "projects" && (
            <ProjectsEditor
              content={content}
              selectedSlug={selectedProjectSlug}
              onSelectSlug={setSelectedProjectSlug}
              onSave={handleSaveContent}
              saving={saving}
            />
          )}
          {activeTab === "hero" && (
            <HeroMarqueeEditor
              content={content}
              onSave={handleSaveContent}
              saving={saving}
            />
          )}
          {activeTab === "about" && (
            <AboutPurposeEditor
              content={content}
              onSave={handleSaveContent}
              saving={saving}
            />
          )}
          {activeTab === "standard" && (
            <StandardEditor
              content={content}
              onSave={handleSaveContent}
              saving={saving}
            />
          )}
          {activeTab === "evidence" && (
            <EvidenceVideoEditor
              content={content}
              onSave={handleSaveContent}
              saving={saving}
            />
          )}
          {activeTab === "contact" && (
            <ContactSectionEditor
              content={content}
              onSave={handleSaveContent}
              saving={saving}
            />
          )}
          {activeTab === "booking" && (
            <BookingFormEditor
              content={content}
              onSave={handleSaveContent}
              saving={saving}
            />
          )}
          {activeTab === "home" && (
            <HomeSectionEditor
              content={content}
              onSave={handleSaveContent}
              saving={saving}
            />
          )}
          {activeTab === "chrome" && (
            <ChromeAnd404Editor
              content={content}
              onSave={handleSaveContent}
              saving={saving}
            />
          )}
          {activeTab === "seo" && (
            <SeoManagerView
              content={content}
              onSave={handleSaveContent}
              saving={saving}
            />
          )}
          {activeTab === "settings" && (
            <SettingsThemeEditor
              content={content}
              onSave={handleSaveContent}
              onReset={handleResetContent}
              saving={saving}
            />
          )}
          {activeTab === "audit" && (
            <AuditLogView logs={logs} onClear={handleClearLogs} />
          )}
        </main>
      </div>

      {/* Floating Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-lg border border-[#c9b49b]/50 bg-[#162b30] px-4 py-2.5 text-xs font-medium text-[#ede8e0] shadow-xl">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#c9b49b]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
