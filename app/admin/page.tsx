import { chatGPTSignInPath, chatGPTSignOutPath, getChatGPTUser } from "../chatgpt-auth";
import { Moderator } from "@/components/moderator";
import { isOwner } from "@/lib/portal-server";

export const dynamic = "force-dynamic";
export const metadata = { title: "留言管理 · 0-0.cc", robots: { index: false, follow: false } };

export default async function AdminPage() {
  const user = await getChatGPTUser();
  const authorized = user && await isOwner();
  return (
    <div className="admin-page">
      <header className="topbar"><a className="wordmark" href="/"><span className="wordmark-icon" aria-hidden="true">0–0</span> 0-0.cc</a>{user && <a className="text-button" href={chatGPTSignOutPath("/admin")} target="_top">退出登录</a>}</header>
      <main className="admin-content">
        <h1>留言管理</h1>
        {authorized ? <Moderator /> : <div className="admin-access">
          <p>{user ? "当前账号没有管理权限。" : "请登录站主账号管理公开留言。"}</p>
          {!user && <a className="primary-button" href={chatGPTSignInPath("/admin")} target="_top">使用 ChatGPT 登录</a>}
          <a className="text-button" href="/">返回首页</a>
        </div>}
      </main>
    </div>
  );
}
