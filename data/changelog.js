/* =====================================================================
 *  data/changelog.js — 自動生成物（scripts/fetch_updates.py が生成）
 *  公式 anthropics/claude-code の CHANGELOG.md を非LLMでパースしたもの。
 *  手書きの編集ハイライトは data-updates.js 側にある。手で編集しない。
 * ===================================================================== */
window.CCF_CHANGELOG = {
  "source": "https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md",
  "versions": [
    {
      "version": "2.1.358",
      "items": [
        {
          "kind": "改善",
          "text": "Windows: Improved auto mode to check an rm in Git Bash whose target isn't written out, such as cd out && rm -rf *, instead of asking or refusing"
        }
      ]
    },
    {
      "version": "2.1.357",
      "items": [
        {
          "kind": "改善",
          "text": "Bug fixes and reliability improvements"
        }
      ]
    },
    {
      "version": "2.1.356",
      "items": [
        {
          "kind": "改善",
          "text": "Bug fixes and reliability improvements"
        }
      ]
    },
    {
      "version": "2.1.355",
      "items": [
        {
          "kind": "改善",
          "text": "Bug fixes and reliability improvements"
        }
      ]
    },
    {
      "version": "2.1.354",
      "items": [
        {
          "kind": "追加",
          "text": "Added Claude Opus 5.6 (claude-opus-5-6), now the default Opus model on most plans and providers — 1M context, $4/$20 per Mtok"
        },
        {
          "kind": "追加",
          "text": "Added Claude Sonnet 5.6 (claude-sonnet-5-6), now the default Sonnet model on most plans and providers — 1M context, $2/$10 per Mtok"
        },
        {
          "kind": "変更",
          "text": "Changed Opus 5.5 and Sonnet 5.5 picks saved to your account to move to 5.6 (on Enterprise, once an admin allows it); model IDs in settings stay. To go back, use /model claude-opus-5-5"
        },
        {
          "kind": "変更",
          "text": "Changed effort to start at medium on Opus 5.6 and Sonnet 5.6: a level or auto-compact window you saved for Opus 5.5 or Sonnet 5.5 doesn't carry over. Set it again with /effort or /autocompact"
        },
        {
          "kind": "その他",
          "text": "On Enterprise plans, Opus 5.6 and Sonnet 5.6 are off at first, and an admin can turn them on. opus, sonnet and saved 5.5 picks then use them; the default stays on Opus 5.5 for now"
        },
        {
          "kind": "その他",
          "text": "Opus 5.6 and Sonnet 5.6 aren't available yet on Amazon Bedrock's Mantle endpoint (bedrock-mantle)"
        },
        {
          "kind": "追加",
          "text": "Added fast mode for Opus 5.6 on Google Cloud's Agent Platform (Vertex) and Claude Models on Google Cloud (Anthropic managed)"
        },
        {
          "kind": "追加",
          "text": "Changed new sessions with fast mode on, in the terminal and VS Code, to stay on Opus 5.5 where Opus 5.6 can't run fast; pick Opus 5.6 in the model menu to switch"
        },
        {
          "kind": "変更",
          "text": "Changed the default Opus to one that requires data retention, unless your organization is confirmed for zero data retention with it; to stay on Opus 5.5, set ANTHROPIC_DEFAULT_OPUS_MODEL"
        },
        {
          "kind": "変更",
          "text": "Changed the Claude apps gateway to stay on the 5.5 models: auto_include_builtin_models leaves out Opus 5.6 and Sonnet 5.6, which are refused until an admin lists them under models"
        },
        {
          "kind": "変更",
          "text": "Changed the default model on Microsoft Foundry to Sonnet 5.6. Deploy claude-sonnet-5-6, or set ANTHROPIC_DEFAULT_SONNET_MODEL to a model you have deployed"
        },
        {
          "kind": "変更",
          "text": "Changed Amazon Bedrock to stay on an older Opus and Sonnet in the EU, Japan and Australia while they have no 5.6 profile; ANTHROPIC_BEDROCK_REGION_PREFIX=global moves all models to global profiles"
        },
        {
          "kind": "変更",
          "text": "Changed Opus and Sonnet to 5.6 on Google Cloud's Agent Platform and most Bedrock regions. With no quota, requests fail or hang: set ANTHROPIC_DEFAULT_OPUS_MODEL and ANTHROPIC_DEFAULT_SONNET_MODEL"
        },
        {
          "kind": "変更",
          "text": "Changed sonnet and opusplan to Sonnet 5.6 in most Bedrock regions (was 4.5) and on Claude Platform on AWS (was 4.6), which turns the to-do list off; CLAUDE_CODE_ENABLE_TODO_TOOLS=1 keeps it"
        },
        {
          "kind": "変更",
          "text": "Changed terminal and VS Code sessions moved to Sonnet 5.6 on Amazon Bedrock to start in auto mode if no mode is set; set disableAutoMode to \"disable\" to stop it"
        },
        {
          "kind": "追加",
          "text": "Added sending local files to connectors that support it (terminal, VS Code, desktop app; not -p). Claude asks before the first file to each. On Team and Enterprise, an owner turns on File transfers"
        },
        {
          "kind": "追加",
          "text": "Added saving files that connectors offer, in connector-downloads under ~/.claude/projects (terminal, VS Code, desktop app; not -p). On Team and Enterprise, an owner turns on File transfers"
        },
        {
          "kind": "追加",
          "text": "Added Shift+Up/Down (Apple Terminal: Ctrl+X then = or -) to set effort (on clouds, newest models only); not on Claude apps gateway or Claude API with telemetry off (anthropics/claude-code#61904)"
        },
        {
          "kind": "追加",
          "text": "Added sandbox.filesystem.ask: paths that sandboxed commands can't open until you allow them on a prompt"
        },
        {
          "kind": "追加",
          "text": "Added a notice when you resume a conversation in a terminal while it's still open in the desktop app or another terminal, because the two can't see each other's work"
        },
        {
          "kind": "追加",
          "text": "Added a start-up warning and a /status line when auto memory's MEMORY.md is over its 200-line or 25KB load limit"
        },
        {
          "kind": "追加",
          "text": "Added horizontal scrolling with the mouse for wide tables and code blocks in fullscreen, except on third-party providers; set CLAUDE_CODE_HORIZONTAL_SCROLL=0 to wrap them instead"
        },
        {
          "kind": "追加",
          "text": "Added image thumbnails to the fullscreen transcript in iTerm2 3.7.9 and later, except in tmux and on third-party providers"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p --json-schema and workflow agents with a schema reporting success when the content filter stopped the reply (regression in 2.1.353)"
        },
        {
          "kind": "修正",
          "text": "Fixed updates through npm failing on Linux and macOS when the home folder's path has a backslash (regression in 2.1.353)"
        },
        {
          "kind": "修正",
          "text": "Fixed /code-review --base <branch> often reviewing that branch instead of your own changes (regression in 2.1.349)"
        },
        {
          "kind": "修正",
          "text": "Fixed subagents limited to Read, Grep and Glob receiving your recent messages in auto mode (regression in 2.1.347)"
        },
        {
          "kind": "修正",
          "text": "Fixed deleting a background session removing its worktree along with the uncommitted changes of another stopped session that was started inside it"
        },
        {
          "kind": "修正",
          "text": "Fixed a background subagent with its own worktree editing your main checkout if it had changed nothing yet and was resumed after a usage limit or its turn limit"
        },
        {
          "kind": "修正",
          "text": "Fixed worktrees and branches of finished agents sometimes being left behind when several agents end at the same time"
        },
        {
          "kind": "追加",
          "text": "Fixed saves over sshfs emptying or corrupting a file when the server could not store the new content; the save now fails and the old file is kept"
        },
        {
          "kind": "修正",
          "text": "Fixed the late or missing warning in the terminal when a broken link or a file in ~/.claude/projects stops a conversation from being saved: it now shows at the first failed save and names the folder"
        },
        {
          "kind": "修正",
          "text": "Fixed pressing Up after you queued a slash command such as /clear and then a message: it joined the two, so the message was never sent"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p sometimes exiting before a background subagent reported back, when its Monitor or background command ended or it got a message just as it finished"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p stopping background subagents and workflows after 10 minutes while a scheduled wakeup still kept the run open"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p sometimes staying open after background work had finished, and then ending on a second answer, because of a fallback timer that Claude had set"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p sometimes printing no reply when it was stopped by SIGTERM or Ctrl+C while waiting for background work"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p exiting 1 with \"No messages returned from query\" when a usage-limit update arrived after the result (anthropics/claude-code#103253)"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p --json-schema returning no structured output when --agent names an agent with a tools list"
        },
        {
          "kind": "修正",
          "text": "Fixed prompt cache misses after a restart in claude -p and Agent SDK sessions, caused by a hint about charts in the system prompt that came and went"
        },
        {
          "kind": "修正",
          "text": "Fixed a subagent losing the result of its own subagent if that ran over two minutes, in cloud sessions"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude blindly repeating a tool call after a cloud session was shut down mid-reply: it's now told that the call had started and its outcome is unknown"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude stopping partway to ask what to do when you request more subagents than can run at once: it now starts the rest as others finish"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude sometimes launching the next batch of subagents right after you stop all agents with Ctrl+X Ctrl+K"
        },
        {
          "kind": "修正",
          "text": "Fixed the web search limit not resetting for running subagents after you send a follow-up message in the desktop app, VS Code and cloud sessions"
        },
        {
          "kind": "修正",
          "text": "Fixed claude stop, attach, logs, respawn and rm not accepting the full session ID that /status shows"
        },
        {
          "kind": "追加",
          "text": "Fixed the reply box in claude agents closing when the list re-sorted, which sent the rest of the reply to a new or different session"
        },
        {
          "kind": "修正",
          "text": "Fixed reminders and /loop running twice when a session is open in two windows: they now run once, in the window you last wrote in"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude sometimes starting again by itself while a /goal is active: within a minute after you press Esc, or at a check-in after a usage limit resets when you've turned off auto-continue"
        },
        {
          "kind": "修正",
          "text": "Fixed /goal not setting a goal, or losing the file, when sent with a file attached in cloud and Remote Control sessions"
        },
        {
          "kind": "修正",
          "text": "Fixed claude --model default failing on Amazon Bedrock, Google Cloud's Agent Platform and Microsoft Foundry when the default model isn't enabled"
        },
        {
          "kind": "修正",
          "text": "Fixed turns failing on Foundry, Bedrock and Vertex when a model alias and its --fallback-model or fallbackModel list were all unavailable: an older version of the model now answers"
        },
        {
          "kind": "修正",
          "text": "Fixed skills and commands with model: opus or sonnet using the session's model when availableModels or your organization allows only an older version"
        },
        {
          "kind": "修正",
          "text": "Fixed the offer of a newer model on Bedrock and Vertex: a Yes could move a pinned model to another region, such as from eu. to global., and the offer came back if project settings pin the model"
        },
        {
          "kind": "修正",
          "text": "Fixed /model replacing a saved alias such as sonnet or opus[1m] with a fixed model ID when you pressed Enter on its row with a third-party provider, so it stopped following newer models"
        },
        {
          "kind": "修正",
          "text": "Fixed picking Sonnet in /model on Microsoft Foundry or Bedrock Mantle making later sessions fail when the newest Sonnet isn't available"
        },
        {
          "kind": "修正",
          "text": "Fixed requests failing when a Claude apps gateway lists a model only under a provider's ID, such as eu.anthropic.claude-opus-5-5, and haiku and background requests when it lists only Haiku 5.5"
        },
        {
          "kind": "修正",
          "text": "Fixed conversations on the default model sometimes switching models when the login expired partway through and was renewed with /login"
        },
        {
          "kind": "修正",
          "text": "Fixed a session staying on a skill's or command's model, meant for one turn, after you move it to the background or use --continue or --resume"
        },
        {
          "kind": "修正",
          "text": "Fixed fast mode staying on for the rest of the turn and in subagents after it was switched off"
        },
        {
          "kind": "修正",
          "text": "Fixed long replies on Microsoft Foundry and Google Vertex AI being cut off after 5 minutes while the server was still sending keep-alive pings"
        },
        {
          "kind": "修正",
          "text": "Fixed long answers on Amazon Bedrock never arriving, or being given up after 5 minutes and requested again, with CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS set or after a stream fails"
        },
        {
          "kind": "修正",
          "text": "Fixed every message and /compact failing with \"does not support image input\" after an image reached a model that takes none; it now answers without images instead of using --fallback-model"
        },
        {
          "kind": "修正",
          "text": "Fixed an API error when a damaged PNG was read or pasted, and good images being dropped from the conversation when the Claude API refused a damaged one beside them"
        },
        {
          "kind": "修正",
          "text": "Fixed every later message failing behind some gateways after a command printed NUL bytes, as find -print0 does"
        },
        {
          "kind": "追加",
          "text": "Fixed sign-in failing for some MCP servers that use Microsoft Entra ID, because Claude Code added a slash to the server's address"
        },
        {
          "kind": "修正",
          "text": "Fixed claude mcp login signing you out of the MCP server when run without a terminal, such as in CI or over ssh without -t"
        },
        {
          "kind": "修正",
          "text": "Fixed /mcp and claude mcp list, get and login showing raw HTML when an MCP server answers client registration with an error page; they now say what to check, such as the API key"
        },
        {
          "kind": "修正",
          "text": "Fixed mcp_tool hooks sometimes being skipped just after their MCP server's session expired, mainly in claude -p and the SDK, and staying off after a remote HTTPS server had refused connections; set \"onFailure\": \"block\" to block the action when the hook gives no answer"
        },
        {
          "kind": "修正",
          "text": "Fixed SessionStart, Setup, CwdChanged and FileChanged hooks being skipped when the config folder is read-only"
        },
        {
          "kind": "修正",
          "text": "Fixed prompt hooks giving no verdict behind a gateway that doesn't serve the default model yet: they now also try the older model that the conversation falls back to"
        },
        {
          "kind": "修正",
          "text": "Fixed a plugin newly enabled in server-managed settings staying off in VS Code and the desktop app while older settings were cached"
        },
        {
          "kind": "修正",
          "text": "Fixed a missing warning for MCP deny and ask rules with a C:/ path and no parameter name, and Claude not being told when a rule it saves, such as a Write(path) deny rule, won't work"
        },
        {
          "kind": "修正",
          "text": "Fixed auto mode blocking safe actions behind gateways that send the stop reason END_TURN in capitals"
        },
        {
          "kind": "修正",
          "text": "Fixed auto mode asking for permission when cp, or sed -n with $ or a pattern, only reads a file through a symlink that leads out of the working directories"
        },
        {
          "kind": "修正",
          "text": "Fixed auto mode making parallel subagents repeat Claude in Chrome actions when they work on different sites"
        },
        {
          "kind": "修正",
          "text": "Fixed memory growing with every tool call in auto mode in repositories with many tracked branches"
        },
        {
          "kind": "修正",
          "text": "Fixed needless Bash permission prompts on Bedrock, Vertex, Foundry and gateways: for a cd and then only allowed reads when a Read deny rule is set, and for $$( that is only text"
        },
        {
          "kind": "修正",
          "text": "Fixed /permissions sometimes showing none of a project's saved rules in an open session"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude asking you to approve entering a worktree, then failing with \"Cannot enter an existing worktree\", in sessions that started outside a git repository"
        },
        {
          "kind": "修正",
          "text": "Fixed some healthy worktrees being refused, with advice to remove their .git entry, when git was briefly slow to answer, as on a busy Windows machine"
        },
        {
          "kind": "修正",
          "text": "Fixed grep in the Bash tool hiding lines or keeping blank ones with filters such as grep -vE '(^#|^\\s*$)'"
        },
        {
          "kind": "修正",
          "text": "Fixed module, ml and spack not being found in Bash commands on accounts that have no ~/.bashrc or ~/.zshrc"
        },
        {
          "kind": "修正",
          "text": "Fixed fnm use having no effect in Claude Desktop's Code tab on Macs with fnm set up in ~/.zshrc"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude not being told that a command's long output was cut when it couldn't be saved, or that Grep and Glob results are partial when a message sent with \"Send now\" stopped the search"
        },
        {
          "kind": "修正",
          "text": "Fixed sandboxed commands sometimes failing to start on Linux when several sessions run at once, and continuing to run on macOS after Claude Code was killed or crashed"
        },
        {
          "kind": "修正",
          "text": "Fixed a cause of unexpected logouts: an idle session renewing its login while a sleeping laptop was briefly awake"
        },
        {
          "kind": "修正",
          "text": "Fixed every prompt failing with a 401 once the sign-in expired, when a leftover .oauth_refresh.lock folder had a file in it"
        },
        {
          "kind": "修正",
          "text": "Fixed your subscription plan not being saved after a brief server or network error during sign-in, which could make Sonnet the default model"
        },
        {
          "kind": "修正",
          "text": "Fixed /usage Stats showing token totals two to three times too high: each response now counts once, so your totals drop; saved ones are corrected for days whose transcripts are still on disk"
        },
        {
          "kind": "修正",
          "text": "Fixed /usage Stats leaving out Workflow agents and the start of sessions whose transcript is over 100 MB"
        },
        {
          "kind": "修正",
          "text": "Fixed /feedback saving a file instead of sending your report, and the session survey not showing in VS Code, on a Console sign-in without an API key"
        },
        {
          "kind": "修正",
          "text": "Fixed Macs failing to connect with NODE_OPTIONS=--use-system-ca: on every OS it now keeps the built-in certificates, unless CLAUDE_CODE_CERT_STORE=system is set (anthropics/claude-code#91426)"
        },
        {
          "kind": "修正",
          "text": "Fixed push notification switches in /config overwriting each other's value across devices, and not saving after the sign-in expired; a failed save now shows a warning"
        },
        {
          "kind": "修正",
          "text": "Fixed a queued message taking the lines you had selected in your IDE for your next message"
        },
        {
          "kind": "修正",
          "text": "Fixed CLAUDE.md imports that go through a link to a file outside the project being left out without asking (anthropics/claude-code#113267)"
        },
        {
          "kind": "修正",
          "text": "Fixed background command and monitor output staying in the temp folder after a normal exit with --no-session-persistence or CLAUDE_CODE_SKIP_PROMPT_HISTORY; background sessions keep theirs"
        },
        {
          "kind": "修正",
          "text": "Fixed the end of a long prompt being cut off below the task list in fullscreen mode"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Desktop's Code tab asking for permission to read a file that you attached while Claude was working"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Desktop's Code tab showing no diff for files that a shell command edited when a PostToolUse hook runs for Bash, and sometimes ignoring a project's alwaysThinkingEnabled setting"
        },
        {
          "kind": "修正",
          "text": "Fixed model switching failing, and auto mode blocking a command, in Claude Desktop after a third-party provider's token expired"
        },
        {
          "kind": "修正",
          "text": "Linux: Fixed some copied text, such as certificates and Perl code, not pasting in other apps on Wayland when wl-copy is installed"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed a failed start deleting a returning session's worktree and unpushed commits. Folders from a WorktreeCreate hook stay too; if that hook then fails, back up and remove the folder"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed files sent from sessions served by claude remote-control not opening in the Claude mobile apps"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed sessions looking idle in the Claude apps after an API error or usage limit, or appearing to keep working after Claude Code couldn't load your organization's required settings"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed faults under ALL_PROXY alone: a bare domain in NO_PROXY not covering its requests, slow quitting behind a silent proxy, and a stray % in a proxy login stopping start-up"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed long commands being refused or failing to start: Bash over about 30,000 characters, such as one that writes a long file, and PowerShell over about 32,000"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed \"EMFILE: too many open files\" errors in auto mode in repositories with hundreds of git worktrees (regression in 2.1.348)"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed some Grep and Glob searches, mostly in subagents, failing with \"Refusing to search\" when a relative Read deny rule is set"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed Claude's reply briefly disappearing or showing late when a background task or queued prompt started the next turn"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed /desktop and claude --desktop saying that Claude Desktop isn't installed on PCs where company policy blocks registry tools"
        },
        {
          "kind": "追加",
          "text": "Reverted letting SubagentStop hooks block structured output or read it in last_assistant_message (added in 2.1.353); use a PreToolUse hook on StructuredOutput"
        },
        {
          "kind": "改善",
          "text": "Improved /goal: it takes up to 8,000 characters, up from 4,000, Claude stops sooner once the goal is met, and it says when only a limit such as \"or stop after 20 turns\" ended the goal"
        },
        {
          "kind": "改善",
          "text": "Improved subagents after you decline one of their tool calls: they're less likely to look for another way to do it"
        },
        {
          "kind": "変更",
          "text": "Improved subagents resumed after your plan's usage limit: they're now told that files may have changed, so they're less likely to overwrite edits you made during the wait"
        },
        {
          "kind": "改善",
          "text": "Improved sandbox permission prompts in fullscreen mode: you can now click a choice to answer, as well as press its keys"
        },
        {
          "kind": "改善",
          "text": "Improved /doctor prompt-audit to check saved memories and find writing-style rules, such as \"sacrifice grammar\", that make Claude's writing worse"
        },
        {
          "kind": "その他",
          "text": "Updated the /claude-api skill for Opus 5.6 and Sonnet 5.6, with migration and prompting guidance, and to offer a one-line install of the ant CLI on Linux, WSL and macOS"
        },
        {
          "kind": "その他",
          "text": "On Amazon Bedrock, a full model ID such as claude-opus-5-6 can go to the global. profile if your region has none; to stay in your region, map it to a regional profile in modelOverrides"
        },
        {
          "kind": "追加",
          "text": "Changed Claude Platform on AWS, Claude Models on Google Cloud (Anthropic managed) and Amazon Bedrock (Mantle) to switch to an older Opus or Sonnet when your account lacks the new one"
        },
        {
          "kind": "追加",
          "text": "Changed enforceAvailableModels to keep the previous default model when the list allows it but not the new one, instead of taking the first entry"
        },
        {
          "kind": "変更",
          "text": "Changed skills and commands with model: opus, sonnet or haiku on Amazon Bedrock, Google Cloud's Agent Platform and Microsoft Foundry to use the session's version of that family"
        },
        {
          "kind": "変更",
          "text": "Changed the 5.6 models on Google Cloud's Agent Platform to use the region set for 5.5 (5.5 stays if it lacks them), unless VERTEX_REGION_CLAUDE_5_6_OPUS or VERTEX_REGION_CLAUDE_5_6_SONNET is set"
        },
        {
          "kind": "変更",
          "text": "Changed /fast in the terminal on Google Cloud's Agent Platform to switch to Opus 5.6 where it can run fast"
        },
        {
          "kind": "変更",
          "text": "Changed \"fastMode\": true in --settings, which Opus 5.5 ignored on Google Cloud's Agent Platform, to run Opus 5.6 fast there at double the price (global, us and eu regions; no notice in -p)"
        },
        {
          "kind": "変更",
          "text": "Changed (breaking) sonnet: Sonnet 5.6 gives an error if CLAUDE_CODE_EXTRA_BODY sets thinking to disabled or between_tools; drop that setting, or pin Sonnet 5.5, which accepts between_tools"
        },
        {
          "kind": "追加",
          "text": "Changed MCP sign-ins that Claude starts to finish from your browser again, without the second question in Claude Code that 2.1.353 added"
        },
        {
          "kind": "変更",
          "text": "Changed mcp_tool hooks to retry, so they may run twice, instead of blocking when their server restarts or its connection keeps dropping; set \"onFailure\": \"block\" to block if the retry fails"
        },
        {
          "kind": "変更",
          "text": "Changed managed PostToolUse hooks: a failed tool call now stays an error when they rewrite its output, so they can't turn it into a success"
        },
        {
          "kind": "変更",
          "text": "Changed Bedrock requests with betas off or after a failed stream to wait up to 15 minutes and retry less, unless CLAUDE_CODE_RETRY_WATCHDOG is set; CLAUDE_STREAM_IDLE_TIMEOUT_MS=300000 undoes it"
        },
        {
          "kind": "変更",
          "text": "Changed plugins installed from npm to need npm 7 or later; a wrapper around npm has to pass on NODE_OPTIONS and stay in the same folder"
        },
        {
          "kind": "変更",
          "text": "Changed forceLoginOrgUUID: with forceRemoteSettingsRefresh, some sessions with a login from another organization no longer start; run claude auth logout, then claude auth login"
        },
        {
          "kind": "変更",
          "text": "Changed /rewind to keep the current permission mode when you pick a prompt from before a resume or /branch; a plan mode prompt still turns plan mode on (anthropics/claude-code#104342)"
        },
        {
          "kind": "追加",
          "text": "Changed @-mentions to leave out some symlinks that lead outside the project; to attach one, add a Read allow rule for the file that it leads to"
        },
        {
          "kind": "変更",
          "text": "Changed status summaries and --bg names to send an inference_geo set in CLAUDE_CODE_EXTRA_BODY, using the session's model if the small model (ANTHROPIC_DEFAULT_HAIKU_MODEL) is Haiku 4.5"
        },
        {
          "kind": "変更",
          "text": "Changed detailed beta tracing so that OTEL_LOG_ASSISTANT_RESPONSES=0 also leaves response.model_output off request spans; unset it or set it to 1 to keep the attribute"
        },
        {
          "kind": "変更",
          "text": "Changed most animations to hold still on Linux when GNOME is set to reduce motion. To bring them back, turn off \"Reduce motion\" in /config"
        },
        {
          "kind": "変更",
          "text": "Changed cloud and Remote Control sessions to skip a connector with a reserved name, such as workspace, when the connector list updates, as they do at startup. Rename the connector to use it"
        },
        {
          "kind": "変更",
          "text": "Windows: Changed project agents, commands and .mcp.json files that link to a network share to load once the folder is trusted"
        },
        {
          "kind": "変更",
          "text": "Removed the \"Sandbox blocked\" line above the input: blocked sites show under the command that was blocked, and the notice that a background command ended gives their number"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed git status, git diff and other git reads failing without workspace trust on a split index, unless index.sparse is in use too (regression in 2.1.353)"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed start-up reporting found <none>, as if git were missing, when git --version fails or hangs, for example on a malformed git config file"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed the error for a refused repository setting to name the file and the entry. Update alerts that match the old text: look for [runner:session] repo-committed"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed the default Opus and Sonnet; without access or quota, sessions can fail, hang or switch model. Set both ANTHROPIC_DEFAULT_OPUS_MODEL and ANTHROPIC_DEFAULT_SONNET_MODEL"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Those two variables don't cover a session sent claude-opus-5-6 by name. If your gateway lacks it, add it, or set \"fallbackModel\": [\"claude-opus-5-5\"] in the runner's settings"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added optional system notifications to the new look for when Claude needs you while you're in another window (turn on claudeCode.systemNotifications)"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a dismissible warning when DISABLE_PROMPT_CACHING or a per-model variable such as DISABLE_PROMPT_CACHING_OPUS turns prompt caching off"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed number keys not answering permission prompts from the message box: type the number, then press Enter to confirm (anthropics/claude-code#117825, anthropics/claude-code#118211)"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a case where saving a terminal diff to accept it lost Claude's edit or unsaved text you had typed in the file"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed an unsent prompt in the side bar sometimes being lost when VS Code crashes or is closed and reopened"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Claude finishing a rewound prompt, or redoing a rewound edit when a background task ended, in the original session that you had rewound from"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Rewind leaving out prompts from before a compaction after a window reload (see \"Show older messages\" in its list), and rewind or fork just after /compact losing skills and /goal"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed plan mode being lost on a rewind or fork at a session's first prompt, or turning into auto mode when a new session with an unsent message is reloaded or moved to another window"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed the chat jumping to the end when you answer a permission prompt or question after scrolling up, and the new look scrolling away from what you read when a command finished"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed the panel giving no sign that a failed request is waiting to be retried when the new look is off"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved the sandbox question under a blocked command: text typed while it has focus goes to the message box, and isn't lost when the question closes"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Changed Session history in an editor tab to open the picked session in a new tab while Claude is working, so closing that tab no longer stops the work"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Changed chat text in the new look to use your theme's text color instead of a stronger one, with bold one step stronger (anthropics/claude-code#118341)"
        },
        {
          "kind": "修正",
          "text": "[Remote Control] Fixed some sessions ending for good if you opened them while your computer had been asleep for several hours; they can now continue once it wakes up"
        },
        {
          "kind": "追加",
          "text": "[Code Review] Added optional monthly spend limits per repository in Code Review admin settings: set a default for each repository, or a limit for just one, so a busy one doesn't use up your budget"
        }
      ]
    },
    {
      "version": "2.1.353",
      "items": [
        {
          "kind": "その他",
          "text": "Skills from MCP servers are now generally available"
        },
        {
          "kind": "追加",
          "text": "Added earlier_results to claude -p --output-format json: the answers of earlier turns, when background work starts another turn"
        },
        {
          "kind": "追加",
          "text": "Added ctrl+x d to deny a blocked site or command and go on to the next prompt"
        },
        {
          "kind": "追加",
          "text": "Added image thumbnails to the fullscreen transcript in Ghostty and kitty, except on third-party providers; click to enlarge, or set CLAUDE_CODE_IMAGE_THUMBNAILS=0 to turn them off"
        },
        {
          "kind": "追加",
          "text": "Added tooltips that show a link's address on hover in fullscreen, except on third-party providers"
        },
        {
          "kind": "追加",
          "text": "Added a hand pointer over buttons and links in fullscreen in Ghostty, kitty and foot, except on third-party providers"
        },
        {
          "kind": "追加",
          "text": "Added retirement warnings for Claude Opus 4.1, which retires on Bedrock on January 8, 2027 and was retired on Vertex on September 14, 2026; use /model to switch"
        },
        {
          "kind": "追加",
          "text": "Added a Claude in Chrome section to claude doctor that shows when your organization's policy disables it and names the policy key"
        },
        {
          "kind": "追加",
          "text": "Added claude doctor warnings on macOS and Linux for Windows-style sandbox paths in your own settings, and for a managed sandbox.enabled: false that turns off your own sandbox setting"
        },
        {
          "kind": "追加",
          "text": "Mods: Added an { asApp: true } option to $.mcp.call, to call MCP tools marked app-only (_meta.ui.visibility: [\"app\"]), which stay hidden from the model"
        },
        {
          "kind": "修正",
          "text": "Fixed an invalid managed sandbox value, such as false, turning the sandbox on and blocking all sites on macOS (regression in 2.1.352)"
        },
        {
          "kind": "修正",
          "text": "Fixed a plugin's settings, secrets and data being deleted before managed pluginRedirects could move the plugin, when its old marketplace stopped listing it and forceRemoveDeletedPlugins was on"
        },
        {
          "kind": "修正",
          "text": "Fixed subagents starting in an empty folder after the folder Claude Code was started in is renamed or removed (regression in 2.1.348)"
        },
        {
          "kind": "修正",
          "text": "Fixed --teleport refusing to switch to a cloud session's branch after a push from elsewhere, such as GitHub's Update branch: it now takes the session's own last commit (regression in 2.1.348)"
        },
        {
          "kind": "修正",
          "text": "Fixed find commands in the Bash tool that use both -prune and -delete deleting files in the pruned folder (macOS and Linux); such commands are now refused"
        },
        {
          "kind": "修正",
          "text": "Fixed /rewind overwriting or deleting files that only the previous conversation edited, after /resume into a conversation with no checkpoints"
        },
        {
          "kind": "修正",
          "text": "Fixed /rewind restoring the wrong text on macOS and Windows after resuming a compacted session without a restart, and, in resumed sessions, skipping files changed by a prompt you had taken back"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude overwriting your saved edits to a small file after you @-mentioned other lines of it, and to a Jupyter notebook that you saved while Claude was reading it"
        },
        {
          "kind": "修正",
          "text": "Fixed claude purge deleting memory and other files shared with a similarly named project (it now leaves and lists them), and skipping some subfolders' sessions"
        },
        {
          "kind": "修正",
          "text": "Fixed sandboxed commands losing the end of an HTTPS download when the server closes the connection first, as it does for Python's urllib (anthropics/claude-code#99650)"
        },
        {
          "kind": "修正",
          "text": "Fixed a queued message, a background task's report or an active /goal restarting work you had stopped, on Bedrock, Vertex and Foundry, or with telemetry off"
        },
        {
          "kind": "修正",
          "text": "Fixed background commands being stopped when the terminal is closed while a session is still moving to the background"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude missing finished background commands and agent results when you stop background agents with Ctrl+X Ctrl+K"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p and the SDK returning an empty result when a reply switched to a fallback model partway through"
        },
        {
          "kind": "修正",
          "text": "Fixed structured_output missing from claude -p --output-format json --json-schema when background work or another session's message started a later turn"
        },
        {
          "kind": "修正",
          "text": "Fixed every later message in a conversation failing with an API error after Claude made a tool call with very deeply nested input"
        },
        {
          "kind": "修正",
          "text": "Fixed every turn failing with a 400 error when the system prompt was only whitespace"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude writing made-up tool calls and test results when all tools are turned off with --tools \"\""
        },
        {
          "kind": "修正",
          "text": "Fixed Claude being told you refused every queued tool call when you said No to one, and, in the desktop app and VS Code, that you refused a running call when you denied another"
        },
        {
          "kind": "修正",
          "text": "Fixed tool calls that Claude put after a short sleep or Playwright's browser_wait_for running before the wait ended, which could show Claude a stale page or file"
        },
        {
          "kind": "修正",
          "text": "Fixed auto mode denying some actions because its safety check failed when it ran on Opus 5"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude not using an MCP web search or fetch tool in auto mode when settings deny the built-in WebSearch or WebFetch"
        },
        {
          "kind": "修正",
          "text": "Fixed file reads and searches that Claude had lined up but not started still asking for approval after you switch to auto mode"
        },
        {
          "kind": "修正",
          "text": "Fixed auto mode refusing a tool call once, so that Claude had to send it again, after a hook changed that call or an earlier one in the same reply"
        },
        {
          "kind": "修正",
          "text": "Fixed permission prompts not showing why auto mode asked about a file, Chrome or a workflow"
        },
        {
          "kind": "修正",
          "text": "Fixed SubagentStop hooks being unable to block a subagent that reports through SubagentHandback (up to CLAUDE_CODE_STOP_HOOK_BLOCK_CAP times); last_assistant_message now holds that report"
        },
        {
          "kind": "修正",
          "text": "Fixed FileChanged hooks no longer firing for their matcher files after a Bash command ended in a folder outside the project"
        },
        {
          "kind": "修正",
          "text": "Fixed attached images and files being dropped ahead of newer tool screenshots in long sessions on Bedrock, Vertex, Foundry and gateways, and Claude saying you never attached a dropped image or PDF"
        },
        {
          "kind": "修正",
          "text": "Fixed idle compaction repeating after every pause, while freeing almost nothing, in sessions with many tools or large instruction files"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Desktop's Code tab and cloud sessions saying nothing when automatic compaction keeps failing"
        },
        {
          "kind": "修正",
          "text": "Fixed MCP tool calls failing with \"transport dropped mid-call\" or \"connection closed\" when only an HTTP server's notification stream had dropped, or while waiting for you to answer its question"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Code not reconnecting to HTTP MCP servers that answer with errors such as \"Invalid session ID\" after a restart"
        },
        {
          "kind": "修正",
          "text": "Fixed a case where an MCP tool call could run twice after an HTTP server rejected another request's credentials"
        },
        {
          "kind": "修正",
          "text": "Fixed the debug log missing stderr from connected local (stdio) MCP servers"
        },
        {
          "kind": "追加",
          "text": "Fixed MCP tool list changes being missed while a tool call started just after the server connected was running, and new tools disappearing when an older tool list arrived late"
        },
        {
          "kind": "修正",
          "text": "Fixed Stop not ending an MCP tool call waiting for its server to restart, or, in cloud, SDK and Remote Control sessions, a Bash command still running after a message interrupted the turn"
        },
        {
          "kind": "修正",
          "text": "Fixed marketplace and plugin installs and updates failing when git is set up for Git LFS but git-lfs is missing; installs now say when files came as LFS pointers"
        },
        {
          "kind": "修正",
          "text": "Fixed holding Enter after /plugin, /plugin enable, /plugin disable or Uninstall accidentally installing plugins or turning the wrong one on or off"
        },
        {
          "kind": "追加",
          "text": "Fixed claude plugin install --config saying only \"already installed\" after it saved new option values (anthropics/claude-code#102304)"
        },
        {
          "kind": "修正",
          "text": "Fixed claude plugin validate --strict passing a commands, outputStyles or workflows file in plugin.json that never loads because of its extension (anthropics/claude-code#114158)"
        },
        {
          "kind": "修正",
          "text": "Fixed sometimes being signed out after pressing Ctrl+C at startup, or holding it to quit on macOS, while Claude Code was renewing your login"
        },
        {
          "kind": "修正",
          "text": "Fixed the saved login not being picked up at startup on macOS when CLAUDE_CONFIG_DIR is set in your own settings"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Code staying on the Team plan until the next /login after an organization moved to Enterprise"
        },
        {
          "kind": "修正",
          "text": "Fixed organization policy and managed settings not loading behind proxies that reset connections sent with Proxy-Connection: close or without ALPN"
        },
        {
          "kind": "修正",
          "text": "Fixed Bash commands never running where a login file such as ~/.bash_profile starts another shell with exec, and module load and spack load failing with \"command not found\" errors"
        },
        {
          "kind": "修正",
          "text": "Fixed every Bash command in the desktop app's Code tab waiting again for slow login files such as ~/.zprofile"
        },
        {
          "kind": "修正",
          "text": "Fixed Grep and Glob answering \"No files found\" when the session's folder, or a network or WSL folder given as path, doesn't exist"
        },
        {
          "kind": "修正",
          "text": "Fixed web searches failing when Claude wrote an allowed or blocked site as a URL or with a leading wildcard, such as *.example.com"
        },
        {
          "kind": "修正",
          "text": "Fixed WebFetch not saying that it had switched an http:// address to HTTPS when the site refused the connection (anthropics/claude-code#100990)"
        },
        {
          "kind": "修正",
          "text": "Fixed @ finding no files after running /clear while a large repository was being indexed, or when a folder in the project's .claude gives an I/O error"
        },
        {
          "kind": "修正",
          "text": "Fixed background sessions being unable to edit files in a git repository with no commits; they now edit the folder directly until the first commit"
        },
        {
          "kind": "修正",
          "text": "Fixed ultrathink being ignored when the prompt starts with a file path"
        },
        {
          "kind": "修正",
          "text": "Fixed claude install reporting success when interrupted with Ctrl+C (it now exits with code 130), and claude doctor reporting search as OK when the bundled ripgrep fails"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude missing cloud scheduled tasks past the first 20 when listing them"
        },
        {
          "kind": "修正",
          "text": "Fixed /run-skill-generator missing an app's existing run skill when started from the root of a monorepo (anthropics/claude-code#81842)"
        },
        {
          "kind": "修正",
          "text": "Fixed the \"bash output unavailable\" notice blaming another Claude Code process for every failed read (anthropics/claude-code#89161)"
        },
        {
          "kind": "修正",
          "text": "Fixed a subagent with memory and isolation: worktree leaving an empty memory folder in the parent session's directory (anthropics/claude-code#103308)"
        },
        {
          "kind": "修正",
          "text": "Fixed the sandbox's network prompt going missing after a queued command or message, or a teammate's report, including when several sites were blocked"
        },
        {
          "kind": "修正",
          "text": "Fixed a fullscreen crash when clicking the blocked command, resizing the window or opening a background session while a sandbox prompt was showing"
        },
        {
          "kind": "修正",
          "text": "Fixed claude agents cutting long questions to one line, and a background session's second question disappearing after the first was answered"
        },
        {
          "kind": "修正",
          "text": "Fixed instructions meant for Claude showing in the output of commands whose network access the sandbox blocked, and, in the Claude apps, in place of a nested subagent's report"
        },
        {
          "kind": "修正",
          "text": "Fixed washed-out colors in WSL sessions started from Windows Terminal (anthropics/claude-code#96982)"
        },
        {
          "kind": "修正",
          "text": "Fixed links such as http://localhost:3000 breaking when Chinese, Japanese or Korean text follows the port, and non-English text that Claude copied with pbcopy in Claude Desktop pasting garbled"
        },
        {
          "kind": "修正",
          "text": "Fixed vim mode treating a Latin word and the Japanese, Chinese or Korean text next to it as one word (anthropics/claude-code#103206)"
        },
        {
          "kind": "修正",
          "text": "Fixed /diff counting an extra blank line for each file Claude created (anthropics/claude-code#93710), and cutting long repository names in its tabs so that they looked the same"
        },
        {
          "kind": "修正",
          "text": "Fixed fullscreen mode scrolling on mouse moves in urxvt after the wheel was turned (anthropics/claude-code#110876), and a blank row under full-width tool summaries (anthropics/claude-code#105395)"
        },
        {
          "kind": "修正",
          "text": "Fixed /stats bullets not matching the chart's colors (anthropics/claude-code#85473), and inline code in replies ignoring a custom theme's permission color (anthropics/claude-code#73837)"
        },
        {
          "kind": "修正",
          "text": "Fixed VoiceOver skipping some short replies in screen reader mode in macOS Terminal"
        },
        {
          "kind": "修正",
          "text": "Fixed VoiceOver reading only part of the first / or @ suggestion you arrow to in screen reader mode in macOS Terminal"
        },
        {
          "kind": "追加",
          "text": "Fixed VoiceOver not saying the new permission mode in screen reader mode in macOS Terminal, after Shift+Tab or approving a plan or all edits"
        },
        {
          "kind": "修正",
          "text": "Fixed NVDA skipping parts of yes/no questions in screen reader mode on Windows"
        },
        {
          "kind": "修正",
          "text": "Agent teams: Fixed TaskUpdate not warning when an agent claims a task that is still blocked (anthropics/claude-code#101029)"
        },
        {
          "kind": "修正",
          "text": "Mods: Fixed a theme set with $.config.set not applying until restart, and not showing in the next $.config.list() (anthropics/claude-code#102379)"
        },
        {
          "kind": "修正",
          "text": "Mods: Fixed $.mcp.call losing structuredContent, _meta and long results when no hook may redact them (anthropics/claude-code#115958)"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed /usage, /goal, /rename and other commands sent to a terminal session while Claude is working showing their answer only after the turn ended"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed replies appearing only once finished, not as Claude writes them, when telemetry is off (DISABLE_TELEMETRY or DO_NOT_TRACK)"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed a prompt for a blocked site or command not reaching your other devices when Remote Control connected after it appeared, or staying there after you quit and resumed the session"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed most cases of scripts failing to move files right after you stopped a command in a slow Git repository (regression in 2.1.348)"
        },
        {
          "kind": "改善",
          "text": "Improved the Bash permission prompt: for an rm -r on its own with a relative path, such as rm -rf build, it shows the folder the command runs in"
        },
        {
          "kind": "改善",
          "text": "Improved the prompt after auto mode blocks a command: it shows Claude's description of the command, and comes up only when auto mode gives a reason for the block"
        },
        {
          "kind": "改善",
          "text": "Improved workflows: in cloud and Remote Control sessions they can continue by themselves after a restart, and a resumed one no longer reruns agents that had finished out of order"
        },
        {
          "kind": "改善",
          "text": "Improved auto-compact on Bedrock, Vertex and Foundry, and with telemetry off: it no longer starts too late with code or non-English text, and Claude reads messages sent during it right after"
        },
        {
          "kind": "改善",
          "text": "Improved claude --resume in sessions that you used in the desktop app: the app's notes to Claude are now one line, not shown as your own message"
        },
        {
          "kind": "改善",
          "text": "Improved CPU usage during a turn, most of all with many permission rules"
        },
        {
          "kind": "改善",
          "text": "Improved the /claude-api skill: guides for Managed Agents in C# and for batches and files in Ruby and Rust, and code that fits the current Anthropic SDKs and uses their built-in helpers"
        },
        {
          "kind": "変更",
          "text": "Changed x-api-key on requests with ANTHROPIC_AUTH_TOKEN and a custom ANTHROPIC_BASE_URL: only ANTHROPIC_API_KEY, apiKeyHelper or a custom header sets it; set one if your proxy answers 401"
        },
        {
          "kind": "変更",
          "text": "Changed auto mode to show Claude the block rules from your settings (permissions.deny, autoMode.soft_deny, autoMode.hard_deny), on every provider, so it runs into them less often"
        },
        {
          "kind": "変更",
          "text": "Changed MCP sign-ins from a link that Claude gives you: after you finish in your browser, Claude Code asks you to confirm, with No selected; sessions that can't ask are sent to /mcp"
        },
        {
          "kind": "変更",
          "text": "Changed the folder trust dialog at launch to show only the folder or repository being trusted, one warning and a docs link, in place of lists of its rules, hooks and settings files"
        },
        {
          "kind": "変更",
          "text": "Changed the prompt about a site that the sandbox blocked to two short lines under the blocked call; a green line confirms a site that you allowed"
        },
        {
          "kind": "変更",
          "text": "Changed a sandbox site's \"always allow\" to end as soon as you delete its rule in /permissions, with no restart, in foreground sessions"
        },
        {
          "kind": "変更",
          "text": "Changed /background to ask first when a running sandboxed command would lose its network access"
        },
        {
          "kind": "変更",
          "text": "Changed web fetches to show as a single tool call, without a subagent row under the prompt or a separate \"Message from @web-fetch\" line"
        },
        {
          "kind": "変更",
          "text": "Changed most animations to hold still when your Mac's Reduce Motion setting is on. To bring them back, turn off \"Reduce motion\" in /config"
        },
        {
          "kind": "変更",
          "text": "Changed dialogs such as /model to dim the transcript in fullscreen, except on third-party providers; set CLAUDE_CODE_DIM_BEHIND_DIALOGS=0 to turn this off"
        },
        {
          "kind": "変更",
          "text": "Changed invisible characters to show as U+ codes, which copied text includes, except on third-party providers; set CLAUDE_CODE_SHOW_HIDDEN_CHARACTERS=0 to turn this off"
        },
        {
          "kind": "変更",
          "text": "Changed desktop notifications on most claude.ai accounts to show the session's name and the start of Claude's reply; to hide them, turn off \"Show previews in local notifications\" in /config"
        },
        {
          "kind": "変更",
          "text": "Changed disableAllHooks, disableSkillShellExecution and \"skipWebFetchPreflight\": false in user settings to win over a project's .claude/settings.json, but not over settings.local.json"
        },
        {
          "kind": "変更",
          "text": "Changed mcp_tool hooks to block the action they guard in some cases when their server's connection or session is lost; set \"onFailure\": \"continue\" on the hook to let the action go ahead"
        },
        {
          "kind": "変更",
          "text": "Changed Claude Code to ask for approval when a gateway's managed settings turn on sandbox.autoAllowBashIfSandboxed"
        },
        {
          "kind": "変更",
          "text": "Changed claude plugin disable --all to leave built-in plugins that are on by default alone; if an earlier run turned one off, run claude plugin enable cc-plugin-<name>@builtin"
        },
        {
          "kind": "変更",
          "text": "Changed native installs, from January 6, 2027, to stay on their version when a release channel moves back to a release before 2.1.353; claude install <version> still installs it"
        },
        {
          "kind": "変更",
          "text": "Removed the long notice shown in the terminal the first time you switch to auto mode"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added support for Claude Tag configurations on self-hosted environments through claude self-hosted-agent-proxy (public beta, Linux)"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added --hide-token-from-sandbox (not on Windows), which gives commands in the Bash sandbox a stand-in for the session token"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed auto mode sessions moving to an older model behind a gateway that answers their safety check with a 403 (regression in 2.1.352)"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed (breaking) git reads without workspace trust to fail on a split index, which git update-index --no-split-index undoes, and to refuse to search submodules"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added /plugin install <plugin>@<marketplace> and /plugin install <plugin> --marketplace <source>, which open that plugin's install step"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed an open window starting your MCP servers and running SessionStart hooks as often as once a minute after your login expired"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Claude on models before Opus 4.8 sometimes repeating an edit because of an editor error that the edit had already fixed (regression in 2.1.337)"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a rejected change in a proposed edit being written to the file when the rest was accepted right after, while the editor was busy"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a proposed diff appearing to undo the edit you had just accepted over a slow remote connection, and the permission prompt staying open after you accepted each change with its checkmark"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Claude trying again to delete a file that you had taken out of an rm command in the permission prompt"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Claude not knowing that a file it reads has unsaved changes when they could not be saved or Autosave is off"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed Manual sessions reopening in another mode during planning or when they hold only slash commands, and quick Shift+Tab presses changing the mode that new sessions start in"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed selected lines you had removed from the message box coming back after a reload, and a prompt Claude had already received coming back when a hook blocked another one"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed dictation asking you to sign in after you signed in from another tab or a terminal, and the sign-in screen staying up after you sign in to the same account again from a terminal"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed the new look ignoring foreground and textPreformat.foreground from your workbench.colorCustomizations (anthropics/claude-code#118110)"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed the sandbox's question about a blocked site to show under the command that was blocked, with short answers, in place of a card above the message box"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed Claude's tools for listing your open tabs and reading recent terminal commands to also work with telemetry off, and the first one also on Bedrock, Vertex and Foundry"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed the \"Anthropic Console\" sign-in to no longer create an API key on most setups. To create one, choose \"Anthropic Console (API key)\""
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Added with-network-secrets for cloud environment setup scripts: put it before a command to use the environment's network secrets, such as for your company's own registry"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed an automatic check often telling Claude to commit and push while it waited for a subagent that was still working"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved scheduled task notifications: you can now also be told when a run starts but then fails (usage limits aside), usually once until a run works again"
        },
        {
          "kind": "変更",
          "text": "[Claude Code on the web] Deprecated connections from cloud sessions to servers that support only DSA or the original Diffie-Hellman: they end on or after January 4, 2027; update such servers by then"
        },
        {
          "kind": "追加",
          "text": "[Code Review] Added a \"Pull request\" choice to the cost CSV in Code Review admin settings: one row for each pull request reviewed in the dates you choose, with its review count and cost"
        },
        {
          "kind": "変更",
          "text": "[Code Review] Changed Code Review to stop looking for errors your compiler or type checker would catch, so its comments focus on bugs that show up when the code runs"
        }
      ]
    },
    {
      "version": "2.1.352",
      "items": [
        {
          "kind": "追加",
          "text": "Added /code-review --stack to review a branch and those it is stacked on in one run, with findings grouped by branch. With --comment, each finding goes to its own branch's pull request"
        },
        {
          "kind": "追加",
          "text": "Added support in settings files for deny and ask rules on one parameter of an MCP tool, such as mcp__github__create_pull_request(repo:acme*)"
        },
        {
          "kind": "追加",
          "text": "Added pluginRedirects managed setting: organizations can move users from a plugin to a vetted copy in a marketplace they manage, keeping its enabled state and non-secret options"
        },
        {
          "kind": "追加",
          "text": "Added tabs to /diff for your session's repositories, such as one added with /add-dir, and /diff support for sessions started in a folder that holds several repositories"
        },
        {
          "kind": "追加",
          "text": "Added sandbox.network.allowLocalPorts to let sandboxed commands on macOS connect to specific localhost ports"
        },
        {
          "kind": "追加",
          "text": "Added fast mode (/fast) on Claude Models on Google Cloud (Anthropic managed), except in Claude Desktop, for Opus 5.5 and the newest Fable; it falls back to standard speed if refused"
        },
        {
          "kind": "追加",
          "text": "Added OTEL_LOG_TOOL_NAMES to log MCP, skill and plugin names, without tool inputs, in OpenTelemetry's tool, skill_activated and plugin_loaded events"
        },
        {
          "kind": "追加",
          "text": "Added Rust to the /claude-api skill: in Rust projects, Claude now uses the Anthropic SDK for Rust instead of suggesting cURL"
        },
        {
          "kind": "追加",
          "text": "Added a warning at startup when CLAUDE_CONFIG_DIR starts with ~: it isn't expanded, so each project gets its own config folder"
        },
        {
          "kind": "追加",
          "text": "Added warnings to /doctor and claude doctor when macOS's file-watching service uses too much memory or your shell is slow to start even without its startup files"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude in Chrome replacing a page you were filling in more often than before when you asked for another website after /compact (regression in 2.1.349)"
        },
        {
          "kind": "修正",
          "text": "Fixed git commands asking every time below a home folder that is a git repository: the prompt now names a command that lets you trust that repository and end the questions (regression in 2.1.349)"
        },
        {
          "kind": "修正",
          "text": "Fixed builtin: not found lines in Bash output when CLAUDE_CODE_SHELL is a wrapper script that starts a plain sh (regression in 2.1.348)"
        },
        {
          "kind": "修正",
          "text": "Fixed Bash commands that set a shell variable, such as X=1; ls, briefly asking for permission (or being refused with -p) early in a session (regression in 2.1.333)"
        },
        {
          "kind": "修正",
          "text": "Fixed npm updates replacing a working Claude Code with one that doesn't start when the download was cut off"
        },
        {
          "kind": "修正",
          "text": "Fixed headless, SDK and cloud sessions losing their earlier conversation on resume, for example after an empty message or a background job's report"
        },
        {
          "kind": "修正",
          "text": "Fixed a message being lost when you sent it after /clear while Claude was working"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude being told that a command or edit was rejected when you pressed Esc after it had started, which could make it do the work twice"
        },
        {
          "kind": "修正",
          "text": "Fixed workflow agents starting over from the beginning after a usage limit reset, or when you resumed the workflow; they can now continue from where they stopped"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p results holding only the last part of Claude's answer, or nothing when the reply ends in thinking (anthropics/claude-code#117290, anthropics/claude-code#117229)"
        },
        {
          "kind": "修正",
          "text": "Fixed removing a worktree deleting the files of a disk or folder mounted inside it (Linux and WSL)"
        },
        {
          "kind": "修正",
          "text": "Fixed claude purge deleting the sessions of another project with a similar path, such as my_app when purging my-app; any memory that the two share is still deleted"
        },
        {
          "kind": "修正",
          "text": "Fixed moving a session to the background, with ←, /background or the exit dialog, losing a conversation that was never saved to disk; the session now stays open and says why"
        },
        {
          "kind": "修正",
          "text": "Fixed a background copy made with claude --bg --resume <id> losing its conversation when restarted before its first turn"
        },
        {
          "kind": "修正",
          "text": "Fixed one very long message making every later message fail with \"Prompt is too long\" on Bedrock, Vertex, Foundry and gateways, and with telemetry off"
        },
        {
          "kind": "修正",
          "text": "Fixed very long sessions' transcripts growing by gigabytes, and resuming slowly, because every compaction saved another list of all tool calls"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Desktop sessions overwriting the signed-in account in ~/.claude.json, which could switch a terminal or VS Code session on the same machine to another account or organization"
        },
        {
          "kind": "修正",
          "text": "Fixed being signed out when another program starts Claude Code and stops it right after its first answer, while your login is being renewed"
        },
        {
          "kind": "修正",
          "text": "Fixed skills synced from claude.ai failing with \"Unknown skill\" after another session renewed the login, and synced plugins disappearing on a computer signed in to two accounts or organizations"
        },
        {
          "kind": "追加",
          "text": "Fixed claude.ai connectors still showing as needing authentication in new sessions after you signed in to them again on claude.ai"
        },
        {
          "kind": "修正",
          "text": "Fixed an expired claude.ai login showing \"This session belongs to another account\" when a Console key or ant auth login profile is also saved"
        },
        {
          "kind": "修正",
          "text": "Fixed an ended subscription being reported as \"Your organization has disabled Claude subscription access\", or by /model as a raw \"OAuth authentication is currently not allowed\" error"
        },
        {
          "kind": "修正",
          "text": "Fixed some subscription logins showing as \"Claude API\", and messages blaming your organization for a spend limit or a usage credits setting that is your own"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude apps gateway sessions defaulting to Opus 4.7 and Sonnet 4.6 instead of the newest Opus and Sonnet that the gateway offers"
        },
        {
          "kind": "修正",
          "text": "Fixed the Default, opus and sonnet models failing every turn when an ANTHROPIC_BASE_URL gateway refuses the newest model; turns now move to the previous one"
        },
        {
          "kind": "修正",
          "text": "Fixed claude --agent failing on the Claude API, Bedrock, Vertex and Foundry when the agent's model: opus (or another family) isn't available; it now steps down to an older model"
        },
        {
          "kind": "修正",
          "text": "Fixed tool calls failing with a missing parameter behind gateways that send a call's whole input at once instead of in pieces (anthropics/claude-code#117301)"
        },
        {
          "kind": "修正",
          "text": "Fixed CLAUDE_CODE_EXTRA_BODY failing all prompts when it turns thinking off on a model that allows it, and WebFetch and prompt hooks on one that refuses its thinking (anthropics/claude-code#99832)"
        },
        {
          "kind": "修正",
          "text": "Fixed background subagents in the desktop app, VS Code, claude -p and the SDK not resuming, after their command or Monitor finished, until the main conversation's first turn ended"
        },
        {
          "kind": "修正",
          "text": "Fixed a subagent refusing to continue after Claude stopped it, because it was told you had rejected its command"
        },
        {
          "kind": "修正",
          "text": "Fixed programs started by a stopped subagent staying alive, and a subagent's result getting lost after another agent messaged it, on Bedrock, Vertex and Foundry, or with telemetry off"
        },
        {
          "kind": "修正",
          "text": "Fixed a stopped teammate still running its queued tool calls"
        },
        {
          "kind": "修正",
          "text": "Fixed sessions still showing as needing input after you answered Claude's question while a background agent was running"
        },
        {
          "kind": "修正",
          "text": "Fixed cloud sessions starting a turn by themselves right after you press Stop because a notification was waiting; it is now read after your next turn"
        },
        {
          "kind": "修正",
          "text": "Fixed Remote Control messages going unanswered while the /remote-control dialog was open, and file links in Claude's replies not opening over Remote Control after Claude changed into a subfolder"
        },
        {
          "kind": "修正",
          "text": "Fixed wake-ups that Claude schedules for itself often running as a /loop that nobody started"
        },
        {
          "kind": "修正",
          "text": "Fixed /goal running past a turn limit such as \"or stop after 20 turns\", or stopping short of it"
        },
        {
          "kind": "修正",
          "text": "Fixed plan mode asking you to approve a blank plan when Claude hadn't saved the plan to its file, and losing a picture pasted into the approval prompt when you approved the plan"
        },
        {
          "kind": "修正",
          "text": "Fixed a plan approved with \"clear context\" starting without Claude being told its working directory, model, tools, agents and skills"
        },
        {
          "kind": "修正",
          "text": "Fixed the first turn after /goal, a ! command or an MCP prompt starting without plan mode's instructions"
        },
        {
          "kind": "修正",
          "text": "Fixed /compact and auto-compaction erasing the messages on screen in the classic renderer; they now stay in scrollback, except in screen reader mode"
        },
        {
          "kind": "修正",
          "text": "Fixed the spinner and elapsed time freezing in fullscreen on macOS and Linux after a file edit or after scrolling away and back"
        },
        {
          "kind": "修正",
          "text": "Fixed the / menu closing when typing a command or skill name with accented, Japanese, Chinese, Korean or Cyrillic letters"
        },
        {
          "kind": "修正",
          "text": "Fixed letters going missing after some emoji, and background sessions redrawing the whole pane at every small change, in tmux 3.7"
        },
        {
          "kind": "修正",
          "text": "Fixed an unknown-command error repeating in a loop after source ~/.zshrc or source ~/.bashrc when mise is set up"
        },
        {
          "kind": "修正",
          "text": "Fixed Grep on macOS repeating a finished search, and sometimes losing its matches, when a file in the folder is stored only online"
        },
        {
          "kind": "修正",
          "text": "Fixed built-in tool calls being refused when a PreToolUse hook in managed settings returned updatedInput with a field the tool doesn't have"
        },
        {
          "kind": "修正",
          "text": "Fixed plugins enabled by server-managed settings loading without their MCP servers, skills or agents in VS Code and the desktop app when those settings weren't cached"
        },
        {
          "kind": "修正",
          "text": "Fixed server-managed autoCompactWindow being ignored in sessions that start without cached managed settings; running sessions now also follow changes to a managed window"
        },
        {
          "kind": "修正",
          "text": "Fixed /reload-plugins not restarting a plugin's local MCP server that had failed to start, and mouse clicks not moving the cursor in a plugin's input field (anthropics/claude-code#116701)"
        },
        {
          "kind": "修正",
          "text": "Fixed /sandbox exclude being refused when --settings turns the sandbox on (anthropics/claude-code#98592), and claude doctor printing nothing when a macOS sandbox blocks the Keychain"
        },
        {
          "kind": "追加",
          "text": "Fixed Claude repeating a connector's action, such as sending an email, when a new message from you cut it off"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude still saving memories in a conversation resumed with auto-memory turned off by CLAUDE_CODE_DISABLE_AUTO_MEMORY or --safe-mode"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude not seeing why a command was flagged after you answer No to a dangerous rm, or to auto mode's prompt after repeated blocks, on Opus 5.5 and later models"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p --input-format stream-json failing with \"This model does not support assistant message prefill\" when a user message with empty content followed a reply"
        },
        {
          "kind": "修正",
          "text": "Fixed claude setup-token printing its token with a line break in narrow terminals, which made a copied token fail to sign in"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed conversation history losing messages when antivirus, backup or sync software briefly locked the transcript file"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed programs such as tail, grep and dev servers running on after a Monitor or npm run was stopped"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed Glob and Grep finding nothing for a pattern such as src/*.ts when searching a folder below the working directory"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed rows shifting one column further left on each line after opening a background session, until the window was resized"
        },
        {
          "kind": "改善",
          "text": "Improved reliability on recent macOS versions, where pasting text into the terminal could make the system end a session"
        },
        {
          "kind": "改善",
          "text": "Improved /model behind a Claude apps gateway: it now shows the Opus, Sonnet and Haiku versions that the gateway offers"
        },
        {
          "kind": "改善",
          "text": "Improved /mcp to list a project's .mcp.json servers that are pending approval or were rejected, with what to do about each"
        },
        {
          "kind": "改善",
          "text": "Improved auto mode on Bedrock, Vertex, Foundry and gateways: the safety check of a subagent's actions now reads your recent messages"
        },
        {
          "kind": "改善",
          "text": "Improved Node's fetch and https in the macOS and Linux sandbox: when they can't reach an allowed host, Claude is told to retry with NODE_USE_ENV_PROXY=1, which sandbox auto-allow now accepts"
        },
        {
          "kind": "改善",
          "text": "Windows: Improved Grep and Glob speed by reusing one search process, including on Bedrock, Vertex and Foundry; to opt out, set USE_BUILTIN_RIPGREP=0 with rg on PATH"
        },
        {
          "kind": "その他",
          "text": "Updated Claude apps gateway defaults: to stay on an older Opus or Sonnet, set ANTHROPIC_DEFAULT_OPUS_MODEL or ANTHROPIC_DEFAULT_SONNET_MODEL"
        },
        {
          "kind": "変更",
          "text": "Changed /code-review in claude -p and VS Code, on Opus 5.5 and Fable below max effort, to look for missed bugs and hide minor findings; --include-nits or --include-pre-existing shows them"
        },
        {
          "kind": "変更",
          "text": "Changed auto mode to block a recursive delete that its safety check flags even if an ask rule covers it, where you can allow a blocked command; the rule's prompt opens once you allow a retry"
        },
        {
          "kind": "変更",
          "text": "Changed fullscreen scroll acceleration to be off by default in Terminal.app, Ghostty and Rex; set wheelScrollAccelerationEnabled to true to turn it back on"
        },
        {
          "kind": "変更",
          "text": "Changed commands over a minute old to move to the background when a subagent has a message, on Bedrock, Vertex and Foundry, or with telemetry off (not in claude -p or on self-hosted runners)"
        },
        {
          "kind": "変更",
          "text": "Changed PostToolUse hooks to see an empty success, with no output, for a command moved this way; CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1 avoids this but turns off all background tasks"
        },
        {
          "kind": "変更",
          "text": "Changed Pro, Max and Ultra sessions with custom certificate or TLS settings: some model requests now use paths under /v1/messages/. Proxy rules should match the /v1/messages prefix"
        },
        {
          "kind": "変更",
          "text": "Changed soon (January 5, 2027 or later): all paid subscriptions behind a proxy or custom CA will send some requests to paths under /v1/messages/. Proxy rules should match the /v1/messages prefix"
        },
        {
          "kind": "変更",
          "text": "Changed subscriptions to events from MCP servers to no longer end after 30 minutes in Remote Control, VS Code and Claude Desktop sessions"
        },
        {
          "kind": "変更",
          "text": "Changed the folder trust question in claude remote-control and claude ultrareview to a menu that starts on No"
        },
        {
          "kind": "変更",
          "text": "Changed claude plugin list --json to show ${user_config.*} placeholders for a plugin's .mcpb or .dxt server, as it does for other plugin servers"
        },
        {
          "kind": "変更",
          "text": "Changed the Artifact tool to publish pages and files of up to 32 MiB, up from 23 MiB"
        },
        {
          "kind": "変更",
          "text": "Changed auto-compact in Claude Desktop's Claude tab on third-party providers to a 500K window on Sonnet 5.5 and Haiku 5.5 (was 1M); admins can set autoCompactWindow to change it"
        },
        {
          "kind": "変更",
          "text": "Removed the experimental CLAUDE_CODE_ENABLE_XAA sign-in for MCP servers (claude mcp xaa, --xaa, oauth.xaa, xaaIdp); these servers now use normal OAuth sign-in in /mcp"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added log warnings for a broken managed-mcp.json, invalid managed settings, mcpServers in settings.json (ignored there), and a host's MCP server that fails or needs a sign-in"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed (breaking) log text, so update your alerts. may be severed and NOT reaching the child are gone; look for WARNING lines with NOT delivered or never acked"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Changed (breaking) EnterWorktree, with workspace trust, to refuse a submodule or a repository the session didn't start with; use cd, or add --add-dir <path> in your wrapper"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a warning in the last 3 days before your sign-in expires, with a link to sign in again"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed \"string not found\" after changing a proposed edit of text with direction marks, such as Hebrew or Arabic (regression in 2.1.349)"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a session leaving Manual mode when reloaded or reopened after another mode was picked in a different session"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed code typed into a leftover tab of a proposed edit, such as one opened from Search, being lost when you saved it; that tab is now read-only"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a proposed edit being rejected and your own changes to it lost when you clicked Claude Code's terminal tab, then closed the diff tab and chose Save"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed some prompts being lost when the window reloaded while Claude Code was starting, and the \"stopped responding\" notice hiding unsent text"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a chat that stopped at the usage limit starting a turn by itself after the window reloaded"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed chats failing to start with \"toUpperCase is not a function\" when certain other extensions are installed (anthropics/claude-code#116393)"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a false \"Diffs didn't load\" warning, and a false plugin warning on tool calls, after a remote window was minimized"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Added a warning when the GitHub repository you pick for a cloud session is one your GitHub account may not be able to access or push to"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Added a \"Skip for now\" button to the GitHub step of cloud session setup for some Team and Enterprise members, who before couldn't continue without connecting GitHub"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed editing a message, Rewind and side chats often failing in cloud sessions that had stopped while idle; they now usually start the session again"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed some cloud sessions starting with repositories missing when the first clone was interrupted; the session now usually clones them again"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed an MCP server's form, which asks for your input, disappearing when you reload a cloud session's page, or not showing if you open the session while it waits"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed some cloud sessions looking idle in the sidebar while Claude waited for a build or test run it had started in the background"
        },
        {
          "kind": "変更",
          "text": "[Claude Code on the web] Changed scheduled tasks whose model your organization turned off: a Sonnet task, for example, now usually runs on the newest allowed Sonnet instead of switching to Opus"
        },
        {
          "kind": "追加",
          "text": "[Claude Tag] Added effort control in Slack: mention Claude with !effort and a level, such as !effort xhigh, to set how hard it works in that thread"
        },
        {
          "kind": "追加",
          "text": "[Claude Tag] Added path patterns to allowed domains in access bundles, so admins can allow only some paths on a domain"
        },
        {
          "kind": "追加",
          "text": "[Code Review] Fixed some new pull requests never getting a review when Claude didn't receive the notice that they opened; a label, reviewer or edit soon after can now start one"
        }
      ]
    },
    {
      "version": "2.1.351",
      "items": [
        {
          "kind": "改善",
          "text": "Bug fixes and reliability improvements"
        }
      ]
    }
  ]
};
