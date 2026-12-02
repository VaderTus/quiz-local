# quiz-local

本地题库静态版：packs + 本地进度 + GitHub 手动同步。

- 入口：`quiz-app/`
- 题库：`quiz-data/manifest.json` + `banks/*.json`
- 进度：私有仓库 `VaderTus/quiz-progress` 的 `local-state.json`（不在本仓库）
- 更新题库：加 pack + 改 manifest，推送即可；不需要改 HTML。
