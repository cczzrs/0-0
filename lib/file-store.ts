import { env } from "cloudflare:workers";
import { projects } from "./projects";

export type StoredMessage = {
  id: number;
  submissionId: string;
  message: string;
  name: string | null;
  location: string | null;
  avatar: string | null;
  avatarImage: string | null;
  createdAt: string;
  ownerIpHash: string | null;
  deleted: boolean;
};

type Release = { projectId: string; deploymentId: string; releasedAt: string };
export type SiteData = {
  schemaVersion: 1;
  legacyImported?: boolean;
  nextId: number;
  messages: StoredMessage[];
  releases: Release[];
};

const dataKey = "portal/data.json";

export function getBucket() {
  if (!env.BUCKET) throw new Error("The Site R2 binding is unavailable.");
  return env.BUCKET;
}

function emptyData(): SiteData {
  return { schemaVersion: 1, nextId: 1, messages: [], releases: [] };
}

export async function readSiteData() {
  const object = await getBucket().get(dataKey);
  if (!object) return { data: emptyData(), etag: null };
  const data = await object.json<SiteData>();
  if (data.schemaVersion !== 1 || !Array.isArray(data.messages) || !Array.isArray(data.releases)) {
    throw new Error("Unsupported portal JSON.");
  }
  return { data, etag: object.etag };
}

// Conditional writes retry the operation against the latest JSON after concurrent edits.
export async function changeSiteData<T>(change: (data: SiteData) => T | Promise<T>): Promise<T> {
  for (let attempt = 0; attempt < 8; attempt++) {
    const { data, etag } = await readSiteData();
    const result = await change(data);
    const written = await getBucket().put(dataKey, JSON.stringify(data), {
      httpMetadata: { contentType: "application/json" },
      onlyIf: etag ? { etagMatches: etag } : { etagDoesNotMatch: "*" },
    });
    if (written) return result;
  }
  throw new Error("Concurrent portal changes could not be saved.");
}

export async function getPublishedProjects() {
  const { data } = await readSiteData();
  const latest = new Map(data.releases.map((record) => [record.projectId, record.releasedAt]));
  return projects.map((project) => ({ ...project, releasedAt: latest.get(project.id) ?? project.releasedAt }));
}

export async function matchesSecret(actual: string, expected: string | undefined) {
  if (!expected) return false;
  const encoder = new TextEncoder();
  const [first, second] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(actual)),
    crypto.subtle.digest("SHA-256", encoder.encode(expected)),
  ]);
  const compare = new Uint8Array(second);
  return new Uint8Array(first).reduce((difference, value, index) => difference | (value ^ compare[index]), 0) === 0;
}

export async function requestIpHash(request: Request) {
  const ip = request.headers.get("cf-connecting-ip");
  if (!ip) return null;
  if (!env.PORTAL_IP_SECRET) throw new Error("IP ownership secret is unavailable.");
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(env.PORTAL_IP_SECRET),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const digest = await crypto.subtle.sign("HMAC", key, encoder.encode(ip));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}
