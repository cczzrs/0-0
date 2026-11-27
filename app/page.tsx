import { Guestbook } from "@/components/guestbook";
import { ProjectLayout } from "@/components/project-layout";
import { getPublishedProjects } from "@/lib/file-store";
import { contactEmail, ownerGithub, projectAuthor, projects } from "@/lib/projects";

export const dynamic = "force-dynamic";

const releaseDate = new Intl.DateTimeFormat("zh-CN", {
  year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "America/Los_Angeles",
});

export default async function HomePage() {
  const published = await getPublishedProjects().catch(() => projects);

  return (
    <main className="site home-layout">
      <section id="about" className="intro" aria-labelledby="site-title">
        <div className="intro-content">
          <h1 id="site-title">0-0.cc</h1>
          <div className="intro-info">
            <p className="intro-description">CONG 的项目门户，收录 JK 节点网络、FPGA 结构和相机实验。</p>
            <div className="contact">
              <span>找到我</span>
              <a href={ownerGithub}>GitHub</a>
              <a href={"mailto:" + contactEmail}>{contactEmail}</a>
            </div>
          </div>
        </div>
      </section>
      <ProjectLayout>
        {published.map((project) => (
          <article className="project-card" key={project.id}>
            <a className="project-cover" href={project.url} aria-label={"打开 " + project.name}>
              {/* These are small static screenshots of the four published project sites. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={"/projects/" + project.id + ".jpg"} alt="" width="640" height="400" />
            </a>
            <div className="project-content">
              <h3><a href={project.url}>{project.name}</a></h3>
              <p>{project.description}</p>
              <div className="project-meta">
                <div className="project-details">
                  <span>{projectAuthor}</span>
                  <span title="洛杉矶当地时间">最近发布 <time dateTime={project.releasedAt}>{releaseDate.format(new Date(project.releasedAt))}</time></span>
                </div>
                <div className="project-links">
                  <a href={project.siteUrl}>项目站点</a>
                  <a href={project.github}>GitHub</a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </ProjectLayout>
      <Guestbook />
    </main>
  );
}
