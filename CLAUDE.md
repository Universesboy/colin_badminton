# CLAUDE.md

## 提交前必跑

交付 PR 前按顺序跑完，全部通过才算完成，结果写进 PR 的「测试」段：
1. `CI=false npm run build`（与 Pages 部署一致，约 12 秒；这个仓库没有自动化测试）
2. 改了页面时，用手机宽度（375px）打开 `build/` 检查一遍

第 1 步也在 CI（`.github/workflows/ci.yml`）里跑。合并到 main 会自动部署 colinbadminton.com。

然后本地审查：运行 `/code-review`；diff 改到 `.github/sensitive-paths.txt` 里的路径时，再跑 `/security-review`。

审查最多 3 轮（审查 → 修复 = 1 轮）。第 2 轮起只审上一轮之后的新改动，不重复已报过的问题；同一类问题一次修完所有出现处。3 轮后仍有 Important 没解决，就停下，在 PR 里写清剩余问题和另一种实现思路，交给 Colin 决定。原因：后面几轮多半在挑早就存在的代码，连续卡住通常说明思路要换。

PR 描述用 `.github/pull_request_template.md`，「审查记录」里那一行 `审查：轮次=…；Important=…（已修 …）；Nit=…` 保持原格式，经验库靠它统计审查效果。


## 合并后跟进（确认上线）

PR 合并不等于上线（经验库 EXP-0051）。你开的 PR 由你跟到上线：
1. 开 PR 后订阅它的动态；CI 失败、冲突自己修；带 needs-colin 的告诉 Colin 在等他做什么。
2. 合并后 30 分钟内确认上线：运行 `python ../experience-hub/tools/ship_watch.py --repo colin_badminton --no-branches`（没有 `../experience-hub` 就先 clone），要看到一次成功的部署 run 包含合并提交。合并到 main（含 colin-ok 自动合并）会自动跑 Pages 部署（Actions 里叫「Deploy」，文件 static.yml），等它跑完。
3. 部署后打开 https://colinbadminton.com 冒烟；能测的改动实际点一遍。
4. 在线程里回报一行：「已上线：部署 run 链接 + 提交短号」，或「未上线：卡在哪 + Colin 要做的一步（附链接）」。确认上线之前不说「完成」。

兜底：每天早上 experience-hub 的「上线状态看板」issue 汇总所有仓库的未合并、未上线、部署失败和定时任务失败，新问题会 @Colin（`tools/ship_watch.py`）。

## 敏感改动

改到 `.github/sensitive-paths.txt` 里的路径（域名与部署、用到 API 密钥的脚本和 CI）时，`Sensitive paths` 检查会加 `needs-colin` 标签并失败，等 Colin 本人加 `colin-ok`。Colin 加 `colin-ok` 就是同意合并并上线：`Merge on colin-ok` workflow 会在被标记的提交上重跑构建、squash 合并并启动 Pages 部署，部署结果由 `deploy-notify.yml` 在 PR 下 @Colin。Agent 不给 PR 加 `colin-ok`，不合并、也不开 auto-merge 带 `needs-colin` 的 PR；Colin 说「全部合并」时，也要把这类 PR 单独列出来等他点名确认。审查规则见 `REVIEW.md`。
