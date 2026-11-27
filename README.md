# 0-0.cc

CONG 的项目门户。网页直接由 `public/index.html`、`public/style.css` 和 `public/app.js` 编写，没有 React、Vinext 或前端依赖。`worker/index.js` 只处理 API、R2 JSON 存储和静态资源请求。

## 文件

- `public/`：门户 HTML、CSS、JavaScript、项目截图和图标。
- `worker/index.js`：留言、头像、地点、删除权限和项目发布时间 API。
- `scripts/package-site.sh`：将原始文件复制到 Sites 所需的 Worker 部署目录，不编译前端代码。
- `.openai/hosting.json`：Site ID 和 R2 绑定。

## 本地预览

直接用浏览器打开 `public/index.html` 可以查看静态排版。API 和 R2 功能需要 Sites Worker 环境。

## 数据

留言、Base64 PNG 头像、IP 所有权摘要和项目发布记录保存在 `sites-r2-store` 的 `portal/data.json`。ETag 条件写入会在并发更新时重试。同一 IP 可删除自己的留言，删除其他 IP 的留言需要 Sites 中的 `PORTAL_DELETE_KEY`。IP 摘要使用 `PORTAL_IP_SECRET` 生成，不保存原始 IP。

项目发布成功后，使用 `scripts/notify-project-release.mjs` 向门户发送成功回执。凭据从运行环境读取，不写入网页文件。
