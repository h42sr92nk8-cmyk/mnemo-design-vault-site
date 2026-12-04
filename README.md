# Mnemo Design Vault

Mnemo Design Vault is a native Windows design asset manager written in Rust. Capture originals from the browser or desktop, let an AI agent classify references, then let Codex, Claude Code, Antigravity or a script work with the same local library through a standalone JSON CLI.

Mnemo 是 Windows 本機設計素材庫。玻璃球從目前畫面收下素材，Agent 寫回分類與標籤，其他工具可以搜尋同一座庫並取得原檔路徑。畫廊以 GPU 渲染縮圖，搜尋使用本機索引。

- 解壓整個 ZIP 後，雙擊 `Start-Mnemo.cmd` 開啟素材庫。[下載 Windows x64 基礎版](https://github.com/h42sr92nk8-cmyk/mnemo-design-vault-site/releases/latest/download/Mnemo-Windows-x64-base.zip) · [版本說明與源碼](https://github.com/h42sr92nk8-cmyk/mnemo-design-vault-site/releases/latest)
- [操作展示](https://h42sr92nk8-cmyk.github.io/mnemo-design-vault-site/) 以原創素材及模擬動畫展示無界抓、Agent 分類與跨 Agent 協作，展示的介面依照 Windows 桌面版布局。[功能介紹](https://h42sr92nk8-cmyk.github.io/mnemo-design-vault-site/#features) 可單獨查看各項操作。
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
