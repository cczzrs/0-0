import { env } from "cloudflare:workers";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { getDb } from "@/db";
import { releases } from "@/db/schema";
import { projects } from "./projects";

export async function isOwner() {
  const owner = env.PORTAL_OWNER_EMAIL?.trim().toLowerCase();
  const user = await getChatGPTUser();
  return Boolean(owner && user?.email.trim().toLowerCase() === owner);
}

export async function getPublishedProjects() {
  const records = await getDb().select().from(releases).all();
  const latest = new Map(records.map((record) => [record.projectId, record.releasedAt]));
  return projects.map((project) => ({ ...project, releasedAt: latest.get(project.id) ?? project.releasedAt }));
}
