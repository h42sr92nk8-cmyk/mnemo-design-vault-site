# Connect an Agent to Mnemo Design Vault

Mnemo Design Vault is a Windows local-first design asset manager with browser capture, AI classification and a native JSON CLI. Codex, Claude Code, Antigravity and automation scripts can work with the same installed vault.

## 在 Windows 接入

1. 在 [接入區](https://h42sr92nk8-cmyk.github.io/mnemo-design-vault-site/#agent-setup) 點「複製 Agent 配置」，貼進能執行本機命令的 Agent。若 CLI 不在 PATH，請指定已安裝的 `mnemo.exe` 完整路徑。
2. 以使用者指定的素材庫為準。CLI 的路徑優先順序為 `--vault PATH`、`MNEMO_VAULT_DIR`、桌面在 `launcher.json` 選定的素材庫、`%LOCALAPPDATA%\MnemoDesignVault\vault`。現有素材庫的根目錄有 `vault.json`。
3. 先讀 `mnemo schema --json`，再對現有庫執行 `doctor --json`。`schema` 提供所裝版本的命令、參數與錯誤碼。也可從接入區複製 PowerShell 檢查指令。

## 常用指令

以下使用範例路徑。請代入自己的素材庫資料夾。查詢先從小批量開始，使用 `data.items[].id` 取得素材 ID。

```powershell
mnemo schema --json
mnemo --vault 'D:\DesignVault' doctor --json
mnemo --vault 'D:\DesignVault' search '海報' --kind image --limit 8 --json
mnemo --vault 'D:\DesignVault' export-path '<asset-id>' --json
```

- `list`、`search` 回傳 `data.items` 與 `data.next_cursor`。按 `--tag`、`--category`、`--kind` 或 `--hue` 篩選，再按游標翻頁。
- `get` 取得素材詳情。`export-path` 回傳目前活躍素材的本機原檔絕對路徑。
- 使用者要求寫入時，以當前的素材 ID 和 revision 呼叫 `edit` 或 `tag`。同一筆操作重試時保留相同 `--request-id` 與參數，revision 有衝突時先重查。
- 外部工具也能使用 `mnemo --json agent-tool`，從 stdin 送入結構化請求。請以 schema 的 `agent_tool.call_examples` 核對 JSON 形狀。

以程序退出碼與 JSON `status` 判斷結果。模型能力要看當前素材庫的設定，以 `doctor` 回傳為準。

[操作展示](https://h42sr92nk8-cmyk.github.io/mnemo-design-vault-site/) · [完整 CLI 契約（需 GitHub 存取權）](https://github.com/h42sr92nk8-cmyk/mnemo-design-vault/blob/main/docs/agent-cli-contract.md)
