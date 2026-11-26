# 0-0.cc

CONG 的项目门户。首页、公开留言和站主管理页面运行在 ChatGPT Sites。数据库使用 D1，头像文件使用 R2。源代码在 `app/`、`components/` 和 `lib/`。

## 本地运行

使用 Node.js 22.13 或更新版本。执行 `npm ci` 和 `npm run build`，再将 `drizzle/` 中的 SQL 按顺序应用于本地 D1：

```sh
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_fixed_carmella_unuscione.sql
npm run start
```

Sites 负责生产数据库迁移、登录和存储绑定。设置 `PORTAL_OWNER_EMAIL` 为站主管理账号使用的 ChatGPT 邮箱。生产密钥通过 Sites 的环境变量管理。留言限流使用 `PORTAL_RATE_SECRET`。

## 项目发布通知

项目发布流程在 Sites 返回 `type=publish` 且 `status=succeeded` 的部署记录后，用该记录调用通知脚本。每个项目有独立的 `PORTAL_NOTIFY_<PROJECT>` 密钥，由发布环境安全注入。脚本从 stdin 读取部署记录，验证记录对应的 Sites 项目，并在临时失败时重试。门户对重复和过时的通知保留已确认时间。

```sh
node scripts/notify-project-release.mjs jkrd7 < successful-deployment.json
```

项目键为 `jkrd7`、`ov9281`、`fabric`、`modelshow`。可用 `PORTAL_RELEASE_ORIGIN` 指定通知目标。发布流水线必须执行该步骤，通过其他入口直接部署时需要让该入口也调用通知。
