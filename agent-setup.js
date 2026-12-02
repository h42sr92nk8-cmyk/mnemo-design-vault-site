// SPDX-License-Identifier: MPL-2.0
"use strict";

const cliPath = document.getElementById("setup-cli");
const vaultPath = document.getElementById("setup-vault");
const previewDetails = document.getElementById("setup-preview");
const previewLabel = document.getElementById("setup-preview-label");
const previewText = document.getElementById("setup-output");
const copyStatus = document.getElementById("copy-status");
const labels = { agent: "Agent 配置", powershell: "PowerShell 檢查" };
let previewKind = "agent";
let lastCopy = 0;

function powerShellLiteral(value) {
  return "'" + value.replace(/['\u2018\u2019\u201a\u201b]/g, quote => quote + quote) + "'";
}

function buildPrompt(cli, vault) {
  const command = cli ? "& " + powerShellLiteral(cli) : "mnemo";
  return [
    "請協助我接入這台 Windows 上已安裝的 Mnemo Design Vault。我會指定要操作的素材。",
    cli ? "使用我指定的 mnemo.exe。" : "先從 PATH 或 Mnemo 安裝目錄尋找 mnemo.exe。若命令不在 PATH，以下命令請代入本機執行檔的完整路徑。",
    vault
      ? "指定素材庫是 " + vault + "。"
      : "素材庫優先使用 MNEMO_VAULT_DIR，否則使用 %LOCALAPPDATA%\\MnemoDesignVault\\vault。找不到已建立的素材庫時，請向我確認路徑。",
    "",
    "先在本機執行這兩個檢查，確認素材庫可用並回報簡要結果：",
    command + " schema --json",
    command + (vault ? " --vault " + powerShellLiteral(vault) : "") + " doctor --json",
    "",
    "後續依目前 CLI 的 schema 使用 list、search、get 或 export-path。解析程序退出碼和 JSON status。",
    "以我的操作指示決定是否寫入。編輯前讀取最新 revision；同一筆寫入重試時沿用相同 request ID 與參數。",
    "接入指南：https://h42sr92nk8-cmyk.github.io/mnemo-design-vault-site/agent-quickstart.md"
  ].join("\n");
}

function buildPowerShell(cli, vault) {
  return [
    "# 檢查已安裝的 Mnemo CLI 與既有素材庫",
    "$mnemoCli = " + powerShellLiteral(cli),
    "$mnemoVault = " + powerShellLiteral(vault),
    "",
    "if (-not $mnemoCli) {",
    "    $mnemoCli = (Get-Command mnemo.exe -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1).Source",
    "}",
    "if (-not $mnemoCli) {",
    "    $mnemoCli = @('.\\mnemo.exe', '.\\target\\release\\mnemo.exe') |",
    "        Where-Object { Test-Path -LiteralPath $_ -PathType Leaf } | Select-Object -First 1",
    "}",
    "if (-not $mnemoCli -or -not (Test-Path -LiteralPath $mnemoCli -PathType Leaf)) {",
    "    throw '找不到 mnemo.exe。請在展示頁指定 CLI 路徑，或從 Mnemo 安裝目錄執行。'",
    "}",
    "if (-not $mnemoVault) { $mnemoVault = $env:MNEMO_VAULT_DIR }",
    "if (-not $mnemoVault) { $mnemoVault = Join-Path $env:LOCALAPPDATA 'MnemoDesignVault\\vault' }",
    "if (-not (Test-Path -LiteralPath (Join-Path $mnemoVault 'vault.json') -PathType Leaf)) {",
    "    throw '找不到既有素材庫。請在展示頁指定含 vault.json 的資料夾。'",
    "}",
    "",
    "$schemaReply = & $mnemoCli schema --json | ConvertFrom-Json",
    "if ($LASTEXITCODE -ne 0 -or $schemaReply.status -ne 'ok') {",
    "    throw ('讀取 CLI schema 失敗。' + $schemaReply.error.message)",
    "}",
    "$doctorReply = & $mnemoCli --vault $mnemoVault doctor --json | ConvertFrom-Json",
    "if ($LASTEXITCODE -ne 0 -or $doctorReply.status -ne 'ok') {",
    "    throw ('無法檢查素材庫。' + $doctorReply.error.message)",
    "}",
    "[pscustomobject]@{",
    "    protocol = $schemaReply.protocol",
    "    commands = @($schemaReply.data.commands).Count",
    "    vault_id = $doctorReply.data.vault_id",
    "    capabilities = $doctorReply.data.capabilities",
    "    issues = $doctorReply.data.issues",
    "} | ConvertTo-Json -Depth 8"
  ].join("\n");
}

function updatePreview(kind = previewKind) {
  previewKind = kind;
  const makeText = kind === "agent" ? buildPrompt : buildPowerShell;
  const contents = makeText(cliPath.value.trim(),vaultPath.value.trim());
  previewLabel.textContent = labels[kind];
  previewText.value = contents;
  return contents;
}

async function copySetup(kind, button) {
  const copyId = ++lastCopy;
  const contents = updatePreview(kind);
  try {
    await navigator.clipboard.writeText(contents);
    if (copyId === lastCopy) copyStatus.textContent = "已複製" + labels[kind] + "。";
    return;
  } catch {
    if (copyId !== lastCopy) return;
  }

  previewDetails.open = true;
  previewText.focus();
  previewText.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    // Keep the selection available for the browser's copy menu.
  }
  if (copied) {
    copyStatus.textContent = "已複製" + labels[kind] + "。";
    button.focus({ preventScroll: true });
  } else {
    copyStatus.textContent = "已選取" + labels[kind] + "，請用系統的複製指令。";
  }
}

for (const button of document.querySelectorAll("[data-copy]")) {
  button.addEventListener("click",() => copySetup(button.dataset.copy,button));
}
for (const input of [cliPath,vaultPath]) {
  input.addEventListener("input",() => {
    lastCopy += 1;
    copyStatus.textContent = "";
    updatePreview();
  });
}
updatePreview();