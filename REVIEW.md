# 审查规则（colinbadminton.com）

给 `/code-review`、`/security-review` 和以后的云端 Code Review 用。合并到 main 就会自动部署网站，所以审查重点是「上线后页面坏不坏」。

## 这里什么算 Important
- 上线就坏：构建失败、某个路由 404、`CNAME` 丢失导致域名失效、`scripts/route-pages.js` 漏掉新页面。
- 密钥泄露：`YT_API_KEY` 或任何密钥进了前端代码、构建产物或日志；`.env` 被写入内容后提交（这是公开仓库）。
- 自动提交失控：每日视频数据任务会写坏 `src/data` 的格式，或在没有变化时也提交、触发部署。
- 可访问性倒退：`useMotionPrefs` 不再尊重系统「减少动态效果」设置，3D/动画在手机上卡死或遮挡内容。
- 移动端：375px 宽度下布局溢出、按钮点不到。

## 每次必查
- diff 改到 `.github/sensitive-paths.txt` 里的路径时，逐条说明风险。
- 新增页面已加进 `scripts/route-pages.js`，直接访问该地址不是 404。
- 新增图片和视频走过 `scripts/optimize_media.py`，没有提交未压缩的大文件。

## 不要报
- 现有的 lint 警告（构建用 `CI=false` 就是为了不把它们当错误）。
- `package-lock.json`、`build/`。
- Nit 每次最多 5 条。

## 每条发现的格式
写明 `file:line`、会出什么错（触发条件 → 结果）、怎么修。说不出具体触发条件的，不要报成 Important。
