/* =====================================================================
 *  data-changelog.js — 自動生成物（scripts/fetch_updates.py が生成）
 *  公式 anthropics/claude-code の CHANGELOG.md を非LLMでパースしたもの。
 *  手書きの編集ハイライトは data-updates.js 側にある。手で編集しない。
 * ===================================================================== */
window.CCF_CHANGELOG = {
  "source": "https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md",
  "versions": [
    {
      "version": "2.1.347",
      "items": [
        {
          "kind": "追加",
          "text": "Added /eval-builder (beta on paid Claude plans) to test /code-review on your past pull requests and see if a REVIEW.md change helps"
        },
        {
          "kind": "追加",
          "text": "Added a prompt to allow an action that auto mode blocked, shown when Claude stops without it. For a command in the terminal, press ctrl+x y to always allow it or ctrl+x o to allow it once"
        },
        {
          "kind": "追加",
          "text": "Added a prompt in VS Code and background sessions before a conversation continues on a different account or organization than it started on (rolling out)"
        },
        {
          "kind": "追加",
          "text": "Added a check on macOS, Linux and WSL that refuses to rm your home folder, the whole disk or a top-level system folder, even in a script; not on self-hosted runners or with a temporary config folder"
        },
        {
          "kind": "追加",
          "text": "Added /desktop and claude --desktop for people signed in with an API key or a Console account; /desktop asks before it copies your session to Claude Desktop"
        },
        {
          "kind": "追加",
          "text": "Added company sign-in through device management: set inferenceIdpOidc and ANTHROPIC_BASE_URL in managed settings, and people sign in through your identity provider with no apiKeyHelper script"
        },
        {
          "kind": "追加",
          "text": "Added skills from MCP servers (beta) on Bedrock, Vertex, Foundry and other clouds, though not in claude -p, if an admin sets disableDirectMcpSkills to false in managed settings"
        },
        {
          "kind": "追加",
          "text": "Added MCP tasks (long-running tool calls) in forks, in subagents in VS Code and Claude Desktop, and in both apps on Bedrock, Vertex and Foundry; CLAUDE_CODE_DISABLE_MCP_TASKS=1 turns them off"
        },
        {
          "kind": "追加",
          "text": "Added a warning in the last 7 days before an Enterprise Admin Console sign-in expires: at startup, on stderr in claude -p, and as a date in claude auth status"
        },
        {
          "kind": "追加",
          "text": "Added retries to OpenTelemetry exports over HTTP when the collector can't be reached, and support for IPv6 addresses and user:password@ in endpoints"
        },
        {
          "kind": "追加",
          "text": "Added search to Claude's Artifact tool, so that it can find your artifacts by title"
        },
        {
          "kind": "追加",
          "text": "Added a warning when removing a plugin marketplace or running claude plugin prune can't delete a plugin's saved options or secrets"
        },
        {
          "kind": "追加",
          "text": "Added a warning to /logout and claude auth logout that names the MCP server logins that could not be revoked"
        },
        {
          "kind": "追加",
          "text": "Fixed Claude being told to carry on with its last task and ask you nothing after /compact, or when a compaction runs just before your new prompt"
        },
        {
          "kind": "修正",
          "text": "Fixed auto mode ignoring what you say when it decides what to allow: to a running subagent, in the terminal when you decline a prompt or plan, and, behind gateways, in answer to Claude's questions"
        },
        {
          "kind": "修正",
          "text": "Fixed WebFetch allow rules not covering pages that Claude reads through a subagent: auto mode reviewed each one, and an ask rule for Agent made them ask, or fail in claude -p"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Code telling you to run /login or sign in when a firewall, proxy or organization policy refuses a request (403)"
        },
        {
          "kind": "修正",
          "text": "Fixed Re-authenticate in /mcp signing you out of some servers; to revoke the old token, choose Clear authentication first (anthropics/claude-code#113862)"
        },
        {
          "kind": "修正",
          "text": "Fixed MCP tools missing or out of date for a whole session when an HTTP server's first list of them is cut off, or they change while Claude Code loads them"
        },
        {
          "kind": "修正",
          "text": "Fixed messages from a channel (--channels) being lost in the terminal when it sent them before Claude Code had listed its tools"
        },
        {
          "kind": "修正",
          "text": "Fixed claude --continue in a worktree opening an old copy of a Claude Desktop conversation, and /resume listing a stopped background conversation twice or giving Claude an old CLAUDE.md"
        },
        {
          "kind": "修正",
          "text": "Fixed /rewind leaving agents running that the removed messages had started, and not saying when a file has no usable backup; --rewind-files now exits with status 1 if that left nothing restored"
        },
        {
          "kind": "追加",
          "text": "Fixed Claude overwriting saved memories that it hadn't read, or lines that another session had added to MEMORY.md"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude deleting or overwriting the wrong cells in Jupyter notebooks whose cells have no IDs"
        },
        {
          "kind": "修正",
          "text": "Fixed subagents restarting after you stop them if a late message arrives from the Claude app, and \"Send now\" sometimes stopping a subagent instead of moving it to the background"
        },
        {
          "kind": "修正",
          "text": "Fixed subagents being unable to write .md files whose names start with report, summary, findings or analysis (anthropics/claude-code#44657, anthropics/claude-code#81475)"
        },
        {
          "kind": "修正",
          "text": "Fixed subagents and tools being unable to open images that you send while Claude is working"
        },
        {
          "kind": "修正",
          "text": "Fixed prices such as $20 in skills and commands being overwritten by arguments; $N is now one digit, so use $ARGUMENTS[10] for later ones (anthropics/claude-code#87109)"
        },
        {
          "kind": "修正",
          "text": "Fixed plugins in your own enabledPlugins settings not loading when they weren't on your computer yet (anthropics/claude-code#76759), and claude.ai plugins never loading in short claude -p runs"
        },
        {
          "kind": "修正",
          "text": "Fixed sessions with --plugin-dir, --mcp-config or --agents still being refused after an admin removed disableSideloadFlags from server-managed settings"
        },
        {
          "kind": "修正",
          "text": "Fixed SessionStart hooks that append to CLAUDE_ENV_FILE adding the same lines at every resume and compaction, which could make every Bash command fail"
        },
        {
          "kind": "修正",
          "text": "Fixed SessionStart hook messages not showing after /clear, plain text from mcp_tool hooks on a prompt not reaching Claude, and plugin InstructionsLoaded hooks not running as claude -p starts"
        },
        {
          "kind": "修正",
          "text": "Fixed typing freezing for seconds when a hook's watchPaths names a huge folder, or at startup when your keybindings file is very large"
        },
        {
          "kind": "修正",
          "text": "Fixed Enter, pressed to send a message at startup, accepting the offer to try fullscreen instead, which restarted Claude Code and lost the message"
        },
        {
          "kind": "修正",
          "text": "Fixed every turn failing after /effort or a compaction behind a gateway that drops or rewrites effort settings, and turns failing behind LiteLLM when it falls back to an older model"
        },
        {
          "kind": "修正",
          "text": "Fixed Esc while /ultrareview starts saying \"cancelled\" when the review still ran and could bill you; it now stops it, or says that it couldn't"
        },
        {
          "kind": "修正",
          "text": "Fixed /cost and the status line reporting a prompt cache miss that didn't happen after Claude asked the advisor (anthropics/claude-code#114031)"
        },
        {
          "kind": "修正",
          "text": "Fixed the red \"Auto-update failed\" line staying until you quit, even after a later update check succeeds"
        },
        {
          "kind": "修正",
          "text": "Fixed plan mode in claude -p spending turns looking for a tool that isn't there before it gives the plan"
        },
        {
          "kind": "修正",
          "text": "Fixed claude purge saying that it deletes memory that it keeps, such as a worktree's; it now warns about what it leaves"
        },
        {
          "kind": "修正",
          "text": "Fixed a repository's git hooks no longer running after Claude Code makes a worktree, if its core.hooksPath starts with ~"
        },
        {
          "kind": "修正",
          "text": "Fixed teammates in tmux and iTerm2 panes leaving their team when you press ← there or run /background, /tui, /setup-bedrock or /setup-vertex"
        },
        {
          "kind": "修正",
          "text": "Fixed path lists such as @./: Tab closed the list on Windows, and Enter or Tab could overwrite another word or pick a file with a similar name"
        },
        {
          "kind": "修正",
          "text": "Fixed copied text in fullscreen mode holding extra lines from behind the @ and / menus, or missing words under the \"Jump to bottom\" label"
        },
        {
          "kind": "修正",
          "text": "Fixed narrow windows cutting off file names in /memory and the default model in /model, and hiding \"don't ask again\" for Web Search"
        },
        {
          "kind": "追加",
          "text": "Fixed screen reader mode: prompts in background sessions took only Esc, and VoiceOver skipped new text in macOS Terminal"
        },
        {
          "kind": "修正",
          "text": "Fixed /design-sync leaving out some fonts, components and docs, and cropping some toasts and dialogs"
        },
        {
          "kind": "修正",
          "text": "Fixed failed commands being blamed on low inodes when the disk doesn't report how many are free (anthropics/claude-code#113387)"
        },
        {
          "kind": "修正",
          "text": "Fixed connection failures behind company certificates that limit the IP addresses they cover"
        },
        {
          "kind": "修正",
          "text": "Fixed for mods: messages that a compaction hook removed came back on resume, tool calls from some third-party models were lost, and claude.ai connectors asked for a second sign-in"
        },
        {
          "kind": "修正",
          "text": "macOS: Fixed sandboxed commands taking minutes to start on network and cloud drives when a wildcard Read deny rule is set (regression in 2.1.346)"
        },
        {
          "kind": "修正",
          "text": "Linux: Fixed Claude Code crashing at startup where a seccomp profile blocks the personality system call"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed a message running though you pressed Stop before Claude started on it, and Claude Desktop and VS Code sessions showing as idle while an auto mode prompt waits"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed a crash at startup when Astrill VPN is installed"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed folders and file links opening in an Explorer window that you can't see"
        },
        {
          "kind": "改善",
          "text": "Improved /effort and ultrathink on Bedrock, Google Cloud and the Claude apps gateway: with newer models, changing effort keeps the prompt cache, and ultrathink runs its turn at xhigh"
        },
        {
          "kind": "改善",
          "text": "Improved reading on Bedrock, Vertex and Foundry, and with telemetry off: Claude opens short PDFs that you @-mention, reads the first 10 pages of long ones, and finds up to 500 files at once"
        },
        {
          "kind": "改善",
          "text": "Improved compaction on Bedrock, Vertex and Foundry, and with telemetry off: Claude is told which skills were cut short, so that it can load them again"
        },
        {
          "kind": "改善",
          "text": "Improved mouse use in fullscreen mode: scrollbars, panel close buttons and slider arrows are easier to click"
        },
        {
          "kind": "改善",
          "text": "Improved screen reader mode: headings and quotes say what they are, / and @ say how many suggestions there are, and VoiceOver in macOS Terminal reads each reply once it's finished"
        },
        {
          "kind": "改善",
          "text": "Windows: Improved startup time for projects on mapped network drives"
        },
        {
          "kind": "追加",
          "text": "Changed (breaking) CLAUDE_CONFIG_DIR: when it's set, ~/.claude instructions stop loading. To keep them, add @~/.claude/CLAUDE.md to its CLAUDE.md and link its rules to ~/.claude/rules"
        },
        {
          "kind": "変更",
          "text": "Changed (breaking) TLS to refuse trusted root and intermediate certificates that aren't marked as a certificate authority, or that are limited to another use. Reissue them and remove old copies"
        },
        {
          "kind": "変更",
          "text": "Changed (breaking) Bash allow rules such as Bash(rm *) and Bash(sed *) to no longer cover those commands when xargs runs them: they now ask, or are refused in claude -p"
        },
        {
          "kind": "変更",
          "text": "Changed (breaking) Agent SDK apps and Claude Code GitHub Actions: read-only Bash commands with shell syntax, such as $ or brackets, now need the app's permission or a Bash allow rule"
        },
        {
          "kind": "変更",
          "text": "Changed plan mode to ask you more often before it plans, where what you want is unclear"
        },
        {
          "kind": "変更",
          "text": "Changed /remote-control <message> to turn Remote Control on and send the message to Claude; to name the session, use /rename. /remote-control off now turns it off"
        },
        {
          "kind": "変更",
          "text": "Changed claude remote-control --only-plugins claude-science: root can use it with --dangerously-skip-sandbox, it asks about GPUs where there's a job scheduler, and most updates don't make it ask"
        },
        {
          "kind": "変更",
          "text": "Changed a $N written after one or two capitals, such as ID$1, to stay as written in skills and commands; use $ARGUMENTS[1] instead"
        },
        {
          "kind": "変更",
          "text": "Changed /logout and claude auth logout to ask MCP servers to revoke recently used logins where possible; some servers also sign you out on your other computers"
        },
        {
          "kind": "変更",
          "text": "Changed /code-review with no target to review only the current branch of a Graphite or git-town stack. For all of it: /code-review origin/main...HEAD plus uncommitted changes"
        },
        {
          "kind": "変更",
          "text": "Changed /code-review's findings: ones about security or your REVIEW.md are labeled, and \"Important\" is gone, because any finding with no label is important"
        },
        {
          "kind": "変更",
          "text": "Changed recovery from unexplained 400 errors behind gateways and on Bedrock, Vertex and Foundry: Claude Code retries once, then turns off optional API features until /clear"
        },
        {
          "kind": "変更",
          "text": "Changed Bedrock, Google Cloud and Claude apps gateway requests to carry one more beta header. If a proxy refuses it, let it through, or drop them all with CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS=1"
        },
        {
          "kind": "変更",
          "text": "Changed the wait for a first response on custom base URLs, gateways, Bedrock, Vertex and Foundry to end at 5 minutes instead of 5 to 6. To wait longer, raise CLAUDE_STREAM_IDLE_TIMEOUT_MS"
        },
        {
          "kind": "変更",
          "text": "Changed files that Claude saves from connectors and the web, when you're signed in to Claude: only you can read them on macOS and Linux, and macOS and Windows mark them as downloaded"
        },
        {
          "kind": "追加",
          "text": "Changed Claude's PATH for the new rm check: if Bazel 8 or earlier rebuilds as you and Claude take turns, set --action_env=PATH=<your PATH> and --host_action_env=PATH=<your PATH> in its config"
        },
        {
          "kind": "変更",
          "text": "Changed OpenTelemetry claude_code.llm_request spans: gen_ai.request.model drops the [1m] tag, and gen_ai.response.id is now the message ID, absent on failed requests"
        },
        {
          "kind": "変更",
          "text": "Changed gateway hint headers: teammates in tmux or iTerm2 panes now send x-claude-code-request-class: subagent instead of main"
        },
        {
          "kind": "変更",
          "text": "Changed mods to keep routine lines, such as loads and reloads, out of the transcript; failures still show"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added secret rotation without a restart: the orchestrator picks up a new secret from --environment-secret-file"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added a log warning and two /metrics gauges for low memory on Linux, and connected and last_error in GET /healthz, which show why a runner isn't polling"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed the runner exiting, and stopping all its sessions, when reading one session's output failed"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed (breaking) sessions with --nested-model-access and server-managed settings: an older Claude Code started inside one is refused. Update it, or turn the option off"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a \"Show older messages\" button that brings back earlier messages in reopened compacted sessions and in very long ones"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added the claudeCode.transcriptWidth setting (narrow, medium or wide) for the new look, which now uses more of a wide tab by default"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added to the new look: a Delete button in a chat's session history (anthropics/claude-code#91945), and the minutes left on the prompt cache (anthropics/claude-code#115157)"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Claude missing unsaved changes in a file that you @-mention"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed rewinding code deleting text that you had typed, but not saved, before sending the message"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed edits to a proposed diff being lost when you save it right away or the file changes before you accept it, and a slow format on save losing Claude's next edit"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed reopened conversations missing their later turns after a question or permission prompt that you left unanswered"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed turns made in a terminal going missing when you return to the session in the panel, or after Kill Terminal"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed /model saying that it switched back to the session's first model while prompts kept going to another"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed subagents losing their earlier work (\"No transcript found\") after you fork or rewind a session"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Claude being unable to use the Chrome tab that @browser opens or that you pick from its list; /clear closes that tab unless you picked a page"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed @-mention suggestions following links with search.followSymlinks off and, in very large folders, missing files or ranking an exact name low"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed code pasted at the start of a line losing its first line's indentation when you send it"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed renamed sessions getting their old name back after a large message"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the microphone button looking ready before it was recording, so that your first words were lost"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed sessions that are working, run a background task or use Remote Control still sending usage events after you turn off VS Code's telemetry setting"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed in the new look: text typed under an open prompt vanished from the fifth line on, and Session history and New session were missing from Cursor's side bar"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed the plan link doing nothing in the new look while the plan's tab is open (anthropics/claude-code#116606)"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved the new look's speed: opening and switching between long sessions, Find, and the file list after @, which now updates as you type"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Added an Owner setting on Team and Enterprise plans that turns off personal cloud environments, so members can start new sessions only in ones shared with the organization"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Added a \"Download all\" button for when Claude sends you several files at once in a cloud session"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed an MCP server's form or link request not appearing in your sessions on self-hosted runners, which could leave Claude waiting until it timed out"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed some cloud sessions offering to edit environment settings that couldn't be saved"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed scheduled tasks showing a run as completed when it had ended with a question from Claude"
        },
        {
          "kind": "修正",
          "text": "[Remote Control] Fixed a disconnected terminal session sometimes looking as if Claude was replying after you sent a message; the page now says messages wait until it reconnects"
        }
      ]
    },
    {
      "version": "2.1.346",
      "items": [
        {
          "kind": "追加",
          "text": "Added sandbox.allowNewRepositories for macOS: with it on, sandboxed commands can clone or create git repositories inside your project"
        },
        {
          "kind": "追加",
          "text": "Added a warning to claude plugin uninstall and /plugin when a plugin's saved options or secrets may not have been deleted, with what to do next"
        },
        {
          "kind": "追加",
          "text": "Added OTEL_LOG_SYSTEM_PROMPTS, which puts custom and appended system prompts on OpenTelemetry trace spans in terminal and SDK sessions; off by default"
        },
        {
          "kind": "追加",
          "text": "Added error.type, request settings and tool names to OpenTelemetry spans. Failed turns now have the status error, so check dashboards and alerts that count it"
        },
        {
          "kind": "追加",
          "text": "Added cc_entrypoint, the name of the Claude Code app in use, to metadata.user_id in requests through an LLM gateway; CLAUDE_CODE_ATTRIBUTION_HEADER=0 leaves it out"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude often ignoring your next message after you press Esc on /compact or a ! command, or /rewind to a command"
        },
        {
          "kind": "修正",
          "text": "Fixed \"Summarize from here\" in /rewind losing part of the conversation when you pick a message that comes before an earlier summary"
        },
        {
          "kind": "修正",
          "text": "Fixed long conversations failing with \"Prompt is too long\" after a large CLAUDE.md changes, and summaries being cut off at the end when the model reaches its output limit"
        },
        {
          "kind": "修正",
          "text": "Fixed deleting a background session in claude agents also deleting a worktree that another session uses, with its uncommitted changes"
        },
        {
          "kind": "修正",
          "text": "Fixed cloud and self-hosted sessions sometimes running an old message again after you press Stop, and Stop not ending a /loop that sets its own pace"
        },
        {
          "kind": "修正",
          "text": "Fixed subagents ending early, without a result, after they start a Monitor, and sometimes losing their task when they're resumed"
        },
        {
          "kind": "修正",
          "text": "Fixed commands with a timeout over 10 minutes being stopped early in claude -p, the Agent SDK and cloud sessions"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude sometimes undoing your edits to a file it wrote, after you mention only some lines of that file"
        },
        {
          "kind": "修正",
          "text": "Fixed changes you make in VS Code's diff being dropped when you answer Yes in the terminal, and an edit that waits for your approval being rejected when another agent finishes"
        },
        {
          "kind": "修正",
          "text": "Fixed the @ list attaching the wrong file, or none, for some names with non-English letters, symbols or spaces"
        },
        {
          "kind": "修正",
          "text": "Fixed Grep missing matches at the end of a line in files with Windows (CRLF) line endings"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude not being able to read part of a Jupyter notebook that's too large to read whole"
        },
        {
          "kind": "修正",
          "text": "Fixed picking a built-in command such as /login in the / menu running a skill of the same name"
        },
        {
          "kind": "追加",
          "text": "Fixed built-in commands such as /plan and /goal running twice when a new message interrupts a UserPromptSubmit hook"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude not getting a folder's AGENTS.md after you /cd into it, and InstructionsLoaded hooks not firing for a subfolder's AGENTS.md when Claude reads a file there"
        },
        {
          "kind": "修正",
          "text": "Fixed skills with context: fork reporting only success when their agent hit maxTurns, or when general-purpose ran because their agent wasn't loaded"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Code telling you to run /login when the API refuses a request for another reason, such as a blocked IP address"
        },
        {
          "kind": "修正",
          "text": "Fixed earlier thinking and the prompt cache being lost when you resume a conversation behind a gateway that has its own names for models"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude not seeing changes to an MCP server's tools until it reconnects, when the server doesn't declare tools.listChanged"
        },
        {
          "kind": "修正",
          "text": "Fixed an organization's effort cap of low or medium not applying when CLAUDE_CODE_EFFORT_LEVEL is auto or unset, or effort is a number"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude still starting workflows after you turn Ultracode off in a conversation that was compacted"
        },
        {
          "kind": "修正",
          "text": "Fixed /code-review of a branch in a shallow clone reporting changes that the branch never made"
        },
        {
          "kind": "修正",
          "text": "Fixed claude plugin eval in a terminal using an ANTHROPIC_API_KEY that you declined, instead of your claude.ai login"
        },
        {
          "kind": "修正",
          "text": "Fixed an extra billed request at startup when ANTHROPIC_AUTH_TOKEN holds a Claude apps gateway token outside gateway mode; spend warnings in those sessions now wait for the first reply"
        },
        {
          "kind": "修正",
          "text": "Fixed /desktop failing when you run it before your first message"
        },
        {
          "kind": "修正",
          "text": "Fixed forking a /btw side question with f asking the question a second time"
        },
        {
          "kind": "修正",
          "text": "Fixed cp and sed asking for permission to edit files in skill, agent, command and --plugin-dir folders when they only read them"
        },
        {
          "kind": "修正",
          "text": "Fixed claude agents showing a resumed background session twice, and the error for an outdated session not giving the claude respawn command that restarts it"
        },
        {
          "kind": "修正",
          "text": "Fixed claude purge reporting success when it can't read a transcript folder; it now lists the folder and exits with status 1"
        },
        {
          "kind": "修正",
          "text": "Fixed copied text missing or repeating lines in fullscreen mode when you scroll or drag past the edge while selecting, or make the window shorter"
        },
        {
          "kind": "修正",
          "text": "Fixed the cursor jumping out of the prompt while you type when an MCP server's form is waiting"
        },
        {
          "kind": "修正",
          "text": "Fixed mods' floating boxes covering warnings and queued messages, and clicks landing on the wrong row in fullscreen in VS Code's terminal while a mod shows a clickable element"
        },
        {
          "kind": "修正",
          "text": "Fixed web search failing with a 400 error on Vertex AI when Claude Code doesn't recognize the model ID"
        },
        {
          "kind": "修正",
          "text": "Fixed requests with tools failing on Bedrock when the endpoint refuses the eager_input_streaming field"
        },
        {
          "kind": "修正",
          "text": "Fixed plugin marketplaces on Bitbucket failing over SSH on a computer that trusts only one of bitbucket.org and ssh.bitbucket.org"
        },
        {
          "kind": "追加",
          "text": "Fixed the error for adding an Anthropic web address as a plugin marketplace, which now names the official marketplace to add instead (anthropics/claude-code#64795)"
        },
        {
          "kind": "修正",
          "text": "Fixed Git over SSH failing in the sandbox despite allowRead on your key, when ~/.ssh or its files are symlinks or allowRead also lists ~"
        },
        {
          "kind": "修正",
          "text": "macOS: Fixed \"Not logged in\" at startup and remote MCP servers asking you to sign in again when the keychain is slow, and the keychain locking again after you enter its password"
        },
        {
          "kind": "修正",
          "text": "macOS: Fixed sysctl failing in the sandbox for values that the sandbox allows, such as hw.ncpu; ones that it refuses are now left out of the output with no error"
        },
        {
          "kind": "修正",
          "text": "Linux: Fixed sandboxed commands silently losing what they write to a hidden ~/.ssh, ~/.aws or ~/.okta; most such writes now fail with an error"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed messages that you type in a terminal being lost when the Claude app opens the same conversation again"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed each notification starting a turn that fails after your stored sign-in expires, in terminal and claude -p sessions"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed scripts that Claude pipes to another program in Windows PowerShell 5.1 losing their first command, and mouse hover in fullscreen in older versions of Windows Terminal"
        },
        {
          "kind": "追加",
          "text": "Windows: Fixed MCP servers added in a terminal missing in VS Code for the same folder, and the other way round"
        },
        {
          "kind": "改善",
          "text": "Improved npm 12 installs: when npm skips Claude Code's install script, the error now gives the command that fixes it, and claude exits with status 126"
        },
        {
          "kind": "改善",
          "text": "Improved cloud sessions: when your network settings block a site, Claude can now use an allowed official source for the same thing, or ask you to allow the site"
        },
        {
          "kind": "改善",
          "text": "macOS: Improved home-folder searches to cause fewer \"access data from other apps\" prompts: Claude's built-in rg now skips ~/Library/Containers and ~/Library/Group Containers"
        },
        {
          "kind": "改善",
          "text": "Windows: Improved how soon PowerShell commands start on Bedrock, Vertex and Foundry, and with telemetry off; CLAUDE_CODE_DISABLE_SHELL_HEAD_START=1 turns this off"
        },
        {
          "kind": "変更",
          "text": "Changed auto mode to check Claude's edits to scripts that your PreToolUse and PermissionRequest hooks run"
        },
        {
          "kind": "変更",
          "text": "Changed claude -p with text or JSON output to exit with status 1, not 0, when a skill or custom command can't build its prompt, such as when its shell command fails"
        },
        {
          "kind": "変更",
          "text": "Changed claude mcp get to hide secret header and environment values, such as Authorization tokens; scripts that read them now get [REDACTED]"
        },
        {
          "kind": "変更",
          "text": "Changed results of background MCP tools over 50,000 characters to be saved to a file, to use less context; a tool can raise this with anthropic/maxResultSizeChars"
        },
        {
          "kind": "変更",
          "text": "Changed the sandbox on macOS and Linux to keep Claude Code's own program read-only; if your project installs Claude Code or the Agent SDK, run npm ci or update that package outside the sandbox"
        },
        {
          "kind": "変更",
          "text": "Changed OTEL_LOG_TOOL_DETAILS to also put the names of the tools offered to the model on OpenTelemetry trace spans"
        },
        {
          "kind": "変更",
          "text": "Changed claude plugin validate to report files in a plugin's bin/ folder as a note, not a warning, so --strict no longer fails on them"
        },
        {
          "kind": "変更",
          "text": "Changed Bedrock on AWS GovCloud, where ANTHROPIC_BEDROCK_BASE_URL names its host, to show long file writes as they're made; CLAUDE_CODE_ENABLE_FINE_GRAINED_TOOL_STREAMING=0 turns it off"
        },
        {
          "kind": "変更",
          "text": "Linux: Changed (breaking) the sandbox to start your system's bwrap and socat even if others come first on PATH; managed sandbox.bwrapPath and sandbox.socatPath pick others"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added a daily log warning, from 30 days before the environment secret expires, and a metric with its expiry time"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added claude_code_self_hosted_runner_session_queue_wait_seconds, how long sessions waited for a runner, to each runner's /metrics"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added a log line that says what to do when a session can't start because git has no credentials"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Fixed most cases of a session resumed on a kept disk undoing a teammate's work: if a file its branch added differs or uses a git filter, it starts from its original branch again"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed a setup or Stop hook running twice at once when user settings list it in the background and project settings in the foreground"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added support for MCP servers that ask you to open a link, such as a sign-in page, and for their forms in the panel's old look"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Claude's edit missing from an open file, or lost at your next save, when you type in the file at the same time"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed unsent text in a Claude tab being lost when VS Code restarts its extensions"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed chats missing from the session list, and blank after a reload, when their prompts begin with a tag such as <task> and no title was made"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a double-click on a collapsed permission prompt's arrow pressing one of its answers"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed typing /review or /new running a built-in command instead of your own command of that name"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Rewind code deleting or reverting files that only the original session edited, in a session forked at a message sent while Claude was working"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed session groups disappearing when you change groups in two windows of the same repository"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the extension being blocked as modified in Cursor when signature verification is on"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed selected lines staying attached to your next message in Claude Code's terminal after you close their file (anthropics/claude-code#58886)"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed voice dictation being off while CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC is set, and its shortcut not working on Hindi, Bengali, Tamil and similar keyboards"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed session search not finding two-character Chinese, Japanese and Korean words in messages"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed file links such as __init__.py in Claude's replies losing their underscores"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved how quickly chats open when git is slow to start"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed a turn that a window reload interrupts to go on in the mode you sent it in, instead of in Manual"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed the usage bars to warn at the same percentages as claude.ai"
        }
      ]
    },
    {
      "version": "2.1.345",
      "items": [
        {
          "kind": "追加",
          "text": "Added a way to resume workflows that failed or that you stopped: press p in /workflows. Agents that had finished don't run again"
        },
        {
          "kind": "追加",
          "text": "Added Shift-click to select text in fullscreen mode without dragging. Click the start, then Shift-click the end. Works in terminals that pass Shift-clicks to Claude Code"
        },
        {
          "kind": "追加",
          "text": "Added a notice for subscribers that fast mode draws from usage credits: at startup when it's on, and in /fast"
        },
        {
          "kind": "追加",
          "text": "Added automatic model switching for messages that safeguards flag as cryptanalysis: Fable 5.2 switches to Fable 5.1, and Opus 5.5 to Opus 5"
        },
        {
          "kind": "追加",
          "text": "Added Workforce Identity (Vertex AI) and Microsoft Entra ID (Foundry) sign-in to /login, for organizations managed in Anthropic's Enterprise Admin Console; it replaces gcloud or az"
        },
        {
          "kind": "追加",
          "text": "Added permissions.webFetchAllowRulesSkipAsk to managed settings: Claude then fetches the sites that you allow without asking, even if a rule makes it ask about all others"
        },
        {
          "kind": "追加",
          "text": "Added the managed setting sandbox.allowManagedExcludedCommandsOnly: with it, only admins can exclude commands from the sandbox"
        },
        {
          "kind": "追加",
          "text": "Added model and context_window.context_window_size to what tool, permission and Stop hooks receive"
        },
        {
          "kind": "追加",
          "text": "Added to OpenTelemetry: canonical_model, which names a model the same way on every provider, each request's cost and context window size, and an event for plugins that don't load"
        },
        {
          "kind": "追加",
          "text": "Added warnings on Bedrock and Vertex when your region settings don't fit your model, or when only some of your model settings have [1m]"
        },
        {
          "kind": "修正",
          "text": "Fixed npm install on Node.js 18 and 20 installing 2.1.197, a version from June: unless you pin a version, you now get the current one"
        },
        {
          "kind": "修正",
          "text": "Fixed conversations staying stuck on \"Prompt is too long\" when your MCP tools are too large for one request (anthropics/claude-code#102389)"
        },
        {
          "kind": "修正",
          "text": "Fixed MCP servers being skipped for up to 15 minutes after you correct their settings, and long calls to local MCP servers timing out when your computer wakes from sleep"
        },
        {
          "kind": "修正",
          "text": "Fixed an unrelated program sometimes being ended when Claude Code stops a local MCP server, on macOS and Linux"
        },
        {
          "kind": "修正",
          "text": "Fixed plugins being uninstalled after a rename when their marketplace can't be read, and no longer loading after a marketplace's update brought a bad marketplace.json"
        },
        {
          "kind": "修正",
          "text": "Fixed claude plugin install failing for official plugins on a computer where you had never opened Claude Code"
        },
        {
          "kind": "修正",
          "text": "Fixed plugin marketplaces on Bitbucket failing over SSH after Bitbucket's move from bitbucket.org to ssh.bitbucket.org"
        },
        {
          "kind": "修正",
          "text": "Fixed /model on Bedrock, Vertex and Foundry leaving you on a model that your account can't use, and hiding other versions of the model you're on"
        },
        {
          "kind": "修正",
          "text": "Fixed /model showing and running the wrong default model for Enterprise members who had saved a model, when their admin had set a default"
        },
        {
          "kind": "修正",
          "text": "Fixed resumed conversations behind an ANTHROPIC_BASE_URL gateway switching to another model ID, which could make your next message fail"
        },
        {
          "kind": "修正",
          "text": "Fixed rewind overwriting your own changes to a file after Claude's edit to it was refused"
        },
        {
          "kind": "修正",
          "text": "Fixed pictures and documents being removed from the conversation without notice when the API refuses one"
        },
        {
          "kind": "修正",
          "text": "Fixed background hooks failing silently: you now see when one fails, and Claude gets the message of an async hook that exits with code 2"
        },
        {
          "kind": "修正",
          "text": "Fixed hooks in a project's settings getting the wrong $CLAUDE_PROJECT_DIR after /cd, and a CLAUDE.md that a SessionStart hook creates not being read"
        },
        {
          "kind": "修正",
          "text": "Fixed rules in ~/.claude/rules being ignored when that folder has a link that Claude Code can't read"
        },
        {
          "kind": "修正",
          "text": "Fixed worktree sessions and subagents refusing ordinary Bash commands, such as loops and source"
        },
        {
          "kind": "修正",
          "text": "Fixed Bash commands of parallel subagents waiting, sometimes for minutes, in repositories where git status is slow"
        },
        {
          "kind": "修正",
          "text": "Fixed subagents in a scheduled task getting the whole task and sometimes doing all of it (anthropics/claude-code#115578)"
        },
        {
          "kind": "修正",
          "text": "Fixed subagents' worktrees staying locked after their background work ended, or being deleted when a message arrived as the subagent finished"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude waiting for background agents that had already finished, after you rewind, retry or edit a message"
        },
        {
          "kind": "修正",
          "text": "Fixed Stop and Esc not ending a command that the \"Send now\" button had moved to the background"
        },
        {
          "kind": "追加",
          "text": "Fixed /stop typed in claude agents starting a new session; it now tells you to open the session you mean and run /stop there"
        },
        {
          "kind": "修正",
          "text": "Fixed long background sessions stalling on the first turn after a restart"
        },
        {
          "kind": "修正",
          "text": "Fixed /code-review asking for permission at every read when the branch or commit isn't checked out"
        },
        {
          "kind": "修正",
          "text": "Fixed \"Unknown skill\" errors when Claude calls a skill it just saved with Write or Edit in an existing skills folder"
        },
        {
          "kind": "修正",
          "text": "Fixed auto mode blocking ordinary work as if it were a way around tools that Claude Code itself had turned off, such as PowerShell on Windows"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude still saving memories in an open conversation after you turn auto-memory off"
        },
        {
          "kind": "修正",
          "text": "Fixed claude purge reporting success while leaving data behind when ~/.claude/projects, or a project's folder in it, is a symlink; it now exits with status 1 and lists what to delete by hand"
        },
        {
          "kind": "修正",
          "text": "Fixed high memory use at each prompt in sessions where Claude edits very large files"
        },
        {
          "kind": "修正",
          "text": "Fixed small or narrow windows hiding the selected option in questions and /model, \"don't ask again\" in prompts for MCP tools, and long setting names in /config"
        },
        {
          "kind": "修正",
          "text": "Fixed copied text being repeated or out of order when you scroll while selecting in fullscreen mode"
        },
        {
          "kind": "修正",
          "text": "Fixed macOS asking for access to your folders for no clear reason when you start Claude Code in your home folder"
        },
        {
          "kind": "修正",
          "text": "Fixed sandboxed commands sometimes not starting on Linux when a folder they can't write to is inside one they can't read (anthropics/claude-code#111621)"
        },
        {
          "kind": "修正",
          "text": "Fixed CLAUDE_CODE_SUBPROCESS_ENV_SCRUB on Linux stopping Bash from loading ~/.profile"
        },
        {
          "kind": "修正",
          "text": "Fixed /voice on being refused as an unknown mode (anthropics/claude-code#113361)"
        },
        {
          "kind": "修正",
          "text": "Fixed an opusplan row from the modelPicker setting not showing in /model (anthropics/claude-code#89690)"
        },
        {
          "kind": "修正",
          "text": "Fixed OpenTelemetry's active time counting the time that a computer slept during a reply (anthropics/claude-code#109242)"
        },
        {
          "kind": "修正",
          "text": "Fixed cloud and Remote Control sessions sometimes waiting forever on a permission prompt, ignoring a model switch, or replacing the permission mode you picked"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed sessions ending after one refused request on a computer whose clock is ahead, and claude remote-control writing screen codes into log files"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed a session keeping its old name when you rename it while the terminal or VS Code is closed"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed garbled command output in Japanese, Chinese and Korean, and slow downloads and zip commands in PowerShell"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed subagents and workflows failing when your computer wakes from sleep"
        },
        {
          "kind": "改善",
          "text": "Improved startup: the prompt can now appear up to 2 seconds sooner"
        },
        {
          "kind": "改善",
          "text": "Improved screen reader mode: MCP questions and forms, tabs and /diff now say what's selected, and Ctrl+C clears the text field in prompts"
        },
        {
          "kind": "改善",
          "text": "Improved screen reader mode: Up and Down move through the / and @ suggestions, and Enter runs a command only if you arrow to it or type its full name"
        },
        {
          "kind": "改善",
          "text": "Improved automatic session titles: they now name the goal of the work"
        },
        {
          "kind": "改善",
          "text": "Improved costs behind an ANTHROPIC_BASE_URL proxy: status lines of subagents now use far fewer tokens"
        },
        {
          "kind": "変更",
          "text": "Changed plan mode: Claude now decides whether to use Explore and Plan agents, and suggests plan mode only when the right approach is unclear"
        },
        {
          "kind": "変更",
          "text": "Changed what happens after Claude asks you a question: other actions that it had planned in the same reply no longer run, and Claude decides again with your answer"
        },
        {
          "kind": "変更",
          "text": "Changed auto memory: Claude can again act on a go-ahead that you asked it to remember, such as \"always push after you commit\", without asking each time"
        },
        {
          "kind": "追加",
          "text": "Changed /release-notes to /changelog, which shows what's new since your last update and can be searched; the old name still works"
        },
        {
          "kind": "変更",
          "text": "Changed claude login and claude logout to point you to claude auth login and claude auth logout, instead of starting a session"
        },
        {
          "kind": "変更",
          "text": "Changed auto mode to ignore approvals from hooks of skills, commands and agents; hooks in your settings and plugins can still approve"
        },
        {
          "kind": "変更",
          "text": "Changed auto mode to check sandboxed Bash commands like any other: sandbox.autoAllowBashIfSandboxed no longer approves them, and an ask rule on all of Bash asks for them too"
        },
        {
          "kind": "変更",
          "text": "Changed /model on Bedrock and Vertex to also list versions older than one pinned with a setting such as ANTHROPIC_DEFAULT_OPUS_MODEL; use modelPicker to set your own list"
        },
        {
          "kind": "変更",
          "text": "Changed macOS managed preferences profiles: cleanupPeriodDays and desktopSessionCleanupPeriodDays under Settings are ignored again, as before 2.1.341. Set them outside Settings"
        },
        {
          "kind": "追加",
          "text": "Changed computer use on macOS: when you type a new prompt, Claude can again use the apps that you allowed in the last 24 hours"
        },
        {
          "kind": "修正",
          "text": "Changed the sandbox to look for @anthropic-ai/sandbox-runtime on your PATH; if Java tools lose the network, reinstall it with --prefix ~/.npm-global"
        },
        {
          "kind": "変更",
          "text": "Changed (breaking, since 2.1.283) managed sandbox settings that hold an invalid value: they're no longer ignored, and can restrict commands or stop startup. claude doctor lists most such values"
        },
        {
          "kind": "変更",
          "text": "Changed for Workforce Identity admins: before people update, register the redirect address that ends in /gateway-sign-in/callback with your identity provider, or they can't sign in"
        },
        {
          "kind": "変更",
          "text": "Changed for Claude Desktop admins: when only allowedWorkspaceFolders turns the sandbox on, sandboxed commands in the Code tab can again read saved SSH and cloud logins"
        },
        {
          "kind": "変更",
          "text": "Windows: Changed claude purge to leave data in place and exit with status 1 in a few setups, such as ~/.claude linked to a network share; its output lists what to delete by hand"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added log lines and metrics on how long each step of a session's start takes, and on tool calls that a failing PreToolUse hook didn't check"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added warnings when Anthropic stops trying to start a runner for a session, and when --exec-path names a file that can't be run"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed sessions with --push-outcome-on-release losing their commits after a slow push"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed runners exiting on output that they can't handle, and taking sessions with no usable temporary folder; those with a work order now keep trying to register"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Changed resumed sessions on a kept disk with --push-outcome-on-release: old copies of files can undo a teammate's work when you commit. Use a new disk for each session"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed (breaking) what Claude Code passes to git. If you put your own git script in git's place and it blocks what it doesn't know, sessions and plugin installs can fail"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed (breaking) who can edit a runner's --base-dir on macOS and Linux: other sandboxed sessions must start in it, or allow it in user or managed settings"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed (breaking) runners with --hooks-dir: the runner or a session can now fail to start if that folder hangs or errors for 60 seconds"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Changed (breaking, in 2.1.283) a wrapper's --system-prompt or --append-system-prompt text to add to the server's prompt. To replace it, use the flag's -file form"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed (breaking, since 2.1.283) Anthropic-managed git behind a proxy that inspects TLS: set GIT_SSL_CAINFO to its CA file, since GIT_SSL_NO_VERIFY may no longer be enough"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed --push-outcome-on-release: a slow push can hold its session for up to 15 minutes. Give a runner at least 110 seconds to stop"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed on-demand runners: they keep trying to register, and /healthz doesn't answer meanwhile. Give a liveness probe two minutes or more"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed background hooks in the host's settings.json to run even if a project lists the same hook; list it in one place, or it can run twice"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed log lines that your alerts may match: look for account workload drained when a runner exits, and for RefreshToken call: and IssueSessionToken call:"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added tools that let Claude see your recent terminal commands with their output, and list your open tabs; permission rules can make each ask, or turn it off"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed pressing Enter twice, after typing a message under a permission prompt, approving the request"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the session list starting your MCP servers and running your session hooks each time a window opens"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the window freezing when Claude reads part of a very large file"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed /model typed in the Claude panel not saving the model for new chats"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the model picker on Bedrock, Vertex and Foundry leaving you on a model that your account can't use"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a chat taking the keyboard from the file or chat you type in when its permission prompt closes by itself"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed sign-in to your company's organization being refused while you're signed in to another one, and an MCP server's \"Reopen sign-in page\" leading to a dead page"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved CPU use while Claude replies, and how fast long, compacted sessions open"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved permission prompts and questions in a short chat panel: No and Submit are less often out of view"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Added a message box to a running subagent's panel in most new cloud and Remote Control sessions (Remote Control needs Claude Code v2.1.339 or later)"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Added a \"Retry on any runner\" option for admins when a queued session in a self-hosted environment is being kept off runners that already failed it"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Fixed Add repository in a cloud session showing nothing in the side panel while Claude is working; the repository you pick now appears there right away"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved /autocompact: the size you set is now saved for most of your later cloud sessions on the same model (in a terminal or VS Code, this needs v2.1.340 or later)"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved one-time, Run now and API-triggered scheduled task runs: most that hit a temporary problem while starting are now retried instead of failing"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved the card shown when Claude can't access a repository you want in a cloud session: it can now name it, and \"See how to fix\" opens a check of your GitHub access"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved the message when repositories or branches can't load because your GitHub email is unverified: it now links to GitHub's email settings"
        },
        {
          "kind": "追加",
          "text": "[Remote Control] Added the Fast mode switch to the model menu at claude.ai/code, shown in sessions where fast mode is available (requires Claude Code v2.1.340 or later)"
        },
        {
          "kind": "変更",
          "text": "[Claude Tag] Changed Claude Tag in Slack from beta to generally available on Team and Enterprise plans"
        }
      ]
    },
    {
      "version": "2.1.341",
      "items": [
        {
          "kind": "追加",
          "text": "Added customHeadersHelper, a setting for a command that adds HTTP headers to model requests, for gateways that need a short-lived token"
        },
        {
          "kind": "修正",
          "text": "Fixed sessions starting in auto mode when \"defaultMode\": \"default\" is at the top level of your managed or user settings; they now start in manual mode"
        },
        {
          "kind": "修正",
          "text": "Fixed plugins and skills from your claude.ai account not syncing when DISABLE_TELEMETRY or DO_NOT_TRACK is set, or when your editor's telemetry is off in VS Code"
        },
        {
          "kind": "修正",
          "text": "Fixed remote MCP servers asking you to sign in again after several sessions used them at once, and your answer to a server's question sometimes being lost"
        },
        {
          "kind": "修正",
          "text": "Fixed images sometimes being dropped from the conversation"
        },
        {
          "kind": "修正",
          "text": "Fixed compaction failing in conversations with many large images, and some turns that read many large files ending with \"Autocompact is thrashing\""
        },
        {
          "kind": "修正",
          "text": "Fixed scheduled tasks sometimes running in several sessions at once, or not running in a background session that was restarted"
        },
        {
          "kind": "修正",
          "text": "Fixed background sessions sometimes repeating their first prompt or a tool call after a restart"
        },
        {
          "kind": "修正",
          "text": "Fixed background sessions on macOS losing their sign-in and network access after you log out of your Mac; they now restart the next time you open claude agents"
        },
        {
          "kind": "修正",
          "text": "Fixed auto mode denying some actions on models such as Sonnet 5.5 and Haiku 5.5; its notice about billed safety checks now waits for your answer"
        },
        {
          "kind": "修正",
          "text": "Fixed \"Always allow\" rules being asked for again after you accept a plan in the desktop app or an IDE"
        },
        {
          "kind": "修正",
          "text": "Fixed resumed sessions sometimes missing earlier messages in claude -p, and refusing edits to files that hadn't changed"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p printing a blank line, instead of the error, when a built-in command such as /compact fails"
        },
        {
          "kind": "修正",
          "text": "Fixed /model and /fast sometimes saying that fast mode is on when it isn't"
        },
        {
          "kind": "修正",
          "text": "Fixed memory growing by a gigabyte or more when Claude edits large files many times in one turn, in the desktop app, VS Code and claude -p"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude working outside its worktree after you rewind or edit a message in the desktop app"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude's pkill commands on macOS sometimes ending other sessions in the desktop app"
        },
        {
          "kind": "修正",
          "text": "Fixed claude doctor, claude update, /status and plugin installs hanging for up to 10 minutes when npm or git doesn't respond"
        },
        {
          "kind": "修正",
          "text": "Fixed freezes when you expand a very large diff, import another agent's settings with thousands of MCP servers, or change thousands of files that a FileChanged hook watches"
        },
        {
          "kind": "修正",
          "text": "Fixed finished subagents not getting your messages after you move a session to the background"
        },
        {
          "kind": "追加",
          "text": "Fixed the agents view forgetting your /model, /effort and /fast choices for new sessions after an update"
        },
        {
          "kind": "修正",
          "text": "Fixed failed Xcode, Swift and Android Gradle test runs not being marked as failed when their output was piped through another command"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Code sometimes undoing another program's edit to settings.json, and deleting mistyped permission rules before it could warn you about them"
        },
        {
          "kind": "修正",
          "text": "Fixed MDM and managed-settings.json rules, except cleanupPeriodDays, being ignored when server settings hold nothing valid; they can now stop startup (sandbox.failIfUnavailable)"
        },
        {
          "kind": "修正",
          "text": "Fixed settings in a macOS managed preferences profile being ignored when they're under a Settings key; a cleanupPeriodDays there now deletes older conversations"
        },
        {
          "kind": "修正",
          "text": "Fixed Vertex requests being refused since 2.1.340 when your credential file names your own token service; if they still are, set CLAUDE_CODE_GOOGLE_CREDENTIAL_HOSTS to its host in the environment"
        },
        {
          "kind": "修正",
          "text": "Fixed Bedrock requests failing in the desktop app on networks that need a proxy, when your AWS profile assumes a role"
        },
        {
          "kind": "修正",
          "text": "Fixed claude --teleport not accepting session links, and /teleport asking you to sign in again when it didn't need to"
        },
        {
          "kind": "修正",
          "text": "Fixed /code-review not following a repository's REVIEW.md in cloud sessions"
        },
        {
          "kind": "修正",
          "text": "Fixed cloud sessions sometimes leaving a message unanswered, ignoring Stop, or bringing back a message that a rewind had removed"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude in Chrome switching to another session's browser, and saying that no browser is connected when the connection had stopped answering"
        },
        {
          "kind": "修正",
          "text": "Fixed the terminal being left unusable when claude attach is killed, and the keyboard staying stuck after another program exits; pressing Enter now brings it back"
        },
        {
          "kind": "修正",
          "text": "Fixed words like \"down\" or \"escape\" acting as keys in menus and questions when you type quickly or dictate"
        },
        {
          "kind": "追加",
          "text": "Fixed fullscreen mode sometimes not copying the text you selected, and not following new output after you scroll to the bottom"
        },
        {
          "kind": "修正",
          "text": "Fixed missing items in very long lists, tables inside lists showing as plain text, and Hindi, Bengali and similar text being cut at the right edge of the window"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed the connection ending after one refused request, and Claude starting again by itself after you press Stop all tasks"
        },
        {
          "kind": "追加",
          "text": "Remote Control: Fixed session titles changing after a reconnect, and new names not reaching VS Code or the Claude apps"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed phones and the web not telling you when a safeguard switched the conversation to another model"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed commands that Claude runs continuing after you quit the app, and background commands after you rewind"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed folders that you trusted in VS Code being asked about again in a terminal, and the other way round"
        },
        {
          "kind": "改善",
          "text": "Improved compaction speed: /compact, auto-compact and /rewind now write the summary directly, without a draft first"
        },
        {
          "kind": "改善",
          "text": "Improved how quickly plugins load when you have many, especially on Windows"
        },
        {
          "kind": "改善",
          "text": "Improved the agents view: while it's open, agents that have finished usually stay ready for up to 4 hours instead of one"
        },
        {
          "kind": "改善",
          "text": "Improved plan approval: if you start typing while \"Yes\" is selected, your words now go to Claude as feedback"
        },
        {
          "kind": "改善",
          "text": "Improved Linux and WSL: Claude Code now says why when the sandbox can't start"
        },
        {
          "kind": "改善",
          "text": "Improved cloud sessions: Claude can now tell when your network settings blocked a site, so it's less likely to try other sites"
        },
        {
          "kind": "改善",
          "text": "Improved managed settings: turning auto mode off for your organization now also applies to running sessions, soon after they next enter auto mode"
        },
        {
          "kind": "変更",
          "text": "Changed sandboxed commands to no longer read saved SSH, cloud and similar logins by default; allow one with sandbox.filesystem.allowRead, or all with sandbox.credentials.preset set to \"none\""
        },
        {
          "kind": "変更",
          "text": "Changed for Claude Desktop admins: hiding saved logins is paused in Desktop, except with telemetry off, or on third-party providers where Claude Code's own settings turn on the sandbox"
        },
        {
          "kind": "変更",
          "text": "Changed for Claude Desktop admins: to keep access, set sandbox.credentials.preset to \"none\" in managed settings; without parentSettingsBehavior: \"merge\", any setting there turns the sandbox off"
        },
        {
          "kind": "変更",
          "text": "Changed demo mode (IS_DEMO) and background sessions to ask for folder trust; to skip it, set projects[\"<path>\"].hasTrustDialogAccepted to true in ~/.claude.json (use / in Windows paths)"
        },
        {
          "kind": "変更",
          "text": "Changed Claude to ask before it uses a worktree of another repository, such as a submodule, that you haven't trusted"
        },
        {
          "kind": "変更",
          "text": "Changed claude -p to stop before continuing another account's or API key's session (rolling out). --allow-account-switch or CLAUDE_CODE_DISABLE_ACCOUNT_DIALOG=1 lets it continue"
        },
        {
          "kind": "変更",
          "text": "Changed auto mode to tell Claude to stop only the programs it started, unless you ask it to stop another"
        },
        {
          "kind": "変更",
          "text": "Changed claude.ai connectors that your organization limits: tools without a setting of their own now ask before every use"
        },
        {
          "kind": "変更",
          "text": "Changed how MCP sign-in picks its local port: if your provider accepts only one port, set it with --callback-port"
        },
        {
          "kind": "変更",
          "text": "Changed the \"You should know\" plugin to show notes less often"
        },
        {
          "kind": "変更",
          "text": "Changed key hints in dialogs to lower case, such as enter to confirm; update any scripts that look for the old text"
        },
        {
          "kind": "変更",
          "text": "Gateway: Changed the gateway to start with a warning, instead of not starting, when a desktop setting is one that Claude Desktop has removed"
        },
        {
          "kind": "変更",
          "text": "Windows: Changed Bash to refuse most commands whose backslashes a PreToolUse hook doubled. Remove such a hook: since 2.1.340 it isn't needed, and it can make rm delete the wrong files"
        },
        {
          "kind": "変更",
          "text": "Windows: Changed Bash commands to ask before they write, move or delete shortcuts (.lnk) and system files"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added --health-host 127.0.0.1, a /readyz page on the orchestrator, and metrics for refused model requests and for how sessions are released"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added startup warnings for hooks that can't run and host config that can't be read"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed sessions failing to start when Anthropic's API asked the runner to wait, when their tool lists were very long, and after some failed or leftover git fetches"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed all sessions ending when the runner ran out of open files, and sessions left running after the runner had an internal error"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed sessions' worktrees being deleted when the server or a proxy refused the session, and sessions picking up another conversation"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed the runner not exiting while a program that a post-session hook started still runs, and ignoring time limits and shutdowns when a hook prints without end"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Changed the git commands that start a session; a git wrapper must allow new ones, such as symbolic-ref, for-each-ref, version and fetches into refs/worktree/"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed how sessions with very long tool lists start: a wrapper script must pass on --session-args-file, --sdk-url and CLAUDE_CONFIG_DIR, and start this version or newer"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed text in the message box being lost when a session reopens after a window reload, or when the Claude tab moves to another window"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed chats and session history going missing when the open folder is the top of a Windows network share"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed chats not starting on Amazon Bedrock when the AWS sign-in takes longer than a minute; its link and code now show while you wait"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed pasted text over 50,000 characters being refused: up to about 150 KB is now attached"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed \"Something went wrong\" errors when another extension or a page translator changes the chat's text"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed new sessions starting at Extra high effort after you moved the effort slider up to Max"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed @terminal mentions sending another terminal's output, or none"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed links that open Claude Code cutting off or garbling their prompt"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Claude in the terminal not knowing which file is open until you click in it"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Claude continuing to run after you archive an idle chat from Session history"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved the speed of long chats, and of session history with many sessions"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed permission prompts and questions to leave the keyboard in the message box, so you can keep typing when one appears"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed chats to start only in folders that you trust, including your home folder"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Added automatic resuming of subagents after a cloud session restarts; you can still answer their permission prompts"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed recurring scheduled tasks sometimes being skipped when their session couldn't start, and showing as finished while subagents were still working"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed the working indicator and Stop button disappearing after you set a goal with /goal"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved the error when a session can't start in a self-hosted environment: it can now say that the repository couldn't be prepared or the branch or tag couldn't be found"
        },
        {
          "kind": "追加",
          "text": "[Remote Control] Added \"Compare against\" to a session's Changes pane at claude.ai/code, to compare its pushed commits with another GitHub branch"
        },
        {
          "kind": "追加",
          "text": "[Remote Control] Improved choosing where a new session starts at claude.ai/code: you now pick a computer first, then one of its folders"
        },
        {
          "kind": "追加",
          "text": "[Claude Tag] Added a read-only level for github.com repositories in admin settings, so Claude can read a repository from Slack but can't push or comment"
        },
        {
          "kind": "修正",
          "text": "[Code Review] Fixed placeholder names in angle brackets, such as an ID in a URL path, sometimes missing from review comments on GitHub"
        }
      ]
    },
    {
      "version": "2.1.340",
      "items": [
        {
          "kind": "追加",
          "text": "Added lockedEffortLevel to managed settings, so admins can lock the effort level for their organization"
        },
        {
          "kind": "追加",
          "text": "Added Google sign-in in /login for organizations that use Vertex AI and are managed in Anthropic's Enterprise Admin Console; it's used instead of your own gcloud credentials"
        },
        {
          "kind": "追加",
          "text": "Added warnings when a plugin that your organization set up can't be installed, and when claude -p can't save its transcript"
        },
        {
          "kind": "追加",
          "text": "Gateway: Added managed.require_loaded_settings, which refuses requests from people whose Claude Code hasn't loaded your organization's settings"
        },
        {
          "kind": "追加",
          "text": "Gateway: Added sign-ins, and each request's IP address and user agent, to the audit events"
        },
        {
          "kind": "追加",
          "text": "Gateway: Added startup warnings for four settings that Claude Desktop stops accepting on December 17, 2026, such as chatTabEnabled"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Code crashing in Intel (x64) Linux containers on Macs with Apple silicon"
        },
        {
          "kind": "修正",
          "text": "Fixed messages sometimes missing from a resumed conversation after Claude Code was killed in the middle of a response"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Code hanging when git doesn't respond, such as when you quit, resume a session or use a worktree"
        },
        {
          "kind": "修正",
          "text": "Fixed pasted text being lost when you paste twice in quick succession, and some garbled non-English characters"
        },
        {
          "kind": "修正",
          "text": "Fixed a message you type at startup being taken as your answer to the question about Remote Control"
        },
        {
          "kind": "修正",
          "text": "Fixed computer use not being available after you sign in until you restart Claude Code"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode sometimes closing questions and permission prompts before you could answer, and holding back your messages while a background agent was busy"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode stopping when it took over 20 seconds to read or edit a file; it now waits up to 5 minutes"
        },
        {
          "kind": "修正",
          "text": "Fixed long waits with nothing on screen after an API error when telemetry is turned off"
        },
        {
          "kind": "修正",
          "text": "Fixed auto mode refusing many actions that one of your hooks had changed"
        },
        {
          "kind": "修正",
          "text": "Fixed MCP tools staying unavailable after a slow reply from a remote server, calls hanging after a bad reply, and results with many images being cut short"
        },
        {
          "kind": "修正",
          "text": "Fixed HTTP hooks at localhost being refused on some computers, and SessionStart hooks' output not reaching Claude after you edit an earlier message in the desktop app"
        },
        {
          "kind": "修正",
          "text": "Fixed artifacts that couldn't be published after /clear, a rewind or a fork, couldn't be opened after switching accounts, or were wrongly reported as missing"
        },
        {
          "kind": "修正",
          "text": "Fixed pkill and kill commands that Claude runs sometimes crashing the desktop app or ending their own session"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude being told, in side chats and forks in the desktop app, that running background commands had stopped"
        },
        {
          "kind": "修正",
          "text": "Fixed /goal clear doing nothing in the desktop app while Claude is working"
        },
        {
          "kind": "修正",
          "text": "Fixed a grep or diff that was killed being reported as \"No matches found\" or \"Files differ\""
        },
        {
          "kind": "修正",
          "text": "Fixed pressing Esc in a cloud session sometimes stopping background agents too"
        },
        {
          "kind": "修正",
          "text": "Fixed messages to a running subagent being refused in organizations that turn on the security-guidance plugin"
        },
        {
          "kind": "修正",
          "text": "Fixed some plugins being turned off by an update (regression in 2.1.339)"
        },
        {
          "kind": "修正",
          "text": "Fixed claude respawn --all repeating shell commands that had already run, and leaving finished background sessions on the old version after an update"
        },
        {
          "kind": "修正",
          "text": "Fixed Ctrl+C and Ctrl+D doing nothing at some prompts, such as the ones about Chrome and Remote Control"
        },
        {
          "kind": "修正",
          "text": "Fixed a mistyped maxEffortLevel or forceLoginMethod in managed settings being ignored without a warning"
        },
        {
          "kind": "修正",
          "text": "Fixed /logout not being available on Bedrock, Vertex and Foundry in organizations managed in Anthropic's Enterprise Admin Console"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Code crashing when ~/.claude.json contains an invalid value"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Code not starting when NODE_OPTIONS has --inspect in it"
        },
        {
          "kind": "修正",
          "text": "Fixed workflows sometimes stopping with a \"bad file descriptor\" error"
        },
        {
          "kind": "修正",
          "text": "Fixed a freeze when a long file or notebook cell is shown in a very narrow window"
        },
        {
          "kind": "修正",
          "text": "Fixed descriptions of running commands not showing in Hindi, Thai and some other languages"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed messages being lost when Claude Code closed or restarted before Claude had read them"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed tools of local Python MCP servers hanging when they start another program, such as Git"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed commands that hang or keep running after you stop them, on an unreachable network drive or over SSH"
        },
        {
          "kind": "改善",
          "text": "Improved the speed of diffs for small edits in very large files"
        },
        {
          "kind": "改善",
          "text": "Improved cloud scheduled tasks: if nobody answers when Claude asks to open a web page, it now searches for the page instead"
        },
        {
          "kind": "改善",
          "text": "Windows: Improved memory use, by about a quarter for each session, and how quickly hooks start on Bedrock, Vertex and Foundry"
        },
        {
          "kind": "変更",
          "text": "Changed accept edits mode to ask before every mv; headless, background and scheduled runs in that mode now need an allow rule such as Bash(mv *)"
        },
        {
          "kind": "変更",
          "text": "Changed auto mode to block browser and simulator actions from MCP servers, such as Playwright clicks, when its safety check flags them, even if a rule allows them"
        },
        {
          "kind": "変更",
          "text": "Changed computer use on macOS 15 or later to work in the background, so you can keep using your Mac; to go back, change \"How Claude uses the apps you allow\" in /config"
        },
        {
          "kind": "変更",
          "text": "Changed Claude Code to usually stop when a Team or Enterprise login expires, instead of continuing on a saved Console sign-in"
        },
        {
          "kind": "変更",
          "text": "Changed Remote Control to stop when the computer signs in to a different account, and in the desktop app to start without earlier messages that belong to another account"
        },
        {
          "kind": "追加",
          "text": "Changed plugins from third-party marketplaces: most edits to a plugin's marketplace listing now reach you only with a new version or a reinstall"
        },
        {
          "kind": "変更",
          "text": "Changed plugin downloads to fail when git can't apply an address rewrite (insteadOf) from your git template"
        },
        {
          "kind": "変更",
          "text": "Changed skills, commands, and agents from a project or plugin to not load if the frontmatter at the top of their file is over 64 KB; /status names the file"
        },
        {
          "kind": "変更",
          "text": "Changed Esc to also cancel a workflow that you asked to resume while Claude was working"
        },
        {
          "kind": "変更",
          "text": "Changed the \"You should know\" plugin to ask why you dismissed a note only about one time in five"
        },
        {
          "kind": "変更",
          "text": "Windows: Changed how Bash commands treat backslashes, to match Git Bash; check skills and instructions for commands with two backslashes in a row"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed (breaking) sessions to use the cloud provider and sign-in command in managed-settings.json, on your cloud bill; before you update, delete any there that you don't want"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed the orchestrator to delete the files it wrote to --debug-dir when it exits"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed typed text being lost and clicks being ignored in the chat panel, and keyboard shortcuts acting on the open file after you answer a prompt"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the session list showing deleted sessions, and sometimes failing to load Web sessions"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed suggested tasks starting in your default mode instead of the one their session uses"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Improved memory use, mostly in long sessions, and fixed a short freeze when a very long session opens"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved how quickly Claude Code first starts after you install the extension, on macOS 14 or later"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved the start screen in the new look: recent sessions now show which one needs your input"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Added live output for more commands in some cloud sessions, so you can follow them while they run"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed Claude sometimes starting again just after you press Stop in a cloud session"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed scheduled tasks for draft pull requests often not running, and one-time tasks missing from the Scheduled tasks page while they run"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed the full output of long commands, and files in sessions without a repository, often not opening"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed /output-style being refused in cloud and Remote Control sessions"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved files you have open: they now usually update while Claude edits them, not only when it finishes"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved cloud sessions to accept more images in one message"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved scheduled tasks that can't run because GitHub isn't connected: their page now usually says so"
        },
        {
          "kind": "変更",
          "text": "[Claude Code on the web] Changed archiving an idle cloud session to usually skip the confirmation when background tasks are running; archiving can stop them"
        },
        {
          "kind": "修正",
          "text": "[Remote Control] Fixed sessions seeming stuck while they wait for an answer that you can only give on your computer; they now say so (requires Claude Code v2.1.326 or later)"
        },
        {
          "kind": "修正",
          "text": "[Remote Control] Fixed Open in Terminal and /teleport sometimes giving you a command that opens an empty session"
        },
        {
          "kind": "修正",
          "text": "[Remote Control] Fixed claude.ai/code showing a cost of $0.00 for terminal sessions, and hiding unchanged lines with no way to show them"
        },
        {
          "kind": "追加",
          "text": "[Claude Tag] Added a record in the Compliance API, on Enterprise plans and with Slack IDs, when Claude is first added to or used in a Slack channel"
        },
        {
          "kind": "追加",
          "text": "[Claude Tag] Fixed an environment's setup script running again for most new Slack threads, so Claude can often start sooner"
        },
        {
          "kind": "修正",
          "text": "[Claude Tag] Fixed Claude sometimes being unable to use a channel's GitHub repositories when the environment has limited network access"
        }
      ]
    },
    {
      "version": "2.1.339",
      "items": [
        {
          "kind": "追加",
          "text": "Added Haiku 5.5 to /model on Bedrock, Vertex and Foundry"
        },
        {
          "kind": "追加",
          "text": "Added a prompt in the terminal before a conversation continues on a different account or organization than it started on, with options to exit, change login or continue in a copy"
        },
        {
          "kind": "追加",
          "text": "Added a \"don't ask again\" choice to the \"This session belongs to another account\" dialog, and CLAUDE_CODE_DISABLE_ACCOUNT_DIALOG=1 to turn the dialog off (anthropics/claude-code#113656)"
        },
        {
          "kind": "追加",
          "text": "Added Remote Control, /background and /fork to Code Mode"
        },
        {
          "kind": "追加",
          "text": "Added View live output to running commands in Remote Control sessions"
        },
        {
          "kind": "追加",
          "text": "Added a warning that auto mode's built-in safety check is ending, in sessions that connect to Anthropic directly or through a gateway and don't get the server-side check that replaces it"
        },
        {
          "kind": "追加",
          "text": "Added a warning about what will change for hooks that edit tool input after auto mode's built-in safety check ends, for sessions that connect to Anthropic directly or through a gateway"
        },
        {
          "kind": "追加",
          "text": "Mods: Added messages, tools and a from option to $.model.complete and $.model.stream; from continues a conversation from its cached prefix"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added a startup warning when the host config can't be copied; fix the cause before you next update"
        },
        {
          "kind": "修正",
          "text": "Fixed worktrees being removed although work had just been saved in them, a workflow was running in them, or the session was launched in them"
        },
        {
          "kind": "修正",
          "text": "Fixed Edit rewriting every line ending in files that mix CRLF and LF"
        },
        {
          "kind": "修正",
          "text": "Fixed a partly shown reply disappearing when the connection drops and Claude can't finish it"
        },
        {
          "kind": "修正",
          "text": "Fixed the first message after a pause, or after resuming a session, occasionally being sent twice and counted twice toward usage"
        },
        {
          "kind": "修正",
          "text": "Fixed /btw after a break making your next message pay for the whole conversation again; it now follows promptCacheTtl, not subagentPromptCacheTtl"
        },
        {
          "kind": "修正",
          "text": "Fixed recurring scheduled tasks skipping a run after a resume or restart, and firing extra times on */11 and */55 minute schedules"
        },
        {
          "kind": "修正",
          "text": "Fixed conversations not being saved on encrypted Linux home folders when the project path is long"
        },
        {
          "kind": "修正",
          "text": "Fixed text that you paste, dictate or type in Japanese, Chinese or Korean at a permission prompt being lost: it now goes to your message"
        },
        {
          "kind": "修正",
          "text": "Fixed Ctrl+C and Ctrl+D doing nothing at permission prompts, in MCP server forms and in claude setup-token: pressed twice, they now cancel or exit"
        },
        {
          "kind": "修正",
          "text": "Fixed more menus, lists and forms ignoring keys and clicks just after they open, and background sessions on Windows doing the same"
        },
        {
          "kind": "修正",
          "text": "Fixed a multi-line paste being sent line by line when a slow connection interrupts it"
        },
        {
          "kind": "修正",
          "text": "Fixed Page Up skipping messages in a fullscreen session reopened after a compaction"
        },
        {
          "kind": "修正",
          "text": "Fixed the mouse wheel scrolling lists and panels that the pointer isn't over in fullscreen"
        },
        {
          "kind": "修正",
          "text": "Fixed a middle click pasting twice in fullscreen in the VS Code and JetBrains terminals on Linux"
        },
        {
          "kind": "修正",
          "text": "Fixed Ctrl+B not moving a command to the background when pressed in the command's first seconds"
        },
        {
          "kind": "修正",
          "text": "Fixed usage limit warnings that came too early on phones, and that never came in the terminal for Team and Enterprise members whose usage credits won't cover them"
        },
        {
          "kind": "修正",
          "text": "Fixed numeric environment variables dropping a unit: 64k now means 64000, and durations like 60s are ignored instead of read as 60"
        },
        {
          "kind": "修正",
          "text": "Fixed ~ not being expanded in some flags written with =, such as --settings=~/settings.json and --debug-file=~/debug.log"
        },
        {
          "kind": "修正",
          "text": "Fixed /add-dir, /cd and /export not accepting a quoted or dragged-in path"
        },
        {
          "kind": "修正",
          "text": "Fixed CLAUDE.md imports of Markdown files not loading when a comma or period follows, and @agent-name mentions being ignored when a period follows"
        },
        {
          "kind": "修正",
          "text": "Fixed the external editor not opening on macOS and Linux when $EDITOR or $VISUAL contains quotes"
        },
        {
          "kind": "修正",
          "text": "Fixed MCP prompt commands splitting quoted arguments, and Claude not seeing images in failed MCP tool results"
        },
        {
          "kind": "修正",
          "text": "Fixed artifact updates being refused when Claude sent edits to the page together with its other files"
        },
        {
          "kind": "修正",
          "text": "Fixed /code-review showing \"Invalid tool parameters\" instead of accepting its findings when one had a label that was too long"
        },
        {
          "kind": "修正",
          "text": "Fixed Stop hooks receiving an earlier turn's reply in last_assistant_message when a turn ended with no text"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude not being told when a message it sent to another session on the same computer was lost because that session ended before reading it"
        },
        {
          "kind": "修正",
          "text": "Fixed the desktop app's automatic \"continue\" after a restart, sleep or a usage limit showing as your own message on phones and claude.ai with Remote Control on"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude starting a reply by itself after you press Stop all tasks in a cloud session"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed Changes and Create PR using the default branch instead of the branch the session's worktree was made from"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed answers picked on a question card being lost when you typed the last answer as a message"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed the goal set with /goal not showing when you follow a session on claude.ai/code"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed .claude.json being replaced with default settings when it was online-only in a cloud drive and could not be read"
        },
        {
          "kind": "追加",
          "text": "Windows: Fixed worktrees being refused in VS Code; they now use the main checkout's trust, auto memory and MCP servers, so servers you added in a worktree must be added again"
        },
        {
          "kind": "修正",
          "text": "Fixed claude --bg crashing on Windows when stdin is a named pipe that nothing has connected to; -p now warns there, and stream-json input exits with an error"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed running sessions ending when tokens couldn't be renewed for a few minutes, and sessions failing to start on SHA-256 git repositories"
        },
        {
          "kind": "修正",
          "text": "Reverted the 2.1.337 fix for repeated refused requests in cloud sessions at a usage limit, because it could make Claude start again after you pressed Stop"
        },
        {
          "kind": "改善",
          "text": "Improved subagent launches: Claude is now less likely to pick a costlier model than your session's without being asked"
        },
        {
          "kind": "改善",
          "text": "Improved memory use, especially in folders with very many files, such as a home folder"
        },
        {
          "kind": "改善",
          "text": "Improved Claude's multiple-choice questions: type on any option to answer in your own words, and Esc moves what you typed to the prompt"
        },
        {
          "kind": "改善",
          "text": "Improved switching to auto mode during a reply when connected to Anthropic directly: fewer of its remaining edits and commands ask for approval"
        },
        {
          "kind": "改善",
          "text": "Improved recovery on Vertex and Foundry when a server error cuts off a response: claude -p and subagents now wait between retries and retry up to the retry limit"
        },
        {
          "kind": "変更",
          "text": "Changed the binaries for every platform to be compiled ahead of time; they ignore BUN_INSPECT and most BUN_OPTIONS flags, and on Linux and macOS need a stack limit of at least 540 KB"
        },
        {
          "kind": "変更",
          "text": "Linux: Changed what Claude Code needs to start: it may fail to start with vm.overcommit_memory=2, at some ulimit -d values under 7 GB, or as x64 under Rosetta with its cache on"
        },
        {
          "kind": "変更",
          "text": "Changed permission prompts and questions to wait while you have an unsent message: send, clear or stash it (Ctrl+S) to answer"
        },
        {
          "kind": "変更",
          "text": "Changed Remote Control to ask in the terminal before it turns on by default; admins can still turn it on with remoteControlAtStartup in MDM or managed-settings.json"
        },
        {
          "kind": "変更",
          "text": "Changed how disableRemoteControl is read: to get Remote Control back where it's now off, remove disableRemoteControl: true from your settings files"
        },
        {
          "kind": "追加",
          "text": "Changed auto mode to ask you in more cases, instead of refusing, when its safety check can't run: about actions, and about new hosts that sandboxed commands try to reach"
        },
        {
          "kind": "変更",
          "text": "Changed edits to a plugin loaded from a local marketplace folder to ask first in default and accept edits modes"
        },
        {
          "kind": "変更",
          "text": "Changed /plugin install <name>@<marketplace> to install at user scope right away when you type it, instead of opening the details screen"
        },
        {
          "kind": "変更",
          "text": "Changed open sessions to load newly installed plugins on their own, instead of asking or waiting for /reload-plugins"
        },
        {
          "kind": "変更",
          "text": "Changed resuming a Code Mode session where Code Mode is off: it usually moves to the ordinary tools for good instead of being refused"
        },
        {
          "kind": "変更",
          "text": "Changed how HTTP hooks are sent behind a company proxy with the Bash sandbox on; list each hook's host in sandbox.network.allowedDomains"
        },
        {
          "kind": "変更",
          "text": "Changed the question about your organization's managed settings at startup to open on \"No, exit Claude Code\""
        },
        {
          "kind": "変更",
          "text": "macOS: Changed computer use to require macOS 14 or later, and to refuse apps on the Claude desktop app's denied apps list"
        },
        {
          "kind": "変更",
          "text": "Windows: Changed Claude Code's temp paths to long names where %TEMP% has a short (8.3) name; hooks and permission rules that name the short path should name the long one too"
        },
        {
          "kind": "変更",
          "text": "Mods: Changed a mod's own code to run without a JIT, so heavy computation takes longer"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed (breaking) --trust-workspace false: before you update, put the allow rules, folders (full paths), sandbox hosts and model that sessions need in the host's settings.json"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed (breaking) how config mounted read-only from a Kubernetes ConfigMap or Secret is read: review its settings, rules, hooks and env before you update"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Changed Kubernetes-mounted config: hook scripts need defaultMode: 0755, and a step that links or copies the config into sessions should add only the files that are absent"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed how HTTP hooks are sent with --proxy-authorization-* and the Bash sandbox on; list each hook's host in sandbox.network.allowedDomains"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Changed which variables a wrapper script must pass on: a fixed list now needs SESSION_INGRESS_URL, CLAUDE_RUNNER_API_BASE_URL and CLAUDE_CODE_RUNNER_FORWARDER_ORIGIN"
        },
        {
          "kind": "変更",
          "text": "Removed auto mode's one-time question before its first read outside the working directories; permissions.blockReadsOutsideWorkingDirectories still blocks such reads"
        },
        {
          "kind": "変更",
          "text": "Removed option previews and the \"Chat about this\" row from Claude's questions in the terminal"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Changed new installs to start in the panel's new look; to go back, turn off claudeCode.newLook in the settings"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added suggested tasks in the new look: Claude can suggest a follow-up, and one click starts it in a new session"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added Find to the chat in the new look, with Ctrl+F (Cmd+F on macOS)"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a way for Claude to rename its session in the new look, when you ask or when the topic has clearly changed"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added forms to the new look for answering MCP servers that ask for your input"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added commands to the new look that switch to the next or previous session, and go to your next or previous prompt"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed most cases of Claude's edit missing from an open file, or lost at the next save, when you type in the file while Claude asks to edit it"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed both sides of a merge conflict being lost from the file when Claude reads it while VS Code's merge editor is open"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed losing queued messages when the window reloads (they come back unsent), answers you'd begun when you switch sessions, and Claude's unfinished reply when you close its tab"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed queued messages being lost when Claude Code stops unexpectedly, and messages staying unsent after you trust a folder"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a message being lost when you stopped it while a UserPromptSubmit hook was running"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed chat tabs not coming back when the window reloads after a lost remote connection or a crash: a notification now offers to reopen them"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed most cases of Claude Code not starting when another extension uses the same command names"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed open chats failing after an update removed the version that the window was running"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed an error in one permission prompt or dialog making the whole chat panel unusable until a reload"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed typed text being lost or landing in the editor after picking a model or mode, closing the session history or opening Claude's side bar in a new window"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed most cases of Claude's proposed edit taking the keyboard from the file you're typing in"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed permission prompts ignoring clicks in their first half second, and losing words typed on them when you chose Yes or pressed Esc"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a permission request showing beside another session's diff or plan"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed proposed diffs: accepting one change also marked others with the same text as accepted, and, in the new look, closing the tab declined the edit"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed replies in remote windows (SSH, WSL, dev containers) appearing only once complete; they now show as Claude writes"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed localhost links in remote windows opening the port of your own computer instead of the forwarded one"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed sessions missing from the session list: those that Claude moved into a worktree, and those that only got messages from other sessions"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Rewind listing only the latest prompts in long sessions, and Fork and Rewind dropping a prompt's images and files"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed cloud sessions having no Cancel button while they load, and not showing a question that waits for your answer when you open them"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Remote Control ending when the window reloads, and finished replies showing as still working for a few seconds while it's on"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed file links in replies opening the same-named file of another workspace folder, or saying a file was moved or deleted when it's in an agent's worktree"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed background agents that keep running after /clear filling the new chat with their steps and missing from the agent map"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed spreadsheet cells pasting as a picture, attached .jsonl, .tf and other text files being refused, and attached CSV files from Excel on Windows losing accented letters"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the @ file menu missing files in other workspace folders, and missing files and folders when ripgrep is not installed"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed voice dictation stopping right after a slow press of the microphone, and losing your words if you stopped while Claude Code was starting"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed dictation tools and Shift+Insert inserting nothing into Claude Code in the integrated terminal on Windows"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Shift+Tab sticking when Bypass permissions can't be switched on, and allow rules that auto mode turns off missing from the Permission rules dialog"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed long formulas and matrices in replies showing as typed code, and numbered lists showing other numbers than Claude wrote"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved the @ file list in the new look: it now lists files outside the workspace for paths such as @~/ and @../, and finds names with spaces"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved the session list in the new look: search also finds text in messages, and the menus have Delete for sessions and Archive Sessions for groups"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved startup: the message box of a new or reopened session appears sooner while other extensions are starting"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved speed when Claude edits a file and then runs a command: the command often no longer waits for the editor to look for problems"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Changed rewinding a session in the new look to continue in the same tab, with the later messages in an archived copy"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Changed the Up key in the new look to keep your draft instead of replacing it with an earlier prompt"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed the shortcut that focuses Claude to work from the terminal too. On Windows, programs in the terminal no longer receive Alt+Y"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed /effort without a level to open the model picker, which has the Effort slider"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Added Copy session ID to the session menu for cloud and Remote Control sessions"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed some cloud sessions failing to start on repositories that use Git's SHA-256 object format"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed some cloud sessions failing to reopen when the branch they started from had been deleted; they now start on the session's own branch if it was pushed"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Fixed some scheduled task runs triggered by a new pull request failing to start when the pull request couldn't yet be fetched from GitHub; the fetch is now retried"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Fixed the scheduled task form offering Add cloud environment in organizations that hide Anthropic-hosted environments, where saving the new environment failed"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Fixed Claude being unable to add a repository named .github to most running cloud sessions"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved the error when a cloud session can't clone a GitHub repository: it can now name single sign-on, an IP allow list or a missing GitHub connection as the cause"
        },
        {
          "kind": "追加",
          "text": "[Remote Control] Added a folder picker for new sessions at claude.ai/code, to start in a subfolder of the one claude remote-control runs in (requires Claude Code v2.1.334 or later)"
        },
        {
          "kind": "修正",
          "text": "[Claude Tag] Fixed members with the Claude Tag Admin permission getting \"Couldn't load scheduled work\" on the Activity page; they can now see, pause, resume and delete channels' scheduled tasks"
        }
      ]
    },
    {
      "version": "2.1.337",
      "items": [
        {
          "kind": "追加",
          "text": "Added overflowY=\"scroll\" for a mod's pane, unbound chords in ui.key, a spinner for a running Progress, and clickable file paths in a mod's Markdown"
        },
        {
          "kind": "追加",
          "text": "Added /plugin install <git address> in the terminal: type or paste a git@, https:// or owner/repo address to install a plugin and use it right away"
        },
        {
          "kind": "追加",
          "text": "Added picture cards for mods: in the terminal, a Button can hold Box and Image elements as one control"
        },
        {
          "kind": "追加",
          "text": "Added built_in to the MCP server details that hooks receive: Claude Desktop sets it on its own servers, some of which run commands or control the computer"
        },
        {
          "kind": "追加",
          "text": "Added \"Run in background\" for a running skill in Desktop, cloud and Remote Control sessions, except on third-party providers; background: false in its frontmatter keeps it in the conversation"
        },
        {
          "kind": "修正",
          "text": "Fixed more cases of Claude and artifact publish prompts calling an artifact private when other people can open it"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude losing the git branch and status after a compaction in folders where git status is slow"
        },
        {
          "kind": "修正",
          "text": "Fixed multi-line commands copied from Claude's replies with their left margin not running correctly when pasted in shell mode"
        },
        {
          "kind": "修正",
          "text": "Fixed a long pasted ! command running twice after pasting it again to expand it"
        },
        {
          "kind": "修正",
          "text": "Fixed a freeze when a long diff with tabs or thousands of small hunks was shown with syntax highlighting off"
        },
        {
          "kind": "修正",
          "text": "Fixed background sessions being restarted with \"Session not responding\" when they were only slow to start"
        },
        {
          "kind": "修正",
          "text": "Fixed worktree sessions and subagents refusing commands that name a path or branch such as tests/eval or x/source"
        },
        {
          "kind": "修正",
          "text": "Fixed /loop and other session-only scheduled tasks running twice after forking a session that is still open"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed a resumed session getting no branch when git refuses its pushed branch under --push-outcome-on-release, unless the local branch has unpushed commits"
        },
        {
          "kind": "修正",
          "text": "Fixed empty Remote Control sessions staying in the session list after Claude Code was killed before the first prompt"
        },
        {
          "kind": "修正",
          "text": "Fixed session names splitting Persian, Urdu or Hindi words and joined emoji at a zero-width joiner or non-joiner"
        },
        {
          "kind": "修正",
          "text": "Fixed cloud and self-hosted sessions telling Claude a workflow was lost after a restart, when it could be resumed without rerunning its finished agents"
        },
        {
          "kind": "修正",
          "text": "Fixed an in-process teammate's spinner showing the lead's effort, and its compaction between turns running at the lead's effort, when the teammate has its own level"
        },
        {
          "kind": "修正",
          "text": "Fixed /diff showing \"No diff content\" instead of file changes when git's color.ui or color.diff is always"
        },
        {
          "kind": "修正",
          "text": "Fixed voice dictation staying on while the external editor (Ctrl+G) was open or Claude Code was suspended (Ctrl+Z)"
        },
        {
          "kind": "修正",
          "text": "Fixed launches stopping when --allowedTools or --tools held an old tool name or a bare *, and the resume command printed at exit being refused for some lists (regression in 2.1.333)"
        },
        {
          "kind": "追加",
          "text": "Fixed cloud sessions at a usage limit sending a refused request for every new notification"
        },
        {
          "kind": "修正",
          "text": "Fixed background sessions attached from Terminal.app triggering a macOS prompt to control Terminal when they send a notification"
        },
        {
          "kind": "修正",
          "text": "Fixed messages being refused after /login to the Amazon Bedrock proxy of an organization managed in Anthropic's Enterprise Admin Console: Claude Code can now restart into the conversation"
        },
        {
          "kind": "追加",
          "text": "Fixed a case of claude auth login losing the new sign-in after a slow token renewal"
        },
        {
          "kind": "修正",
          "text": "Fixed computer use on macOS failing to type multi-line text that ends in a newline"
        },
        {
          "kind": "修正",
          "text": "Fixed /feedback, /bug and /share staying on \"Submitting report…\" and losing what you typed when the report couldn't be built"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed long Bash commands being cut short in Git Bash, and improved error notes and cd into temp folders, on Bedrock, Vertex, Foundry, gateway sign-ins, and with telemetry off"
        },
        {
          "kind": "修正",
          "text": "Fixed background subagents that had stopped to wait on a Monitor watch not waking in the terminal when the watch ended"
        },
        {
          "kind": "修正",
          "text": "Fixed signing in to an MCP server from VS Code, Claude Desktop or Remote Control deleting a still-working sign-in that another session had stored"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Code refusing to send emails, messages and calendar invites through MCP tools when they included your email address and a link to the SEC's website"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude not recognizing attached files by name in cloud sessions when the name has non-English letters, such as 報告.txt"
        },
        {
          "kind": "修正",
          "text": "Fixed /feedback ignoring clicks on its answers, offering to send a transcript that is too large, and not saying when one you chose was left out"
        },
        {
          "kind": "修正",
          "text": "Fixed read-only helper processes of the IDE extensions and the desktop app showing up as sessions in /list-agents and claude agents and accepting messages that nobody read"
        },
        {
          "kind": "修正",
          "text": "Fixed commands on Windows sometimes outliving Claude Code when it exits on a heavily loaded machine"
        },
        {
          "kind": "修正",
          "text": "Fixed some menus, dialogs and surveys ignoring keys pressed just after they open"
        },
        {
          "kind": "修正",
          "text": "Fixed messages from before a compaction disappearing in fullscreen mode after returning from the agents view, using /tui or resuming a session"
        },
        {
          "kind": "修正",
          "text": "Fixed /code-review skipping some REVIEW.md rules: past 150,000 bytes, in folders with brackets or parentheses in their name, and sometimes in every folder of a large repository"
        },
        {
          "kind": "修正",
          "text": "Fixed /plugin help closing without leaving its list of commands on screen"
        },
        {
          "kind": "修正",
          "text": "Fixed clicks in fullscreen mode being ignored just after a tab, link, suggestion or agent row appears, or after you press \"N more\" in a list"
        },
        {
          "kind": "修正",
          "text": "Fixed /plugin tag hanging on \"Preparing the tag…\" after an unexpected error, and drawing parts of its report as Markdown"
        },
        {
          "kind": "修正",
          "text": "Fixed Enable, Disable and Clear authentication in /mcp and /plugin going wrong when the MCP server had changed since the screen was drawn"
        },
        {
          "kind": "修正",
          "text": "Fixed /desktop exiting and losing the conversation when transcript saving is off; it also names the launch flags that Claude Desktop won't use"
        },
        {
          "kind": "修正",
          "text": "Fixed teleporting a Remote Control session opening an empty session instead of saying that there is nothing to copy"
        },
        {
          "kind": "修正",
          "text": "Fixed conversations being lost at exit when claude ran in a terminal opened by another Claude Code session"
        },
        {
          "kind": "修正",
          "text": "Fixed read-only side chats in the desktop app's Code tab telling Claude that CLAUDE.md and rules files were no longer present"
        },
        {
          "kind": "修正",
          "text": "Fixed the /plugin usage page leaving out a plugin's skills: it now lists them and counts their context cost as the skill listing does"
        },
        {
          "kind": "修正",
          "text": "Fixed skills from MCP servers (beta) disappearing when the server rate-limited a second request for them at startup"
        },
        {
          "kind": "修正",
          "text": "Fixed a background session running a turn again after a restart when the turn had been cancelled before Claude's reply began"
        },
        {
          "kind": "修正",
          "text": "Fixed the Artifact tool's login error behind an LLM gateway telling people to unset the credential their session needs"
        },
        {
          "kind": "修正",
          "text": "Fixed computer use on a Mac selecting all the text instead of pasting, copying or saving when a Korean, Russian or similar keyboard is on"
        },
        {
          "kind": "修正",
          "text": "Fixed Ctrl+R starting a prompt history search behind an open slash-command screen while Claude is working, outside fullscreen mode"
        },
        {
          "kind": "修正",
          "text": "Fixed the \"Claude is waiting for your input\" notification firing while a background subagent waits on its own command or monitor (anthropics/claude-code#98373)"
        },
        {
          "kind": "修正",
          "text": "Fixed cloud sessions losing the messages since the last compaction when an earlier message ran again after a restart"
        },
        {
          "kind": "修正",
          "text": "Fixed conversations failing on every message when the API rejected the advisor's model; the request now retries without the advisor"
        },
        {
          "kind": "修正",
          "text": "Fixed newly built artifact pages that log timed entries, such as doses or feeds, saving the time the page loaded instead of the time of the entry; pages built earlier still do"
        },
        {
          "kind": "修正",
          "text": "Fixed --model default failing on Amazon Bedrock (Mantle) in headless runs when the newest Opus model is not enabled"
        },
        {
          "kind": "修正",
          "text": "Fixed the diff of an edit in cloud and claude remote-control sessions showing another file's changes when the file name holds brackets or a star"
        },
        {
          "kind": "修正",
          "text": "Fixed missing terminal titles with CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC set: each takes a model request, and CLAUDE_CODE_DISABLE_TERMINAL_TITLE stops them (anthropics/claude-code#106307)"
        },
        {
          "kind": "追加",
          "text": "Fixed Claude Code in a VS Code terminal staying disconnected from the editor after a window reload, and no longer hearing of new editor errors after a reload or /clear"
        },
        {
          "kind": "修正",
          "text": "Fixed Ctrl+C twice exiting Claude Code from the thinking mode picker instead of closing the picker"
        },
        {
          "kind": "修正",
          "text": "Fixed auto mode refusing actions in VS Code, the desktop app's Code tab and background agents when its safety check can't run: Claude now asks you to approve most of them"
        },
        {
          "kind": "修正",
          "text": "Fixed missing spend limit warnings, and the missing limit in /usage, for people who sign in to the Claude apps gateway of an Enterprise Admin Console organization"
        },
        {
          "kind": "修正",
          "text": "Fixed voice dictation falling back to English when the language setting includes a region, such as \"Português (Brasil)\" or \"Brazilian Portuguese\""
        },
        {
          "kind": "修正",
          "text": "Fixed /plugin not telling you when turning off computer use could not be saved"
        },
        {
          "kind": "修正",
          "text": "Fixed removing a marketplace in /plugin turning off its plugins when the removal was refused, or uninstalling a plugin that the confirmation didn't list"
        },
        {
          "kind": "修正",
          "text": "Fixed a press, typed text or pick on a mod's button, link, field or list being lost when a hook was still running and the mod redrew"
        },
        {
          "kind": "修正",
          "text": "Fixed clicking a file path in a reply showing \"File could not be read\" after Claude had changed folder"
        },
        {
          "kind": "修正",
          "text": "Fixed many cases of later messages being blocked because an earlier one in the conversation was flagged"
        },
        {
          "kind": "修正",
          "text": "Fixed a crash when giving up a search in the transcript view (ctrl+o) that began deep in a long message"
        },
        {
          "kind": "修正",
          "text": "Fixed transcript search in fullscreen mode sometimes reporting a match without scrolling to it"
        },
        {
          "kind": "改善",
          "text": "Improved memory use of terminal, desktop app and VS Code sessions and of claude -p"
        },
        {
          "kind": "修正",
          "text": "Improved auto mode on gateways, cloud providers and self-hosted runners: when its safety check is refused or may be blocked, Claude or the session's error says so and who can fix it"
        },
        {
          "kind": "改善",
          "text": "Improved detection of streamed replies damaged on the way, so fewer tool calls run on incomplete input"
        },
        {
          "kind": "改善",
          "text": "Improved MCP tool calls after compaction on third-party providers or with telemetry or feature flags turned off: Claude now knows which tools it had loaded and can load them again"
        },
        {
          "kind": "改善",
          "text": "Improved the file shown when you click a path: it scrolls to the end, ctrl+x tab lets you scroll and close it by keyboard, and paths in replies are underlined only where it can open"
        },
        {
          "kind": "改善",
          "text": "Improved mod panes: tabs keep their scroll place, tabs that don't fit are counted (+5 more), and PgUp and PgDn scroll while a text field has focus"
        },
        {
          "kind": "改善",
          "text": "Improved plugins installed by claude plugin install in another terminal or by a SessionStart hook: an open session can now load them without /reload-plugins"
        },
        {
          "kind": "改善",
          "text": "Improved key hints in many dialogs: one order and wording, and the first Ctrl+C says what a second one does"
        },
        {
          "kind": "改善",
          "text": "Improved auto mode to read a short reply such as \"yes\" together with Claude's question in more sessions, including Remote Control and Team and Enterprise cloud sessions"
        },
        {
          "kind": "改善",
          "text": "Improved the spacing and wording of permission prompts: shorter for shell commands and plan mode, with the command set apart"
        },
        {
          "kind": "改善",
          "text": "Improved memory use in long fullscreen sessions where Code Mode scripts make many MCP calls"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed a session re-opened with nothing to run to be released at --release-idle-session-min if that is sooner; a ready_idle_sessions metric counts such sessions"
        },
        {
          "kind": "変更",
          "text": "Changed most warnings, errors and notices in the conversation to start with a ∷ mark, so they are easier to tell apart from Claude's replies"
        },
        {
          "kind": "変更",
          "text": "Changed claude plugin configure, claude plugin install --config and /plugin install to refuse options for a plugin that your organization blocks"
        },
        {
          "kind": "変更",
          "text": "Changed ← and /background to refuse a session that uses CLAUDE_CODE_OAUTH_TOKEN from your shell when your saved login belongs to another organization"
        },
        {
          "kind": "変更",
          "text": "Changed number shortcuts above the prompt, such as a survey's, to ignore a digit that was pasted or recalled from history; it stays in the prompt as text"
        },
        {
          "kind": "変更",
          "text": "Changed sign-in to an Enterprise Admin Console organization to keep the computer's managed allow rules and default mode, and its status line and MCP server list unless the console has its own"
        },
        {
          "kind": "変更",
          "text": "Changed claude -p and SDK runs to end with is_error: true and exit 1 when auto mode could not check an action; set CLAUDE_CODE_DISABLE_UNCHECKED_ACTIONS_ERROR=1 to opt out"
        },
        {
          "kind": "変更",
          "text": "Changed allowedMcpServers to no longer block Claude Code's own Artifacts server; deniedMcpServers and your organization's Artifacts setting still do"
        },
        {
          "kind": "変更",
          "text": "Changed a click that brings the terminal window to the front to also act on the tab, agent row or suggestion under the pointer, in fullscreen mode"
        },
        {
          "kind": "変更",
          "text": "Changed ← to open agent view on the first press right after you empty the prompt or move through prompt history, instead of asking for a second press"
        },
        {
          "kind": "変更",
          "text": "Changed self-hosted runners to tell Anthropic's service when their host asks for another model provider, defaults to plan or accept edits mode, or bans auto mode in managed settings"
        },
        {
          "kind": "変更",
          "text": "Changed dialogs to take fewer lines: text fields have no border, and the output style and theme menus are more compact"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a View button to the notification for a session that waits behind another one in the same panel"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the session survey losing a typed note, and thanking you for it, when sending fails"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed many cases of permission cards, the message box, diff icons and dialogs such as MCP servers and Manage plugins ignoring a key or a click"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed ordinary text showing as codes or marked as unusual in command output, diffs and permission cards: colors, wsl.exe text, line breaks and, in the new look, tabs and curly quotes"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed typing not reaching the message box after a tab switch in a remote window and, in the new look, after closing a menu while Claude works or a quick return from Open diff"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed saved sessions being hidden in folders you chose not to trust, and crash errors leaving out the end of the log"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed \"Loading…\" staying for seconds in some sessions after moving or reloading a busy chat panel, and made the session list load sooner while VS Code starts on a busy machine"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed parts of the panel missing in some sessions, mostly in the new look: tool rows, link tooltips, a stopped command's output and background agents' steps"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed voice dictation leaving the microphone on after a quick stop and restart with SoX or arecord, and its button missing from the first window on some Macs"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Escape doing nothing in a question's \"Other\" field, and edit cards not saying when you changed the edit in its diff tab"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed errors about a missing sign-in to your organization's gateway suggesting /login, which doesn't start it in the panel, and added \"Try again\" when organization settings can't load"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the cursor jumping to the start of an unsent message after replying to a permission prompt, clicking in the conversation, using Find or closing a dialog"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a chat in an editor tab sending old line numbers for a selection after an edit had moved the selected lines"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed most cases of being signed out on Windows after reloading or closing a window or tab while the login was being renewed"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed screen readers missing a waiting prompt when you return to its session, or a reply sent while a saved session loads, and VoiceOver leaving the panel after some links are pressed"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a blank chat showing while a cloud session opened from the side bar loads"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed file searches piling up and keeping the CPU busy after typing in the @ menu when ripgrep is missing or times out"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed diagrams with code, addresses or brackets in a label showing their source in the new look"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the last character of a message being lost on Windows when Enter follows a dead key, such as the quote on the US International keyboard"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed sessions jumping to the top of the session list when you click them"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved the new look: the sessions view follows VS Code's own lists with New session and New group in its title bar, and most tool text opens in an editor only from \"Open in editor\""
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed proposed diffs: saving one accepts the edit with no click in it first, and its Accept and Reject icons show at once beside a Claude tab"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed permission requests to show soon after you stop using an open menu, not up to 20 seconds later, unless a screen reader is in use"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed vscode://anthropic.claude-code/open links to accept prompts over 5,000 characters again"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed plugin installs to ask only for required options that have no default, with no restart banner after saving them"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Removed the warning about reading outside the project from permission cards for reads and searches in the new look"
        }
      ]
    },
    {
      "version": "2.1.336",
      "items": [
        {
          "kind": "追加",
          "text": "Added hooks and a status line to the settings that Claude Code applies from an organization managed in Anthropic's Enterprise Admin Console, including hooks already saved in the console"
        },
        {
          "kind": "追加",
          "text": "Added support for a base URL on Amazon Bedrock, Mantle, Google Cloud's Agent Platform and Microsoft Foundry connections in organizations managed in Anthropic's Enterprise Admin Console"
        },
        {
          "kind": "追加",
          "text": "Added identity provider sign-in for an Amazon Bedrock proxy in Enterprise Admin Console organizations: run /login, once an admin has registered the /gateway-sign-in/callback address"
        },
        {
          "kind": "追加",
          "text": "Added rows to /status for organizations managed in Anthropic's Enterprise Admin Console: the AWS profile they chose, and how their sign-in relates to your own ANTHROPIC_BASE_URL"
        },
        {
          "kind": "追加",
          "text": "Added answering an in-process agent teammate's permission prompt from Remote Control"
        },
        {
          "kind": "追加",
          "text": "Added search to the command lists in /help, and changed search fields to one line instead of a box"
        },
        {
          "kind": "追加",
          "text": "Added clickable file names and labelled links in Claude Code Desktop's terminal (macOS and Linux)"
        },
        {
          "kind": "追加",
          "text": "Added for mods: $.process.open to hold a long-lived child process, and view.isScrolledBack to tell when the fullscreen transcript is scrolled away from the bottom"
        },
        {
          "kind": "追加",
          "text": "Added a claude plugin validate warning for a plugin with files in its bin/ folder, which claude.ai refuses; --strict now fails on such a plugin"
        },
        {
          "kind": "追加",
          "text": "Added a line that says when automatic compaction gives up"
        },
        {
          "kind": "追加",
          "text": "Added the time you last opened each artifact to the Artifact tool's list, so Claude can find what you opened recently"
        },
        {
          "kind": "追加",
          "text": "Added CLAUDE_CODE_RETRY_WATCHDOG_MAX_SUBAGENT_MODEL_LIMIT_WAIT_MS so unattended retry mode can end a subagent's wait at some usage limits instead of sleeping until they reset"
        },
        {
          "kind": "追加",
          "text": "Added BASH_DEFAULT_BACKGROUND_TIMEOUT_MS to lengthen the default time limit of background shell commands in Agent SDK and cloud sessions, leaving foreground timeouts alone"
        },
        {
          "kind": "追加",
          "text": "Added the allowedAdminConsoleOrgUUIDs managed setting: it applies an Enterprise Admin Console organization's settings after sign-in and, unlike forceLoginOrgUUID, still allows API keys and tokens"
        },
        {
          "kind": "修正",
          "text": "Fixed a freeze when an edit or overwrite changed thousands of lines; very long diffs now show their line counts, and ctrl+o shows the whole diff"
        },
        {
          "kind": "修正",
          "text": "Fixed exiting a worktree session hanging on a blank prompt for up to 10 minutes when git was slow or stuck"
        },
        {
          "kind": "修正",
          "text": "Fixed subagents and /clear each waiting 30 seconds before their first request in folders where git status is very slow"
        },
        {
          "kind": "修正",
          "text": "Fixed a delay of up to 25 seconds before tools appear from HTTP MCP servers whose change-notification stream is never acknowledged (anthropics/claude-code#91414)"
        },
        {
          "kind": "修正",
          "text": "Fixed a background session repeating work after a restart: a turn you stopped with Esc, a prompt you took back with Esc, or a turn that ended on purpose, such as a /goal at its Stop-hook limit"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed a script and the programs it ran, such as a running rm, going on after a Bash command was stopped"
        },
        {
          "kind": "修正",
          "text": "Fixed Remote Control on a slow connection never receiving a large message, such as one with pictures, or anything sent after it"
        },
        {
          "kind": "修正",
          "text": "Fixed WebFetch reporting a domain as blocked when a proxy answered the domain safety check with its own page"
        },
        {
          "kind": "修正",
          "text": "Fixed a freeze of several seconds when Claude saved hundreds of artifact database documents to files"
        },
        {
          "kind": "修正",
          "text": "Fixed /plugin showing no error when a plugin's MCP servers file can't be loaded (for example, one saved with a byte-order mark) or one of its server entries is invalid"
        },
        {
          "kind": "修正",
          "text": "Fixed claude plugin update failing for GitHub plugins where SSH isn't set up: it now falls back to HTTPS (anthropics/claude-code#103638)"
        },
        {
          "kind": "修正",
          "text": "Fixed idle Remote Control sessions moving to the top of session lists as just used when Claude Code exited"
        },
        {
          "kind": "修正",
          "text": "Fixed a message stopped right after sending sometimes being lost from cloud and SDK sessions"
        },
        {
          "kind": "追加",
          "text": "Remote Control: Fixed SessionStart hook titles not showing on claude.ai and mobile for new claude remote-control sessions"
        },
        {
          "kind": "修正",
          "text": "Fixed errors, /voice, the notice by the prompt and claude agents wrongly suggesting /login in organizations managed in Anthropic's Enterprise Admin Console"
        },
        {
          "kind": "修正",
          "text": "Fixed /setup-bedrock failing to verify a profile or key pair when AWS_BEARER_TOKEN_BEDROCK is set but empty"
        },
        {
          "kind": "修正",
          "text": "Fixed old tool results staying in memory after /clear, and after compaction outside fullscreen"
        },
        {
          "kind": "修正",
          "text": "Fixed first-run setup asking for a sign-in again after claude auth login to an organization managed in Anthropic's Enterprise Admin Console"
        },
        {
          "kind": "修正",
          "text": "Fixed managed settings' OpenTelemetry metric temporality being ignored when Anthropic's Enterprise Admin Console sets the telemetry collector"
        },
        {
          "kind": "修正",
          "text": "Fixed a permission prompt from an in-process teammate staying open after the teammate was stopped"
        },
        {
          "kind": "修正",
          "text": "Fixed a file that is attached again in Remote Control or a cloud session overwriting a copy that Claude had edited"
        },
        {
          "kind": "修正",
          "text": "Fixed a resumed conversation sometimes missing its last messages after a crash or kill in Anthropic API sessions with no feature flags loaded, such as with telemetry off"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed an endless loop in Claude Desktop's Code sessions that filled up memory within hours when %LOCALAPPDATA%\\Temp\\claude is a junction or symlink (anthropics/claude-code#95489)"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed /btw side questions from a connected app getting no answer until a turn had finished, such as after --resume or /clear"
        },
        {
          "kind": "修正",
          "text": "Fixed a certificate error during sign-in through your organization's identity provider being reported as a network problem"
        },
        {
          "kind": "修正",
          "text": "Fixed claude plugin eval scoring a plugin that managed settings require without loading it; the plugin now loads, or the case fails with an error"
        },
        {
          "kind": "修正",
          "text": "Fixed one cause of background sessions on macOS losing folder access after updates"
        },
        {
          "kind": "修正",
          "text": "Fixed a forked subagent being unable to read web pages after it loaded the claude-api skill"
        },
        {
          "kind": "修正",
          "text": "Fixed Team and Enterprise members not being warned in the terminal when they get close to their monthly spend limit"
        },
        {
          "kind": "修正",
          "text": "Fixed the usage limit message repeating each time a background agent or workflow finished while the session was at its limit"
        },
        {
          "kind": "追加",
          "text": "Fixed new cloud scheduled tasks made with /schedule moving an hour when daylight saving starts or ends"
        },
        {
          "kind": "修正",
          "text": "Fixed cloud sessions with very long histories being restarted repeatedly while they resumed"
        },
        {
          "kind": "修正",
          "text": "Fixed a case where a resumed session on macOS found its scratchpad files gone"
        },
        {
          "kind": "修正",
          "text": "Fixed shortened command output sometimes ending in part of a color code, such as [38;2;105;120, shown as text"
        },
        {
          "kind": "修正",
          "text": "Fixed vim mode's ciw and ciW doing nothing on an empty prompt, so the text typed next ran as vim commands"
        },
        {
          "kind": "修正",
          "text": "Fixed opening a session from the agents view changing the terminal title when CLAUDE_CODE_DISABLE_TERMINAL_TITLE is set"
        },
        {
          "kind": "修正",
          "text": "Fixed a rare case where a session stopped answering prompts without showing an error (regression in 2.1.335)"
        },
        {
          "kind": "修正",
          "text": "Fixed the status line's used_percentage and remaining_percentage to count against the auto-compact window, like /context; for the full window, use total_input_tokens / context_window_size"
        },
        {
          "kind": "修正",
          "text": "Fixed /install-github-app putting quotation marks around its commit messages"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed shell commands being refused in a folder that is a junction onto a volume with no drive letter"
        },
        {
          "kind": "修正",
          "text": "Fixed Stop not ending a turn while Claude was still loading some built-in skills"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Code freezing while it removes a large worktree on Windows, or one with a very large folder on macOS"
        },
        {
          "kind": "修正",
          "text": "Fixed most cases of cloud sessions being stopped mid-turn while a mod's tool made many short tool calls in a row"
        },
        {
          "kind": "修正",
          "text": "Fixed /passes and the guest pass notice showing the wrong number of used and remaining passes, and the notice appearing with none left"
        },
        {
          "kind": "修正",
          "text": "Fixed claude plugin update saying a plugin was at the latest version when its marketplace couldn't be refreshed"
        },
        {
          "kind": "修正",
          "text": "Fixed one-shot claude -p runs started inside a Desktop, cloud or Remote Control session waiting on a background status request before finishing"
        },
        {
          "kind": "修正",
          "text": "Fixed your own mods from a marketplace URL with a query not loading in untrusted VS Code folders"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p waiting up to 30 seconds at exit when a plugin's npm registry refuses connections or can't be resolved"
        },
        {
          "kind": "修正",
          "text": "Fixed managed OTEL_RESOURCE_INCLUDE_HOST=0 being ignored in some sessions started by the Claude desktop app"
        },
        {
          "kind": "修正",
          "text": "Fixed the one-time auto-compact prompt coming back at each launch when ~/.claude.json is read-only or reset between runs, and needing an answer in every terminal when several start together"
        },
        {
          "kind": "修正",
          "text": "Fixed computer use in the desktop app often taking an extra step before Claude could ask to use an app"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p --resume and --continue failing when the session's saved name in its file isn't text"
        },
        {
          "kind": "修正",
          "text": "Fixed a finished tool call running again when its permission answer was repeated in a session whose transcript is over 5 MB"
        },
        {
          "kind": "修正",
          "text": "Fixed messages waiting several seconds to start when a file that Claude had edited was on a slow or network drive, or was large and changed outside Claude Code"
        },
        {
          "kind": "修正",
          "text": "Fixed messages and tool results missing on claude.ai and mobile in Remote Control and cloud sessions when an upload was rejected: it is now sent again in smaller parts, leaving out oversized content"
        },
        {
          "kind": "修正",
          "text": "Fixed typed /mcp__server__prompt commands going out as plain text in headless sessions while the server was still connecting"
        },
        {
          "kind": "修正",
          "text": "Fixed /status listing a computer's managed settings as skipped when they partly apply beside an organization's settings from Anthropic's Enterprise Admin Console"
        },
        {
          "kind": "修正",
          "text": "Fixed computer use asking people to install Claude in Chrome for websites when Claude has another browser"
        },
        {
          "kind": "修正",
          "text": "Fixed CLAUDE.md edits being missed by the next message after a /btw asked right after resuming in VS Code or Desktop"
        },
        {
          "kind": "修正",
          "text": "Fixed /plugin install, /plugin list and claude plugin list saying that a plugin couldn't load when only part of it didn't load"
        },
        {
          "kind": "修正",
          "text": "Fixed fullscreen mode sometimes needing a second click on buttons and on links that mods draw"
        },
        {
          "kind": "修正",
          "text": "Fixed the /claude-api skill to say that a request failing the history-editing check might or might not return a 400, instead of tying it to the account's creation date"
        },
        {
          "kind": "修正",
          "text": "Fixed a command continuing to run in the background after being reported as stopped when Stop or Esc came right after Send now"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p from the sandboxed Bash tool being refused or delayed for an organization managed in Anthropic's Enterprise Admin Console whose settings run commands"
        },
        {
          "kind": "修正",
          "text": "Fixed skills with disable-model-invocation: true being refused in the terminal when you ask for them in a message sent while Claude is working"
        },
        {
          "kind": "修正",
          "text": "Fixed a plugin's hooks sometimes being dropped after /reload-plugins"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude often asking you to approve commands such as npm install that could not work because managed settings give the sandbox no network access"
        },
        {
          "kind": "改善",
          "text": "Improved memory use in resumed terminal sessions, sessions with many MCP servers or Remote Control on, longer claude -p and Agent SDK sessions, compacted conversations and /usage"
        },
        {
          "kind": "改善",
          "text": "Improved Glob speed in large repositories: a pattern that names a folder, such as src/**/*.ts, now searches only that folder"
        },
        {
          "kind": "改善",
          "text": "Improved /plugin to stop offering Configure options for plugin options whose one choice is already the default, unless the plugin has command hooks"
        },
        {
          "kind": "改善",
          "text": "Improved WebFetch to give up after 30 seconds with no data from a site, instead of a minute or more. Set CLAUDE_CODE_WEBFETCH_SILENCE_MS to change the limit (0 turns it off)"
        },
        {
          "kind": "その他",
          "text": "Updated the bundled dataviz skill to mark charts drawn from made-up values as simulated on the chart itself, and to keep a bar's end label to one number"
        },
        {
          "kind": "その他",
          "text": "Updated computer use on macOS to newer safety rules, so more clicks are refused and some apps are view only"
        },
        {
          "kind": "変更",
          "text": "Changed Amazon Bedrock connections in AWS GovCloud with no base URL to use the FIPS endpoints, in organizations managed in Anthropic's Enterprise Admin Console"
        },
        {
          "kind": "変更",
          "text": "Changed managed hooks, managed MCP servers and credential helpers to no longer get an ANTHROPIC_BASE_URL that an Enterprise Admin Console organization sets"
        },
        {
          "kind": "変更",
          "text": "Changed Claude-drafted feedback to be offered less often for mistakes that cost you nothing"
        },
        {
          "kind": "変更",
          "text": "Changed answering No at the startup --add-dir trust prompt to start the session without that directory in most cases instead of exiting; Esc still exits"
        },
        {
          "kind": "変更",
          "text": "Changed auto mode to review more Bash and PowerShell commands"
        },
        {
          "kind": "変更",
          "text": "Changed /model to leave out retired models, except the one in use"
        },
        {
          "kind": "変更",
          "text": "Windows: Changed 2.1.335's long-command, path-hint and working-folder Bash fixes to also apply on Team, Enterprise and API keys; disableWindowsBashCommandSplit turns off the command split"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a \"Try again\" button to the sign-in screen's error box, which checks again whether Claude Code starts and who is signed in"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a \"Request\" control to MCP tool rows in the new look that shows what Claude asked the server"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added an \"Open in editor\" button to the image preview in the new look, to see a screenshot at full size in an editor tab"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a \"Sign in again\" link to the error shown after your organization's sign-in has ended"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed many commands on Windows continuing to run, and sometimes running twice, after a reload, extension restart, quit or closed tab in the middle of a response"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the sign-in screen opening for most missing or refused credentials in Enterprise Admin Console organizations with your own ANTHROPIC_BASE_URL"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed long URLs and paths cut off in the plan preview, Rewind's Cancel button in the new look, and the \"Folder trusted\" notification, which also promised lasting trust for the home folder"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the prompt that asks before Claude runs notebook code closing, and refusing the run, when you click elsewhere"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed an earlier conversation losing its saved permission mode when /clear was the first message after a reload"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Alt+K and the focus shortcut attaching no file when several folders are open"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed Manage plugins showing a newly added MCP server as not loaded after a plugin update"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed waiting agents pointing at the wrong permission request: all of them at one request, or a card in the agent map at a prompt that held another request"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the Sandbox dialog saying that every command runs in the sandbox while it is off, and the Hooks dialog saying \"Saved\" after a hook was removed"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the plan tab still saying \"Ready for review\" and offering comments after the plan was turned down"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Focus view hiding a chart that Claude drew"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed dialogs: text typed in /feedback comes back after Escape or the X, Export says that compacted turns are left out, and Status no longer counts the extension's own MCP server"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the open file or selection missing from the next message after one that was never sent, such as in an untrusted folder or after a failed start"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed cloud session errors staying over other sessions, and cloud sessions opening a blank tab without an error"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed a running command's output disappearing in most cases when you stop it in the new look"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed a closed 5-hour or weekly limit warning coming back in every new session while usage credits are off"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Rewind saying the code had not changed after commands or agents changed it; its warning now says that files can be deleted, and its choices read more plainly"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the Consumer Terms notification coming back by itself after it was closed, and appearing over the choices in the terminal that asks about the terms"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a queued message looking sent, and missing status messages, in a session that was refused for folder trust"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed vscode://anthropic.claude-code/open links to an unknown session opening an empty session without saying so"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the model button and menu naming the earlier model after /model switched to a model ID that is not in the list"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed dictated messages: one was lost when its tab closed within a second of Send, and one could take a later editor selection while it waited for the last words, with Escape not stopping it"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed the panel crashing in the new look when returning to a session that waits for a permission or an answer"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a Claude tab after an extension restart: messages and answers were lost for several seconds after picking it, and reopening it cut off typing in a file or terminal"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Claude tabs staying unresponsive after adding a folder to the workspace or saving the workspace; a tab with unsent text, a queued message or side questions still needs a reload"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the diff tab taking the keyboard when the chat is in a tab: keys went into a proposed edit after Quick Open or a terminal toggle, and the diff opened over the file you were typing in"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed a word typed with an input method right after closing the mode or model menu changing the mode or model, or answering a permission request, in the new look"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed a second chat's edit of the same file declining the first chat's request, and a new edit showing old text after a reload when you had typed in the earlier diff"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the panel crashing when reopening a session that ends on a question without options, or when Claude sends a malformed to-do list in Focus view"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Claude being told that you changed an edit that you approved as it was, on lines with Unicode direction marks"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed voice dictation showing no error for some accounts when the speech service could not be reached before you stopped"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a chat in an editor tab keeping a selection after an edit had replaced the selected text"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed many faults when VS Code runs in a browser, such as Safari copies taking hidden text and, in the new look, Safari freezing at a theme change and edits to a card's command going wrong"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed the result of /code-review and other skills that run in a sub-agent disappearing after a reload, and in the new look the answers of other typed commands"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a session left through a tab's history opening blocked as \"still open somewhere else\"; an idle tab that still runs it now switches back to it"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a chat that had failed to start keeping its error after you signed in again"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed an empty Claude Code side bar in the first window of a new profile when VS Code's AI features are turned off"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a reply disappearing from the chat when the message was sent while a reopened session was still loading"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed /btw using usage credits before you agreed to it after a resume"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the auto-compact notice staying in other open sessions after it was closed or answered in one, and limited an ignored notice to three sessions"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed typed text being lost when an edit's diff opened over the plan tab"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed most cases of being signed out on macOS and Linux after reloading or closing a window or tab while the login was being renewed"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the command permission card asking \"Run outside sandbox?\" when no sandbox is turned on"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the panel staying on its sign-in screen for members of an organization managed in Anthropic's Enterprise Admin Console that connects through its own gateway"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed a diff opened from an edit, and Quote and Side question, ignoring clicks just after they appear, in the new look"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved tool rows in the new look: Chrome and GitHub calls say what they act on, review findings show as a list, many long failed runs show their first failure, and edits show more counts"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved the new look: permission cards ask in plain words, question cards count answers, dialogs lead with what matters, and an empty session list offers Clear filter when a filter hides it"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved agents: the agent map keeps workflow and MCP task names if a plugin draws tool rows, clocks count hours, and in the new look cards read plainer and permission prompts name the agent"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved replies in the new look: bold and code marks flash less as the first paragraph arrives, a retry after a server error says so, and arrows cover fewer group names in diagrams"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved Manage plugins: a failed marketplace add shows the source, load errors say where to look, and in the new look installed plugins have a switch and one menu and say when a server fails"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved the message box's menus: the @browser list says when it's looking for tabs and points to /chrome, and in the new look menus show hints, matched names and tab titles"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved the MCP dialogs: a plain command line pasted into Command is split, a claude.ai connector's sign-in says how it ends, and in the new look a server's page shows its scope and address"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Improved the error banner of a failed start: Try again shows after more failures, the error names the fix for a missing program or wrapper, and the keyboard returns to the message box"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved dialogs in the new look: Rewind's list wraps, Memory says what its switch does, and Add server, Add hook and the hook form's buttons stay in view"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved the Learn Claude Code checklist: no outdated pictures and shorter rows in narrow panels in the new look, and the right message after an edit of a CLAUDE.md"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved several notices and error banners in the new look: they lead with the cause, a refused start offers Try again where it can help, and pressing Stop during a start is a plain warning"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved the Slash commands dialog in the new look: each command says what it does, /skills lists skills first, and /help opens it"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved screen reader support: \"Ready for your input.\" no longer cuts off Claude's last reply in VoiceOver, and the new look stops saying an agent's state twice"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved chats opened from the session list: edits open in a diff tab again where there is room beside the chat"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved how fast chats with very long turns open, and how fast permission prompts for very long commands show, in the new look"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved how fast chats start and answer first on busy Windows machines and on slow or network folders, and the model name and command list wait less for Claude Code to start"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved CPU use of the panel while Claude works in long sessions and, in the old look, while a permission or question card waits for an answer"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved start-up on slower machines by starting a second Claude process less often, and, from the next update on, the first start after an extension update on macOS 14 and later"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved Grep and Glob rows in the new look: found files open as links under the row, and counts say what they count"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved permission prompts to warn before a worktree removal discards work"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved Open diff in the new look to show a finished edit in the diff editor with the whole file"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved streaming in the new look: finished list items now show while a long list arrives instead of all at once"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved narrow panels in the new look: long table cells show under their row, and permission prompts no longer flicker"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed open chats to restart after a sign-in to an Enterprise Admin Console organization without waiting for background tasks; a notice names the tasks that stopped"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed the panel to wait for Claude Code's sign-in check: with an API key the sign-in screen no longer shows first; signed out, the chat view shows until the check answers"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed archived local sessions to return to the session list when you send a message in them"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed the \"allow all edits\" answer on permission prompts to say that it also allows deletes"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed chat tabs: a diff's Accept and Reject icons and commands work after a click into the diff, and Ctrl/Cmd+W in the chat closes the chat"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed voice dictation to be unavailable while CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC is set"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed cloud sessions: with CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC set they can be refused once a chat has started; open them on claude.ai/code"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed the trash icon on each change in a proposed diff to a chevron that folds the bar, which the gutter icon unfolds again"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Changed a click on a thinking block in the new look to open only that block; Ctrl+O opens or closes all"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Changed the Claude button and status bar item to go back to your last session tab instead of opening another empty tab; the button on a Claude tab starts a new session"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Changed the plan title in the new look to bring back the plan tab, with comments while the plan waits for approval"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed a cloud session's Changes pane showing only Claude's edits, or an error, when the branch name contains #; it now shows the changes pushed to the branch"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed most cases of messages you rewound coming back after you reload a cloud session, when you had sent them while Claude was working"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved Outputs: a Show earlier files button looks for older files in long cloud and Remote Control sessions, and published artifacts appear above files"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved cloud and Remote Control sessions showing \"Some messages may be missing\": the page now usually keeps trying to load them without a click"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved editing a scheduled task's GitHub trigger: its repository menu now lists the task's own repositories first, replacing a second menu that could appear below it"
        }
      ]
    }
  ]
};
