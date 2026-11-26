import { Guestbook } from "@/components/guestbook";
import { getPublishedProjects } from "@/lib/portal-server";
import { contactEmail, ownerGithub, projectAuthor, projects } from "@/lib/projects";

export const dynamic = "force-dynamic";

const releaseDate = new Intl.DateTimeFormat("zh-CN", {
  year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "America/Los_Angeles",
});

export default async function HomePage() {
  const published = await getPublishedProjects().catch(() => projects);

  return (
    <div className="site">
      <header className="topbar">
        <a className="wordmark" href="/" aria-label="0-0.cc 首页">
          <span className="wordmark-icon" aria-hidden="true">0–0</span>
          <span>0-0.cc</span>
        </a>
        <nav aria-label="首页导航">
          <a href="#about">关于</a><a href="#projects">项目</a><a href="#guestbook">留言板</a>
        </nav>
      </header>

      <main className="dashboard">
        <div className="directory">
          <section id="about" className="intro" aria-labelledby="site-title">
            <div className="intro-grid" aria-hidden="true"><span></span><span></span><span></span></div>
            <div className="intro-content">
              <p className="intro-label">CONG 的项目门户</p>
              <h1 id="site-title">0-0<span>.cc</span></h1>
              <p className="intro-description">收录 JK 节点网络、FPGA 结构和相机实验。<br className="wide-break" />你可以打开项目、查看源码，或在首页留言。</p>
              <div className="contact">
                <span>找到我</span>
                <a href={ownerGithub}>GitHub</a>
                <a href={"mailto:" + contactEmail}>{contactEmail}</a>
              </div>
            </div>
          </section>
          <section id="projects" className="projects" aria-labelledby="projects-title">
            <div className="section-header">
              <h2 id="projects-title">项目导航</h2>
              <span>4 个项目</span>
            </div>
            <div className="project-grid">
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
                    <div className="project-details">
                      <span>{projectAuthor}</span>
                      <span title="洛杉矶当地时间">最近发布 <time dateTime={project.releasedAt}>{releaseDate.format(new Date(project.releasedAt))}</time></span>
                    </div>
                    <div className="project-links">
                      <a href={project.url}>项目站点</a><a href={project.github}>GitHub</a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
        <Guestbook />
      </main>
      <footer className="footer"><span>0-0.cc</span><a href="/admin">站主管理</a></footer>
    </div>
  );
}
