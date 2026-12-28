# Mnemo Design Vault

Mnemo Design Vault is a native Windows design asset manager written in Rust. Capture media from supported browser pages or add local files, organize references with a configured agent, and query the same local vault through a standalone JSON CLI.

Mnemo 是 Windows 本機設計素材庫。配對瀏覽器擴充後可採集支援的網頁素材，完成模型設定後可使用 Agent 整理。外部工具可以用 CLI 搜尋同一座庫並取得原檔路徑。

- 解壓整個 ZIP 後，雙擊 `Start-Mnemo.cmd` 開啟素材庫。[下載 Windows x64 基礎版](https://github.com/h42sr92nk8-cmyk/mnemo-design-vault-site/releases/latest/download/Mnemo-Windows-x64-base.zip) · [版本說明與源碼](https://github.com/h42sr92nk8-cmyk/mnemo-design-vault-site/releases/latest)
- [操作展示](https://h42sr92nk8-cmyk.github.io/mnemo-design-vault-site/) · [項目模式](https://h42sr92nk8-cmyk.github.io/mnemo-design-vault-site/projects.html) · [版本進度](https://h42sr92nk8-cmyk.github.io/mnemo-design-vault-site/#updates)
- [Windows v0.1.26](https://github.com/h42sr92nk8-cmyk/mnemo-design-vault-site/releases/tag/v0.1.26) 支援墨滴原位提問與追問、雙圖同步對比，以及建築、服裝、環境項目。請將瀏覽器擴充更新至 0.13.0。
- [一鍵複製 Agent 配置](https://h42sr92nk8-cmyk.github.io/mnemo-design-vault-site/#agent-setup) 支援自訂 CLI 與素材庫路徑。
- [Agent 接入指南](agent-quickstart.md) 說明可用指令、素材庫路徑及查詢方式。
- [Agent 文件索引](https://h42sr92nk8-cmyk.github.io/mnemo-design-vault-site/llms.txt) 提供純文字入口。

## Agent Quickstart

在 GitHub 使用下方區塊右上角的複製按鈕，再貼到有本機執行權限的 Agent。

```text
請接入這台 Windows 已安裝的 Mnemo Design Vault。從 PATH 或安裝目錄找到 mnemo.exe。
先執行 mnemo schema --json，再對我指定的既有素材庫執行 mnemo --vault PATH doctor --json。
我若未指定路徑，依序查 MNEMO_VAULT_DIR、桌面選定的素材庫和 %LOCALAPPDATA%\MnemoDesignVault\vault。
回報可用性後等我的操作指示。後續按 schema 使用 search、get 或 export-path。編輯前讀取最新 revision。
```

本倉庫收錄展示站與接入文件。[主程式倉庫（需 GitHub 存取權）](https://github.com/h42sr92nk8-cmyk/mnemo-design-vault)

展示站程式碼採用 [Mozilla Public License 2.0](LICENSE)。
