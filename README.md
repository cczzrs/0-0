# 0-0.cc

CONG 的项目门户。站点使用 ChatGPT Sites 托管，内容存储使用绑定 `BUCKET` 对应的 `sites-r2-store`。运行时读写 JSON 文件 `portal/data.json`，包含留言、上传头像的 PNG Base64、发送者 IP 摘要和项目发布记录。通过对象 ETag 的条件写入处理并发。每次发布不需要数据库迁移。

## 本地运行

安装依赖后执行 `npm run build`，再执行 `npm run start`。本地 R2 与站点存储相互独立。测试记录保存在临时测试环境。

## 留言删除

同一 IP 可以直接删除自己的留言。其他 IP 需要提供 `PORTAL_DELETE_KEY`。服务端使用可信请求头 `CF-Connecting-IP` 和 `PORTAL_IP_SECRET` 计算发送者摘要。环境密钥配置在 Sites，前端不包含密钥。更换 IP 后需要密钥，共用公网出口的访客视为同一 IP。

删除后清空留言、昵称、地点和头像内容，只保留防止重试重新创建的记录标识及归属摘要。上传头像与留言一起保存在 JSON 中。

## 首次迁移

旧 D1 数据通过带有 `X-Delete-Key` 的 `POST /api/import` 在站点内写入 R2。请求体包含 `messages` 和 `releases` 数组，字段与 `lib/file-store.ts` 的内容结构一致。旧留言的 `ownerIpHash` 为 `null`，其删除需要密钥。导入会保留 JSON 里已有的新留言，并按提交时间排序；重复提交记录会跳过。迁移标记确保重试不会重复导入。确认迁移后再处理旧存储。

## 项目发布通知

各项目生产发布成功后，将对应的 Sites 部署成功记录通过 stdin 交给 `scripts/notify-project-release.mjs`。项目使用各自的 `PORTAL_NOTIFY_<PROJECT>` 密钥。重复通知和晚到的旧通知不会覆盖更新的发布记录。

项目键为 `jkrd7`、`ov9281`、`fabric`、`modelshow`。可用 `PORTAL_RELEASE_ORIGIN` 指定门户地址。
