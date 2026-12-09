# Sable Host fusion

This source tree combines the Aru Host runtime with the staged Sable web client. The Aru pairing protocol, `/.well-known/aru.json` shape, package identifiers, and released upgrader fixed-name list remain unchanged.

## What changed

- Removed Windows desktop distribution, PowerShell installers and launchers, Windows CI, Windows-only Console implementation, and DPAPI credential storage. macOS credentials continue to use Keychain; Linux credentials continue to use Secret Service (and the existing encrypted headless vault where configured).
- Built the staged 175-file `web/sable/` application with pnpm. The Host serves its landing page at `/sable/`, its chat page at `/sable/chat`, and the generated static assets below `/sable/` through the existing HTTP server.
- Added `/v1/chat/completions`, an OpenAI-compatible streaming endpoint. It selects the first active configured provider profile and delegates to the existing direct API driver, profile configuration, and OS credential store. Sable defaults to the same-origin `/v1` URL and sends no client key. Errors are returned as structured provider errors; an unconfigured or unavailable upstream is not represented as a successful response.

Codex app-server login is a separate interactive driver protocol, not an OpenAI-compatible provider profile, so it is not exposed through this compatibility endpoint. Configure an OpenAI-compatible or Anthropic profile in Host to use Sable chat. The endpoint accepts OpenAI-style message roles and streams text deltas; Sable-specific tools, attachments, provider selection, and non-text response features are not bridged.

The web routes follow the Host's existing public static-surface behavior. Provider credentials are read only by the Host driver and are never returned to the browser. The implementation deliberately reuses the existing provider model rather than adding a second credential/configuration system.

## Regression fix

Restored provider secret probe coalescing, completion-based negative-cache backoff, explicit retry sharing, and `execFile` timeout reporting as `ETIMEDOUT`. Credential availability remains asynchronous, and the Windows DPAPI backend remains removed; macOS Keychain and Linux Secret Service backends are retained.

## Running and rebuilding

On macOS or Linux, start the Host using the repository's existing source entry point and configuration. Open `http://127.0.0.1:<port>/sable/` for the landing page or `/sable/chat` for chat. A configured provider profile is required for model responses.

Rebuild runtime payloads after editing `src/`:

```sh
node tools/build-runtime.mjs
node tools/build-runtime.mjs --check
```

Rebuild the staged web application:

```sh
cd web/sable
pnpm install
pnpm build
```

## Known limits

The chat endpoint currently chooses the first active provider profile because Sable has no Host profile picker. Codex login sessions are not completion providers. Anthropic messages are converted by the existing direct API driver, but the compatibility response supports text only. The endpoint does not add arbitrary browser-supplied upstream URLs or API keys.

## Final cleanup (verification pass)

- Removed two orphaned Windows Console test files (`desktop-console/tests/windows-firewall.test.mjs`, `windows-restart.test.mjs`) whose implementation (`src/platform/windows.mjs`) was already removed; no other platform tests reference them.
