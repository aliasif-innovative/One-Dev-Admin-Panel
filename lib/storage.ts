import fs from "fs/promises";
import path from "path";
import {
  DEFAULT_AUDIT_LOG,
  DEFAULT_ENQUIRIES,
  DEFAULT_SITE_CONTENT,
} from "./default-content";
import { AuditLogEntry, EnquiryItem, SiteContent } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const CONTENT_FILE = path.join(DATA_DIR, "site-content.json");
const ENQUIRIES_FILE = path.join(DATA_DIR, "enquiries.json");
const AUDIT_FILE = path.join(DATA_DIR, "audit-log.json");

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJsonOrSeed<T>(filePath: string, fallback: T): Promise<T> {
  await ensureDataDir();
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    await fs.writeFile(filePath, JSON.stringify(fallback, null, 2), "utf-8");
    return structuredClone(fallback);
  }
}

function fillMissingDefaults<T>(defaults: T, current: unknown): T {
  if (
    defaults === null ||
    typeof defaults !== "object" ||
    Array.isArray(defaults)
  ) {
    return (current !== undefined ? current : defaults) as T;
  }
  if (current === null || typeof current !== "object" || Array.isArray(current)) {
    return structuredClone(defaults);
  }
  const result: Record<string, unknown> = { ...(current as Record<string, unknown>) };
  for (const [key, defVal] of Object.entries(defaults as Record<string, unknown>)) {
    if (result[key] === undefined) {
      result[key] = structuredClone(defVal);
    } else if (
      defVal !== null &&
      typeof defVal === "object" &&
      !Array.isArray(defVal)
    ) {
      result[key] = fillMissingDefaults(defVal, result[key]);
    }
  }
  return result as T;
}

export async function getSiteContent(): Promise<SiteContent> {
  const loaded = await readJsonOrSeed<SiteContent>(
    CONTENT_FILE,
    DEFAULT_SITE_CONTENT
  );
  const merged = fillMissingDefaults(DEFAULT_SITE_CONTENT, loaded);
  const defaultMarqueeById = new Map(
    DEFAULT_SITE_CONTENT.marquee.items.map((item) => [item.id, item])
  );
  merged.marquee.items = merged.marquee.items.map((item) => {
    const def = defaultMarqueeById.get(item.id);
    return {
      ...item,
      imageUrl: item.imageUrl ?? def?.imageUrl ?? "",
      imageAlt: item.imageAlt ?? def?.imageAlt ?? item.text,
    };
  });
  return merged;
}

export async function saveSiteContent(content: SiteContent): Promise<SiteContent> {
  await ensureDataDir();
  await fs.writeFile(CONTENT_FILE, JSON.stringify(content, null, 2), "utf-8");
  return content;
}

export async function resetSiteContent(): Promise<SiteContent> {
  await ensureDataDir();
  const fresh = structuredClone(DEFAULT_SITE_CONTENT);
  await fs.writeFile(CONTENT_FILE, JSON.stringify(fresh, null, 2), "utf-8");
  await appendAuditLog({
    module: "system",
    recordId: "reset",
    summary: "Restored all website content to original live defaults",
    payload: { resetAt: new Date().toISOString() },
  });
  return fresh;
}

export async function getEnquiries(): Promise<EnquiryItem[]> {
  return readJsonOrSeed<EnquiryItem[]>(ENQUIRIES_FILE, DEFAULT_ENQUIRIES);
}

export async function saveEnquiries(enquiries: EnquiryItem[]): Promise<EnquiryItem[]> {
  await ensureDataDir();
  await fs.writeFile(ENQUIRIES_FILE, JSON.stringify(enquiries, null, 2), "utf-8");
  return enquiries;
}

export async function getAuditLog(): Promise<AuditLogEntry[]> {
  return readJsonOrSeed<AuditLogEntry[]>(AUDIT_FILE, DEFAULT_AUDIT_LOG);
}

export async function appendAuditLog(entry: {
  module: string;
  recordId: string;
  summary: string;
  payload: unknown;
}): Promise<AuditLogEntry> {
  const logs = await getAuditLog();
  let serialized = "";
  try {
    serialized = JSON.stringify(entry.payload);
  } catch {
    serialized = String(entry.payload);
  }
  const preview = serialized.length > 140 ? `${serialized.slice(0, 140)}...` : serialized;

  const newEntry: AuditLogEntry = {
    id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
    module: entry.module,
    recordId: entry.recordId,
    summary: entry.summary,
    payloadPreview: preview,
  };

  const nextLogs = [newEntry, ...logs].slice(0, 200);
  await ensureDataDir();
  await fs.writeFile(AUDIT_FILE, JSON.stringify(nextLogs, null, 2), "utf-8");
  return newEntry;
}

export async function clearAuditLog(): Promise<void> {
  await ensureDataDir();
  await fs.writeFile(AUDIT_FILE, JSON.stringify([], null, 2), "utf-8");
}
