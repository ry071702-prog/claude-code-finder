/* =====================================================================
 *  data-changelog.js — 自動生成物（scripts/fetch_updates.py が生成）
 *  公式 anthropics/claude-code の CHANGELOG.md を非LLMでパースしたもの。
 *  手書きの編集ハイライトは data-updates.js 側にある。手で編集しない。
 * ===================================================================== */
window.CCF_CHANGELOG = {
  "source": "https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md",
  "versions": [
    {
      "version": "2.1.333",
      "items": [
        {
          "kind": "追加",
          "text": "Added REVIEW.md support to /code-review: local reviews now follow the root REVIEW.md on your repository's default branch"
        },
        {
          "kind": "追加",
          "text": "Added the ability for Claude to stop one running agent of a workflow while the others continue"
        },
        {
          "kind": "追加",
          "text": "Gateway: Added error.details.error_code: spend_limit_reached to the 429 for a user's reached spend limit"
        },
        {
          "kind": "追加",
          "text": "Added CLAUDE_CODE_DISABLE_POWERSHELL_PARSER_OVERLAP=1 to stop a slow PowerShell parser before its retry starts, so the two don't run together"
        },
        {
          "kind": "追加",
          "text": "Added a notice when a held message from another session expires unanswered"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added a one-time notice to a subagent resumed by a new Claude Code process, on any runner, that earlier unpushed file changes may be gone"
        },
        {
          "kind": "追加",
          "text": "Added a Runs list to claude plugin validate for the commands and servers that a plugin's or marketplace's own files name"
        },
        {
          "kind": "追加",
          "text": "Added a Built-in tab to /plugin that lists built-in plugins by group with plain names, and shows the ones your organization's settings lock on or off"
        },
        {
          "kind": "追加",
          "text": "Added the ability for any mod to send its own records to your OpenTelemetry collector, as claude_code.plugin_event"
        },
        {
          "kind": "追加",
          "text": "Added the names a mod registers to claude plugin validate --json, with a mark on calls that may register other names"
        },
        {
          "kind": "追加",
          "text": "Added consent to $.prompt.submit and next.origin.isByPerson for mods: a prompt sent in answer to your press, typed command or answer counts as a turn you started"
        },
        {
          "kind": "追加",
          "text": "Added wait: false to $.prompt.submit for mods: the prompt enters the running turn at its next step instead of waiting for the turn to end"
        },
        {
          "kind": "追加",
          "text": "Added CommandRow so mods can draw a command's slash menu label"
        },
        {
          "kind": "追加",
          "text": "Added session.end for mods when Claude Code restarts itself (as on /tui) and, with the new reason unload, when the mod's plugin is turned off or uninstalled"
        },
        {
          "kind": "追加",
          "text": "Added lasts: \"transcript\" to $.state.set, so a mod's value comes back on resume and fork, follows a rewind and survives compaction"
        },
        {
          "kind": "追加",
          "text": "Added drawing for the rows a mod names: the terminal raises ui.render at the row's name and shows one dim line of its text where no mod draws it"
        },
        {
          "kind": "追加",
          "text": "Added name and data to the rows a mod appends with $.session.append, read back with $.session.messages({ name }); a named row may have no content"
        },
        {
          "kind": "追加",
          "text": "Added $.ui.render so a mod can draw a component that other mods wrap, restyle or replace"
        },
        {
          "kind": "追加",
          "text": "Added terminal and sandbox options to $.process for mods"
        },
        {
          "kind": "追加",
          "text": "Added $.http.stream for mods to read a response body as it arrives, { base64 } request bodies on $.http.fetch, and timeoutMs (up to ten minutes) and redirect: \"manual\" on $.http.fetch"
        },
        {
          "kind": "追加",
          "text": "Added dispose() to what a mod's $.command.register, $.tool.register and $.agent.register calls return"
        },
        {
          "kind": "追加",
          "text": "Added reading another saved session of the project with $.session.messages({ id }), for mods in terminal sessions"
        },
        {
          "kind": "追加",
          "text": "Added $.session.messages({ id }) for mods to read the running session's rows since its last compaction, each with a handle"
        },
        {
          "kind": "追加",
          "text": "Added an Ask render site so a mod can explain a tool's permission prompt by drawing above it, and tool_use_id in the AskUserQuestion render props"
        },
        {
          "kind": "追加",
          "text": "Added $.session.load for mods to resume, clear, branch or rewind the conversation between turns"
        },
        {
          "kind": "追加",
          "text": "Added a session.load event for /resume, /clear, /branch and /rewind that a mod can veto; hooks on * or session.* now hear it"
        },
        {
          "kind": "追加",
          "text": "Added a session.state event for mods (busy, waiting, idle), with state on $.session.info(); existing * and session.* hooks start hearing it"
        },
        {
          "kind": "追加",
          "text": "Added punctuation characters such as \"/\" or \"?\" as a mod Button's hotkey"
        },
        {
          "kind": "追加",
          "text": "Added the ui.key mod event: in the terminal, a hook that names it can pass on or take a key pressed at the prompt, in a pane or above the prompt, or swap it for an editing or moving action"
        },
        {
          "kind": "追加",
          "text": "Added compare-and-set for files in mods: $.fs.stat returns a version, and $.fs.write and $.fs.remove accept ifVersion"
        },
        {
          "kind": "追加",
          "text": "Added $.fs.remove, $.fs.rename, $.fs.copy and byte writes on $.fs.write for mods"
        },
        {
          "kind": "追加",
          "text": "Added compare-and-set to a mod's $.store: read a key with its version, then set or delete with ifVersion to act only while the key stands at that version"
        },
        {
          "kind": "追加",
          "text": "Added traits for tools a mod registers with $.tool.register: read-only, concurrency-safe, destructive, runs code, a search hint, a when-to-use line and a display title"
        },
        {
          "kind": "追加",
          "text": "Added content and isEnd to a mod's tool.run answer, to give Claude text and image blocks for a tool call and to end the turn after it"
        },
        {
          "kind": "追加",
          "text": "Added a Placeholder render site so a mod can set the empty prompt's dim example line, and an \"Example prompts\" switch in /plugin to turn the \"Try …\" examples off"
        },
        {
          "kind": "追加",
          "text": "Added promptCache to a mod's $.session.usage() and session.measure: whether the prompt cache is warm, when it expires and why it last missed"
        },
        {
          "kind": "追加",
          "text": "Added $.model.stream for mods: a model completion read piece by piece as it is written"
        },
        {
          "kind": "追加",
          "text": "Added schema and thinking to a mod's $.model.complete call, for JSON replies and extended thinking; results now name the model that answered"
        },
        {
          "kind": "追加",
          "text": "Added $.session.waitUntil for mods, so claude -p and SDK runs wait up to 30 seconds at exit for work a mod registers"
        },
        {
          "kind": "追加",
          "text": "Added pluginId, and isOfficial where it applies, to next.origin on a mod's own $ calls; mod tests that compare that origin exactly need the new fields"
        },
        {
          "kind": "追加",
          "text": "Added read-only $.state values for mods under plugin: \"engine\": the permission mode and rules, MCP servers and terminal focus"
        },
        {
          "kind": "追加",
          "text": "Added a read-only $.state value for mods under plugin: \"engine\": the loaded plugins"
        },
        {
          "kind": "追加",
          "text": "Added place, key and priority options to $.ui.toast, so a mod can keep, replace and remove one line on the notification bar"
        },
        {
          "kind": "追加",
          "text": "Added wait to $.ui.open for mods: the call resolves when the pane closes, with the value passed to $.ui.close"
        },
        {
          "kind": "追加",
          "text": "Added streaming methods to the nouns mods provide: write one as async function*; a second parameter with no default is handed { signal }"
        },
        {
          "kind": "追加",
          "text": "Added agentId and tool_use_id to next.origin on a mod noun's events, so a hook can tell which subagent or tool call asked"
        },
        {
          "kind": "追加",
          "text": "Added a Used by row to /plugin, listing the mods that call a noun a mod provides"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p on macOS and Linux losing the end of a successful run's piped output when the reader lagged; it now waits up to 30 seconds and warns if any is unread"
        },
        {
          "kind": "修正",
          "text": "Fixed the first prompt, subagents and -p waiting up to 10 minutes when git status is very slow or stalls; Claude now continues after 30 seconds"
        },
        {
          "kind": "修正",
          "text": "Fixed reading a larger file, large MCP results, @ mentions and /context hanging for 10 minutes or more when the token count request got no answer"
        },
        {
          "kind": "修正",
          "text": "Fixed tool calls to HTTP MCP servers that offer no GET stream hanging for up to 5 minutes after the server or a proxy closed the response stream without an answer"
        },
        {
          "kind": "修正",
          "text": "Fixed memory growing by gigabytes and CPU staying at 100% on Linux while a build or other command creates and removes many files in the repository"
        },
        {
          "kind": "修正",
          "text": "Fixed background sessions failing with a model error after /background or a wake, when --model default or a blocked --model sonnet had resolved to a model the account lacks"
        },
        {
          "kind": "修正",
          "text": "Fixed a turn hanging on a plugin's language server that exits or stays silent while starting: an exit now fails the call at once, and a silent server's call gives up after 60 seconds by default"
        },
        {
          "kind": "修正",
          "text": "Fixed ! commands in cloud and headless sessions hanging for ten minutes when the command reads standard input"
        },
        {
          "kind": "修正",
          "text": "Fixed an asyncRewake hook that keeps exiting quickly with code 2 waking Claude in an endless loop; wakes now stop after 8 in a row (CLAUDE_CODE_STOP_HOOK_BLOCK_CAP changes it)"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Code exiting with no message in fullscreen mode, and background sessions showing no reason, when sandbox.failIfUnavailable is set and the sandbox can't start"
        },
        {
          "kind": "修正",
          "text": "Fixed a stopped reply sometimes running again when a remote session restarted with a background notice queued after the Stop, and Claude not seeing a message you stopped during a restart"
        },
        {
          "kind": "修正",
          "text": "Fixed pull requests opened with gh api being left out of the pull request count and session link when the command was multi-line, quoted its path, or used --input"
        },
        {
          "kind": "修正",
          "text": "Fixed subagents reporting the main conversation's effort level to hooks and shell commands after a model fallback"
        },
        {
          "kind": "修正",
          "text": "Fixed a subagent's own MCP server getting the tool descriptions of another MCP server with the same name"
        },
        {
          "kind": "追加",
          "text": "Fixed a renewed or newly added mTLS client certificate not reaching model requests when a server answers with an HTTP 400 certificate page; certificate errors now say what to check"
        },
        {
          "kind": "修正",
          "text": "Fixed /model and SDK model switches failing at the first \"overloaded\" answer from the API: the model check now retries for up to 2.5 seconds"
        },
        {
          "kind": "修正",
          "text": "Fixed CLAUDE_CODE_RESUME_INTERRUPTED_TURN sending Claude a request that nobody asked for in a session with no stored prompt or reply"
        },
        {
          "kind": "修正",
          "text": "Fixed an awsAuthRefresh or gcpAuthRefresh login that was stopped at its time limit, on cancel or at exit sometimes being treated as a completed sign-in"
        },
        {
          "kind": "修正",
          "text": "Fixed /rewind deleting a file that was missing when an edit of it failed and was later put back"
        },
        {
          "kind": "修正",
          "text": "Fixed a Code tab session going back to a worktree it had been moved out of after a restart"
        },
        {
          "kind": "修正",
          "text": "Fixed SessionEnd hooks of plugins loaded from a zip file failing at exit with \"Plugin directory does not exist\""
        },
        {
          "kind": "修正",
          "text": "Fixed a queued message being sent without the interrupted tool's result when pressing Esc while a tool was running"
        },
        {
          "kind": "修正",
          "text": "Fixed plugin marketplace adds and updates failing, removing the marketplace or leaving it incomplete when two sessions download it at once"
        },
        {
          "kind": "修正",
          "text": "Fixed the prompt staying on \"Pasting…\" and ignoring Enter on WSL and Windows when the clipboard never answered"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed an idle session using a full CPU core after a folder it watched was deleted"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed tool calls being refused at the root of some network and virtual drives"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Desktop's read-only side chats (for example in WSL sessions) ignoring the language setting"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed high CPU use when the event stream kept rejecting fresh credentials, and a Stop from another device applying a second time after a running session reconnected"
        },
        {
          "kind": "修正",
          "text": "Fixed lines going missing from terminal scrollback outside fullscreen mode in long sessions, and above a tall permission prompt on Windows or with reduced motion"
        },
        {
          "kind": "修正",
          "text": "Fixed subagents in Claude Desktop's Code tab being offered task list and wrap-up tools that the app refuses"
        },
        {
          "kind": "修正",
          "text": "Fixed @-mentions in the desktop app's Code tab attaching the wrong file, or none, after Claude changed folder in a command"
        },
        {
          "kind": "修正",
          "text": "Fixed the plan going missing after Rewind in plan mode in the desktop app's Code tab"
        },
        {
          "kind": "修正",
          "text": "Fixed FileChanged hooks firing for only one file when several watched files in the same folder did not exist at startup"
        },
        {
          "kind": "修正",
          "text": "Fixed slow typing in the agents view when listed sessions were started with very long prompts"
        },
        {
          "kind": "修正",
          "text": "Fixed high CPU use from file watching: an idle session when files could not be looked at, and FileChanged hooks on a folder created after startup or a missing path in a busy folder"
        },
        {
          "kind": "修正",
          "text": "Fixed voice dictation in the agents view redrawing the input line continuously in screen reader mode"
        },
        {
          "kind": "修正",
          "text": "Fixed high CPU use when a --plugin-dir mod's folder held many build files that aren't code or JSON"
        },
        {
          "kind": "修正",
          "text": "Fixed memory growing without bound while a hook in claude -p, an MCP server or a language server keeps printing large output or notifications without pause"
        },
        {
          "kind": "修正",
          "text": "Fixed agent team inboxes that can't be read or written: messages being lost during a write, and a teammate repeating turns without end"
        },
        {
          "kind": "修正",
          "text": "Fixed claude mcp add-from-claude-desktop on WSL finding no servers, or outdated ones, with the packaged Claude Desktop for Windows"
        },
        {
          "kind": "修正",
          "text": "Fixed a workflow script that logs in a tight loop using gigabytes of memory"
        },
        {
          "kind": "修正",
          "text": "Fixed memory growing by gigabytes in long sessions with OpenTelemetry content logging on, most of all while the collector is slow or down"
        },
        {
          "kind": "修正",
          "text": "Fixed memory growth and a freeze at the next turn when a language server republishes diagnostics while the session is idle or running a long command"
        },
        {
          "kind": "修正",
          "text": "Fixed a freeze and high memory use when opening the transcript with Ctrl+O after edits to a file with thousands of IDE diagnostics"
        },
        {
          "kind": "修正",
          "text": "Fixed dictation sometimes not starting, sending the prompt or losing your words when the CLI paused briefly or Space was pressed during transcription"
        },
        {
          "kind": "修正",
          "text": "Fixed tap-mode and auto-submit dictation in ! mode running your words as a shell command as soon as they were transcribed"
        },
        {
          "kind": "修正",
          "text": "Fixed the model retirement warning being cut off in narrow terminals, and the top of the fullscreen view staying blank after repeated Ctrl+O on tall terminals"
        },
        {
          "kind": "修正",
          "text": "Fixed claude remote-control crashing and leaving the computer shown as online when its terminal or output pipe went away while it ran in the background"
        },
        {
          "kind": "修正",
          "text": "Fixed cloud sessions losing their last status and one-line summary after /compact"
        },
        {
          "kind": "修正",
          "text": "Fixed rules, skills, commands, agents and output styles with Windows line endings ignoring their header (paths, name) when it held an unquoted colon or glob (anthropics/claude-code#80890)"
        },
        {
          "kind": "修正",
          "text": "Fixed Edit silently dropping the last byte of a UTF-16LE file with an odd byte count: Edit and NotebookEdit now refuse such a file (anthropics/claude-code#105747)"
        },
        {
          "kind": "修正",
          "text": "Fixed the spinner staying on \"Running SessionStart hooks…\" until the turn ended after a mod's session.compact hook replaced an auto-compaction (anthropics/claude-code#106462)"
        },
        {
          "kind": "修正",
          "text": "Fixed a teammate's view going blank while it ran a long command or MCP call"
        },
        {
          "kind": "修正",
          "text": "Fixed deleted tasks coming back when many linked tasks were deleted at once"
        },
        {
          "kind": "修正",
          "text": "Fixed a remote MCP tool running twice when you move a session to the background while a background subagent waits for its task, on servers without custom headers"
        },
        {
          "kind": "修正",
          "text": "Fixed the desktop app and other SDK hosts not being told when some \"Always allow\" rules could not be saved to their settings file"
        },
        {
          "kind": "修正",
          "text": "Fixed macOS asking to find devices on local networks when a Claude Desktop session on Google Cloud's Agent Platform has no credentials; a server named in GCE_METADATA_HOST is still used"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude reporting that a read-only MCP tool returned nothing when its call was skipped after a late permission answer in cloud sessions"
        },
        {
          "kind": "修正",
          "text": "Fixed high memory use when several very large images were read at the same time"
        },
        {
          "kind": "修正",
          "text": "Fixed most prompts typed while Claude was working being lost from history when Claude Code exited before sending them"
        },
        {
          "kind": "修正",
          "text": "Fixed messaging a running workflow agent starting a second copy of it outside the workflow"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed /desktop and claude --desktop sometimes starting Claude Desktop without showing its window"
        },
        {
          "kind": "修正",
          "text": "Fixed SendMessage misleading Claude about agent teams: a busy teammate or lead reads a message when its turn ends, and a lead with no teammate needs it sent to main"
        },
        {
          "kind": "修正",
          "text": "Fixed some cloud sessions being listed as offline Remote Control sessions when messaging between sessions"
        },
        {
          "kind": "修正",
          "text": "Fixed some messages sent to a cloud or Remote Control session failing during a short service pause: Claude Code now waits up to a minute and tries again"
        },
        {
          "kind": "修正",
          "text": "Fixed streamed responses ending in a decompression error behind some proxies"
        },
        {
          "kind": "修正",
          "text": "Fixed a crash on Windows on machines running some security software"
        },
        {
          "kind": "修正",
          "text": "Fixed requests on Google Cloud's Agent Platform hanging when a Google Cloud credential's executable is missing or is killed"
        },
        {
          "kind": "追加",
          "text": "Fixed Claude asking more questions, like which design system to use, after you answered questions for a new artifact"
        },
        {
          "kind": "修正",
          "text": "Fixed cloud sessions warning that a plugin marketplace couldn't be fetched when no plugin you have enabled from it is missing"
        },
        {
          "kind": "修正",
          "text": "Fixed a freeze when Grep matched many files while Read deny rules were set"
        },
        {
          "kind": "修正",
          "text": "Fixed a freeze when a gateway's 400 error about an image or PDF quoted the whole request back"
        },
        {
          "kind": "修正",
          "text": "Fixed the desktop app's Code tab looking idle after /goal in local, SSH and WSL sessions"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Desktop's Code tab showing no notice until a reload when a background command or agent finished while Claude was idle"
        },
        {
          "kind": "修正",
          "text": "Fixed git summaries naming a flag value or punctuation as the merged branch, and reporting a pull request as merged or closed when it already was"
        },
        {
          "kind": "修正",
          "text": "Fixed background requests such as prompt suggestions, /btw and /recap sometimes consulting the advisor on Opus 4.8, Sonnet 5.5 and later models"
        },
        {
          "kind": "修正",
          "text": "Fixed cloud Cowork sessions reporting a saved file when Write, Edit or NotebookEdit named a connected folder by its mount path"
        },
        {
          "kind": "修正",
          "text": "Fixed Bash edit diffs on Linux missing changes in a folder that a command removed and re-created"
        },
        {
          "kind": "修正",
          "text": "Fixed /autofix-pr messages that said to stop a cloud session: they now say to archive it, and Esc while one starts says it may have started anyway"
        },
        {
          "kind": "修正",
          "text": "Fixed the terminal freezing on Linux when a command removed, moved or created many folders in a large git repository"
        },
        {
          "kind": "修正",
          "text": "Fixed a doubled pause after sandboxed commands on Linux in large git repositories"
        },
        {
          "kind": "追加",
          "text": "Fixed /reload-plugins, plugin marketplace add and most background updates installing only one of a plugin's optional dependencies in the first session on a new machine"
        },
        {
          "kind": "追加",
          "text": "Fixed a plugin skill name running a different skill from one session to the next when two skill folders get the same name, and added a /plugin warning that names the folders"
        },
        {
          "kind": "修正",
          "text": "Fixed tool descriptions sent to the model (like Bash's auto mode wording) staying stale after a mode or settings change; they now refresh when the main conversation compacts and on /clear"
        },
        {
          "kind": "修正",
          "text": "Fixed high memory use in Code Mode when its code made many calls with large MCP results or command output, while it ran and after it ended"
        },
        {
          "kind": "修正",
          "text": "Fixed internal text showing in apps after a restart with several background commands, after a failed turn, and when a skill starts over Remote Control"
        },
        {
          "kind": "修正",
          "text": "Fixed Bedrock sessions signed in with aws login running awsAuthRefresh again or reporting an expired session after a token refresh"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed git fetch and git push in a long-running process failing after a session token refresh; a wrapper must expose the token file's folder, not a copy or single-file mount"
        },
        {
          "kind": "修正",
          "text": "Fixed a bare @ hiding file suggestions after /code-review or another named subagent had run; type a first letter to complete a subagent's name"
        },
        {
          "kind": "修正",
          "text": "Fixed ctrl+r history search missing text with decomposed accents, kana or Hangul, such as macOS file names"
        },
        {
          "kind": "修正",
          "text": "Fixed a crash in fullscreen mode when many long tool results collapsed at once, such as after turning verbose output off"
        },
        {
          "kind": "修正",
          "text": "Fixed ctrl+x tab switching to a hidden panel instead of focusing the one on screen when several panels are open"
        },
        {
          "kind": "修正",
          "text": "Fixed claude remote-control showing nothing in its terminal when a session holds, releases or drops a message from another session or a script"
        },
        {
          "kind": "修正",
          "text": "Fixed an SDK host's settings save overwriting a fresh edit of the same settings file when the host's own ConfigChange hook allowed that edit"
        },
        {
          "kind": "修正",
          "text": "Fixed high CPU use in idle sessions when a settings file links into a very large, busy folder, such as /nix/store under Nix or home-manager"
        },
        {
          "kind": "修正",
          "text": "Fixed a shell stuck in your start-up files staying behind on macOS and Linux after Claude Code exited, often on a full CPU core"
        },
        {
          "kind": "修正",
          "text": "Fixed idle background sessions woken by a finished task never being retired, which left their processes running for days"
        },
        {
          "kind": "修正",
          "text": "Fixed claude remote-control writing its whole status block every second to a log file or the systemd journal when nothing had changed"
        },
        {
          "kind": "修正",
          "text": "Fixed a crash or freeze when a mod drew a Code block in a row beside long text or another Code block"
        },
        {
          "kind": "修正",
          "text": "Fixed flashes when a mod draws and answers in time (100 ms; 16 ms for prompt text): blank rows, spinner or turn summary, a finished tool row shown as running, and prompt text shown without its colors"
        },
        {
          "kind": "修正",
          "text": "Fixed a $BROWSER that stays in the foreground being closed after ten minutes or when Claude Code exits"
        },
        {
          "kind": "修正",
          "text": "Fixed a mod's CodeBlock drawing being lost to scrollback, or a sent prompt staying hidden, when a reply has more blocks after the code fence"
        },
        {
          "kind": "修正",
          "text": "Fixed cwd on a mod's $.agent.spawn being ignored: the subagent now runs in that folder, or the spawn is refused with a reason"
        },
        {
          "kind": "改善",
          "text": "Improved how long Bash commands wait for the Bash edit diff in very large git repositories; after 8 failed tries with no quick success it stops trying there for the session"
        },
        {
          "kind": "改善",
          "text": "Improved the error when macOS refuses to start Claude Code's sandbox with sandbox_apply: Operation not permitted: it now names the likely cause, another sandbox"
        },
        {
          "kind": "改善",
          "text": "Improved memory use in terminal sessions, in sessions that load a mod, and in /usage on machines with many recent sessions"
        },
        {
          "kind": "改善",
          "text": "Improved showing very long diffs in screen reader mode and with syntax highlighting off, which could freeze for seconds and use a lot of memory"
        },
        {
          "kind": "改善",
          "text": "Windows: Improved the wait before a PowerShell command runs on slow machines, and how fast most command hooks start under Git Bash"
        },
        {
          "kind": "改善",
          "text": "Improved input responsiveness during tool calls in long sessions with many hooks configured"
        },
        {
          "kind": "改善",
          "text": "Windows: Improved the speed of image paste"
        },
        {
          "kind": "改善",
          "text": "Improved background session start-up failures: daemon.log now shows the start of the error on macOS and Linux, and a macOS folder refusal points to Privacy & Security"
        },
        {
          "kind": "改善",
          "text": "Improved how fast keys, Esc and Ctrl+C respond on slow disks while a Bash command that writes many files is checked for permission, in auto mode too"
        },
        {
          "kind": "改善",
          "text": "Improved the speed of computing file diffs, most of all for large rewrites"
        },
        {
          "kind": "変更",
          "text": "Improved recovery when the API refuses images for their size and lists them: only those images are removed, and they stay removed on later turns"
        },
        {
          "kind": "改善",
          "text": "Windows: Improved adding and updating git plugin marketplaces: they now retry when another program is using the freshly downloaded files"
        },
        {
          "kind": "改善",
          "text": "Improved Artifact tool asset uploads to accept files of up to 32 MiB, up from 20 MiB"
        },
        {
          "kind": "修正",
          "text": "Improved the Amazon Bedrock \"model identifier is invalid\" error: when Claude Code can't confirm a region prefix such as eu., it now says so and how to fix it"
        },
        {
          "kind": "改善",
          "text": "Improved claude plugin validate to list the names a mod spells at its $.command.register, $.tool.register and $.agent.register calls"
        },
        {
          "kind": "改善",
          "text": "Improved /diff to say when its ask button doesn't attach a file"
        },
        {
          "kind": "改善",
          "text": "Improved speed with mods loaded: a hook whose matcher doesn't match no longer slows down the calls, rows and requests it doesn't apply to"
        },
        {
          "kind": "改善",
          "text": "Improved typing speed with mods loaded: a prompt.edit or prompt.autocomplete hook whose matcher doesn't match no longer slows down the keys it doesn't apply to"
        },
        {
          "kind": "改善",
          "text": "Improved how quickly mods load at start-up and in claude plugin validate"
        },
        {
          "kind": "改善",
          "text": "Improved type-check speed for mods with many tool.call matchers, in claude plugin validate and in editors"
        },
        {
          "kind": "改善",
          "text": "Improved claude plugin validate: it now lists mods whose ui.key hook may take Enter in the prompt box"
        },
        {
          "kind": "改善",
          "text": "Improved $.session.authorize() in mods: a handle for a saved claude.ai sign-in now keeps working after the sign-in refreshes"
        },
        {
          "kind": "改善",
          "text": "Improved ui.offer: a mod can now also decline the \"Your issue has been closed\" notice"
        },
        {
          "kind": "変更",
          "text": "Changed SDK sessions to end background commands, monitors and wakeups once the host is gone and no subagent runs; CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS=0 opts out; stream-json adds keep_alive lines"
        },
        {
          "kind": "変更",
          "text": "Changed --allowedTools and --tools to stop the launch on some lists given as several values; put the list in one value, such as --allowedTools \"Read,Edit,Write\""
        },
        {
          "kind": "変更",
          "text": "Changed compaction so that uploaded files, downloads and saved tool results are no longer re-attached afterwards; Claude can read them again when it needs them"
        },
        {
          "kind": "変更",
          "text": "Changed Code Mode to be available in sessions that have OpenTelemetry tracing on; each tool call that its code makes now gets its own spans"
        },
        {
          "kind": "変更",
          "text": "Changed /team-onboarding on Team and Enterprise plans to offer team sharing only in a session on your claude.ai login"
        },
        {
          "kind": "変更",
          "text": "Changed the You should know plugin: a topic from an earlier session can come up again in different words, though exact repeats are still dropped"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed a SessionEnd hook that passes its time limit on some Linux hosts to also end background programs it started; finish in time, or use the post-session hook"
        },
        {
          "kind": "変更",
          "text": "macOS: Changed Claude's find and grep, and Grep and Glob in the desktop app's Code tab, to skip ~/Library/Containers and ~/Library/Group Containers when searching from above them"
        },
        {
          "kind": "変更",
          "text": "Changed claude mcp add-from-claude-desktop on WSL to skip and name servers with values that look like Windows paths or use unset variables, and to say which config file it imports from"
        },
        {
          "kind": "変更",
          "text": "Changed the terminal progress bar, now following the tab's busy status, /radio, spinner tips and the tab title's busy mark into built-in plugins you can turn off in /plugin"
        },
        {
          "kind": "変更",
          "text": "Changed /stickers, /radio, shipped spinner tips and words, example prompts and the tab title's mark to need their built-in plugins running; spinnerTipsOverride tips and spinnerVerbs still show"
        },
        {
          "kind": "変更",
          "text": "Changed the message for a command whose built-in plugin is off or not running to name the plugin as /plugin lists it"
        },
        {
          "kind": "変更",
          "text": "Changed what /compact prints to reach session.append by door compaction; this breaks mods that match /compact's output on door command"
        },
        {
          "kind": "追加",
          "text": "Changed prompt.attachment hooks so a resume reuses a hook's rewrite or leave-out of an attachment without asking again, unless a new mod hooks it or $.ui.invalidate('prompt.attachment') is called"
        },
        {
          "kind": "変更",
          "text": "Changed the spinner and turn-end words into a built-in mod you can turn off in /plugin"
        },
        {
          "kind": "変更",
          "text": "Changed the built-in verbs mod to also run in -p, the SDK, Desktop and IDE extensions; turning it off now applies to conversations exported from VS Code"
        },
        {
          "kind": "変更",
          "text": "Changed command answers to name only the plugin that wrote them"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added the claudeCode.newLook setting to try a new look for the panel; it applies after a reload"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a note in the conversation when a fallback model answers"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a note to the diff tab and the permission prompt when Claude writes over a file that the editor can't show"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a notice when an MCP server asks for input that the panel cannot show, which was declined silently"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added Deny, Deliver and Always deliver buttons for held messages from other sessions"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a Sign in link to the error shown when the Claude apps gateway no longer accepts your session"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed \"Resolve in Terminal\": for screen reader users it opens Claude Code in screen reader mode with the keyboard in the terminal, and open notifications no longer cover its choices"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed \"Sign in again\" opening the sign-in screen while the logout was still running, which could remove a new sign-in"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed an agent's transcript showing nothing when its file is gone, and losing tool calls and results when the agent made several calls in one reply"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the panel staying unstyled after the editor was closed while the panel was first loading"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a click beside a dialog dropping typed text, Escape in a diff dialog's Find box or menu closing it all, and paste, or undo before typing, changing the message draft behind most dialogs"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed \"rule not found\" when removing a hand-written permission rule such as Bash(*)"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the MCP servers dialog missing claude.ai connectors when opened right as Claude starts, and taking the keyboard from the editor after a slow load"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed command rows giving no sign when you, a hook or a plugin changed the call before it ran"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Account & Usage showing \"Anthropic Console\" for an auth token"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the plan card asking \"Accept this plan?\" when Claude wrote no plan"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed bookmarks being lost when you rewind or fork a session"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed @terminal mentions of a background terminal sending no output in remote windows"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the browser banner saying \"Browser connected\" after turning on Claude in Chrome with no browser open"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the conversation moving or stopping short of its end, behind the message box or a permission prompt, after zooming, opening a menu, answering No or opening folded tool calls"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a feedback report being lost when sending fails, and the sandbox pattern being cleared when saving fails"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the sign-in screen's start error blinking, showing twice and staying after the sign-in, and made its errors announced to screen readers"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed /focus answering that it isn't available, and the slash command list showing an internal command and ranking /usage-credits before /usage"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the diff tab of a pending edit staying as an error page after reloading the window"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed tool calls with a wrong-typed input showing \"Something went wrong\" in place of a failed row, and crashing the panel from an agent's card"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed plugin panes and pop-ups: status lines changing places at each update, a new pane opening behind one whose pressed control went away, and tall pop-ups opening past their title"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the message box: the microphone button ignoring Enter and Space, a command's argument hint going away after Tab, and empty files being left out without a notice"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the Orca screen reader on Linux staying silent for replies and errors longer than 1,000 characters"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed the agent map: cards showing an earlier run's report as a stop reason, raw JSON or a raw tag, and rows reordering while open; added Claude Code's notes on a sub-agent's report"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a cloud session opened in VS Code repeating earlier API errors to Claude as its own replies"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the message box not taking keyboard focus after switching back to a Claude tab in a remote window"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed one cause of being signed out after opening a window on a slow connection: the login renewal now gets up to 25 seconds to finish"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a background agent's message in auto mode opening with text meant for Claude instead of its report"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Yes on an edit's permission prompt dropping changes made in the diff tab when the editor took between 10 and 30 seconds to respond"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a /loop with no interval ending silently when its session stopped or restarted with the window open: the chat now says so, and how to start it again"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed copying an svn or diff -u patch from a code block with no language dropping its last newline, which made git apply refuse it"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the banner that suggests switching to the terminal showing while the Use Terminal setting is already on"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed key bindings for Accept and Reject Proposed Changes doing nothing when they have an empty args field"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed chat rows showing wrong words: Grep and Glob counts, \"Thinking...\" after a stop, \"No response requested.\" on reopening, whole paths on Windows, and color codes in slash command output"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the panel showing \"Something went wrong\" when model in settings.json is not a string"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the MCP servers dialog staying on \"Connecting…\" until reopened when a server connected or failed within about a minute"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed /plugin running the /plugin-authoring skill instead of opening Manage plugins"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the Modes menu and the auto mode card being cut off in a narrow or short panel, and long questions from Claude opening scrolled past their first lines"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed chat links opening a similarly named file when the exact name exists, and multi-line edit links opening at the top of files with CRLF line endings"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the chat panel freezing for about 5 seconds on each large edit, in most chats; a very large diff can now show whole lines as changed"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the first message running on the first model when two were picked in a row while Claude was still starting"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed replies that finish while the VS Code window is in the background getting no unread mark"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the session list missing sessions started in Claude Desktop or a terminal until the window was reloaded"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Claude tabs that share a chat title not reopening after Restart Extensions; this works from the next update on"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the Learn Claude Code checklist missing after signing in from the panel, its pop-up being cut off in a narrow side bar, and some of its steps only ticking after a window reload"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed Option+Enter (Alt+Enter) sending your message instead of adding a new line"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed teleported sessions: a cancelled teleport offering no branch, the branch notice returning after a checkout or a manual switch, lost titles, and file links not opening the local file"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a message with @browser being lost when Claude in Chrome could not connect or its install notice was left unanswered"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the restart notice disappearing after closing Manage plugins when plugin options were saved"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed Claude Code restarting and re-running SessionStart hooks in a new chat with GitHub Copilot Chat on and OpenTelemetry export off, or when an extension sets a variable to the same value"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed some newly opened panels ignoring early clicks on permission prompts and updating only once a second"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed /model closing the model picker without a word while Claude is working"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a repeat click replacing or removing something: a second plugin uninstalled, an MCP server disabled, a code rewind or removal confirmed, or a style file replaced"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the model button showing the old model again after switching models during a reply"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the last letter or paste at four or more cursors being lost when saving a proposed diff right away"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Select All and Copy in the chat copying nothing"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed typing being lost, or stopping the running turn, after a click on the Send or Stop button"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a voice dictation error staying above the message box after typing or sending, and not being announced to screen readers"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed shell output and tool errors spelling out the invisible characters that Persian, Urdu, Hindi, Bengali, Sinhala, Khmer, Lao and other languages need to shape or separate words"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a prompt disappearing from the chat when it was sent while the chat was still loading"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed part of a reply missing from the chat after moving the panel, moving its tab to a new window, or running Reload Webviews while Claude was still replying"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved typing speed in the Slash commands filter when many skills and commands are installed"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved the speed of opening and searching Manage plugins when many plugins are available"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved performance of long conversations while a plugin redraws"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved the speed of copying a long conversation that contains math"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved screen reader support across the panel: permission cards, session lists, attachments, plugins, the agent map, dialogs and menus now have names, headings and announcements"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved opening sessions from the Cloud tab: Remote Control sessions are labelled, a refused open says why, and a failed open links to claude.ai"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved the time to open the first chat where a slow shell profile held up a recent chat: the profile now runs at window start, even if you don't open Claude"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved speed and memory use: a session reopened in a git repository answers sooner, typing and selecting stay smooth with several chats open, and closed diffs are freed"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved memory use when restoring very long sessions with many compactions, which could run the extension host out of memory"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed the Cloud session list to keep hiding a newly teleported session for as long as its local copy exists"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed vscode://anthropic.claude-code/open links to refuse prompts over 5,000 characters"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed the output log to show Claude Code's debug lines after start-up only at log level Debug"
        }
      ]
    },
    {
      "version": "2.1.332",
      "items": [
        {
          "kind": "追加",
          "text": "Added skills from MCP servers (beta). They show as server:skill in the / menu; other skills keep their names"
        },
        {
          "kind": "追加",
          "text": "Added a PreSkillShellCommand hook event that can refuse a skill or command's inline shell commands as it loads; on 2.1.331 and older, a settings file naming it opens a dialog at start"
        },
        {
          "kind": "追加",
          "text": "Added \"Always deliver\" to the prompt for held messages from other sessions"
        },
        {
          "kind": "追加",
          "text": "Added a footer line that stays while a flagged message has your session on a different model, until you pick one with /model"
        },
        {
          "kind": "追加",
          "text": "Added an OpenTelemetry assistant_response event for text Claude sends through SendUserMessage or Cowork's message tool, when response logging is on"
        },
        {
          "kind": "追加",
          "text": "Added a warning in VS Code and Desktop's Code tab when part of a session couldn't be saved, saying how to save it with /compact"
        },
        {
          "kind": "追加",
          "text": "Added a notice in VS Code and Desktop's Code tab when a resumed session's earlier messages weren't loaded, as the terminal already shows"
        },
        {
          "kind": "追加",
          "text": "Added your Cyber Verification Program access tier to the startup header, beside the model name when your tier applies to that model and you're signed in with a claude.ai account"
        },
        {
          "kind": "修正",
          "text": "Fixed claude auth login reporting Login successful. when a claude.ai login could not be saved: it now exits 1 and says what to check, such as a leftover lock file or a full disk"
        },
        {
          "kind": "修正",
          "text": "Fixed Read, @-mentions and compaction hanging on a named pipe that nothing writes to, such as a .env mounted by a locked secrets manager; the read now fails after 20 seconds"
        },
        {
          "kind": "修正",
          "text": "Fixed turns ending in \"Prompt is too long\" after repeated auto-compaction failures when one more compaction at the context limit could have kept them going"
        },
        {
          "kind": "修正",
          "text": "Fixed compaction failing when a summary kept running past the output limit: after three cut-off replies, the last try now asks for a shorter summary"
        },
        {
          "kind": "修正",
          "text": "Fixed a freeze when a permission rule or hook condition with several wildcards was checked against a long command"
        },
        {
          "kind": "修正",
          "text": "Fixed freezes and runaway memory use in most cases while a hook prints output without end"
        },
        {
          "kind": "修正",
          "text": "Fixed a freeze and context overflow when a hook blocks or fails during a turn, or after /compact, with a very large log; text over about 50,000 characters is now shortened"
        },
        {
          "kind": "修正",
          "text": "Fixed the terminal freezing, and ignoring Ctrl+C, while a local MCP server floods its standard output"
        },
        {
          "kind": "修正",
          "text": "Fixed a freeze when a prompt or piped input holds an @ followed by a very long unbroken string, such as minified CSS with an embedded font"
        },
        {
          "kind": "修正",
          "text": "Fixed a long freeze when opening a rewind point after a large tracked file was rewritten"
        },
        {
          "kind": "追加",
          "text": "Fixed SSE MCP servers hanging or refusing every tool call after their event stream was cut and came back on a new endpoint or not at all, until reconnected by hand"
        },
        {
          "kind": "修正",
          "text": "Fixed Remote Control showing a session in the desktop app, VS Code or the Agent SDK as running while it waited there on a dialog or an MCP server's question"
        },
        {
          "kind": "修正",
          "text": "Fixed a usage limit being reported as reached to Remote Control, IDE and SDK clients after it had already reset"
        },
        {
          "kind": "修正",
          "text": "Fixed CLAUDE.md and rules files being sent to the model a second time, in most cases, after a session moves into a worktree under .claude/worktrees with EnterWorktree or is resumed there"
        },
        {
          "kind": "修正",
          "text": "Fixed tool calls that never ran being counted as done in a claude.ai chat's summary line after you declined a permission prompt in a session that had restarted"
        },
        {
          "kind": "修正",
          "text": "Linux: Fixed the Bash edit diff showing an unchanged symlink as edited after Claude had read the file through it"
        },
        {
          "kind": "修正",
          "text": "Fixed resuming a session and /stats freezing for seconds when a transcript holds many damaged lines"
        },
        {
          "kind": "修正",
          "text": "Fixed a family name such as sonnet in --fallback-model being dropped when availableModels allows only an older version of it"
        },
        {
          "kind": "修正",
          "text": "Fixed keys lagging for seconds while /stats reads large session transcripts, also after the dialog is closed, and with debug logging on while a language server floods its stderr"
        },
        {
          "kind": "修正",
          "text": "Fixed a session failing when the cloud refused its default model and an availableModels list that isn't enforced named neither it nor an older model of that family"
        },
        {
          "kind": "修正",
          "text": "Fixed an enforced list of older models failing on Google Cloud's Agent Platform and Foundry when the first is refused: it now steps down to the next in that family, if listed newest first"
        },
        {
          "kind": "修正",
          "text": "Fixed opus failing on Bedrock, Google Cloud's Agent Platform and Foundry behind a gateway that refuses a model in its own words: it now steps down to an older model that answers"
        },
        {
          "kind": "修正",
          "text": "Fixed the start-up model upgrade offer on Bedrock and Google Cloud's Agent Platform naming a model that your availableModels list leaves out"
        },
        {
          "kind": "修正",
          "text": "Fixed Bedrock sub-agents failing when your account lists no profile for their model in the parent's region: they now use the model's own profile, which can be outside that region"
        },
        {
          "kind": "修正",
          "text": "Fixed Foundry sessions leaving a model family when an admin's list blocks the version sonnet, opus or haiku points to: they now use its newest allowed version under a built-in or mapped name"
        },
        {
          "kind": "修正",
          "text": "Fixed the sonnet alias on Bedrock Mantle resolving to Haiku 4.5: it now means Sonnet 5, not Sonnet 5.5, and an account without Sonnet 5 gets an error, so enable it first"
        },
        {
          "kind": "追加",
          "text": "Fixed Ctrl+C at the prompt starting a new turn, and a double Ctrl+C not exiting, when a background agent it stopped had an unread subagent report"
        },
        {
          "kind": "修正",
          "text": "Fixed /install-github-app ticking a workflow again after going back with Esc"
        },
        {
          "kind": "修正",
          "text": "Fixed dictated text past 10,000 characters being lost"
        },
        {
          "kind": "修正",
          "text": "Fixed raw \"JSON Parse error\" and \"The operation was aborted.\" API errors when the non-streaming retry got a broken response or was interrupted"
        },
        {
          "kind": "修正",
          "text": "Fixed Esc not stopping computer use between actions on macOS when Claude Code's window or an app you allowed is in front; an Esc meant for that app's popup now stops computer use instead"
        },
        {
          "kind": "修正",
          "text": "Fixed a rare hang when a helper command, such as an API key helper, ran past its time limit"
        },
        {
          "kind": "修正",
          "text": "Fixed selecting text in fullscreen pushing the footer's right-hand label onto a second row, which moved the text under the mouse and could copy the wrong line"
        },
        {
          "kind": "修正",
          "text": "Fixed a PreToolUse hook's reason for asking not showing on terminal Read, Grep, Glob, Edit and Write prompts (anthropics/claude-code#102892, anthropics/claude-code#105343)"
        },
        {
          "kind": "修正",
          "text": "Fixed temp_* folders piling up in ~/.claude/plugins/cache when a downloaded plugin couldn't be copied into place"
        },
        {
          "kind": "修正",
          "text": "Fixed --effort being ignored when starting an interactive session with --environment while CLAUDE_CODE_EFFORT_LEVEL is set to the same level"
        },
        {
          "kind": "修正",
          "text": "Fixed headless and cloud sessions reporting a foreground fork's Agent call as finished the moment the fork started"
        },
        {
          "kind": "追加",
          "text": "Fixed local MCP servers seeing a new session ID after a Remote Control session's process restarts"
        },
        {
          "kind": "修正",
          "text": "Fixed idle compaction being skipped for subscribers still well under their weekly limit"
        },
        {
          "kind": "修正",
          "text": "Fixed an @-mentioned text file with an extension being silently dropped when even its first 2,000 lines exceed the read limit; Claude is now told its size and how to read it"
        },
        {
          "kind": "修正",
          "text": "Fixed the plugin \"not cached\" error pointing to /plugin instead of /reload-plugins, the command that reloads plugins"
        },
        {
          "kind": "修正",
          "text": "Fixed self-hosted runner sessions failing their first clone under Anthropic-managed git when the machine's git config has an includeIf \"gitdir:\" or (git 2.44 to 2.46) \"onbranch:\" section"
        },
        {
          "kind": "修正",
          "text": "Fixed replies that start with phrases like \"You've used\" or \"You've hit your\" showing as a red usage limit error"
        },
        {
          "kind": "修正",
          "text": "Fixed a resumed conversation sometimes missing its last messages after a crash or kill on Bedrock, Google Cloud's Agent Platform, Foundry and other third-party providers"
        },
        {
          "kind": "修正",
          "text": "Fixed NotebookEdit saving an invalid notebook when an edit changes a cell's type; turning a cell with attachments into code is now refused"
        },
        {
          "kind": "修正",
          "text": "Fixed a long README in a design system moved from standalone Claude Design losing its list of files to load when Claude starts a deck or design"
        },
        {
          "kind": "修正",
          "text": "Fixed MCP tool calls failing with \"malformed task handle\" when the server's task ID is longer than 128 characters; IDs of up to 1,024 characters now work"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed --configure-git sometimes reporting a hung git --version as a git that isn't on PATH"
        },
        {
          "kind": "修正",
          "text": "Fixed task ids being reused and deleted tasks coming back when several tasks were deleted or updated at once, and TaskGet listing completed tasks as blockers"
        },
        {
          "kind": "修正",
          "text": "Fixed stale and repeated rows in the fullscreen Ctrl+R history picker when prompts share a timestamp"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode silently skipping a tool call whose input has a list of over 4,096 items, and freezing on a very large typed array in a tool's input, which is now refused"
        },
        {
          "kind": "追加",
          "text": "Fixed Code Mode leaving a message unanswered when it was typed during a command and Esc was pressed before Claude replied; the message now starts a new turn, which a second Esc stops"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode not telling Claude when a slow command moved to the background and left its script with empty output, or of the time limit on background commands in claude -p and the Agent SDK"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode sometimes waiting for minutes on a command that had already been stopped"
        },
        {
          "kind": "修正",
          "text": "Fixed a typed slash command's inline shell commands not running in Code Mode after a background script's output arrived"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode sessions in the Agent SDK and claude -p sometimes losing Claude's last reply on resume after being stopped while a script was running"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed sessions hosted by the desktop app or VS Code showing as idle while /compact runs"
        },
        {
          "kind": "修正",
          "text": "Fixed a session sometimes losing its \"needs input\" status after a background task's report in Claude Desktop"
        },
        {
          "kind": "修正",
          "text": "Fixed Grep: -o missing an empty match at the end of a file with no last newline, -o with multiline adding an empty line or misnumbering lines in non-UTF-8 files, and -A and -B ignored beside a zero -C"
        },
        {
          "kind": "修正",
          "text": "Fixed unbinding a chord in keybindings.json still leaving its first key waiting for a second when it was spelled meta and bound as alt, or the reverse"
        },
        {
          "kind": "修正",
          "text": "Fixed moving an empty session to the background sometimes failing with \"Couldn't load transcript from file\""
        },
        {
          "kind": "修正",
          "text": "Fixed OpenTelemetry reporting a failed mcp_server_connection event at each start for a built-in server that isn't turned on for the account"
        },
        {
          "kind": "修正",
          "text": "Fixed Esc not stopping a Bash command while it waited for its file diff in large or slow git repositories, which held the next message"
        },
        {
          "kind": "修正",
          "text": "Fixed pasted links and relative paths ending in an image file name appearing late and swallowing an Enter pressed right after"
        },
        {
          "kind": "修正",
          "text": "Fixed /mcp reconnect all and /mcp disable all counting a built-in server that isn't turned on for the account"
        },
        {
          "kind": "修正",
          "text": "Fixed interrupting a turn while a mod's turn.step hook was waiting showing \"user-cancel\" as an error instead of \"Interrupted\""
        },
        {
          "kind": "修正",
          "text": "Fixed ~/.claude.json being reported as corrupted when another session was in the middle of saving it"
        },
        {
          "kind": "修正",
          "text": "Fixed web searches failing with an API error when Claude's list of allowed or blocked domains was empty or had duplicates"
        },
        {
          "kind": "修正",
          "text": "Fixed resuming a paused workflow in Code Mode waiting for minutes while other background work was running"
        },
        {
          "kind": "修正",
          "text": "Fixed subagents in Code Mode failing with \"Agent stalled\" and losing their command when a script ran for more than 10 minutes"
        },
        {
          "kind": "追加",
          "text": "Improved claude plugin marketplace add on Windows to wait and try again in some cases when another program, such as a virus scanner, briefly holds the downloaded files"
        },
        {
          "kind": "改善",
          "text": "Windows: Improved stability on some company PCs, where Claude Code could exit with no output shortly after start"
        },
        {
          "kind": "改善",
          "text": "Improved computer use setup: the Screen Recording permission prompt can now restart Claude Code and resume the chat"
        },
        {
          "kind": "改善",
          "text": "Improved computer use to take less context until Claude uses it"
        },
        {
          "kind": "改善",
          "text": "Improved the error when a proxy or gateway cuts or damages a compressed response: a turn now ends in plain words instead of raw \"ZlibError fetching\" text"
        },
        {
          "kind": "改善",
          "text": "Improved /context: shorter output in fullscreen, so the total is less likely to scroll off in a short window, and the legend names its unit once"
        },
        {
          "kind": "改善",
          "text": "Improved peak memory use and speed of /usage on machines with many recent sessions"
        },
        {
          "kind": "改善",
          "text": "Improved /permissions to refuse a rule that would be skipped at the next start, such as rm -rf with no tool name, and to show the reason"
        },
        {
          "kind": "改善",
          "text": "Improved resuming a session in Code Mode: Claude is now told up front that its earlier script variables are gone"
        },
        {
          "kind": "改善",
          "text": "Improved Claude in Code Mode to confirm before discarding worktree changes, to read artifact files before publishing them, and to update an existing artifact instead of creating a second one"
        },
        {
          "kind": "改善",
          "text": "Improved Code Mode's tool search to show long MCP tool descriptions whole where they fit, as a cut description could lead to wrong calls"
        },
        {
          "kind": "改善",
          "text": "Linux: Improved the Ctrl+V message to name the package to install (wl-clipboard or xclip) when images can't be read from the clipboard"
        },
        {
          "kind": "改善",
          "text": "Improved recovery for long conversations behind a proxy or gateway with a request size limit, where every message and /compact failed with a 413"
        },
        {
          "kind": "改善",
          "text": "Improved Glob speed in large local folders on Windows machines with 6 or more CPUs: folders are walked in parallel, and a search stopped at its time limit now lists what it found"
        },
        {
          "kind": "改善",
          "text": "Improved memory use when resuming a long conversation"
        },
        {
          "kind": "改善",
          "text": "Improved memory use at startup with MCP servers that list many tools"
        },
        {
          "kind": "改善",
          "text": "Improved memory use of claude -p and SDK-hosted sessions at the start of a conversation"
        },
        {
          "kind": "その他",
          "text": "Updated computer use on macOS to newer safety rules, so some actions are refused and typing can be slower"
        },
        {
          "kind": "変更",
          "text": "Changed terminal and VS Code sessions moved to Sonnet 5 or 5.5 on Bedrock Mantle, Agent Platform and Foundry to start in auto mode if no mode is set; set disableAutoMode to \"disable\" to stop it"
        },
        {
          "kind": "変更",
          "text": "Changed the sonnet model alias on Google Cloud's Agent Platform and Microsoft Foundry to Sonnet 5.5, and Foundry's opus alias to Opus 5.5; sonnet on Amazon Bedrock stays at Sonnet 4.5"
        },
        {
          "kind": "変更",
          "text": "Changed the default model on Microsoft Foundry to Sonnet 5.5: deploy claude-sonnet-5-5, or set ANTHROPIC_DEFAULT_SONNET_MODEL to a model you have deployed"
        },
        {
          "kind": "変更",
          "text": "Changed sonnet and background requests on Google Cloud's Agent Platform to read VERTEX_REGION_CLAUDE_5_5_SONNET; with only the 4_5 variable set they go to CLOUD_ML_REGION or us-east5"
        },
        {
          "kind": "変更",
          "text": "Changed --model default and a Default pick to move to an older model when that model isn't available, instead of stopping with an error; in auto mode, only to a model auto mode accepts"
        },
        {
          "kind": "変更",
          "text": "Changed Microsoft Foundry: Claude Sonnet 4, Opus 4 and Opus 4.1 now count as retired, so step-downs stop above them and a pin to one warns that it was retired"
        },
        {
          "kind": "変更",
          "text": "Changed the Claude apps gateway's built-in model list: Sonnet 5.5 replaces Sonnet 4.5 as its second model, and Claude Desktop starts on it where a policy allows no Opus 4.6"
        },
        {
          "kind": "変更",
          "text": "Changed SDK and claude -p mid-turn messages to count as the user's where feature flags aren't fetched, as on clouds or with telemetry off, from Opus 4.8 on; mark relayed text isSynthetic: true"
        },
        {
          "kind": "変更",
          "text": "Changed computer-use to a reserved skill name on Macs with computer use on: your own skill or command of that name stops loading, and a start-up notice says to rename it"
        },
        {
          "kind": "変更",
          "text": "Changed the default OpenTelemetry service.name of desktop Code tab sessions to claude-code-desktop; update filters keyed on claude-code, or set OTEL_SERVICE_NAME to keep the old name"
        },
        {
          "kind": "変更",
          "text": "Changed OpenTelemetry tool_input to show only the length of text sent through SendUserMessage or Cowork's message tool, unless response logging is on (OTEL_LOG_ASSISTANT_RESPONSES=1)"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Changed CLAUDE_CODE_OAUTH_TOKEN: its prefix can now end in oat02- as well as oat01-. Update proxy rules and log scrubbers that match oat01-, and mask the whole value"
        },
        {
          "kind": "変更",
          "text": "Changed claude self-hosted-runner setup with no arguments on macOS and Linux to ask for the environment key in the terminal before Claude starts, and to hide it as you paste"
        },
        {
          "kind": "変更",
          "text": "Changed Claude Desktop's Code tab on Anthropic's API to ignore default, side-request, alias and subagent model ids not starting with claude in your own settings beside a gateway address"
        },
        {
          "kind": "変更",
          "text": "Changed Claude Desktop's Code tab on Anthropic's API to ignore a CLAUDE_CODE_AUTO_COMPACT_WINDOW under 200K in your own settings beside a gateway address; use /autocompact instead"
        },
        {
          "kind": "変更",
          "text": "Changed plan mode in the desktop app's Code tab and VS Code to ask for approval instead of refusing when no auto mode safety check can judge a command, for plans entered from Manual or Accept edits"
        },
        {
          "kind": "変更",
          "text": "Changed PgUp and Home to go to No on destructive questions, such as /clear from an agent's view"
        },
        {
          "kind": "変更",
          "text": "Changed /feedback drafts in the terminal to open on Not now, above separate rows to send the report alone or with the transcript"
        },
        {
          "kind": "追加",
          "text": "Changed tap-mode voice dictation to keep the microphone on until 60 seconds without new words or 10 minutes, up from 15 seconds and 2 minutes, then keep the text unsent; the next tap adds to it"
        },
        {
          "kind": "変更",
          "text": "Changed tap-mode voice dictation to stop when you send the prompt, and to stop and say why when you edit it, a panel covers it, or the connection or a separate recorder program is lost"
        },
        {
          "kind": "変更",
          "text": "Changed /schedule, permission prompts and /loop's cloud offer to say \"cloud scheduled task\" instead of \"routine\" or \"cloud schedule\"; /routines still works"
        },
        {
          "kind": "追加",
          "text": "Changed model switches from the Claude mobile app or claude.ai to keep the effort level you saved for the previous model when none is saved for the new one"
        },
        {
          "kind": "変更",
          "text": "Changed the hint a mod's PromptHint hook receives to leave out the hint for selected text when the fullscreen footer has a label on its right"
        },
        {
          "kind": "変更",
          "text": "Changed awsCredentialExport to time out after 10 minutes instead of waiting forever"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a notification in more cases when closing a proposed diff leaves the edit unapplied, and stopped the diff notifications on a split copy of an answered diff"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a warning when restoring a conversation with /rewind in the side bar stops a self-paced /loop"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added the installed version to the rows of Manage plugins"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Rewind staying on \"Checking code changes…\" while Claude's process hung at its start"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the model picker's arrow keys starting from the wrong row right after it opens, and screen readers not announcing its highlighted model when opened with /model or the command menu"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the diff view's \"Copy deleted line\" and \"Copy changed line\" copying a different line than they name, and a double-click near the bottom copying unasked"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the blocked microphone's tooltip being cut off, long addresses running out of Web Fetch rows, usage bars looking full in High Contrast, and a Thinking row jumping away when clicked"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed a second Logout in the same window reporting success while the first was still running, and added a Show logs button to the error when logout fails"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the chat showing no notice when a background command, agent, workflow or monitor finished while Claude was idle"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed forking a conversation, opening and saving memories, and creating project output styles failing on NTFS drives in VS Code 1.101 and 1.102 on Windows 11 24H2 and later"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Web Fetch showing \"Fetched from\" with a success dot when the site returned an error or a redirect that wasn't followed"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the compaction summary showing as your own prompt, and in Rewind and prompt history, after reloading, resuming or forking a compacted conversation"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed spinnerVerbs from Claude Code user and managed settings being ignored"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed right-to-left text from mods showing its punctuation on the wrong side, and a mod's band or pane filling only part of its width when the panel font has no box-drawing characters"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed an empty, locked editor pane staying beside the next file or Claude tab after the last Claude tab was closed"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a session rename that cannot be saved reverting silently, and screen readers not hearing a session's status, which session is open or which groups are collapsed"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a hidden panel's notice not naming the waiting session, Hebrew and Arabic questions reading out of order, and a question cut off when Claude's process ended showing only a red dot"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a sign-in that failed with no error message returning to the sign-in screen with nothing shown, and an authentication error still looking current after you signed in again in that tab"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the chat moving when a menu opened over some banners, and an agent's tool call count shrinking in long sessions; it now shows how many of the calls are listed"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed most links to files without an extension, to folders, and with a line and column doing nothing"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed queued messages and attached files showing in reverse order after a conversation was reopened"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a question that ended in an error showing \"Something went wrong\" when its stored result had no text"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed redacted thinking showing as \"Unsupported content type\""
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the message box not underlining the word that an input method (IME) is composing"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed a held Up key replacing an unsent message with an earlier prompt, and Down not bringing the message back after the recalled prompt got a new line or was cleared"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed /model completed with Tab sometimes switching the model, and closing the model picker right away when nothing is running"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved the time it takes to open the Claude panel and long sessions, performance while long replies stream, and the speed of reading diagnostics in very large workspaces"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved commands and one-line output opened in a plain text tab: they now wrap"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed voice dictation to stop by itself after 60 seconds without recognized speech or 10 minutes, up from 15 seconds and 2 minutes, so the microphone can stay on longer"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed voice dictation to stop, and say why, when the microphone stops sending audio or the panel stays hidden"
        }
      ]
    },
    {
      "version": "2.1.331",
      "items": [
        {
          "kind": "追加",
          "text": "Added Code Mode support in terminal sessions on Amazon Bedrock, Google Cloud's Agent Platform, Microsoft Foundry and Claude Platform on AWS"
        },
        {
          "kind": "追加",
          "text": "Added oidc.groups_jsonpath to the Claude apps gateway, to read groups from the matching entries of a list of objects with a small subset of JSONPath (RFC 9535)"
        },
        {
          "kind": "追加",
          "text": "Added an API connectivity section to claude doctor that reports whether the API can be reached, with the HTTP status or the error, or says why it wasn't tested"
        },
        {
          "kind": "追加",
          "text": "Added a notice when tap-mode voice dictation stops by itself, after 15 seconds without recognized speech or at its 2-minute limit"
        },
        {
          "kind": "追加",
          "text": "Added CLAUDE_CODE_DISABLE_RESPONSE_COMPRESSION to ask for uncompressed model responses behind a proxy that cuts compressed ones off; not advised yet for self-hosted runners or Remote Control"
        },
        {
          "kind": "追加",
          "text": "Added CLAUDE_GATEWAY_IDP_CONNECT_BY_HOSTNAME=1 for Claude apps gateways: with oidc.use_proxy: true, sign-in requests hand the proxy an https IdP's hostname even with NO_PROXY set"
        },
        {
          "kind": "追加",
          "text": "Added gen_ai.usage.*, gen_ai.response.model and gen_ai.operation.name to claude_code.llm_request trace spans; gen_ai.usage.input_tokens includes prompt cache tokens"
        },
        {
          "kind": "追加",
          "text": "Added optionalDependencies to plugin manifests: plugins that install with the plugin listing them and can be disabled or uninstalled on their own"
        },
        {
          "kind": "修正",
          "text": "Fixed MCP tool calls hanging for up to 30 minutes on some malformed replies from a local or WebSocket server"
        },
        {
          "kind": "修正",
          "text": "Fixed PushNotification telling a headless run, such as a scheduled one, that the terminal was active in its first minute, instead of saying whether a mobile push was requested"
        },
        {
          "kind": "修正",
          "text": "Fixed /install-github-app skipping the repository step after setup warnings when no repository was found, and Esc not going back from its workflow list and sign-in steps"
        },
        {
          "kind": "修正",
          "text": "Fixed one-line tool results cut with no ellipsis in narrow windows, Markdown stars in the Auto mode tab of /permissions, and a hook's reason to stop a forked skill showing twice"
        },
        {
          "kind": "追加",
          "text": "Fixed /diff hiding its key hints and not selecting files in windows of 24 to 26 rows, and leaving out files added with git add -N in a repository with no commits"
        },
        {
          "kind": "修正",
          "text": "Fixed the first-run theme list showing too few themes in short windows, and /usage and other tall screens coming out garbled there"
        },
        {
          "kind": "修正",
          "text": "Fixed /bug in fullscreen hiding its Yes and No answers behind a long report, and Yes staying out of view in very short windows"
        },
        {
          "kind": "修正",
          "text": "Fixed /compact and auto-compact sometimes losing part of the conversation summary when the summary quoted certain XML tags"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude not being told when permission rules on the Agent tool dropped its queued message to a subagent that had already ended"
        },
        {
          "kind": "修正",
          "text": "Fixed a Remote Control message sometimes showing above the reply that was finishing when it was sent"
        },
        {
          "kind": "修正",
          "text": "Fixed Stop hooks that read the transcript missing the last reply in Claude Desktop; SubagentStop hooks now wait for it too"
        },
        {
          "kind": "修正",
          "text": "Fixed turns and subagents failing in cloud sessions, or timing out on long replies elsewhere, when a reply went silent while Claude was still thinking; Claude Code now tries the request once more"
        },
        {
          "kind": "修正",
          "text": "Fixed Esc and Stop waiting about a minute or more when the contents of a cloud or network file that Claude is reading stall"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode sessions resumed with --resume or --continue in another permission mode losing thinking and the prompt cache; one begun in a mode that asks keeps that mode's limits on scripts"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode sending a request about every second when a ! or slash command was typed while a script was running"
        },
        {
          "kind": "修正",
          "text": "Fixed an interrupted or failed plugin update leaving a partial plugin folder that later loaded with skills or other components missing (anthropics/claude-code#102186)"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed file writes on FAT32 and exFAT drives asking for permission every time in some plugin sessions"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude failing to read a notebook that has a null output or an error output with no traceback"
        },
        {
          "kind": "修正",
          "text": "Fixed a rewind deleting files after a restore had failed"
        },
        {
          "kind": "修正",
          "text": "Fixed auto mode sometimes refusing Claude's call to stop a /loop, which left the next wake-up to fire"
        },
        {
          "kind": "修正",
          "text": "Fixed a Workflow agent's background shells and MCP servers sometimes being left running after it handed back its report"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed /desktop downloading the older Claude Desktop installer, and asking for an update when an older install's folder was left behind"
        },
        {
          "kind": "追加",
          "text": "Fixed claude plugin install, marketplace add and similar commands hanging with no output when managed settings needed an approval that could not be asked for"
        },
        {
          "kind": "修正",
          "text": "Fixed a permission rule on a subagent's model, such as Agent(model:*), blocking Claude's follow-up message to a subagent started on this version with no model named"
        },
        {
          "kind": "修正",
          "text": "Fixed PermissionRequest hooks not saving Skill(name:*) allow rules outside local settings"
        },
        {
          "kind": "修正",
          "text": "Fixed \"Ask your admin\" asking to raise your own limit when your team's pooled group budget blocked you, and saying \"Request sent\" when an admin had approved your request in the last few minutes"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode losing the middle of a long script output; Claude now gets a path to the uncut text (anthropics/claude-code#111373)"
        },
        {
          "kind": "修正",
          "text": "Fixed hold-to-talk dictation stopping early and losing words when Claude Code was busy"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode with --bare not telling Claude what its scripts can call"
        },
        {
          "kind": "修正",
          "text": "Fixed a crash when a custom API endpoint returned a tool call with no tool name; the call now fails with an error and the session continues"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed a possible crash when the machine is almost out of memory"
        },
        {
          "kind": "修正",
          "text": "Fixed the CLI freezing on some replies, and quoted text sometimes going missing or showing twice"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed Claude Code refusing to start when managed settings in the registry contain non-ASCII characters such as Japanese (anthropics/claude-code#93280)"
        },
        {
          "kind": "追加",
          "text": "Windows: Fixed Remote Control clients showing no steps for a new subagent"
        },
        {
          "kind": "修正",
          "text": "Fixed @-mentions written as @file#10-12 attaching the whole file instead of those lines"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude misreading a pasted artifact invitation link; it now asks you to accept the invitation and paste the artifact's own link"
        },
        {
          "kind": "修正",
          "text": "Fixed sandboxed Bash commands sometimes failing to start on a full temp disk, for sandboxes whose file rules keep commands out of the temp directory"
        },
        {
          "kind": "改善",
          "text": "Improved typing speed in screen reader mode, most of all in long sessions"
        },
        {
          "kind": "改善",
          "text": "Improved start-up time: a session started soon after another no longer waits for the model list, and one outside a git repository without .claude/settings.local.json no longer waits on git"
        },
        {
          "kind": "改善",
          "text": "Windows: Improved the speed of the first Bash command in a session on machines with no custom shell start-up files"
        },
        {
          "kind": "改善",
          "text": "Improved the plugin auto-update notice to name plugins it newly installs as dependencies, separately from updated plugins"
        },
        {
          "kind": "改善",
          "text": "Improved Code Mode tool search to show more of an MCP tool's description, with its limits, formats and defaults"
        },
        {
          "kind": "改善",
          "text": "Improved the Console sign-in link shown by /login and claude auth login --console: it is now much shorter"
        },
        {
          "kind": "改善",
          "text": "Improved Claude's list of your artifacts: it now marks web pages, so Claude is less likely to try opening one with the Claude Docs connector"
        },
        {
          "kind": "改善",
          "text": "Improved the folder trust prompts in short terminals: fullscreen /cd and /add-dir show their choices in fewer rows, and the prompt at launch keeps the folder path in view when it has many warnings"
        },
        {
          "kind": "変更",
          "text": "Changed the questions for stopping auto-connect in /ide and for /clear, /compact or /rewind in a subagent's view to list Yes first; they still start on No, so Down then Enter now answers No"
        },
        {
          "kind": "変更",
          "text": "Changed what a PermissionDenied hook's retry: true tells Claude: make the refused call again only if you asked for that call"
        },
        {
          "kind": "変更",
          "text": "Changed in a future release, on or after November 30, 2026: plugin marketplaces in managed extraKnownMarketplaces will auto-update by default. To opt one out, set \"autoUpdate\": false on its entry"
        },
        {
          "kind": "変更",
          "text": "Windows: Changed start-up with managed settings in the registry: check them before upgrading, as an HKLM policy outranks managed-settings.json and a broken value can stop the start"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a warning and a link to the revoke page when you log out and the request to revoke your claude.ai login isn't confirmed"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a notice before sending a very large selection or attached text file, and advice under \"Prompt is too long\" that names the large part and what to do next"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added \"Add Cell to Chat\" to the notebook cell menu, which attaches a cell with its outputs or error"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added \"Fix with Claude Code\" as a quick fix for errors and warnings and to failed tests in the test peek and the Test Results view, which puts the problem into the chat box"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added \"Add to Chat\" to the right-click menu of changed files in the Source Control view"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added \"Resolve Merge Conflicts\" to the editor title of a file with merge conflicts and to the Merge Changes group in Source Control"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed raw tags for selected code under a reworded prompt, the mode button flashing Manual, the slash menu hiding its highlighted row, a broken sign-in image, and a blinking Accept/Reject bar"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a forked conversation overwriting the original conversation's plan file; a fork or rewind that can't copy the plan now shows a warning"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed voice dictation saying no speech was recognized when its connection closed or never opened; it now says the connection was lost or couldn't connect"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed an unsent side question being lost when its panel closes"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Escape stopping Claude after renaming a session, and typing going nowhere after closing the session history with Escape"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed Rename, Mark as Unread and Add to Group saying \"still connecting\" on a tab that resumed a session from its history"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed wide tables and long paths cut off, long errors hiding their close button, errors out of view in the Add MCP server form and Chrome dialog, and plugin pictures ignoring the editor theme"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed later prompts and the message box covering the Rewind code dialog, and focus jumping from \"Never mind\" to \"Rewind\" when it finishes checking files"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the command menu keeping an earlier match highlighted while you type more in its filter, so Enter could run the wrong row"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the @ menu showing \"No files found\" before its first search results arrived, or when it couldn't search all files of a very large workspace, which it now says"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Escape stopping Claude at a Remove or Delete confirmation in MCP, Hooks and Memory dialogs, on a side question panel's button or link, and on the Bookmarks button with its panel open"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed empty boxes showing instead of the + and − signs in diffs (anthropics/claude-code#73069)"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the chat no longer following Claude's reply after the panel was resized, or hidden and shown again"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a chat left in bypass permissions mode reopening in Auto mode instead of your initial permission mode when settings disable bypass"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the chat panel freezing on some CSS code blocks and diffs"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the context usage indicator disappearing after an API error, \"Prompt is too long\", or a slash command"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a message queued behind a queued /clear being lost"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Manage Plugins losing its search box or showing no message when a search has no match, and not saying that the list of available plugins failed to load"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed proposed changes to notebooks and files with a custom editor opening in a tab with no Accept or Reject that stayed open after the answer"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the spend limit message telling Team and Enterprise members to run /usage-credits, which can't send a request to their admin from the panel"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a written message being wiped by Tab on a command in the \"/\" button's menu or by a click on an onboarding suggestion"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Claude continuing to edit files after you rewind code while it is working"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed typed text being lost after /tasks, /copy, /export, a skipped /feedback, or /plan while already in plan mode"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the question card dropping a typed \"Other\" answer on Ctrl/Cmd+Enter, and sending the word \"Other\" when nothing was typed"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the panel showing \"Something went wrong\" for a conversation in which a gateway sent a tool call with no name"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed unsaved changes being missed, and Claude's edit being overwritten by the next save, in a folder opened through a symlink"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed @-mentions attaching nothing, or another file of the same name, after Claude changed folders with cd"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the arrow keys replacing typed text with an old prompt while selecting, and dropping edits to a recalled prompt"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed an @-mention added while a permission prompt was open being lost"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed shortcuts such as Ctrl+1, Alt+1 or Ctrl+Space answering an open dialog, which could restore files in the rewind confirmation or switch the git branch"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed prompts that start with a file path or code comment being sent without the selected code and having no fork or rewind menu"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed file links in the chat ignoring your editor associations for files in the workspace, except notebooks (anthropics/claude-code#81482)"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed selected lines staying attached to your next message after their file's tab was closed"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed new sessions starting in Edit automatically after pressing Shift+Tab through it to reach Plan mode"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed an edited command on the permission prompt running without the line breaks that were typed or pasted into it"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a newly opened Claude tab not focusing its message box, or taking the keyboard late from the terminal or command palette and sending the typed text as a prompt"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Alt+K line ranges such as @app.ts#5-10 sending the whole file, or its first 2,000 lines, instead of the selected lines"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed diff tabs opening out of order when several subagents wait for approval, and a later edit to the same file cancelling an earlier one"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Enter rewriting a message or running a menu action when a /word such as the path /api stands beside other text, and running a typed slash command without its arguments"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Electron apps and extension tests failing to start from Claude, a hook or an MCP server; a wrapper, hook or server that runs VS Code as Node must now set ELECTRON_RUN_AS_NODE=1"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Claude not being told when you reject part of a proposed edit or change it in the diff view before accepting"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Escape on a permission prompt sending a half-typed instruction to Claude instead of cancelling"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Ctrl+J and Ctrl+O in the chat also opening VS Code's terminal or Open File dialog on Windows and Linux"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the @ menu inserting the wrong file on a quick Tab or Enter, and Enter not sending a prompt that ends in an @word with no matching file"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed new Claude tabs staying blank and the side bar failing to load after closing a tab while Claude was still starting"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a quick double click in the panel pressing a button or row that appeared after the first click, or starting a second compaction from the context usage circle"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed switching models failing with \"Settings file is not valid JSON\" when settings.json is empty or starts with a byte order mark"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed memory growing with each fork or rewind of a long conversation until the window was reloaded"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed plan comments not showing on the plan approval card in Focus view"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed file links without a line number moving the cursor of an open file to line 1"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a missing notification when a conversation running behind another one in the same panel needs a permission or an answer"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Manage Plugins not loading when Claude Code is slow to start or fails to start, so a plugin that blocks startup can be turned off"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed proposed diffs showing and saving garbled non-ASCII text when files.encoding is not UTF-8"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed approved edits and writes saving right-to-left marks as literal \\u200F escapes on lines with Hebrew, Arabic or Persian text"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a model pick being ignored for the next message when Claude's process had ended or was still starting"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Rewind showing \"No active session\" after Claude's process had ended"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed typing @ leaving a helper process running per tab when no browser is connected, except when Claude in Chrome's service can't be reached"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the session list opening every transcript at once, which stalled the editor's extensions and could leave sessions out in projects with many sessions"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved the time to the first reply in a new folder when the Python extension is installed and the folder has no Python"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved the sign-in screen to say when it opened because a request was refused"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved the speed of opening, restoring and switching back to long conversations, most of all with many file edits or where git is slow"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved responsiveness in long chats: smooth typing and large file writes while a reply streams, faster permission prompts, and far less freezing on send with accessibility support on"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved startup and memory use: the panel and new chat tabs open faster, a first message in a new tab is answered sooner, and on Pro and Max plans the folder trust dialog comes up sooner"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved speed in remote windows (SSH, WSL, containers): the panel starts, replies appear and sessions reopen faster"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved the time to a response for the first message after a chat has been idle for a few minutes on a machine that is low on memory"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved how fast chats start, open from history and come back after a restart on slow or antivirus-scanned disks"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Improved how fast diffs appear in reopened conversations, and removed diff menu entries that did not work"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved the @ file menu to list the files of open editor tabs first, the most recently used on top"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed saving a proposed diff to accept it only after you click or type in its proposed (right) side; a notification says when a save is refused or a close with Save applies nothing"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed diffs from a terminal session to open without moving keyboard focus, and beside a file with unsaved changes; to answer, click Accept or use the terminal"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed permission cards to show only Yes and No when allowManagedPermissionRulesOnly is set and the card would offer an allow rule; key 2 on those cards now answers No"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed a Claude tab to ignore Enter and show a notice when its Find box has lost the keyboard"
        }
      ]
    },
    {
      "version": "2.1.330",
      "items": [
        {
          "kind": "追加",
          "text": "Added sign-in to organizations managed in Anthropic's Enterprise Admin Console: after claude auth login, Claude Code applies the organization's settings and uses its cloud provider or gateway"
        },
        {
          "kind": "追加",
          "text": "Added easel, a built-in mod that draws charts when asked and under MCP metrics results, on Pro, Max and, where available, Team and Enterprise on macOS and Linux; turn automatic charts off in /config"
        },
        {
          "kind": "追加",
          "text": "Added CLAUDE_CODE_FULL_SIGN_IN_LINK=1 to print the full sign-in link, if the short one shows an error or a script reads values from it"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added --start-dir / SELF_HOSTED_RUNNER_START_DIR to have Claude start its work in a folder of a repository, while settings and hooks load as without it"
        },
        {
          "kind": "追加",
          "text": "Added a notice in cloud and self-hosted runner sessions when a plugin marketplace can't be fetched because its repository isn't one of the session's"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added a notice when Anthropic-managed git refuses a plugin's own repository, naming the plugin and what to do"
        },
        {
          "kind": "追加",
          "text": "Added commandPrinted to claude plugin install --json results, true when the plugin's install command wrote to stderr, and commandFailed when it exited with an error, was killed or timed out"
        },
        {
          "kind": "追加",
          "text": "Added claude_code_self_hosted_runner_order_to_registered_seconds to the self-hosted runner's /metrics: seconds from work order issued to registration accepted, on orchestrator-spawned runners"
        },
        {
          "kind": "追加",
          "text": "Added claude_code_self_hosted_runner_order_to_first_session_seconds to the self-hosted runner's /metrics: seconds from work order to first session handed over, on runners started for a session"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Code freezing for up to several minutes right after compacting a very long conversation"
        },
        {
          "kind": "修正",
          "text": "Fixed WebFetch freezing the session for minutes on some pages, and returning an empty result for some others"
        },
        {
          "kind": "修正",
          "text": "Fixed ExitWorktree and the worktree exit dialog deleting a worktree that another running Claude Code session was working in"
        },
        {
          "kind": "修正",
          "text": "Fixed changes to user settings being lost when several Claude Code processes saved them at the same time"
        },
        {
          "kind": "修正",
          "text": "Fixed --continue and --resume opening an empty session or failing when the last saved message had a missing or invalid timestamp"
        },
        {
          "kind": "修正",
          "text": "Fixed the first prompt after a sleep of two minutes or more waiting three minutes on a connection that had died, on Linux and WSL"
        },
        {
          "kind": "修正",
          "text": "Fixed turns failing with \"JSON schema is invalid\", and session files growing by many megabytes, when many MCP tools have an input schema that the API refuses"
        },
        {
          "kind": "修正",
          "text": "Linux: Fixed Bash commands waiting seconds and showing no file diff for the rest of a session in slow repositories with large ignored folders such as node_modules"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed Bash commands running slower for the rest of a session after Git Bash took 10 to 60 seconds to start, on machines with no custom start-up files"
        },
        {
          "kind": "修正",
          "text": "Fixed /rewind sometimes restoring an older version of a file when two queued prompts, or stacked skills, ran together right after a turn that changed it"
        },
        {
          "kind": "追加",
          "text": "Fixed text and images added when approving a permission prompt being dropped when the approved command or tool then failed"
        },
        {
          "kind": "修正",
          "text": "Fixed MCP resources from claude.ai connectors and plugin servers not being attached when @-mentioned in the terminal's prompt box"
        },
        {
          "kind": "修正",
          "text": "Fixed an MCP server that subagents declare being shut down when one of them finished, while other subagents or the session were still using it"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude in Chrome staying \"not connected\" after a brief connection problem, even though Chrome was open and signed in"
        },
        {
          "kind": "修正",
          "text": "Fixed terminal sessions on Amazon Bedrock (Mantle) started with no model selected ignoring a pinned Opus model, and still calling an unavailable default model after announcing a fallback"
        },
        {
          "kind": "修正",
          "text": "Fixed the rest of what you were typing being lost when a plan arrived in fullscreen mode"
        },
        {
          "kind": "修正",
          "text": "Fixed claude.ai connectors with different names being dropped when they share a server URL (anthropics/claude-code#101856)"
        },
        {
          "kind": "修正",
          "text": "Fixed plugins going missing from the installed list when several claude plugin commands ran at the same time"
        },
        {
          "kind": "修正",
          "text": "Fixed task dependencies and metadata being lost when several task updates ran at the same time"
        },
        {
          "kind": "修正",
          "text": "Fixed incomplete backups of ~/.claude.json being kept, and displacing good ones, when the disk was full"
        },
        {
          "kind": "修正",
          "text": "Fixed a long pause in Code Mode after code that read hundreds of files in projects with path-scoped rules or Read deny rules"
        },
        {
          "kind": "修正",
          "text": "Fixed the built-in chart tool failing when Claude called it in Code Mode"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode ignoring an MCP tool's request to end the turn from a script in auto and bypass permissions modes"
        },
        {
          "kind": "追加",
          "text": "Fixed Code Mode in auto mode dropping earlier thinking and rewriting the prompt cache when a mod added a note after a script loaded a skill"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode not restoring a file that a script had read after Esc and /compact"
        },
        {
          "kind": "修正",
          "text": "Fixed /context undercounting system tools in Code Mode before Claude's first reply"
        },
        {
          "kind": "修正",
          "text": "Fixed a stopped background subagent sometimes not staying stopped"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude still waiting for a background agent that was stopped just as it finished, in sessions run by an app or the SDK"
        },
        {
          "kind": "修正",
          "text": "Fixed background sessions sometimes waking in their previous permission mode after approving a plan"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed the note about background agents ended by a Stop from a phone or the web showing in the terminal as if you had typed it"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed the mobile apps hiding the Diff and pull request buttons, or showing a stopped session as working, after turning it on mid-conversation"
        },
        {
          "kind": "修正",
          "text": "Fixed environment variables written by a SessionStart hook being lost with claude -p --continue"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p exiting 0 with no message when its output went to a file on a full disk: it now prints an error and exits 1, though a full NFS export may go unnoticed"
        },
        {
          "kind": "修正",
          "text": "Fixed the system prompt keeping the earlier model's instructions when the model was changed after /context but before the first message"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude sometimes replying to its commit attribution reminder and ending the turn early after the model changed mid-turn; it can still happen where managed settings set the PR attribution line"
        },
        {
          "kind": "修正",
          "text": "Fixed Esc not ending an LSP tool call that was waiting for a slow or stuck language server"
        },
        {
          "kind": "修正",
          "text": "Fixed LSP tool calls and diagnostics failing when several calls or edits arrived while a language server was still starting"
        },
        {
          "kind": "修正",
          "text": "Fixed /mcp listing plugin servers as built-in: they now stand under \"Plugin MCPs\", --mcp-config and built-in servers under \"Other MCPs\", and a server's page names its plugin"
        },
        {
          "kind": "修正",
          "text": "Fixed an \"MCP server blocked by enterprise policy: easel\" warning showing at every start when an MCP allowlist or denylist excludes the built-in chart tool, which stays blocked"
        },
        {
          "kind": "追加",
          "text": "Fixed /stats counting new activity in UTC days instead of your local time zone"
        },
        {
          "kind": "修正",
          "text": "Fixed /ultrareview failing or reviewing the wrong code after the shell moved into another repository: it now stops and names both folders"
        },
        {
          "kind": "修正",
          "text": "Fixed Grep reporting no matches when the pattern held a line break without multiline mode; it now reports the rejected pattern"
        },
        {
          "kind": "修正",
          "text": "Fixed Jupyter notebooks saved with a byte order mark being reported as invalid JSON by the Read and NotebookEdit tools"
        },
        {
          "kind": "修正",
          "text": "Fixed link reference definitions being dropped from CLAUDE.md and memory files that contain an HTML comment"
        },
        {
          "kind": "修正",
          "text": "Fixed running Monitors keeping the earlier conversation in memory until they end"
        },
        {
          "kind": "修正",
          "text": "Fixed some Claude Desktop sessions on third-party providers, other than scheduled tasks, ending a turn with \"Prompt is too long\" when a PDF larger than the context window followed a long conversation"
        },
        {
          "kind": "修正",
          "text": "Fixed the choice between two user or project agent files declaring the same name depending on the order the file search listed them"
        },
        {
          "kind": "修正",
          "text": "Fixed claude daemon logs never exiting inside a git repository when there is no log file"
        },
        {
          "kind": "修正",
          "text": "Fixed markdown hiding a character or two after bold or italic text when a backslash came before an emoji later in the paragraph"
        },
        {
          "kind": "修正",
          "text": "Fixed Edit refusing some valid hook commands in Claude settings files"
        },
        {
          "kind": "修正",
          "text": "Fixed Read with a page range showing both halves of a scanned two-page spread on each of its pages"
        },
        {
          "kind": "修正",
          "text": "Fixed line breaks and class stereotypes missing from Mermaid diagrams in HTML artifacts"
        },
        {
          "kind": "修正",
          "text": "Fixed the Project instructions picker in /config showing only one of its four choices in a 24-row fullscreen window"
        },
        {
          "kind": "修正",
          "text": "Fixed a subagent's own subagents and forks running on the plan-mode model in plan mode under opusplan or haiku"
        },
        {
          "kind": "修正",
          "text": "Fixed WebFetch page summaries ignoring the /effort level when a gateway refuses the small fast model"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p on Google Cloud's Agent Platform ignoring --settings '{\"fastMode\":true}' when the model comes from ANTHROPIC_MODEL or a settings file; such runs now bill at the fast mode price"
        },
        {
          "kind": "修正",
          "text": "Fixed startup under forceLoginOrgUUID being refused after one temporary server error or dropped connection"
        },
        {
          "kind": "修正",
          "text": "Fixed claude mcp remove giving no way forward for a claude.ai connector: it now says to turn it off in /mcp or remove it on claude.ai"
        },
        {
          "kind": "修正",
          "text": "Fixed the /mcp \"Connect on claude.ai\" check saying \"not connected\" when claude.ai has a connector at the server's URL without its query"
        },
        {
          "kind": "修正",
          "text": "Fixed /install-github-app and /design-login showing a generic failure for an account on hold instead of the on-hold notice and appeal link"
        },
        {
          "kind": "修正",
          "text": "Fixed a running MCP task being reported as stopped when you move a session to the background; the background session can now follow the task, but not if its server uses stdio or sets headers"
        },
        {
          "kind": "修正",
          "text": "Fixed self-hosted runners ignoring a session until they exited, after its failure report was lost or the session was given back to the same runner"
        },
        {
          "kind": "修正",
          "text": "Fixed self-hosted sessions losing the prompt cache and earlier thinking when the list of repositories a restart couldn't prepare changed"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Fixed tool calls behind a permission prompt vanishing with no result when a new runner took over the prompt, in sessions with telemetry off"
        },
        {
          "kind": "修正",
          "text": "Fixed resumed self-hosted runner sessions starting without their pushed work in large repositories when --push-outcome-on-release is set"
        },
        {
          "kind": "修正",
          "text": "Fixed self-hosted runner sessions being shown as working when Claude Code hangs at every start and --startup-timeout-min is from 2 to about 6"
        },
        {
          "kind": "修正",
          "text": "Fixed pkill -f in self-hosted runner sessions on Linux ending its own shell with exit code 144, or the runner (needs a pkill with --ignore-ancestors)"
        },
        {
          "kind": "修正",
          "text": "Fixed scheduled tasks on self-hosted runners having no tool to notify their owner when telemetry is off or a third-party provider is used"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed one slow spawn-runner hook keeping the orchestrator from claiming sessions for its free slots; it now polls every 4 to 6 seconds while a slot is free"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed a 403, such as an IP allowlist's, logged as a bad secret or token: most such lines now lead with the server's reason, so update log alerts that match the old words"
        },
        {
          "kind": "修正",
          "text": "Fixed self-hosted runners' warn mode for repository settings stopping at the first finding of most kinds: it now goes on, up to 50 for a session, and says if it stops early"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed runners that start on a full disk taking sessions and failing them; they now wait for room and exit 1 after a minute with no session, unless started from a work order"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed a failed start suggesting a retry when the runner's machine had no git credentials; the error now says whom to ask and what to do if the repository is wrong"
        },
        {
          "kind": "修正",
          "text": "Fixed the self-hosted runner's last_poll_age_seconds reading 0 while the runner had never polled successfully"
        },
        {
          "kind": "修正",
          "text": "Fixed the notice about a skipped scheduled task that names no organization: it now says to start Claude Code with --resume, because /resume inside a running session doesn't run the task"
        },
        {
          "kind": "修正",
          "text": "Fixed claude plugin validate wrongly warning that a mod's AbovePrompt or AbovePromptList hook never runs in VS Code"
        },
        {
          "kind": "修正",
          "text": "Fixed /design-sync deleting a file it had just uploaded when Claude Design stored that file under a changed name"
        },
        {
          "kind": "その他",
          "text": "Reverted 2.1.329's removal of the automatic retry when max_tokens exceeds a model's or gateway's limit"
        },
        {
          "kind": "改善",
          "text": "Improved the claude.ai sign-in link shown by /login, claude auth login and claude setup-token: it is now much shorter"
        },
        {
          "kind": "改善",
          "text": "Windows: Improved Grep and Glob speed by no longer starting a console host for each built-in ripgrep search on a local path"
        },
        {
          "kind": "改善",
          "text": "Improved the speed of file diffs"
        },
        {
          "kind": "改善",
          "text": "Improved /config search: most settings whose name starts with what you type come first, \"effort\" finds Model, and \"dark\" or \"light\" finds Theme"
        },
        {
          "kind": "改善",
          "text": "Improved /resume: sessions where you only opened a screen such as /model and left are no longer listed"
        },
        {
          "kind": "改善",
          "text": "Improved Reconnect in /mcp and /plugin: a server's page now stays open, with the cause in view, when the server still fails or needs sign-in"
        },
        {
          "kind": "改善",
          "text": "Improved the error on macOS when sandbox deny lists are too long: it now names the long lists and how to shorten them"
        },
        {
          "kind": "改善",
          "text": "Improved /plugin in fullscreen mode: the page of a plugin with errors now starts with those errors"
        },
        {
          "kind": "改善",
          "text": "Improved /ultrareview's cost confirmation on Team and Enterprise plans: it now says how much of your monthly spend limit is left when that is less than a review usually costs"
        },
        {
          "kind": "改善",
          "text": "Improved self-hosted runner sessions on Amazon Bedrock or Google Cloud's Agent Platform to say so when they start on another default model because your account refused the first"
        },
        {
          "kind": "改善",
          "text": "Windows: Improved the error when a session's folder is on a drive Claude Code can't verify: it says why, and whether retrying can help"
        },
        {
          "kind": "改善",
          "text": "Improved Code Mode: Claude is now told how to look at images and PDFs"
        },
        {
          "kind": "改善",
          "text": "Improved Code Mode: after Esc, \"Interrupted\" now shows under the stopped command in place of a red error"
        },
        {
          "kind": "改善",
          "text": "Improved Code Mode: the terminal freezes for far less time after a subagent's script makes thousands of tool calls"
        },
        {
          "kind": "変更",
          "text": "Changed recurring scheduled tasks and /loop to run up to 30 days instead of 7 while their session keeps running, and say when they end; tasks made before this release still end at 7 days"
        },
        {
          "kind": "変更",
          "text": "Changed more rm commands aimed at the root, home, a top-level folder or the working folder to ask for approval; where nobody can answer, they're refused"
        },
        {
          "kind": "変更",
          "text": "Changed deniedMcpServers name entries to hide only the named claude.ai connector, not others at its URL; to block them all, deny its exact URL"
        },
        {
          "kind": "変更",
          "text": "Changed claude --teleport in some setups to print the git commands for switching branch instead of running them; with -p it exits 1 until you switch"
        },
        {
          "kind": "変更",
          "text": "Changed unrecognized model names containing \"sonnet\" or \"haiku\" to use the shorter system prompt, like other unrecognized names; CLAUDE_CODE_SIMPLE_SYSTEM_PROMPT=0 gives every model the full one"
        },
        {
          "kind": "変更",
          "text": "Changed skills that Claude runs with a model setting, other than context: fork skills, to leave subagents, forks, compaction and /recap on the session's model"
        },
        {
          "kind": "変更",
          "text": "Changed a subagent's model fallback to carry over: agents with no model and forks it then starts run on the fallback, and the agents they start use its Bedrock region"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed spawn-runner hooks to start while earlier ones still run, up to --hook-concurrency per orchestrator (4 by default); set it to 1 if yours can't run beside another"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed Bash commands to skip the file diff when nothing needs it, so transcripts can lack it; set bashEditDiffEnabled to true in managed settings to get every diff"
        },
        {
          "kind": "変更",
          "text": "Changed self-hosted runners to stop a session's start at once, without trying other runners, when a checkout hook exits with status 108"
        },
        {
          "kind": "変更",
          "text": "Changed prompt hooks to accept model aliases such as haiku or sonnet in their model field"
        },
        {
          "kind": "変更",
          "text": "Changed /design-sync's fallback build of the reference Storybook to use only a Storybook installed in the project"
        },
        {
          "kind": "変更",
          "text": "Changed subagent progress summaries in terminal sessions signed in to a Claude apps gateway to be written from short notes instead of the whole conversation, using far fewer tokens"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added /fork to fork a conversation after its last reply (anthropics/claude-code#69272)"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added /workflows, which opens the agent map with running workflows"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added the claudeCode.escapeStopsClaude setting; turn it off so Escape does not stop Claude (anthropics/claude-code#91536)"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added the claudeCode.pinPrompt setting to let your message scroll away instead of staying pinned"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added the claudeCode.contextUsageThreshold setting for when the context indicator shows (anthropics/claude-code#93036)"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a prompt argument to the \"Open in Side Bar\" command for keybindings and extensions"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added Move up and Move down to a session group's menu (anthropics/claude-code#98654)"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed VS Code opening and focusing its terminal on every prompt of a connected terminal session"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed copying a code block adding a trailing newline that ran the command on paste (anthropics/claude-code#96976)"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed holding Enter on /rewind restoring files, and a double click on Remove or Delete removing a memory, MCP server or plugin marketplace, without confirmation"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Enter on a question card sending your earlier answer instead of picking the focused one, and arrow keys not working after an \"Other\" answer; answered questions reopen on your pick"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a held-down Enter key sending a half-written message or running a typed slash command"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Cmd+A, C, V, X and Z not working in the rename box and dialogs on macOS"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Ctrl+F and Ctrl+P not moving the caret in the message box on macOS"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed the Accept and Reject buttons doing nothing on a proposed diff moved to a new window"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Accept and Reject Proposed Changes showing over the chat, the terminal tab and other files; they now show only on the proposed diff"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a slow-starting Claude tab taking the keyboard away from the file you had gone on typing in"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed unsaved changes and new problems being missed on macOS and Linux for files whose path contains #, ? or %20, such as a C# folder"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed whole-line selections counting one line too many in the selection chip, in @-mentions and in what Claude is told, and file links leaving out the last line of a range"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a conversation forked in the panel re-running an old, unanswered prompt by itself after a window reload"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a forked conversation running the original conversation's /loop schedules a second time"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed /clear giving no sign that the session still runs without a newly trusted folder's CLAUDE.md and settings"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed dialogs closing, and losing typed text, when a text selection was dragged past their edge"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed advisor calls showing as \"Unsupported content type\" (anthropics/claude-code#73499, anthropics/claude-code#64158, anthropics/claude-code#90471, anthropics/claude-code#73637)"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the session list showing no status for the sidebar chat's session (anthropics/claude-code#93898)"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed the plan preview's Add Comment button vanishing after a fast double click on a word"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed long lines cut off in the Edit Notebook Cell row, permission rules squeezed in a narrow panel, hard-to-see question card marks, and menus moving the chat after a declined trust prompt"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed signing in to an account on hold showing a generic failure instead of the on-hold notice and appeal link"
        }
      ]
    },
    {
      "version": "2.1.329",
      "items": [
        {
          "kind": "追加",
          "text": "Added a trust dialog warning that says where a folder's hooks are declared"
        },
        {
          "kind": "追加",
          "text": "Added a warning in the conversation, in Claude Desktop and other non-interactive hosts, when hooks in managed settings fail to load"
        },
        {
          "kind": "追加",
          "text": "Added this session's scheduled tasks, /loop wakeups, the goal and this conversation's forks to /tasks; x stops one after asking"
        },
        {
          "kind": "追加",
          "text": "Added a \"Server message\" row to a server's page in /mcp that shows the JSON-RPC error message of a remote HTTP MCP server that refuses the connection"
        },
        {
          "kind": "追加",
          "text": "Added a \"Marketplace auto-update\" row to /status that names managed marketplaces that get no automatic updates, and why"
        },
        {
          "kind": "追加",
          "text": "Added support for turning on Code Mode while OpenTelemetry events and metrics are enabled; each tool call the code makes sends its events; tracing still keeps it off"
        },
        {
          "kind": "修正",
          "text": "Fixed ~/.claude.json sometimes being reset to defaults when a network stall or file lock made it unreadable and cleared during a save"
        },
        {
          "kind": "修正",
          "text": "Fixed repeated sign-outs on macOS when Claude Code could read the Keychain but not save to it. That session now stops at expiry and says why, and other sessions stay signed in"
        },
        {
          "kind": "修正",
          "text": "Fixed /terminal-setup corrupting VS Code settings or keybindings files around block comments, and reporting success while losing the Shift+Enter binding where keybindings.json has an unclosed string"
        },
        {
          "kind": "修正",
          "text": "Fixed files accepted through the IDE diff being saved without their last newline, and losing their byte order mark (BOM) when an edit was accepted by saving the diff in VS Code"
        },
        {
          "kind": "追加",
          "text": "Fixed picking a cloud session in /teleport replacing your open conversation: the pick now starts a new session, as /clear does, and /resume brings the old one back"
        },
        {
          "kind": "修正",
          "text": "Fixed /usage-credits asking Pro and Max users to log in again after opening the browser, and the link disappearing after 8 seconds if the browser doesn't open and a task stops for usage credits"
        },
        {
          "kind": "修正",
          "text": "Fixed /usage saying usage credits are off when they had run out or reached the monthly limit, and /model not telling Pro and Max users when that limit blocks a model that runs on usage credits"
        },
        {
          "kind": "修正",
          "text": "Fixed the spend limit menu showing your spend as your monthly limit and wrapping its rows under the pointer in narrow windows"
        },
        {
          "kind": "修正",
          "text": "Fixed a status line script that prints without end freezing the prompt and using gigabytes of memory"
        },
        {
          "kind": "修正",
          "text": "Fixed an empty, frozen screen after approving managed settings while the --resume picker, the trust dialog or another set-up screen was waiting"
        },
        {
          "kind": "修正",
          "text": "Fixed choosing Default in /model replacing your saved model with your organization's default when the Default row already showed your saved model"
        },
        {
          "kind": "修正",
          "text": "Fixed an MCP server being signed in again after you cleared its authentication while a token refresh was running"
        },
        {
          "kind": "修正",
          "text": "Fixed background MCP tasks that stalled after a slow reconnect: Claude Code now reconnects most HTTP MCP servers by itself when one is left on an older protocol version"
        },
        {
          "kind": "修正",
          "text": "Fixed PDFs, images and .docx, .xlsx or .pptx files that MCP servers or websites send as application/octet-stream being saved as .bin, which kept Claude from reading the PDFs and images"
        },
        {
          "kind": "修正",
          "text": "Fixed /code-review <pr number> sometimes reviewing the checked-out branch instead of the pull request without saying so: it now reads the pull request with gh pr diff, or says when it can't"
        },
        {
          "kind": "修正",
          "text": "Fixed /code-review stopping at a permission prompt, on most models, to look for a ~/.claude/CLAUDE.md that doesn't exist"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed --push-outcome-on-release sometimes deleting a session's branch on the git host"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode hiding a script's finished edits and the stopped command after Esc, and losing them on exit"
        },
        {
          "kind": "修正",
          "text": "Fixed a runaway loop in Code Mode filling the machine's memory; it is now stopped at a limit"
        },
        {
          "kind": "修正",
          "text": "Fixed a background agent running on when it was stopped while it was being resumed"
        },
        {
          "kind": "修正",
          "text": "Fixed background shell commands using memory for the earlier conversation until they exit"
        },
        {
          "kind": "修正",
          "text": "Fixed Remote Control using memory for the earlier conversation after a compaction or /clear in sessions run by Claude Desktop, IDEs or the SDK"
        },
        {
          "kind": "修正",
          "text": "Fixed Stop not ending a request in Claude Desktop sessions on Bedrock while it waits on a hung AWS credential_process or sign-in call"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude sometimes failing to send you a file on its first try on Opus 4.8 and Opus 5"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude not being told that a connected MCP server's tools could not be loaded, and taking it for a server with no tools, in sessions with tool search"
        },
        {
          "kind": "修正",
          "text": "Fixed claude mcp login and /mcp saying a service doesn't accept sign-ins from Claude Code when the service's client registration had been retired (HTTP 410 Gone)"
        },
        {
          "kind": "修正",
          "text": "Fixed another case of claude.ai-synced plugin hooks failing with \"Plugin directory does not exist\" while a session was still running on macOS"
        },
        {
          "kind": "修正",
          "text": "Fixed auto mode asking for manual approval to rm a symlink that points outside the working directory or at itself"
        },
        {
          "kind": "修正",
          "text": "Fixed /sandbox on Linux listing allowUnixSockets entries as allowed: they don't open those sockets there, and /sandbox now says so"
        },
        {
          "kind": "修正",
          "text": "Fixed pressing Esc twice to clear a mistyped code ending the sign-in in /install-github-app"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed sessions going back to their first effort level after a restart while the app still showed the level you picked (not yet for sessions that start in Ultracode)"
        },
        {
          "kind": "修正",
          "text": "Fixed a removed plugin's MCP server staying connected in headless sessions after reload_plugins or when the account's plugin list drops it"
        },
        {
          "kind": "修正",
          "text": "Fixed the Claude Docs connector's tools going missing when a plugin or MCP server at the same address failed to connect, and its error wrongly suggesting /login"
        },
        {
          "kind": "追加",
          "text": "Fixed a new skills, commands or agents folder being missed when --add-dir names the working directory or Claude Code starts in the home folder"
        },
        {
          "kind": "修正",
          "text": "Fixed sessions started from a pre-warmed process ignoring the autoCompactWindow setting in the project's .claude/settings.json"
        },
        {
          "kind": "修正",
          "text": "Fixed CLAUDE_AUTOCOMPACT_PCT_OVERRIDE staying in effect in a running session after it is removed from settings.json"
        },
        {
          "kind": "修正",
          "text": "Fixed the Agent tool's effort parameter being ignored for named teammates in agent teams"
        },
        {
          "kind": "修正",
          "text": "Fixed /auto-mode-setup ignoring recent auto mode denials when it scans a project for rules to suggest; it may now offer allow rules from them, and you review each before it's saved"
        },
        {
          "kind": "修正",
          "text": "Fixed a false \"Couldn't save this change\" warning after adding a permission rule or directory in a subfolder or worktree whose own .claude/settings.local.json is unreadable or malformed"
        },
        {
          "kind": "修正",
          "text": "Fixed cloud sessions telling Claude to run a network proxy check after a failed request, which auto mode then blocked"
        },
        {
          "kind": "修正",
          "text": "Fixed headless rewind and fork going ahead while a message sent right after a model change still waited on it"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude not being told when a background task was stopped while a cloud session was restarting"
        },
        {
          "kind": "修正",
          "text": "Fixed /team-onboarding reporting a guide as shared on Team and Enterprise plans when the server refused the upload"
        },
        {
          "kind": "修正",
          "text": "Fixed panels and questions being cut off at the prompt in fullscreen, /help, history search and the background tasks list losing rows or titles in short windows, and tables wrapping in dialogs"
        },
        {
          "kind": "修正",
          "text": "Fixed resumed sessions showing \"Rejected\" or \"Declined\" for edits, questions and plans that were cut off when the session ended"
        },
        {
          "kind": "修正",
          "text": "Fixed /passes showing the wrong number of passes after a server error, and offering usage credits for sharing when no guest passes are left"
        },
        {
          "kind": "修正",
          "text": "Fixed claude --help output being cut short when piped to another program"
        },
        {
          "kind": "修正",
          "text": "Fixed /terminal-setup turning on \"Use Option as Meta key\" in Terminal.app on macOS 27, and tips there suggesting Option+Enter instead of Shift+Enter"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed setup failing on Git LFS repositories cloned through Anthropic-managed git; sessions now start on pointer files, and git lfs pull fetches the content"
        },
        {
          "kind": "修正",
          "text": "Fixed sessions on self-hosted environments not starting from a git remote with an SSH host alias, GitHub SSH certificates or a GHE.com SSH user; an unresolved alias's error gives two git commands"
        },
        {
          "kind": "修正",
          "text": "Fixed remote MCP servers in self-hosted runner sessions staying without tools, or (over https) disconnected, after a timeout or network error"
        },
        {
          "kind": "修正",
          "text": "Fixed self-hosted runner sessions being shown as having stopped responding while Claude Code was still starting"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode keeping in memory every large text file that code read, and memory growing each time a background subagent was woken"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode stopping a script at its ten-minute limit while an MCP form, an MCP link prompt or a prompt that always asks was waiting for an answer"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode scripts receiving a \"moved to the background\" message as data from most MCP calls over two minutes: the script now waits up to ten minutes, then gets an error"
        },
        {
          "kind": "修正",
          "text": "Fixed mods that list only some tools silently turning Code Mode off; such a mod no longer keeps it off, so use managed settings for that"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode ignoring an MCP tool's request to end the turn when the tool was called from a script that Claude waits for"
        },
        {
          "kind": "修正",
          "text": "Fixed a Code Mode script's let x; keeping the value that an earlier script gave x"
        },
        {
          "kind": "修正",
          "text": "Fixed a Code Mode script's call with no argument failing with a missing-parameter error on tools that need none"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode scripts losing access to tools through tools in sessions with more than 4,096 tools"
        },
        {
          "kind": "修正",
          "text": "Fixed the /code-review findings card often showing \"high\" for a review that ran at medium, on most models"
        },
        {
          "kind": "修正",
          "text": "Fixed key hints in permission prompts, questions, /model and /rewind ignoring keybindings.json"
        },
        {
          "kind": "修正",
          "text": "Fixed auto-scroll, the PR status badge, the auto-compact warning and the ultracode tag not following the /config switches that control them in a running session"
        },
        {
          "kind": "修正",
          "text": "Fixed a custom cancel key not working in /add-dir, /tui feedback and the save-workflow form"
        },
        {
          "kind": "修正",
          "text": "Fixed arrow keys in the save-workflow form moving the selection in the workflow view behind it"
        },
        {
          "kind": "修正",
          "text": "Fixed /config saying nothing, or \"dismissed\", after changing many settings"
        },
        {
          "kind": "修正",
          "text": "Fixed Read and @-mentions showing one line too many for files that end in a newline"
        },
        {
          "kind": "修正",
          "text": "Fixed /status not naming the model that opusplan and haiku use in plan mode"
        },
        {
          "kind": "修正",
          "text": "Fixed claude doctor advising a Keychain unlock inside a macOS sandbox, where unlocking can't help"
        },
        {
          "kind": "修正",
          "text": "Fixed the \"Jump to bottom\" pill staying hidden after copying text and scrolling away, the row under it going blank when its label changed, and quick PageUp presses scrolling too far in fullscreen"
        },
        {
          "kind": "修正",
          "text": "Fixed a screen update sometimes being skipped when memory is low"
        },
        {
          "kind": "修正",
          "text": "Fixed long code blocks losing a blank line and repeating another in scrollback"
        },
        {
          "kind": "修正",
          "text": "Fixed prompt suggestions sometimes showing placeholder text such as _(no suggestion)_"
        },
        {
          "kind": "修正",
          "text": "Fixed the line about earlier messages on resume blaming a damaged file when the file was intact"
        },
        {
          "kind": "修正",
          "text": "Fixed characters disappearing from the prompt when its text held a color code that sets several styles and a keyword or command was highlighted"
        },
        {
          "kind": "修正",
          "text": "Fixed /rename and UserPromptSubmit hook titles in claude remote-control sessions not showing on claude.ai and mobile"
        },
        {
          "kind": "修正",
          "text": "Fixed the Remote Control diff listing a file twice when the branch renamed it and it was then edited"
        },
        {
          "kind": "改善",
          "text": "Improved the automatic clean-up of old sessions on computers with managed settings"
        },
        {
          "kind": "改善",
          "text": "Improved /tui and other in-place restarts to wait briefly for a login refresh, so they are less likely to sign you out"
        },
        {
          "kind": "改善",
          "text": "Improved memory use in long sessions that edit many files, and in long Claude Desktop sessions on macOS and Linux with many large MCP tool results"
        },
        {
          "kind": "改善",
          "text": "Windows: Improved start-up and the first search on PCs where Claude Code's search program starts slowly"
        },
        {
          "kind": "改善",
          "text": "Improved auto mode's handling of a short reply such as \"yes\" to Claude's question when telemetry is off, behind a gateway to the Anthropic API, or on Microsoft Foundry"
        },
        {
          "kind": "改善",
          "text": "Improved memory use of idle Claude Desktop and SDK sessions after a long turn, and after --resume or --continue of a session that holds screenshots or large tool results"
        },
        {
          "kind": "改善",
          "text": "Improved how fast a Claude Desktop Code session with Remote Control on is ready for the next message after an answer"
        },
        {
          "kind": "改善",
          "text": "Improved cloud sessions to retry plugins that failed to download at startup"
        },
        {
          "kind": "改善",
          "text": "Improved Code Mode: the terminal freezes for far less time after a script makes thousands of tool calls"
        },
        {
          "kind": "改善",
          "text": "Improved Code Mode: after starting a subagent, Claude now gets the same guidance on waiting as outside Code Mode"
        },
        {
          "kind": "その他",
          "text": "Updated computer use on macOS to newer safety rules, so some actions are refused and some apps have less access"
        },
        {
          "kind": "追加",
          "text": "Changed saved scheduled tasks: in new signed-in sessions, most saved by earlier versions need scheduling again, though --resume of their own session still runs them"
        },
        {
          "kind": "修正",
          "text": "Changed /code-review with no target on most models to review the whole branch against the default branch, and fixed it losing the diff on multi-commit branches"
        },
        {
          "kind": "変更",
          "text": "Changed auto mode to run git status less often so most requests wait less in large repositories; a git command that discards changes may be blocked until the working tree is checked"
        },
        {
          "kind": "変更",
          "text": "Changed /code-review <pr number> --fix, and /code-review given a pull request URL, to stop without reviewing when gh pr diff is refused or fails"
        },
        {
          "kind": "変更",
          "text": "Changed 'Exit and stop tasks' to end this session's scheduled tasks so they don't run again on resume, unless you exit while Claude is responding"
        },
        {
          "kind": "変更",
          "text": "Changed some teammate panes to start through /bin/sh, so they may not read shell start-up files"
        },
        {
          "kind": "変更",
          "text": "Changed computer use on macOS to give up on an app launch that has not finished after 30 seconds"
        },
        {
          "kind": "変更",
          "text": "Gateway: Changed the start-up warning shown while access_control.allow_cidrs is empty to a notice at every start, boxed in text logs: never expose the gateway to the public internet"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed a second host name's clone of the same owner/name to go under _repos/clones/<host>/ in the base folder; no clone moves"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Changed repositories with unusual characters in their address path to clone anew in a new folder; rules and volumes naming the old one stop applying, and the old clone stays put"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed --repository-folder to take most folders in the base folder at --capacity 1 (above 1, one there stops start-up); another repository's session overlapping one is refused"
        },
        {
          "kind": "変更",
          "text": "Changed Code Mode so a PreToolUse hook that errors no longer refuses a script's tool call, as outside Code Mode; set \"onFailure\": \"block\" on a command, HTTP or MCP tool hook that must refuse"
        },
        {
          "kind": "修正",
          "text": "Changed Code Mode to refuse a script's read of a line range over 256 MiB, which could use gigabytes of memory, and fixed reads of very long lines timing out"
        },
        {
          "kind": "変更",
          "text": "Changed Code Mode to also start when telemetry, nonessential traffic or feature flags are turned off; an administrator can keep it off in managed settings"
        },
        {
          "kind": "変更",
          "text": "Changed Code Mode to run a script that declares its own log, preview or sleep, which it used to refuse"
        },
        {
          "kind": "変更",
          "text": "Changed macOS login renewal to test the Keychain with a Claude Code-write-check item"
        },
        {
          "kind": "変更",
          "text": "Changed the /tasks header and the footer's background count to one number covering shells, monitors, MCP calls, agents, workflows and scheduled tasks"
        },
        {
          "kind": "変更",
          "text": "Changed Stop and SubagentStop hooks to list a Monitor's script as monitor, not shell, in background_tasks"
        },
        {
          "kind": "変更",
          "text": "Removed 2.1.326's automatic retry at the limit named in a max_tokens error; behind a gateway whose model takes fewer output tokens, set CLAUDE_CODE_MAX_OUTPUT_TOKENS to that limit"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a line above the message box after you decline the trust prompt, with Review trust to bring the prompt back without reloading the window"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed being signed out of Claude Code in every window and terminal when the sign-in server took 10 to 30 seconds to answer the extension's token refresh"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed keys pressed while an input method (IME) is composing moving focus on or declining a permission prompt, running menu rows and closing dialogs (anthropics/claude-code#106358)"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the permission prompt for Bash, Edit, Write and other built-in tools not showing why a safety check asks"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a half-written plan comment being lost or moved to another passage, and an input method's Enter sending the comment, ending a session rename or picking an @-mentioned file"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the limit banner not saying when usage credits are in use, and the session survey covering that banner and the usage credits card"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed screen readers not announcing a permission request that arrived while the Account & Usage dialog was open until that dialog was closed"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a proposed-edit diff tab staying open, with an Accept button that did nothing, after its terminal Claude Code session disconnected"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed short tool inputs and outputs cut off at the panel's edge with no way to read the rest (they now open in an editor tab), and dragging to select text also opening one"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the Up key putting an earlier message over text that an input method (IME) is composing in the message box (anthropics/claude-code#101294)"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed dropping an Explorer folder onto the chat inserting nothing on VS Code 1.103 to 1.139 or in a floating chat window, and the drop highlight vanishing with a false \"Hold Shift\" hint"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a permission prompt moving keyboard focus away from the details you were scrolling as its buttons switched on"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed file links in a Claude tab opening in another editor group when claudeCode.lockEditorGroups is off (anthropics/claude-code#108884)"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed ranges written with a single tilde (3~5 … 7~10) losing their tildes and showing struck-through text between them; only ~~text~~ is struck through now"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed dictation errors wrapping into a narrow column, the spinner turning while a question card waits, and a NUL symbol after each letter in the output of a failed UTF-16 command"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed Down to stop at the last item of a permission prompt instead of wrapping to Yes"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed command output to show hidden characters and control sequences other than plain colors as symbols, so Persian, Khmer, Lao, Sinhala and Malayalam text can look broken or out of order"
        }
      ]
    },
    {
      "version": "2.1.328",
      "items": [
        {
          "kind": "追加",
          "text": "Added auto mode for Claude Opus 4.6 and Sonnet 4.6 on Amazon Bedrock, Google Cloud's Agent Platform, Microsoft Foundry and Claude apps gateway; interactive sessions with no permission mode start in it"
        },
        {
          "kind": "追加",
          "text": "Added \"onFailure\": \"block\" for mcp_tool hooks, as for command and HTTP hooks: a hook whose call fails blocks the action"
        },
        {
          "kind": "追加",
          "text": "Added a warning when a message from a session that skips permission prompts may be held and dropped by a cloud session"
        },
        {
          "kind": "追加",
          "text": "Added a notice in /status and claude doctor when an OpenTelemetry exporter has no endpoint and its data would likely be lost"
        },
        {
          "kind": "追加",
          "text": "Added CLAUDE_CODE_DISABLE_DEFERRED_TOOL_RESUME, which lets a host stop claude -p --resume and --continue from running a tool call that a hook deferred"
        },
        {
          "kind": "追加",
          "text": "Added support for apps that embed Claude Code to switch on the policy plugin's allowManagedModsOnly option; an admin's managed settings still win"
        },
        {
          "kind": "追加",
          "text": "Added a startup warning to the Claude apps gateway when a policy's maxEffortLevel is not a valid effort level"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added --repository-folder to name the folder that sessions use for a repository at --capacity 1, in place of its path under the base folder, which can't be a symbolic link"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added a start-up warning when the host's settings.json sets a default permission mode that sessions ignore"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added --hook-label to claude self-hosted-runner orchestrator, to hand chosen session labels to the spawn-runner hook"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added --metadata key=value to claude --environment, to label a session for the spawn-runner hook"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added claude_code_self_hosted_orchestrator_session_queue_wait_by_reason_seconds to the orchestrator's /metrics, so a re-opened session's wait can be told from a new one's"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added an orchestrator metric, claude_code_self_hosted_orchestrator_sessions_given_up_total, that counts by cause how often Anthropic gave up starting a runner for a session"
        },
        {
          "kind": "修正",
          "text": "Fixed Bash commands in zsh stopping with a \"not found\" error at a word that starts with =, such as echo ==== or [ a == b ]; =cmd no longer expands to a command's path"
        },
        {
          "kind": "修正",
          "text": "Fixed automatic compaction reusing the session's earlier system prompt instead of rebuilding it the way /compact does"
        },
        {
          "kind": "修正",
          "text": "Fixed markdown rendering freezing on some very long or malformed input"
        },
        {
          "kind": "修正",
          "text": "Fixed rare screen freezes"
        },
        {
          "kind": "修正",
          "text": "Fixed Esc often being lost at a permission prompt or question when you typed straight after it; in terminals that send Alt as Esc and a key, an unused Alt or Option key now declines there"
        },
        {
          "kind": "修正",
          "text": "Fixed a paste or a terminal's reply being typed into the prompt when a slow connection cut it in two"
        },
        {
          "kind": "修正",
          "text": "Fixed saving a scheduled task erasing the project's other saved tasks when the scheduled tasks file can't be read, on third-party providers or with telemetry or feature flags turned off"
        },
        {
          "kind": "修正",
          "text": "Fixed a scheduled task with a typo in the project's scheduled tasks file being deleted the next time that file was saved"
        },
        {
          "kind": "修正",
          "text": "Fixed a case where a resumed cloud session could lose its compaction summary or recent messages when a message was saved late"
        },
        {
          "kind": "修正",
          "text": "Fixed the token counts on the spinner and for subagents counting a retried reply twice, missing replies that were not streamed, and standing still while Claude thinks"
        },
        {
          "kind": "修正",
          "text": "Fixed the error shown when usage credits run out mid-response, which named a rate limit"
        },
        {
          "kind": "修正",
          "text": "Fixed auto mode failing every turn outside Claude Desktop with CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS set behind a gateway rejecting betas, on Bedrock, Agent Platform, Foundry or Claude apps gateway"
        },
        {
          "kind": "修正",
          "text": "Fixed CLAUDE_STREAM_IDLE_TIMEOUT_MS not lengthening the 5-minute connection limit on gateways, custom base URLs and cloud providers"
        },
        {
          "kind": "修正",
          "text": "Fixed some Claude Desktop sessions on third-party providers, other than scheduled tasks, ending for good with \"Prompt is too long\" after large tool results; the largest are now left out"
        },
        {
          "kind": "修正",
          "text": "Fixed MCP tools whose input schema starts with anyOf, oneOf or allOf going missing on third-party providers or with telemetry or feature flags turned off"
        },
        {
          "kind": "修正",
          "text": "Fixed an MCP tool with an invalid input schema failing requests on third-party providers or with telemetry or feature flags turned off; the tool is now left out and Claude is told why"
        },
        {
          "kind": "修正",
          "text": "Fixed effort being turned off for a subagent's model for the session if Bedrock, Google Cloud's Agent Platform or Foundry refused its progress summary's effort setting (regression in 2.1.327)"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode stopping a script when a permission prompt outside auto or bypass mode, a plan approval or a question stayed open for ten minutes"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode scripts in auto and bypass-permissions modes failing to call an MCP server that had connected while the previous script was running"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode scripts not running in the background in auto or bypass permissions mode in a session chosen in the claude --resume picker"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode losing a loaded skill, hook context or a note typed with a permission approval when resuming a session in which one reply ran several scripts"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude not being told that a Code Mode script was cut off when the session was resumed from the picker or in a mode that asks for permission"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode silently using undefined for top-level variables that an earlier failed script never set"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode scripts not being told when a failing command's long output was cut"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode refusing valid scripts that start with a { block"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode refusing scripts that use both a top-level await and a top-level return"
        },
        {
          "kind": "修正",
          "text": "Fixed an @-mentioned small file not being attached in Code Mode after a script had read or written it"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode offering write() and edit() to read-only subagents that can't call them"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude starting a turn by itself in Code Mode when Esc was followed by a command such as /model"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude in Code Mode not being told to run workflows only when you ask, or the workflow size you set in /config"
        },
        {
          "kind": "修正",
          "text": "Fixed Remote Control repeating the same disconnect message, and telling you to retry a session that can't reconnect"
        },
        {
          "kind": "修正",
          "text": "Fixed a waiting permission prompt being lost, and its answer ignored, when a remote session restarted while the service was slow"
        },
        {
          "kind": "修正",
          "text": "Fixed cloud sessions resuming a cleared conversation after a rewind followed by /clear"
        },
        {
          "kind": "修正",
          "text": "Fixed a remote session losing a turn's tool calls and results when its runner or worker was lost after a dropped model stream had been retried"
        },
        {
          "kind": "修正",
          "text": "Fixed cloud and Remote Control sessions that just started, or have an @ in their title, being unreachable in cross-session messaging from a session with Remote Control on"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude being told that cloud sessions can never reply; it now learns when a reply can come and how else to get the result"
        },
        {
          "kind": "修正",
          "text": "Fixed /diff, the Changes pane of Remote Control sessions and the diff beside an edit leaving out committed work after a command moved into another repository"
        },
        {
          "kind": "修正",
          "text": "Fixed Remote Control not showing a running workflow's agents when a session run by an IDE extension or other SDK app is opened over an hour after the workflow last made progress"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed an idle Desktop or VS Code session showing as running after Remote Control is turned on"
        },
        {
          "kind": "修正",
          "text": "Fixed the model saying background agents were still running after an SDK interrupt had stopped them"
        },
        {
          "kind": "修正",
          "text": "Fixed Send now in the desktop app and SDK hosts telling Claude that a stopped web search found no results"
        },
        {
          "kind": "修正",
          "text": "Fixed Cmd+letter being typed into the prompt in terminals that report Cmd"
        },
        {
          "kind": "修正",
          "text": "Fixed Ctrl+click opening a link twice in GNOME Terminal, side mouse buttons acting as clicks, and the first wheel notch in the other direction being ignored after a pause, in fullscreen mode"
        },
        {
          "kind": "修正",
          "text": "Fixed Shift+Enter in Konsole outside tmux and ssh, and Alt shortcuts on non-Latin keyboard layouts in terminals that speak the kitty keyboard protocol"
        },
        {
          "kind": "修正",
          "text": "Linux: Fixed pasting in other apps freezing while Claude Code is suspended with Ctrl+Z, when xclip or wl-copy is installed"
        },
        {
          "kind": "修正",
          "text": "Linux: Fixed Ctrl+V missing the clipboard image, pasting an old one or hanging"
        },
        {
          "kind": "修正",
          "text": "Fixed text copied in fullscreen mode including the quote bar, losing spaces at line wraps when a drag scrolled upward, or missing words under the \"Jump to bottom\" pill"
        },
        {
          "kind": "修正",
          "text": "Fixed an image path pasted into a ! command becoming an attachment"
        },
        {
          "kind": "修正",
          "text": "Fixed Ctrl+C showing no exit warning while the ? shortcuts list is open"
        },
        {
          "kind": "修正",
          "text": "Fixed Ctrl+R search in fullscreen mode and the /theme color editor picking the wrong row when keys arrive together, and keys being dropped there and in the search of /config and /plugin"
        },
        {
          "kind": "修正",
          "text": "Fixed wrong or missing colors inside GNU screen"
        },
        {
          "kind": "修正",
          "text": "Fixed many background notifications cutting into the top border of open dialogs in fullscreen mode"
        },
        {
          "kind": "修正",
          "text": "Fixed a message to a background agent showing a long file path in place of a pasted image"
        },
        {
          "kind": "修正",
          "text": "Fixed /goal removing a skill's Stop hook, or ending early on another hook's result, when both had the same wording"
        },
        {
          "kind": "修正",
          "text": "Fixed /bug saying cancelled after the report was sent"
        },
        {
          "kind": "修正",
          "text": "Fixed Esc not dismissing the transcript share question for Pro and Max users"
        },
        {
          "kind": "修正",
          "text": "Fixed /hooks losing your place when going back"
        },
        {
          "kind": "修正",
          "text": "Fixed /export writing a file named .txt when the name was left empty"
        },
        {
          "kind": "修正",
          "text": "Fixed /terminal-setup in Zed replacing a symlinked keymap.json with a plain file"
        },
        {
          "kind": "修正",
          "text": "Fixed /install-github-app adding a code review workflow when asked to update the existing workflow file"
        },
        {
          "kind": "修正",
          "text": "Fixed /plugin reopening a skill, or closing the open page, when a slow save or removal finished after you went back"
        },
        {
          "kind": "修正",
          "text": "Fixed /plugin asking to uninstall the wrong plugin, or ignoring Esc, after leaving a plugin while a change was still running"
        },
        {
          "kind": "修正",
          "text": "Fixed typing and arrow keys not working on the /plugin Installed tab after a search with no results or a click on the tab row"
        },
        {
          "kind": "修正",
          "text": "Fixed holding Enter in /plugin turning off several installed plugins"
        },
        {
          "kind": "修正",
          "text": "Fixed the /usage plugin total stopping at 2,000 tokens on 1M context models, and low token estimates in /usage and /plugin when no model is picked"
        },
        {
          "kind": "修正",
          "text": "Fixed Esc on the Bedrock access keys step closing /login instead of going back"
        },
        {
          "kind": "修正",
          "text": "Fixed /exit and Ctrl+D describing running work differently, and /exit warning about a workflow that had stopped"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude calling an artifact private after reading one in a shared folder or publishing to another organization's, and saying only named people can open one when its folder's people can too"
        },
        {
          "kind": "修正",
          "text": "Fixed a plugin's toast sometimes showing another plugin's text"
        },
        {
          "kind": "修正",
          "text": "Fixed a mod saved just after a turn began sometimes reloading mid-turn instead of at the turn's end"
        },
        {
          "kind": "修正",
          "text": "Fixed one malformed OTEL_RESOURCE_ATTRIBUTES entry dropping the variable's other labels from metric points, events, and spans. Now only that entry is left off"
        },
        {
          "kind": "修正",
          "text": "Fixed agent hooks running past their timeout while compacting after a request was refused as too large"
        },
        {
          "kind": "修正",
          "text": "Fixed a crash at startup when FORCE_COLOR is set to a negative number"
        },
        {
          "kind": "修正",
          "text": "Fixed a crash in secret masking when the machine is almost out of memory"
        },
        {
          "kind": "修正",
          "text": "Fixed the Bash sandbox on Linux renaming .git/HEAD after each command when the branch name is not valid UTF-8"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed all running sessions being stopped when a proxy or web filter answered a poll with HTTP 200 and a body such as {}; the runner now retries such a poll"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed deletion of a kept clone's objects or refs, and of commits that existed only there, after a temporary disk error; that start now fails instead"
        },
        {
          "kind": "修正",
          "text": "Fixed self-hosted runners stopping when their token ran out on a host whose clock is slow or was set back"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed sessions with Anthropic-managed git losing git access to GitHub after a script or hook in the session ran claude again"
        },
        {
          "kind": "修正",
          "text": "Fixed self-hosted runners with Anthropic-managed git being unable to fetch or push where the machine's git config sets http.proactiveAuth"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed a runner that exited without telling the server when setup failed after it had registered; it now deregisters with a reason, and an on-demand runner reports the failed start"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed archiving or requeueing a session not taking effect while it waited for another session to prepare the same repository (--capacity above 1)"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed a session with a damaged .claude.json failing every later start under --trust-workspace false; it now starts on defaults, with MCP servers turned off there on again"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed a failed start's message losing the words that say what failed when a checkout hook or git printed a lot"
        },
        {
          "kind": "修正",
          "text": "Fixed the self-hosted runner skipping its post-session hook when a disk stalled for a few seconds; on a dead disk a session's end can take 25 seconds longer by default"
        },
        {
          "kind": "追加",
          "text": "Fixed self-hosted runners: a session that resumes in a new Claude config directory no longer loses its task list"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude not being told when a self-hosted session starts without one of its repositories, and why"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed --correlation-id of claude --environment not reaching the spawn-runner hook"
        },
        {
          "kind": "修正",
          "text": "Fixed the self-hosted runner setup wizard's key rotation advice, which now warns that revoking a key stops the sessions running under it"
        },
        {
          "kind": "改善",
          "text": "Improved claude -p and SDK sessions to fetch managed-settings plugins that have their own git repository, in the background, for a later session"
        },
        {
          "kind": "改善",
          "text": "Improved how soon managed-settings plugins from a git marketplace load on a fresh machine in claude -p, SDK and Claude Desktop sessions; a short run may exit up to 30 seconds later"
        },
        {
          "kind": "改善",
          "text": "Improved the time to resume large sessions"
        },
        {
          "kind": "改善",
          "text": "Improved memory use when resuming a session with many images"
        },
        {
          "kind": "改善",
          "text": "Improved memory use and response time in long SDK and desktop sessions that run slow commands or tools"
        },
        {
          "kind": "改善",
          "text": "Improved Code Mode's speed in auto and bypass-permissions modes by removing a 0.75 second pause after most scripts"
        },
        {
          "kind": "追加",
          "text": "Improved prompt caching for new Code Mode sessions that have MCP servers, and Claude is now told when a server is still connecting and when the list of servers changes"
        },
        {
          "kind": "改善",
          "text": "Improved Code Mode's token use with shorter tool descriptions"
        },
        {
          "kind": "改善",
          "text": "Improved Code Mode to show the command a script is running, and its output, while it runs"
        },
        {
          "kind": "改善",
          "text": "Improved Code Mode edits: an edit that changes nothing no longer stops a script, and Claude is told where a failed edit matches or comes closest"
        },
        {
          "kind": "改善",
          "text": "Improved Code Mode: Claude is now told which tool calls were still running when a script failed"
        },
        {
          "kind": "改善",
          "text": "Improved how Claude starts dev servers in Code Mode's auto and bypass modes: Claude is told to run them as background tasks that show in /tasks"
        },
        {
          "kind": "改善",
          "text": "Windows: Improved Code Mode by telling Claude that scripts' shell commands run in Git Bash and that PowerShell aliases run instead of functions with the same name"
        },
        {
          "kind": "改善",
          "text": "Improved starting several in-process teammates at once: far fewer now fail with \"Lock file is already being held\""
        },
        {
          "kind": "改善",
          "text": "Improved the computer use approval dialog: it now shows each app's level of access and plainer warnings"
        },
        {
          "kind": "改善",
          "text": "Improved cross-session messaging: Claude now explains that Remote Control is off when a cloud session or another computer is not listed"
        },
        {
          "kind": "改善",
          "text": "Improved claude -p text output to say on stderr when a message from another session is held or dropped, and how to allow it"
        },
        {
          "kind": "改善",
          "text": "Improved Claude's answers on who can open an artifact it published: Claude is now told to check the artifact again instead of repeating the last publish's answer"
        },
        {
          "kind": "改善",
          "text": "Improved resumed self-hosted runner sessions: Claude now checks whether its earlier work is still there, and says what is missing"
        },
        {
          "kind": "変更",
          "text": "Changed plan mode and Bash prompts for Opus 4.6 and Sonnet 4.6 on third-party providers to use and offer auto mode, as on newer models; disableAutoMode turns both off"
        },
        {
          "kind": "変更",
          "text": "Changed Code Mode to no longer run UserPromptSubmit hooks, managed ones included, on scripts' output; to redact that output, use a PostToolUse hook with updatedToolOutput"
        },
        {
          "kind": "変更",
          "text": "Changed /code-review on most models to report only bugs and CLAUDE.md violations; run /simplify for reuse, simplification and efficiency cleanups"
        },
        {
          "kind": "変更",
          "text": "Changed /code-review to mark each finding Important, Pre-existing or Nit on most models, and to end each summary with a suggested fix; a clean review's list now reads \"Code review found no issues.\""
        },
        {
          "kind": "変更",
          "text": "Changed deniedMcpServers entries of the form claude.ai <name> to apply to that connector in cloud and self-hosted runner sessions too"
        },
        {
          "kind": "変更",
          "text": "Changed managed PostToolUse hooks to no longer fire for calls refused before they ran: no log entry, rewrite, block or stop there; PostToolBatch gets most, not marked as refused"
        },
        {
          "kind": "変更",
          "text": "Changed /bug to ask Yes or No before sending, so repeated Enters no longer send a report or open GitHub"
        },
        {
          "kind": "変更",
          "text": "Changed subagents in claude -p, the Agent SDK, desktop and VS Code to wait for their own subagents by default when CLAUDE_CODE_FORK_SUBAGENT=0 is set"
        },
        {
          "kind": "変更",
          "text": "Changed claude -p with CLAUDE_CODE_FORK_SUBAGENT=0 to count a background subagent and those it waits for against one 10-minute wait; raise CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS for longer chains"
        },
        {
          "kind": "変更",
          "text": "Changed a shell command rewritten by a PermissionRequest hook to a sandbox-excluded command to run outside the sandbox"
        },
        {
          "kind": "変更",
          "text": "Changed the Claude in Chrome welcome screen and /chrome to say that Claude Code asks before Claude acts on a site, unless your permission mode or a rule in /permissions answers"
        },
        {
          "kind": "変更",
          "text": "Changed Claude Desktop and Agent SDK sessions on third-party providers or with telemetry or feature flags off to end the turn when closed with a question open, instead of continuing without an answer"
        },
        {
          "kind": "変更",
          "text": "Changed pasted text to be marked for Claude as pasted, on third-party providers or with telemetry or feature flags turned off"
        },
        {
          "kind": "変更",
          "text": "Changed subagent progress summaries in terminal sessions on the Anthropic API to be written by the default small fast model from short notes, also with telemetry off, using far fewer tokens"
        },
        {
          "kind": "変更",
          "text": "Changed how a sandbox that can't start is reported, unless sandbox.failIfUnavailable is set: the next sandboxed Bash command is refused and says that the sandbox is off for the session"
        },
        {
          "kind": "変更",
          "text": "Changed /list-agents to show its list to you alone; Claude lists sessions itself when needed"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed the built-in gh api to be off by default where settings guard Claude's GitHub tools by name; --use-anthropic-gh true turns it on"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed a claude that a wrapper script runs before the session's own claude is up, or after it has ended, to have no Anthropic-managed git"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed CLAUDE_RUNNER_SESSION_UUID and CLAUDE_CODE_REMOTE_SESSION_UUID to both be set for the session and its checkout, post-session and spawn-runner hooks"
        },
        {
          "kind": "変更",
          "text": "Changed self-hosted runners at --capacity 1 to refuse a session earlier when the path of a repository it pushes to is a symbolic link"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a notice when a message from another session is held, with a link to the settings file that can allow it"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the permission prompt cutting off its No button, reply field or title when the panel is low or a command, URL or description is long"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed failed or blocked tool calls showing no reason or a reason cut short, and Glob and Grep counting an error as results"
        }
      ]
    },
    {
      "version": "2.1.327",
      "items": [
        {
          "kind": "追加",
          "text": "Added a confirmation before /install-github-app changes a repository"
        },
        {
          "kind": "追加",
          "text": "Added claude mcp add-json <name> - to read the server's JSON from stdin, so tokens can stay off the command line; not available inside a Claude Code session"
        },
        {
          "kind": "追加",
          "text": "Added a line when a resumed session's earlier messages can't be loaded"
        },
        {
          "kind": "追加",
          "text": "Added a list in /status of broken agent, skill, command and output style files, keybinding errors, an unavailable sandbox, ignored permission settings and hook matchers that never match"
        },
        {
          "kind": "追加",
          "text": "Added a note in /config when other settings override a row"
        },
        {
          "kind": "追加",
          "text": "Added x-claude-code-managed-settings-checksum to the gateway hint headers; sent where managed settings set CLAUDE_CODE_GATEWAY_HINT_HEADERS=1, including where they already do"
        },
        {
          "kind": "追加",
          "text": "Added support for naming a session's billing group with the attributionProject setting, for Claude apps gateways that set admin.billing_group_tag"
        },
        {
          "kind": "追加",
          "text": "Added /tui classic as the name for the non-fullscreen renderer; /tui default still works"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed stopping the server in worktree mode deleting a running session's git-ignored files, such as .env"
        },
        {
          "kind": "修正",
          "text": "Fixed self-hosted runners with --use-anthropic-git-proxy deleting a non-empty directory named by GIT_CONFIG_GLOBAL at startup: the runner now keeps it, ignores the variable and warns"
        },
        {
          "kind": "追加",
          "text": "Fixed claude mcp add and claude mcp remove with project scope deleting other top-level keys from .mcp.json, such as $schema or another tool's servers"
        },
        {
          "kind": "修正",
          "text": "Fixed /export overwriting an existing file without asking: the dialog now asks, and /export <name> keeps the file and says to run /export"
        },
        {
          "kind": "修正",
          "text": "Fixed a command you had allowed still running after you pressed Stop, when the approval arrived after a restart, in cloud and self-hosted runner sessions with no feature flags loaded"
        },
        {
          "kind": "修正",
          "text": "Fixed Enter closing /teleport's load error screen"
        },
        {
          "kind": "修正",
          "text": "Fixed a click followed by Enter in /plugin installing or disabling a plugin"
        },
        {
          "kind": "修正",
          "text": "Fixed a half-typed ! command running on an extra Enter after the usage limit menu"
        },
        {
          "kind": "修正",
          "text": "Fixed some --disallowedTools rules with parentheses in their content"
        },
        {
          "kind": "修正",
          "text": "Fixed auto mode ignoring some wildcard PowerShell allow rules that name a script with .\\, such as PowerShell(.\\scripts\\build.ps1 *)"
        },
        {
          "kind": "修正",
          "text": "Fixed a running Code Mode script in auto mode getting permission prompts and denials once Claude started a second script that auto mode also allowed"
        },
        {
          "kind": "変更",
          "text": "Changed some pre-started background sessions to be discarded after an account change"
        },
        {
          "kind": "変更",
          "text": "Changed a workflow paused at a usage limit in the terminal to stay paused after a login, until the earlier login returns or you type a prompt"
        },
        {
          "kind": "修正",
          "text": "Fixed a nested claude with its own token being refused by forceLoginOrgUUID: commands that don't get the session's token no longer get its CLAUDE_CODE_OAUTH_SCOPES; set it on any that need it"
        },
        {
          "kind": "修正",
          "text": "Fixed headless sessions losing stored messages on resume when a message was sent again with the same UUID after the process was killed"
        },
        {
          "kind": "修正",
          "text": "Fixed cases where a session resumed after an empty reply or a killed command lost an answer, or brought back a rewound prompt, after another crash or a move to the background"
        },
        {
          "kind": "修正",
          "text": "Fixed a remote session forgetting messages sent after Stop was pressed during a restart, if Claude Code then crashed"
        },
        {
          "kind": "修正",
          "text": "Fixed tasks created after /clear being lost, and cleared tasks coming back, when a cloud or self-hosted runner session with no feature flags loaded resumed later"
        },
        {
          "kind": "修正",
          "text": "Fixed a compaction right after a reply cut at the output token limit losing that reply's tool call and its result"
        },
        {
          "kind": "修正",
          "text": "Fixed a settings change from /config and similar commands failing to save with no warning; a line under the prompt now says so"
        },
        {
          "kind": "修正",
          "text": "Fixed /rewind closing without a word when some files could not be restored"
        },
        {
          "kind": "修正",
          "text": "Fixed pasted images being dropped when the prompt starts with a file path such as /tmp/a.txt"
        },
        {
          "kind": "修正",
          "text": "Fixed agents passed with --agents being lost once plugins loaded or reloaded"
        },
        {
          "kind": "修正",
          "text": "Fixed a plugin's agent being dropped when resuming a session from the --resume picker"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Code refusing to start when https_proxy or HTTPS_PROXY is a bare host:port and neither its input nor its output is a terminal (the desktop app, an SDK, cron)"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Code on Linux sometimes returning to the shell while restarting itself at startup, such as after the first sign-in to a Claude apps gateway or when turning on Code Mode"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p hanging before its first request when the fetch of a model's settings stalled, such as at a proxy; it now goes on without them after 10 seconds"
        },
        {
          "kind": "修正",
          "text": "Fixed the screen staying blank or frozen after a brief out-of-memory error"
        },
        {
          "kind": "修正",
          "text": "Fixed a rare display fault that could freeze the screen or end the session"
        },
        {
          "kind": "修正",
          "text": "Fixed cloud sessions breaking when a program left thousands of connections open to the session's network proxy"
        },
        {
          "kind": "修正",
          "text": "Fixed a turn hanging when a mod's $.model.complete or $.model.classify call met a usage limit: the call now gets the API's error at once; mods should handle that error"
        },
        {
          "kind": "修正",
          "text": "Fixed stalls on a compaction reply with thousands of unclosed tags and on some very long WebFetch URLs; WebFetch now refuses a URL over 2,000 characters before any permission prompt"
        },
        {
          "kind": "修正",
          "text": "Fixed a message with thousands of @ mentions stalling before Claude replies; only the first 100 mentions are now looked up as files"
        },
        {
          "kind": "修正",
          "text": "Fixed the prompt freezing after rejecting a write to a very large file; a rejected write now shows a short preview"
        },
        {
          "kind": "修正",
          "text": "Fixed a crash when a burst of keys reached the search box in /plugin"
        },
        {
          "kind": "修正",
          "text": "Fixed a false crash report and exit code when a suspended session resumes, or at exit, where a Linux security policy blocks a process from signalling itself"
        },
        {
          "kind": "修正",
          "text": "Fixed remote MCP servers staying disconnected after a longer outage such as a VPN drop: most servers on other machines reached by hostname over https are now retried in the background for about a day"
        },
        {
          "kind": "修正",
          "text": "Fixed Edit refusing with \"File has not been read yet\" after a compaction on unchanged files outside the project that Claude had already read in full"
        },
        {
          "kind": "修正",
          "text": "Fixed Grep repeating or skipping results when paging with head_limit and offset; content and count results are now sorted by file path"
        },
        {
          "kind": "修正",
          "text": "Fixed Read failing on Jupyter notebooks that contain an output of an unknown type"
        },
        {
          "kind": "修正",
          "text": "Fixed NotebookEdit removing the notebook file's final newline"
        },
        {
          "kind": "修正",
          "text": "Fixed the Read tool reporting 512KB instead of the real size when a file of 10 MB or more is too large to read at once"
        },
        {
          "kind": "修正",
          "text": "Fixed the Bash tool's diff of changed files not naming files that are binary, too large or too many to show"
        },
        {
          "kind": "修正",
          "text": "Fixed artifact publishes failing with \"the source file changed between approval and publish\" when a synced or remote-backed folder had only changed the file's timestamp"
        },
        {
          "kind": "追加",
          "text": "Fixed a new artifact that you approved being refused in a cloud scheduled task's session, in organizations that require approval of each new artifact"
        },
        {
          "kind": "追加",
          "text": "Fixed a new artifact being refused after an app built on the Agent SDK approved it, in organizations that require approval of each new artifact"
        },
        {
          "kind": "修正",
          "text": "Fixed /artifacts showing part of your list, or \"No artifacts yet\", when a request for more of the list failed: it now tries again, then warns if it can't load the whole list"
        },
        {
          "kind": "修正",
          "text": "Fixed in-process agent teammates on a different model from the lead compacting at the lead's context limit and on the wrong model; they now use their own limit and model, at that model's rate"
        },
        {
          "kind": "修正",
          "text": "Fixed a finished subagent resuming on the model and effort of a sibling subagent that messaged it"
        },
        {
          "kind": "修正",
          "text": "Fixed the main conversation not being told a background agent had finished when the subagent that started it ended by itself without reading the result, outside auto mode"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude reporting a background agent as still running when it had waited 30 seconds or more on a permission prompt in the desktop app, on the web and in the SDK"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude not being told in auto mode when a background agent's reply to a follow-up message was dropped, and reduced repeat wake-ups there from agents waiting on background commands"
        },
        {
          "kind": "修正",
          "text": "Fixed the desktop app, Claude Code on the web and VS Code showing a raw task notification as a subagent's prompt after its background task woke it"
        },
        {
          "kind": "修正",
          "text": "Fixed messages sent from another session with \"later\" priority joining the running turn, instead of waiting for it to end, in Remote Control and Claude Desktop sessions"
        },
        {
          "kind": "修正",
          "text": "Fixed messages to cloud and Remote Control sessions being reported as failed with a stale address after a timeout or rate limit; Claude now says when a message may have arrived"
        },
        {
          "kind": "修正",
          "text": "Fixed cloud sessions giving no error when a UserPromptSubmit hook blocks a message sent while Claude works"
        },
        {
          "kind": "修正",
          "text": "Fixed failing hooks showing nothing: SubagentStop in background agents, SessionEnd at /clear and /resume, and CwdChanged and FileChanged in fullscreen"
        },
        {
          "kind": "修正",
          "text": "Fixed a Stop hook that failed to run being shown as having reported a problem"
        },
        {
          "kind": "修正",
          "text": "Fixed focus view keeping a finished reply hidden while a Stop hook was running"
        },
        {
          "kind": "追加",
          "text": "Fixed Claude getting a long managed PostToolUse hook output twice when a mod added context to the tool call"
        },
        {
          "kind": "修正",
          "text": "Fixed /model listing the wrong models in some terminal sessions when a project's .claude/settings.json sets ANTHROPIC_BASE_URL to an LLM gateway"
        },
        {
          "kind": "修正",
          "text": "Fixed /statusline writing to ~/.claude/settings.json when CLAUDE_CONFIG_DIR points to another folder"
        },
        {
          "kind": "修正",
          "text": "Fixed claudeMdExcludes patterns on Windows not matching a path whose drive letter is written in the other case"
        },
        {
          "kind": "修正",
          "text": "Fixed claude agents and claude rm refusing to remove a fully pushed session (\"The worktree has unpushed commits\") when its worktree has a file or folder named HEAD at the top level"
        },
        {
          "kind": "修正",
          "text": "Fixed long ListAgents results hiding most sessions on accounts with many cloud or Remote Control sessions: long lists now come in pages"
        },
        {
          "kind": "修正",
          "text": "Fixed slow turns in resumed sessions for organizations with tens of thousands of connector tool permissions"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed claude -p started by a session's script or hook waiting out rate limits, because it inherited the session's own retry setting"
        },
        {
          "kind": "修正",
          "text": "Fixed the spend limit menu reporting a changed limit when the server refused it"
        },
        {
          "kind": "修正",
          "text": "Fixed a second x on a task's details in /tasks stopping the next task too"
        },
        {
          "kind": "修正",
          "text": "Fixed Esc being ignored on a permission prompt that had just appeared"
        },
        {
          "kind": "修正",
          "text": "Fixed lists that load their rows late sometimes ignoring Enter and the arrow keys"
        },
        {
          "kind": "修正",
          "text": "Fixed /autofix-pr holding the keyboard after Esc while it stopped the cloud session; the dialog now closes at once, and a stop that fails is reported afterwards with a link"
        },
        {
          "kind": "修正",
          "text": "Fixed a blank screen and stray mouse codes in the shell after quitting with ctrl+c just after ← opens the agents view"
        },
        {
          "kind": "修正",
          "text": "Fixed Ctrl+C right after the trust question leaving the terminal in fullscreen"
        },
        {
          "kind": "修正",
          "text": "Fixed the shell flashing on screen when ← opens the agents view in fullscreen mode"
        },
        {
          "kind": "修正",
          "text": "Fixed terminal display faults: most scrambled scrollback in Ghostty on resize, link addresses hidden in Windows Terminal under old tmux and in VTE 0.50.0, and no selection highlight with 16 colors"
        },
        {
          "kind": "修正",
          "text": "Fixed some garbled rows in tmux with allow-passthrough on inside kitty, Ghostty or iTerm2"
        },
        {
          "kind": "追加",
          "text": "Fixed /mcp saying no servers were configured after one was added during a session or declined; it now says what to do"
        },
        {
          "kind": "修正",
          "text": "Fixed /hooks leaving out hooks given by --settings"
        },
        {
          "kind": "修正",
          "text": "Fixed the / menu listing a row for each skill of the same name, though every row ran the first"
        },
        {
          "kind": "修正",
          "text": "Fixed /teleport showing no message when the chosen session failed to resume"
        },
        {
          "kind": "修正",
          "text": "Fixed n and N in transcript search skipping matches"
        },
        {
          "kind": "修正",
          "text": "Fixed cancelling a transcript search (ctrl+o, then /) in a long session landing far from where the search started"
        },
        {
          "kind": "修正",
          "text": "Fixed up and down losing the cursor's column over a short or blank line"
        },
        {
          "kind": "修正",
          "text": "Fixed Tab in shell mode filling in a file name after &&, ; or |, where a command goes"
        },
        {
          "kind": "修正",
          "text": "Fixed the selected session leaving the screen in claude --resume and /resume when branch names or folder paths are long"
        },
        {
          "kind": "修正",
          "text": "Fixed the MCP tool list in /mcp and /plugin losing your place when going back from a tool"
        },
        {
          "kind": "修正",
          "text": "Fixed /resume listing one session fewer than the window has room for, and a 'Resend your message' hint after most spend caps, where resending can't help"
        },
        {
          "kind": "修正",
          "text": "Fixed an MCP server's long question being cut off after one row, text fields hiding long pastes with no sign, and a doubled divider line in /plugin's options and /login's Bedrock and Vertex steps"
        },
        {
          "kind": "修正",
          "text": "Fixed the \"+N lines\" count being too high for command output with links or colors, and the transcript's ? help hiding how to exit in a short window"
        },
        {
          "kind": "修正",
          "text": "Fixed Ctrl+C twice not closing /chrome from its browser list"
        },
        {
          "kind": "修正",
          "text": "Fixed a number and Enter typed too early at an agent's plan approval in screen reader mode causing the next number to be dropped too"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude trying to read design system token files that do not exist when starting a deck or design"
        },
        {
          "kind": "修正",
          "text": "Fixed exit not saying that a worktree was kept"
        },
        {
          "kind": "修正",
          "text": "Fixed /hooks help naming input fields that do not exist"
        },
        {
          "kind": "修正",
          "text": "Fixed question dialogs naming ctrl+g after the external editor key was rebound"
        },
        {
          "kind": "修正",
          "text": "Fixed two sign-in error messages that pointed to the Claude subscription option on computers where forceLoginMethod is set to console"
        },
        {
          "kind": "修正",
          "text": "Fixed /config saying the dialog was dismissed instead of \"Set theme to …\" after changing the theme"
        },
        {
          "kind": "改善",
          "text": "Bug fixes and reliability improvements"
        },
        {
          "kind": "改善",
          "text": "Improved the speed of a session's first Bash command: shell start-up files may now run before it's approved, even if it's refused; set CLAUDE_CODE_DISABLE_SHELL_HEAD_START=1 to turn this off"
        },
        {
          "kind": "改善",
          "text": "Improved commits on newer models and in PowerShell: Claude is now told not to commit files that likely contain secrets"
        },
        {
          "kind": "改善",
          "text": "Improved sandboxed shell commands: Claude now sees when a command exempt from the sandbox stayed in it because its permission check relied on the sandbox"
        },
        {
          "kind": "改善",
          "text": "Improved the refusal for shell commands with no rm that the dangerous rm check can't parse, so Claude can resend harmless ones in plain syntax instead of giving up"
        },
        {
          "kind": "改善",
          "text": "Improved resuming very long sessions: a transcript read that ends early is now retried once, so messages are lost less often"
        },
        {
          "kind": "改善",
          "text": "Improved subagent answers that hit the output token limit twice: they now more often come back whole or say up front that they are partial"
        },
        {
          "kind": "改善",
          "text": "Improved long replies on unrecognized models: a reply cut at 32,000 output tokens now continues with a limit of 128,000"
        },
        {
          "kind": "改善",
          "text": "Improved the reminder about a completed subagent after compaction: if Claude can't read the agent's output file, it is now told to ask the agent with SendMessage"
        },
        {
          "kind": "改善",
          "text": "Improved the warning shown when an API key and an Anthropic profile are both set: it now says which one is in use and how to switch to the profile"
        },
        {
          "kind": "改善",
          "text": "Improved /plugin: the question before removing a marketplace now says that its plugins' settings and saved data are deleted, and a marketplace's page no longer shows another marketplace's error"
        },
        {
          "kind": "改善",
          "text": "Windows: Improved start-up time with no Git Bash and no pwsh on PATH by checking PowerShell's standard install locations at once; System32's powershell.exe now wins over one earlier on PATH"
        },
        {
          "kind": "改善",
          "text": "Improved startup time on Windows when PATH points to Git for Windows' bin folder, by starting git.exe directly instead of through its launcher"
        },
        {
          "kind": "改善",
          "text": "Windows: Improved PowerShell tool speed by up to about half a second per command"
        },
        {
          "kind": "変更",
          "text": "Improved how soon the Bash tool's diff of changed files is ready in auto and bypass permissions modes"
        },
        {
          "kind": "改善",
          "text": "Improved speed of the Bash permission check on very deeply nested missing paths on macOS and Linux, and of secret masking on very long text with a URL"
        },
        {
          "kind": "改善",
          "text": "Improved transcript search to find text in edits and written files"
        },
        {
          "kind": "改善",
          "text": "Improved speed of reading large PNG images, and the quality of the JPEG sent in their place"
        },
        {
          "kind": "改善",
          "text": "Improved the Artifact tool to read an uploaded file by the address the artifact's page shows; other forms still fail, most with a message that says to read uploads one per call, by id"
        },
        {
          "kind": "改善",
          "text": "Improved the Artifact tool to ignore prompt, limit and label on some calls that do not use them instead of failing the call"
        },
        {
          "kind": "改善",
          "text": "Improved MCP server pages in /mcp: local, remote and agent servers share one layout, menus end in Back, and actions are no longer numbered outside screen reader mode; use the arrow keys and Enter"
        },
        {
          "kind": "改善",
          "text": "Improved narrow terminals: /status, forms and detail screens lay out better, /model and /effort fit at about 40 columns, and key hints such as ←/→ to adjust stay"
        },
        {
          "kind": "改善",
          "text": "Improved /install-github-app: the repository, secret and API key steps use the standard list and keys, with shorter messages, a spinner and clearer errors"
        },
        {
          "kind": "改善",
          "text": "Improved /desktop: the download question is a standard list instead of y/n"
        },
        {
          "kind": "変更",
          "text": "Changed ExitWorktree to ask before removing a worktree that may hold unsaved work; refused in don't-ask mode or with nobody to answer, unless an allow rule, auto or bypass permissions mode allows it"
        },
        {
          "kind": "追加",
          "text": "Changed claude mcp add --scope project to stop, instead of overwriting the file, when .mcp.json lists its servers at the top level with no mcpServers key"
        },
        {
          "kind": "変更",
          "text": "Changed the arrow keys on most permission prompts to stop at No instead of wrapping around; a number past the last answer moves to No"
        },
        {
          "kind": "変更",
          "text": "Changed path checks to refuse some symbolic links"
        },
        {
          "kind": "変更",
          "text": "Changed what counts as inside a working directory, so some paths now ask for permission"
        },
        {
          "kind": "変更",
          "text": "Changed permissions.blockReadsOutsideWorkingDirectories to ask about more Bash commands in bypass and auto modes, and to deny some in auto mode"
        },
        {
          "kind": "変更",
          "text": "Changed permissions.blockReadsOutsideWorkingDirectories to refuse more Bash commands that name a path under a Read or Edit deny rule, where it used to ask"
        },
        {
          "kind": "変更",
          "text": "Changed auto mode's notice about falling back to billed classifier requests to say that an upcoming release removes the fallback; each action it would have checked will be asked about or denied"
        },
        {
          "kind": "変更",
          "text": "Changed auto mode to ignore more allow rules that run any package, like Bash(pnpm dlx *), and path or version forms of ones it already ignored (/usr/bin/npm run:*); the safety check decides those"
        },
        {
          "kind": "変更",
          "text": "Changed /sandbox and most /config value lists to be unnumbered outside screen reader mode; use the arrow keys and Enter"
        },
        {
          "kind": "変更",
          "text": "Changed Bash commands whose variables expand to very long text to be denied, with a message that says to use shorter values or a file"
        },
        {
          "kind": "変更",
          "text": "Changed the PowerShell tool to ask before one more command, even under a rule naming it; if nothing answers, it's refused unless a whole-tool rule, auto mode or bypass permissions mode allows it"
        },
        {
          "kind": "変更",
          "text": "Changed a subagent resumed by a sibling's message to follow the session's permission settings; it may now ask, or be refused where nobody can answer"
        },
        {
          "kind": "変更",
          "text": "Changed --worktree with a relative --add-dir beside the launch folder to give the Bash sandbox that folder, not one beside the worktree"
        },
        {
          "kind": "変更",
          "text": "Changed some --worktree starts with a relative --add-dir above the launch folder, such as .., to give the Bash sandbox, and a --bg session, only the worktree"
        },
        {
          "kind": "変更",
          "text": "Changed Claude in Chrome to refuse uploading some credential files; attach those to the page yourself"
        },
        {
          "kind": "追加",
          "text": "Changed artifact approval in organizations that require it for each new artifact: an artifact that only a plugin created or allowed can be refused"
        },
        {
          "kind": "追加",
          "text": "Changed sessions with nobody to ask to refuse a new artifact at once, with no permission prompt, in organizations that require approval of each one"
        },
        {
          "kind": "変更",
          "text": "Changed the Artifact tool to refuse calls once settings turn Artifacts off, in sessions already running too"
        },
        {
          "kind": "変更",
          "text": "Changed the Artifact publish prompt to stop offering \"don't ask again\" in subagents and after a background task result, someone else's message or a compaction"
        },
        {
          "kind": "変更",
          "text": "Changed claude plugin eval to keep its deny rules over a plugin's permission hook, and to flag calls the hook let through"
        },
        {
          "kind": "変更",
          "text": "Changed MCP server logs to record the mode, action, and field names of elicitation requests and hook answers, not their full contents"
        },
        {
          "kind": "変更",
          "text": "Changed most prompts to ignore answers other than Esc for a moment after resuming with fg"
        },
        {
          "kind": "変更",
          "text": "Changed Code Mode to no longer refuse to start when an installed mod hooks tool calls; an administrator can still keep Code Mode off in managed settings"
        },
        {
          "kind": "変更",
          "text": "Changed subagents launched without a model to stay on the model they started on when resumed, including after /model"
        },
        {
          "kind": "変更",
          "text": "Changed the first subagent on a model to wait up to 1.5 seconds (10 in claude -p) for that model's settings from Anthropic, instead of starting without them"
        },
        {
          "kind": "変更",
          "text": "Changed restarted background subagents, and turns that start by themselves, to wait for plugins to load"
        },
        {
          "kind": "変更",
          "text": "Changed prompt history to leave out most launch prompts of sessions that another Claude Code session started, such as claude --bg run by Claude"
        },
        {
          "kind": "変更",
          "text": "Changed subagent progress summaries in terminal sessions on Amazon Bedrock, Google Vertex AI and Microsoft Foundry to be written from short notes, not the whole conversation, using far fewer tokens"
        },
        {
          "kind": "変更",
          "text": "Changed non-interactive (-p) mode to run fewer git commands before the first request"
        },
        {
          "kind": "変更",
          "text": "Changed first-run setup to skip terminal setup in remote VS Code, Cursor and Devin Desktop sessions, where it cannot change settings"
        },
        {
          "kind": "変更",
          "text": "Changed fullscreen text selection to leave out the glyph of system, thinking and inbound message lines"
        },
        {
          "kind": "変更",
          "text": "Changed Anthropic-hosted cloud sessions to ignore more of a repository's flag and plugin delivery settings; its CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC now acts at most as DISABLE_TELEMETRY"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added \"Claude Code: Add to Chat\" to the Explorer's right-click menu, which @-mentions the selected files and folders in the chat"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the permission prompt not showing the reason that a PreToolUse hook gives when it asks for confirmation (anthropics/claude-code#85950)"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed long tool and file names being cut off in a permission prompt's title"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a terminal session's diff showing the previous proposed edit after you typed in it and Claude edited the same file again"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Escape also stopping Claude's response when it closes the feedback or \"Build a custom style\" dialog, the @-mention menu, the model, mode or \"+\" menu, or another popup"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved speed when Claude makes several edits in a row: queued edits share one wait for new problems; a problem may be reported with a later edit"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved @-mention file search speed in large workspaces when rg is on your PATH; results now rank much as in the terminal, with less tolerance for typos"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved startup: the model picker is ready at once in folders opened for the first time, empty windows and worktrees, except on third-party providers"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed a chat edit's diff to stay open and keep asking for approval when a terminal session in the same window sends a prompt"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Removed unused tools from the IDE connection (openFile, saveDocument, getOpenEditors and related)"
        }
      ]
    },
    {
      "version": "2.1.326",
      "items": [
        {
          "kind": "追加",
          "text": "Added support for turning on Code Mode while agent teams are enabled; if you already turned it on, sessions with teams on now start in Code Mode"
        },
        {
          "kind": "追加",
          "text": "Added a startup warning when an --allowedTools, --disallowedTools or --tools value has an entry that doesn't look like a complete rule"
        },
        {
          "kind": "追加",
          "text": "Added a message explaining why MCP servers stop loading when an administrator adds managed-mcp.json during a session"
        },
        {
          "kind": "追加",
          "text": "Added a row to /status that says when your provider or an environment variable such as DISABLE_TELEMETRY turns features off"
        },
        {
          "kind": "追加",
          "text": "Added a note in /plugin and claude plugin list when a malformed plugin.json field such as author or homepage is ignored"
        },
        {
          "kind": "追加",
          "text": "Added Ctrl+O to show hidden startup notices"
        },
        {
          "kind": "追加",
          "text": "Added a hint in the empty prompt that says what to do after a request fails"
        },
        {
          "kind": "追加",
          "text": "Added an esc to stop footer hint in a subagent's view where Esc would stop it"
        },
        {
          "kind": "追加",
          "text": "Added OTEL_RESOURCE_INCLUDE_HOST to include host.name and host.id in OpenTelemetry resource attributes (off by default)"
        },
        {
          "kind": "追加",
          "text": "Added overflowX=\"scroll\" on a mod's Box, and maxLines and wrap=\"clip\" on its Text"
        },
        {
          "kind": "修正",
          "text": "Fixed cp of a file being refused when only its source was covered by an Edit deny rule"
        },
        {
          "kind": "修正",
          "text": "Fixed Bash commands that delete or overwrite files (find -delete, cat a > b, sort -o) being summed up in the transcript as a search or a read"
        },
        {
          "kind": "修正",
          "text": "Fixed a misleading \"Dangerous rm operation\" warning in the Bash permission prompt on some commands with no rm that Claude Code can't read reliably"
        },
        {
          "kind": "修正",
          "text": "Fixed background sessions losing the LLM gateway your shell exported after a crash, after a reopen from another folder, or when the background service lacks it: they now stop before any model request"
        },
        {
          "kind": "修正",
          "text": "Fixed the background service ending your own processes, such as an SSH login, when a process number on its list had been reused by another user's process"
        },
        {
          "kind": "追加",
          "text": "Fixed rules added in /permissions or at a main-conversation tool prompt, and /add-dir folders, looking saved when the settings file couldn't be written; the terminal now warns and names it"
        },
        {
          "kind": "修正",
          "text": "Fixed a failed MCP headersHelper, or one not run in an untrusted folder, making other sessions start without that server, for most servers with no stored OAuth refresh token"
        },
        {
          "kind": "修正",
          "text": "Fixed managed settings with certain key names stopping Claude Code from starting or affecting other managed files"
        },
        {
          "kind": "修正",
          "text": "Fixed settings files with values nested thousands of levels deep crashing Claude Code or applying only some of the time; values past 64 levels are now dropped with a warning"
        },
        {
          "kind": "修正",
          "text": "Fixed a settings file saved with an error mid-session being skipped silently; a warning now names the file"
        },
        {
          "kind": "修正",
          "text": "Fixed the subagent model set in managed settings not applying in Claude Desktop's Code tab; it now overrides your own, as in a terminal, unless those settings also pick a provider or gateway"
        },
        {
          "kind": "修正",
          "text": "Fixed sandboxed commands failing to start on Linux when the home or config directory is reached through a symlink into /net and sandbox settings deny reads of it"
        },
        {
          "kind": "修正",
          "text": "Fixed empty placeholder files, including .git/config.lock, sometimes being left in the project on Linux when Claude Code was stopped during a sandboxed command"
        },
        {
          "kind": "修正",
          "text": "Fixed Up then Enter answering Yes at the folder trust prompt shown under an already trusted parent folder"
        },
        {
          "kind": "修正",
          "text": "Fixed an extra Enter at the end of setup accepting the offer to make auto mode the default"
        },
        {
          "kind": "修正",
          "text": "Fixed a message typed over the startup auto mode offer being lost, and its Enter accepting the offer"
        },
        {
          "kind": "修正",
          "text": "Fixed a note typed on a permission prompt being sent to Claude after Tab had hidden it"
        },
        {
          "kind": "修正",
          "text": "Fixed PreToolUse hooks in managed settings leaving no OpenTelemetry tool_decision event or permission_denials entry when they refused a direct tool call"
        },
        {
          "kind": "修正",
          "text": "Fixed letters typed over /sandbox or a delete question in /permissions moving the selection"
        },
        {
          "kind": "修正",
          "text": "Fixed resumed sessions losing recent turns after a crash when the previous turn ended with an empty reply"
        },
        {
          "kind": "修正",
          "text": "Fixed resumed sessions losing earlier conversation history when Claude Code ran low on memory"
        },
        {
          "kind": "追加",
          "text": "Fixed a re-sent file overwriting Claude's changed copy in Remote Control and cloud sessions on Linux with no feature flags loaded: the copy moves to a .kept- folder, or the new file isn't saved"
        },
        {
          "kind": "修正",
          "text": "Fixed a background session being killed and its request lost when you opened, stopped or removed the older session whose conversation it had resumed"
        },
        {
          "kind": "修正",
          "text": "Fixed claude purge hiding its prompts when stdout is redirected, where one unseen Enter could delete a project's data; they now show on the terminal"
        },
        {
          "kind": "修正",
          "text": "Fixed the spend limit menu removing the monthly limit without asking when Backspace and Enter were pressed as it opened"
        },
        {
          "kind": "修正",
          "text": "Fixed /rewind restoring only some files after running /branch twice while a slow backup copy was still running"
        },
        {
          "kind": "修正",
          "text": "Fixed /rewind saying \"No code changes\" when a shell command changed files it can't restore; a turn whose changes weren't tracked now reads \"Code changes unknown\""
        },
        {
          "kind": "修正",
          "text": "Fixed /rewind: Esc now cancels its summary, its list shows more than one past prompt in fullscreen, and a long prompt no longer hides its warning about losing later file changes"
        },
        {
          "kind": "修正",
          "text": "Fixed Ctrl+C or Ctrl+D twice in /skills quitting Claude Code and dropping changes; it now saves and closes the panel"
        },
        {
          "kind": "修正",
          "text": "Fixed the usage limit menu erasing your draft and opening while you were typing"
        },
        {
          "kind": "修正",
          "text": "Fixed pasted text and images being dropped when ↑ recalls a draft cleared with Esc Esc"
        },
        {
          "kind": "修正",
          "text": "Fixed an edited typed answer to Claude's question sending the old text when you moved on without pressing Enter"
        },
        {
          "kind": "修正",
          "text": "Fixed going back to a question you answered from its list putting the cursor on the first option, where Enter replaced your answer"
        },
        {
          "kind": "修正",
          "text": "Fixed /feedback and /bug sending the report when you typed a space on the confirmation screen, and losing the typed report after Ctrl+O or Ctrl+Z"
        },
        {
          "kind": "修正",
          "text": "Fixed a prompt typed after --add-dir, --allowedTools or another list option being dropped without a message"
        },
        {
          "kind": "修正",
          "text": "Fixed /plan <description> ignoring the description when plan mode was already on"
        },
        {
          "kind": "修正",
          "text": "Fixed valid PDFs being dropped from the conversation after the API rejected a different PDF read in the same batch"
        },
        {
          "kind": "修正",
          "text": "Fixed a session ending after a single failed memory allocation while drawing the screen"
        },
        {
          "kind": "修正",
          "text": "Fixed compaction on Bedrock, Vertex and Foundry, and with telemetry turned off, sometimes replying to one of your messages instead of summarizing, or leaving Claude's last reply out of the summary"
        },
        {
          "kind": "修正",
          "text": "Fixed image-heavy sessions on Vertex AI getting stuck on a 400 error about the request size exceeding a 30 MB limit, instead of compacting and retrying"
        },
        {
          "kind": "修正",
          "text": "Fixed an error when max_tokens exceeded the model's limit: Claude Code now retries the request with the maximum the Anthropic API reports"
        },
        {
          "kind": "修正",
          "text": "Fixed grep in the Bash tool silently skipping some text files"
        },
        {
          "kind": "修正",
          "text": "Fixed a crashed Node or Python hook showing only the first line of its stack trace; the error is now shown, and Ctrl+O shows up to 10,000 characters of the output"
        },
        {
          "kind": "追加",
          "text": "Fixed /goal clear or a new /goal not sticking when typed while Stop hooks were running and background work was still in progress"
        },
        {
          "kind": "修正",
          "text": "Fixed the automatic session recap being sent after a reply billed to usage credits; /recap still works"
        },
        {
          "kind": "修正",
          "text": "Fixed auto mode staying on its local classifier, which counts toward usage, because of a stale saved value, such as one from an older Claude Code"
        },
        {
          "kind": "修正",
          "text": "Fixed \"Sign in with your Console account\" in /login replacing your Claude subscription login when the browser sign-in used your Claude plan instead of a Console organization"
        },
        {
          "kind": "修正",
          "text": "Fixed /login ending on \"Login successful\" while an approved ANTHROPIC_API_KEY was still used; it now says requests still use the key"
        },
        {
          "kind": "修正",
          "text": "Fixed \"Not logged in\" staying after turning on the API key in /config; \"Not logged in\", /login and /status now name an unused ANTHROPIC_API_KEY"
        },
        {
          "kind": "修正",
          "text": "Fixed claude auth logout leaving credentials behind, and token refresh failing, when only a Console profile's credentials are on a drive that rejects folder timestamps"
        },
        {
          "kind": "修正",
          "text": "Fixed a past conversation resumed from agent view being sent on the background service's sign-in when the service doesn't have the terminal's API key or token"
        },
        {
          "kind": "修正",
          "text": "Fixed model requests failing on a one-off authentication error (401) in Claude Desktop's Code tab: they are now sent once more first"
        },
        {
          "kind": "修正",
          "text": "Fixed forceLoginOrgUUID and forceRemoteSettingsRefresh startup errors telling you to sign in again when a network block page (HTTP 403) was the cause"
        },
        {
          "kind": "修正",
          "text": "Fixed claude auth login not showing a pasted sign-in code, so a wrong paste couldn't be seen or corrected before Enter"
        },
        {
          "kind": "修正",
          "text": "Fixed /login and claude setup-token showing nothing after you submit a pasted code; they now show \"Finishing sign-in…\""
        },
        {
          "kind": "修正",
          "text": "Fixed Esc doing nothing while the first-run sign-in waits for the browser or a pasted code; it now goes back one screen"
        },
        {
          "kind": "修正",
          "text": "Fixed /logout in fullscreen mode exiting without leaving the logged-out message on screen"
        },
        {
          "kind": "修正",
          "text": "Fixed the shell prompt being drawn over the last screen after quitting with Ctrl+C or Ctrl+D at a sign-in or first-run step"
        },
        {
          "kind": "修正",
          "text": "Fixed Ctrl+C twice doing nothing on the first-run theme choice, and freezing the terminal on setup screens or a background session at its startup question"
        },
        {
          "kind": "修正",
          "text": "Fixed your OFF answer to the updated terms being replaced when keys were typed while it was saving, at startup and in /privacy-settings"
        },
        {
          "kind": "修正",
          "text": "Fixed the /privacy-settings toggle sometimes saving the opposite of what the screen showed on a quick double press, changing your setting on keys pressed after Esc, and not saying when a save failed"
        },
        {
          "kind": "修正",
          "text": "Fixed /privacy-settings saving your choice on the wrong account after signing in to a different account in another terminal"
        },
        {
          "kind": "修正",
          "text": "Fixed /privacy-settings saying \"set to true\" when you picked OFF right after ON"
        },
        {
          "kind": "修正",
          "text": "Fixed skills and slash commands failing to load in Code Mode under auto mode when an inline ! command needs approval; Claude is now asked to run it"
        },
        {
          "kind": "修正",
          "text": "Fixed background subagents started in Code Mode failing when they preload a skill with an inline ! command"
        },
        {
          "kind": "修正",
          "text": "Fixed mods being unable to use Bash, Read and other tools through $.tool.call and $.tool.check in Code Mode"
        },
        {
          "kind": "修正",
          "text": "Fixed parallel MCP tool calls reading another call's saved result when two long results arrived in the same millisecond (anthropics/claude-code#105138)"
        },
        {
          "kind": "修正",
          "text": "Fixed tool search sometimes loading another MCP server's tool when asked for a tool by its exact name; you may be asked again for that tool"
        },
        {
          "kind": "修正",
          "text": "Fixed MCP prompts disappearing when two servers have nearly identical names"
        },
        {
          "kind": "修正",
          "text": "Fixed a tool call to an MCP server that an SDK host had just removed reconnecting to it, or reporting that it needs authentication"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude not being told that a remote MCP server's question was declined when the server then failed the tool call"
        },
        {
          "kind": "修正",
          "text": "Fixed MCP tools with a root anyOf or oneOf showing Claude only the first branch's form of an argument; text such as 42 can now arrive as a number where another branch takes one"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude not being told when an approved MCP resource tool was unavailable after a cloud session's worker was replaced"
        },
        {
          "kind": "修正",
          "text": "Fixed /mcp not showing why a local (stdio) MCP server failed to start"
        },
        {
          "kind": "修正",
          "text": "Fixed Esc doing nothing while an MCP server reconnects: Esc, or Ctrl+C pressed twice, now closes the wait and the reconnect continues in the background"
        },
        {
          "kind": "修正",
          "text": "Fixed Enable in /mcp showing no progress for a slow server, and a second Enter disabling it again"
        },
        {
          "kind": "修正",
          "text": "Fixed claude mcp add-json answering most mistakes with \"Invalid configuration: : Invalid input\"; it now says what to change"
        },
        {
          "kind": "修正",
          "text": "Fixed the Ctrl+C hint on a background MCP task's question saying \"cancel\" when the second press leaves the question to answer later"
        },
        {
          "kind": "修正",
          "text": "Fixed pressing c to copy an MCP sign-in URL leaving a stray c in the paste field"
        },
        {
          "kind": "修正",
          "text": "Fixed Tab and Shift+Tab not moving between fields in an MCP server's input form, and a required field there keeping its tick after being emptied"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed a session disconnecting mid-reply when the server was briefly unavailable"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed the QR code in /remote-control being cut off in short terminal windows such as 80×24"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed terminal sessions showing as idle on your phone while background subagents were still running; Stop on your phone or the web now ends them together with the turn"
        },
        {
          "kind": "修正",
          "text": "Fixed Remote Control showing a session as running while it waited on a prompt that can only be answered in the terminal, and as idle when turned on while a tool was running"
        },
        {
          "kind": "修正",
          "text": "Fixed a reply in a remote session running again after a restart when Stop had been pressed while Claude Code was restarting"
        },
        {
          "kind": "修正",
          "text": "Fixed Stop in cloud and self-hosted runner sessions sometimes waiting for slow MCP servers to connect before taking effect"
        },
        {
          "kind": "修正",
          "text": "Fixed files Claude sends from cloud and Remote Control sessions failing at once when a proxy answers an upload with its own HTTP 502, 504 or 520 to 524; the upload now gets a second try"
        },
        {
          "kind": "修正",
          "text": "Fixed claude.ai chats and Cowork tasks sometimes not sending a file after you chose \"Send it\" at the check for secret keys"
        },
        {
          "kind": "修正",
          "text": "Fixed claude.ai chats and Cowork tasks asking about a plugin file only because it holds a Word, Excel or other zip-type file; such files are now read for secret keys first"
        },
        {
          "kind": "追加",
          "text": "Fixed claude self-hosted-runner asking for new tokens nonstop when a refreshed token was already due, such as when the machine's clock runs ahead"
        },
        {
          "kind": "修正",
          "text": "Fixed /autofix-pr reporting a run as cancelled when its cloud session could not be stopped; it now links the session so you can stop it"
        },
        {
          "kind": "修正",
          "text": "Fixed /teleport hiding a session from its list in narrow terminals"
        },
        {
          "kind": "修正",
          "text": "Fixed artifact publishing refusing files in a background session's temporary folder"
        },
        {
          "kind": "修正",
          "text": "Fixed subagents whose disallowedTools lists Artifact still being offered artifact tools in some cloud sessions"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude calling a just-published artifact private when people with access to its folder can open it"
        },
        {
          "kind": "修正",
          "text": "Fixed the terminal not showing an artifact's link after Claude publishes or updates it"
        },
        {
          "kind": "修正",
          "text": "Fixed the main conversation of a terminal session waiting in silence for a background subagent that another subagent had messaged: it's now told which agent the subagent reports to"
        },
        {
          "kind": "修正",
          "text": "Fixed background agents being told you refused their tool call when a session ended by Ctrl+C twice at the exit dialog, or after an interface crash"
        },
        {
          "kind": "修正",
          "text": "Fixed Up and Esc moving the main conversation's queued messages into the prompt box of a subagent or teammate you are viewing"
        },
        {
          "kind": "修正",
          "text": "Fixed the agent rows under the prompt showing an agent as busy after its turn ended: the row now says what it is waiting on, and /tasks names the subagent behind each background command"
        },
        {
          "kind": "修正",
          "text": "Fixed stopped and failed agents looking like running ones in the agent rows under the prompt, or showing \"Done\" when run in parallel, and a stopped agent's last command still showing \"Running…\""
        },
        {
          "kind": "修正",
          "text": "Fixed an opened background agent showing a normal spinner while its requests were being retried"
        },
        {
          "kind": "修正",
          "text": "Fixed the \"background agents launched\" line stopping at two when Claude starts three or more agents in one reply"
        },
        {
          "kind": "修正",
          "text": "Fixed every earlier turn's \"done\" line showing \"1 shell still running\" while a background task ran"
        },
        {
          "kind": "修正",
          "text": "Fixed subagent tool counts in auto mode including the call that delivers the agent's final report"
        },
        {
          "kind": "修正",
          "text": "Fixed the welcome header outside fullscreen mode showing the session's model while viewing a subagent or teammate that runs on a different model"
        },
        {
          "kind": "修正",
          "text": "Fixed images pasted while viewing a background agent arriving as the text [Image #1]"
        },
        {
          "kind": "修正",
          "text": "Fixed long background agent and background command results wrapping under the bullet instead of lining up with their text"
        },
        {
          "kind": "修正",
          "text": "Fixed claude --worktree showing nothing while a slow worktree is set up"
        },
        {
          "kind": "追加",
          "text": "Fixed the worktree exit dialog counting a new folder as one uncommitted file"
        },
        {
          "kind": "修正",
          "text": "Fixed workflow resume telling Claude every finished agent would be reused after a call failed; Claude is now told how many results were reused and where reuse stopped"
        },
        {
          "kind": "修正",
          "text": "Fixed a hang on malformed glob patterns in settings, plugin marketplace entries and Grep file filters"
        },
        {
          "kind": "修正",
          "text": "Fixed plugin and marketplace requests waiting forever when ALL_PROXY is the only proxy set and the proxy never answers; they now fail after 25 seconds"
        },
        {
          "kind": "修正",
          "text": "Fixed the / menu, /skills and /plugin repeating rows and losing the cursor when two skills or commands in one place share a name"
        },
        {
          "kind": "修正",
          "text": "Fixed search in /resume, /plugin, /permissions and /config ignoring IME input, dictation and fast typing"
        },
        {
          "kind": "修正",
          "text": "Fixed the cursor disappearing after clearing a search on the /plugin Installed tab"
        },
        {
          "kind": "修正",
          "text": "Fixed a mod's Text with wrap=\"truncate-end\" losing rows on the terminal when it holds a line feed"
        },
        {
          "kind": "修正",
          "text": "Fixed /model showing your saved model as \"Default (recommended)\": Default now names your plan's default model, and choosing it in the terminal switches you back to that default"
        },
        {
          "kind": "修正",
          "text": "Fixed a first skill, command or agent created during a session not being found right away"
        },
        {
          "kind": "追加",
          "text": "Fixed /clear --help and other built-in commands running at an idle prompt instead of showing usage; added /help <command>"
        },
        {
          "kind": "修正",
          "text": "Fixed a half-written reply sitting frozen with no spinner while Claude Code retried after a mid-response server error"
        },
        {
          "kind": "修正",
          "text": "Fixed the API retry notice sitting at \"Retrying in 0s\" during the next attempt, now \"retrying…\", and the \"will retry in\" countdown freezing when a reply stalled or with Reduce motion on"
        },
        {
          "kind": "修正",
          "text": "Fixed the transcript dropping a few rows, or the prompt jumping up, as a reply started streaming"
        },
        {
          "kind": "修正",
          "text": "Fixed a line of a long list or code block going missing from scrollback, and text jumping a row, while a response streams"
        },
        {
          "kind": "修正",
          "text": "Fixed a long queued message hiding Claude's reply while it streams, and erasing it from scrollback in the classic renderer"
        },
        {
          "kind": "修正",
          "text": "Fixed fullscreen text jumping when a reply finishes while you're scrolled up or after answering an Edit or Write prompt, and losing your place or jumping turns when resizing"
        },
        {
          "kind": "修正",
          "text": "Fixed the fullscreen transcript going blank when searching or jumping far back, and freezing partway through a fast scroll, in long sessions"
        },
        {
          "kind": "修正",
          "text": "Fixed the pinned prompt in fullscreen showing an older question while a reply streams, and being copied with the reply when you drag a selection past the top"
        },
        {
          "kind": "修正",
          "text": "Fixed the screen going blank and dropping keys after picking a model in /model, and /model <alias> and /effort <level> briefly hiding the prompt and dropping letters typed right after"
        },
        {
          "kind": "修正",
          "text": "Fixed the screen scrambling after /tui default in a long conversation, or when the tui setting changed in another window (anthropics/claude-code#94879)"
        },
        {
          "kind": "修正",
          "text": "Fixed the screen freezing for seconds when showing long newly created files in the permission prompt and the Ctrl+O transcript"
        },
        {
          "kind": "修正",
          "text": "Fixed some very long Bash or PowerShell commands freezing the session for seconds"
        },
        {
          "kind": "追加",
          "text": "Fixed Shift+Enter or Option+Enter pressed right after a paste sending the prompt instead of adding a new line"
        },
        {
          "kind": "修正",
          "text": "Fixed Up, Down, End and mouse clicks putting the cursor on the wrong row of a prompt that wraps"
        },
        {
          "kind": "修正",
          "text": "Fixed undo (Ctrl+_) losing the last words typed when pressed after deleting a line or word"
        },
        {
          "kind": "追加",
          "text": "Fixed code or a diff pasted into a prompt losing its indentation in the transcript, and a pasted diff's added lines showing as removed"
        },
        {
          "kind": "修正",
          "text": "Fixed [Image #N] landing in the middle of a word when typing right after pasting, and a pasted image not being sent after deleting its placeholder and pasting it back with Ctrl+Y"
        },
        {
          "kind": "修正",
          "text": "Fixed asterisks disappearing from your own prompts in the transcript, such as src/**/*.ts or 2*3*4"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p showing nothing in the terminal while it retried an overloaded or failing API request, or when it failed with its text output redirected or captured"
        },
        {
          "kind": "修正",
          "text": "Fixed Windows paths in Claude's responses losing the backslash before folders like .claude or _build"
        },
        {
          "kind": "修正",
          "text": "Fixed bold text showing as raw ** in Japanese, Chinese and Korean replies when it starts or ends with punctuation"
        },
        {
          "kind": "修正",
          "text": "Fixed /memory opening a read-only file with no warning that changes may not save"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude editing ~/.claude/keybindings.json, which has no effect in Claude Desktop, when asked to change a shortcut there"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude saying that an administrator can turn on Claude in Chrome when your organization's policy disables it, in apps that provide its tools such as Claude Desktop's Code tab"
        },
        {
          "kind": "修正",
          "text": "Fixed the suggested next prompt sometimes being a bare tag, such as <signal type=\"empty\" />"
        },
        {
          "kind": "修正",
          "text": "Fixed long command output ending mid-line in the expanded view with no sign it was cut; it now names the saved file"
        },
        {
          "kind": "修正",
          "text": "Fixed collapsed tool lines reading \"Ran\" or \"Called\" while still asking permission, and \"Running…\" or \"Reading…\" again when a panel opened after a call was stopped or refused"
        },
        {
          "kind": "修正",
          "text": "Fixed failed, blocked or refused commands looking like passing ones in a collapsed tool line: it now shows \"· 1 failed\" or says they did not run"
        },
        {
          "kind": "修正",
          "text": "Fixed the \"done\" line showing after a turn that failed or was refused at a permission prompt"
        },
        {
          "kind": "修正",
          "text": "Fixed failed or refused skill and agent calls still showing \"Initializing…\""
        },
        {
          "kind": "修正",
          "text": "Fixed /btw showing only a lead-in such as \"Let me check that file.\" with no notice when the model tried to use a tool (anthropics/claude-code#90314)"
        },
        {
          "kind": "修正",
          "text": "Fixed long /btw answers looking finished and ignoring PgUp, PgDn, Home, End and the mouse wheel"
        },
        {
          "kind": "修正",
          "text": "Fixed /resume search saying \"No sessions match\" for older sessions that exist, and a typed number opening a session instead of searching"
        },
        {
          "kind": "修正",
          "text": "Fixed pressing Ctrl+R again in fullscreen prompt search not moving to the next older match"
        },
        {
          "kind": "修正",
          "text": "Fixed Tab not completing file names without a slash in shell mode (!), and completed paths with spaces or shell characters not being quoted"
        },
        {
          "kind": "修正",
          "text": "Fixed a rebound chat:submit key doing nothing while the slash command or @ file menu was open"
        },
        {
          "kind": "修正",
          "text": "Fixed holding Esc over typed text opening Rewind after the text was cleared"
        },
        {
          "kind": "修正",
          "text": "Fixed Esc over typed text cancelling a pending /loop"
        },
        {
          "kind": "修正",
          "text": "Fixed \"Esc again to clear\" staying on screen after a second Esc would no longer clear the prompt"
        },
        {
          "kind": "修正",
          "text": "Fixed typing landing in the wrong place in a question's note after going back to it or editing it in an external editor"
        },
        {
          "kind": "修正",
          "text": "Fixed the \"paste again to expand\" hint hiding the mode and \"esc to interrupt\" after a paste was sent or deleted"
        },
        {
          "kind": "修正",
          "text": "Fixed \"paste again to expand\" hiding the middle of a paste longer than 10,000 characters in fullscreen mode, and a prompt collapsing while you type past that length"
        },
        {
          "kind": "修正",
          "text": "Fixed the arrow keys and q not working in a pager that claude --help is piped to, as in claude --help | less"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Desktop's Code tab blaming the internet connection when a certificate's signature couldn't be verified"
        },
        {
          "kind": "修正",
          "text": "Fixed Web Search showing nothing while its request was being retried"
        },
        {
          "kind": "修正",
          "text": "Fixed desktop notifications not being sent inside tmux (with allow-passthrough on), or to iTerm2 over SSH, on the default setting"
        },
        {
          "kind": "修正",
          "text": "Fixed /copy and /export saying \"copied to clipboard\" over SSH when the terminal may not have copied anything"
        },
        {
          "kind": "修正",
          "text": "Fixed /usage-credits saying \"Request sent to your admin\" when the request was refused; people who have billing access themselves are now pointed to the usage settings page"
        },
        {
          "kind": "修正",
          "text": "Fixed the transcript share question for Pro and Max users staying open after the next message, /clear or /resume"
        },
        {
          "kind": "修正",
          "text": "Fixed an upgrade hint appearing under an old usage limit message after the limit had reset"
        },
        {
          "kind": "修正",
          "text": "Fixed the effort level notice reappearing after every permission prompt or dialog, and the usage limit warning and other notices not appearing while the context warning showed"
        },
        {
          "kind": "修正",
          "text": "Fixed /tui default saying it had switched back to the classic renderer when a setting kept fullscreen on; after a /tui that can't switch, Claude Code now says what keeps the renderer"
        },
        {
          "kind": "追加",
          "text": "Fixed a new account's first session using a different renderer from later ones"
        },
        {
          "kind": "修正",
          "text": "Fixed Reduce motion and Show tips in /config applying only to the current folder"
        },
        {
          "kind": "修正",
          "text": "Fixed typing and spinners redrawing the whole pane in tmux 3.7"
        },
        {
          "kind": "修正",
          "text": "Fixed Option+T typing † instead of toggling thinking over SSH from iTerm2 when Option isn't set as Meta"
        },
        {
          "kind": "修正",
          "text": "Fixed /terminal-setup not naming the tmux settings that Shift+Enter needs, and promising Shift+Enter in Windows Terminal before 1.25, where it sends the prompt"
        },
        {
          "kind": "修正",
          "text": "Fixed Program Status Protocol (OSC 7501) terminals showing a finished turn after idle compaction, or no status for background sessions opened with claude agents, claude attach or --resume"
        },
        {
          "kind": "修正",
          "text": "Fixed terminals that support the Program Status Protocol (OSC 7501) not seeing Claude Code as waiting on you while the folder trust prompt is open (anthropics/claude-code#105801)"
        },
        {
          "kind": "修正",
          "text": "Fixed the terminal progress bar showing Claude as working while it waited for your answer or was suspended with Ctrl+Z, and disappearing in Ghostty after 15 seconds while Claude was still working"
        },
        {
          "kind": "修正",
          "text": "Fixed fullscreen giving no sign that a permission prompt or question was waiting while you were scrolled up"
        },
        {
          "kind": "修正",
          "text": "Fixed the fullscreen tool group headline naming a finished or queued call instead of the running one"
        },
        {
          "kind": "修正",
          "text": "Fixed finished tool groups in fullscreen counting a search or listing also as a shell command, and the tool timer there counting time at a permission prompt or queued behind another command"
        },
        {
          "kind": "修正",
          "text": "Fixed a multi-line shell command filling the screen in fullscreen while it runs"
        },
        {
          "kind": "修正",
          "text": "Fixed ! shell commands showing no output for their first three seconds"
        },
        {
          "kind": "修正",
          "text": "Fixed a running command showing no output or timer when its collapsed row was clicked open in fullscreen mode"
        },
        {
          "kind": "修正",
          "text": "Fixed the jump-to-bottom pill disappearing in fullscreen while more of the reply was still below"
        },
        {
          "kind": "修正",
          "text": "Fixed the prompt disappearing in short fullscreen windows while a survey or notice showed above it"
        },
        {
          "kind": "修正",
          "text": "Fixed the custom status line disappearing and the screen jumping on Ctrl+C, in ! shell mode and while pasting an image"
        },
        {
          "kind": "修正",
          "text": "Fixed a custom status line keeping its old width, folder and session name after a terminal resize, /cd or /rename (anthropics/claude-code#107291)"
        },
        {
          "kind": "修正",
          "text": "Fixed \"esc to interrupt\" missing beside a custom status line and showing while Esc would go to a panel or footer item"
        },
        {
          "kind": "修正",
          "text": "Fixed mouse escape codes being typed into the shell after exiting fullscreen mode"
        },
        {
          "kind": "修正",
          "text": "Fixed the Ctrl+Z message printing over the prompt box outside fullscreen"
        },
        {
          "kind": "修正",
          "text": "Fixed claude logs painting over and mixing with what was already in the terminal"
        },
        {
          "kind": "修正",
          "text": "Fixed the spinner tip flashing back and the screen bouncing as a reply finished"
        },
        {
          "kind": "修正",
          "text": "Fixed the \"Reading 1 file…\" line blinking out and the prompt jumping when a tool call finished streaming"
        },
        {
          "kind": "修正",
          "text": "Fixed the claude --resume session preview being garbled and not scrolling in fullscreen mode"
        },
        {
          "kind": "修正",
          "text": "Fixed Esc not leaving the \"Connect to your IDE automatically?\" question in /ide, where Ctrl+C twice quit Claude Code"
        },
        {
          "kind": "修正",
          "text": "Fixed first-run terminal setup saying nothing about what it changed or could not set up"
        },
        {
          "kind": "修正",
          "text": "Fixed /status showing installation warnings twice"
        },
        {
          "kind": "修正",
          "text": "Fixed the footer's PR badge showing the previous branch's pull request after switching branches"
        },
        {
          "kind": "修正",
          "text": "Fixed the \"Pushed to\" summary naming the fetched branch when a command fetched or pulled first, and \"Merged PR\" or \"Closed PR\" showing when gh refused the action and the exit code was hidden"
        },
        {
          "kind": "修正",
          "text": "Fixed URLs that wrap over several lines not being clickable in terminals with link support that Claude Code doesn't recognize, and labeled links in the Rex terminal"
        },
        {
          "kind": "修正",
          "text": "Fixed the Ctrl+O transcript hinting Ctrl+B to background a command in fullscreen, where it pages up, and showing no sign that Claude is still working"
        },
        {
          "kind": "修正",
          "text": "Fixed the Ctrl+R search, the model picker, plan approval, question previews, background shell output and /plugin install choices being cut off in short fullscreen windows"
        },
        {
          "kind": "修正",
          "text": "Fixed the /context grid, API errors such as \"Credit balance too low\", \"Waiting for API response\" and retry notices, \"esc to interrupt\" and \"Interrupted\" being cut off or jumbled in narrow terminals"
        },
        {
          "kind": "修正",
          "text": "Fixed wide tables breaking apart in plans and subagent prompts, cutting short words in half beside a long cell, and showing stray words and blank rows when drawn as label and value lists"
        },
        {
          "kind": "追加",
          "text": "Fixed code keywords, added diff lines, the slow-reply spinner and \"thinking\" being hard to read in some themes and terminals"
        },
        {
          "kind": "修正",
          "text": "Fixed code in diffs and file previews being invisible when the theme and the terminal background differ"
        },
        {
          "kind": "修正",
          "text": "Fixed the unused part of /usage bars looking full in the light and ANSI themes"
        },
        {
          "kind": "修正",
          "text": "Fixed the /effort slider ignoring mouse clicks in fullscreen mode"
        },
        {
          "kind": "修正",
          "text": "Fixed text being drawn out of place after skin-tone or joined emoji, symbols such as ✌ and ☝, and Hindi, Tamil and other Indic vowel signs in terminals that draw them wider"
        },
        {
          "kind": "修正",
          "text": "Fixed joined emoji pushing rows out of place in GNU screen"
        },
        {
          "kind": "修正",
          "text": "Fixed the last item of JSON lists and right-aligned numbers losing their indent in command and tool output"
        },
        {
          "kind": "修正",
          "text": "Fixed diffs numbering \"No newline at end of file\" as a line of code, which shifted the line numbers after it"
        },
        {
          "kind": "修正",
          "text": "Fixed long single-line messages showing \"(0 lines hidden)\" instead of how much text is hidden"
        },
        {
          "kind": "修正",
          "text": "Fixed notebook edits showing no tool row when Claude left out the cell type or deleted a cell, and showing @undefined when inserting a cell at the top"
        },
        {
          "kind": "修正",
          "text": "Fixed the \"Switch model?\" and \"Change effort level?\" questions showing no key hints"
        },
        {
          "kind": "修正",
          "text": "Fixed the ? shortcuts list running its columns together in narrow terminals and being cut off at the bottom in short fullscreen windows"
        },
        {
          "kind": "修正",
          "text": "Fixed leftover hint text in screen reader mode on macOS and Linux after closing the /permissions search when the rule list was taller than the terminal"
        },
        {
          "kind": "改善",
          "text": "Improved Bash permission checks: some commands now ask first, or are refused where no one can answer"
        },
        {
          "kind": "改善",
          "text": "Improved permission checks in Code Mode; more sandboxed commands now ask or are refused"
        },
        {
          "kind": "改善",
          "text": "Improved the messages shown when Code Mode can't be turned on, so they say what you can do"
        },
        {
          "kind": "改善",
          "text": "Improved Bash sandbox protections on macOS, Linux and WSL"
        },
        {
          "kind": "変更",
          "text": "Changed edits in a session's mods folder to ask more often, and sandboxed commands to write to fewer folders; if every edit asks, remove any link there to an unreadable or network path"
        },
        {
          "kind": "改善",
          "text": "Improved Claude's sandbox instructions on Linux to explain that a server is reachable only from the command that started it"
        },
        {
          "kind": "改善",
          "text": "Improved how secrets are masked in push notifications from Remote Control and cloud sessions"
        },
        {
          "kind": "改善",
          "text": "Improved /logout and claude auth logout in the terminal to retry revoking the login, and to say where to revoke it if the server doesn't confirm"
        },
        {
          "kind": "改善",
          "text": "Improved Remote Control: replies from claude remote-control, Claude Desktop and VS Code sessions now stream to your phone or browser as they are written"
        },
        {
          "kind": "改善",
          "text": "Improved typing, streaming and resize responsiveness, especially in long sessions"
        },
        {
          "kind": "改善",
          "text": "Improved response time after reading or editing files, most noticeably on Windows"
        },
        {
          "kind": "改善",
          "text": "Improved idle CPU use: an idle session now wakes the machine less often"
        },
        {
          "kind": "改善",
          "text": "Improved CPU use when more than 20 subagents are running: token counts of background agents whose transcript isn't open now update every 5 seconds"
        },
        {
          "kind": "改善",
          "text": "Windows: Improved the speed of a session's first Bash command by about a second"
        },
        {
          "kind": "改善",
          "text": "Improved response time of the first message after /compact in git repositories"
        },
        {
          "kind": "改善",
          "text": "Improved response time in Claude Desktop for messages queued while Claude finishes a reply"
        },
        {
          "kind": "追加",
          "text": "Improved time to first response in Claude Desktop's new sessions: the first turn no longer waits up to 500 ms for local MCP servers whose tools load on demand"
        },
        {
          "kind": "改善",
          "text": "Improved how a PreToolUse hook's updatedInput is kept when more than one hook answers a tool call; the rewrite now runs in more cases"
        },
        {
          "kind": "改善",
          "text": "Improved the error when a PreToolUse hook exits 127, saying its check may not have run"
        },
        {
          "kind": "改善",
          "text": "Improved hook failures, blocks and timeouts in the transcript: failures are now red instead of grey, a hook that stops Claude is yellow, and the reason is shown under them"
        },
        {
          "kind": "改善",
          "text": "Improved the folder trust prompt, at launch and in /cd, to name the project settings files Claude Code will load; at launch it also marks files that run commands"
        },
        {
          "kind": "改善",
          "text": "Improved the folder trust prompt to say why Claude Code exited"
        },
        {
          "kind": "改善",
          "text": "Improved the message in non-interactive runs and background agents when a permission check fails with an error, so it names the cause"
        },
        {
          "kind": "改善",
          "text": "Improved Claude in Chrome permission requests from a terminal session over Remote Control: on claude.ai they now name the site Claude wants to act on, also when it is already allowed"
        },
        {
          "kind": "改善",
          "text": "Improved MCP tool errors in cloud sessions: when a call through the session's proxy is cut off after it was sent, Claude is told that the outcome is unknown"
        },
        {
          "kind": "変更",
          "text": "Improved /update-config in the terminal to use about 13,000 tokens of context instead of 93,000, and a rejected settings edit to quote only the changed settings"
        },
        {
          "kind": "改善",
          "text": "Improved Program Status Protocol (OSC 7501) reports: background commands, monitors and MCP tasks are listed, and a session waiting on them shows as working instead of done"
        },
        {
          "kind": "改善",
          "text": "Improved Monitor: when a watch expires with no events and its command wrote to stderr, Claude is now told so and told which file holds the output"
        },
        {
          "kind": "改善",
          "text": "Improved Claude in Chrome: a long browser_batch call now has 150 seconds to answer, up from 90, so fewer finished results are lost"
        },
        {
          "kind": "改善",
          "text": "Improved /doctor to share findings as it works instead of staying silent until the full report"
        },
        {
          "kind": "改善",
          "text": "Improved the error for a settings or .mcp.json file with broken JSON: it now gives the line and column"
        },
        {
          "kind": "改善",
          "text": "Improved commands that are off for your provider, sign-in or an environment variable such as DISABLE_TELEMETRY to say why instead of \"Unknown command\""
        },
        {
          "kind": "改善",
          "text": "Improved the CERT_SIGNATURE_FAILURE connection error to name a possible cause after a CA renewal and what IT can change"
        },
        {
          "kind": "改善",
          "text": "Improved the message shown when a team's pooled group budget is used up: it now says when the budget resets"
        },
        {
          "kind": "改善",
          "text": "Improved the error shown when the API refuses a Console sign-in: it now says to run /login instead of pointing to an admin setting"
        },
        {
          "kind": "改善",
          "text": "Improved sign-in prompts: pasting a verification code or a web address now says what to do instead, and the prompt stays so you can paste the right code (anthropics/claude-code#97)"
        },
        {
          "kind": "改善",
          "text": "Improved the /login screen: the code goes in a proper text field, a rejected code says why under it, and pasting in a short window scrolls the field into view"
        },
        {
          "kind": "改善",
          "text": "Improved /design-login, /install-github-app and MCP sign-in screens to match /login; the first two now mask the pasted code"
        },
        {
          "kind": "改善",
          "text": "Improved the Claude apps gateway sign-in screens: the sign-in address is a link and c copies it"
        },
        {
          "kind": "改善",
          "text": "Improved /plugin Discover and marketplace lists: they fit short windows with the cursor and key hints on screen, and Home, End, PgUp, PgDn, the mouse wheel and clicks now work"
        },
        {
          "kind": "追加",
          "text": "Improved /plugin Marketplaces and Add marketplace: a compact list, a clearer remove confirmation, a clear text field and shorter errors when adding fails"
        },
        {
          "kind": "改善",
          "text": "Improved /plugin Installed tab: Home, End, PgUp, PgDn and clicks now work, and hidden rows are counted"
        },
        {
          "kind": "改善",
          "text": "Improved /plugin Errors and Stats tabs: long errors no longer fill the screen, uninstalling from an error asks first, and long skill names no longer break the table"
        },
        {
          "kind": "改善",
          "text": "Improved claude plugin, mcp, update, doctor and auth logout output on a terminal to mark success, failure and warnings the same way (piped output keeps its old form)"
        },
        {
          "kind": "改善",
          "text": "Improved wording across the terminal: /plugin, /mcp, sign-in, setup, settings, the agent view, /teleport, Remote Control, update messages, spinner tips, /powerup and claude --help"
        },
        {
          "kind": "改善",
          "text": "Improved key hints in many dialogs and the ? lists: they show the keys that work, in one order and wording, and fit narrow windows; deeper screens in /hooks and /permissions say Esc goes back"
        },
        {
          "kind": "修正",
          "text": "Improved text fields in /add-dir, /export, /permissions, /feedback, /install-github-app and Bedrock and Vertex setup: one look, long text wraps, and a refused value can be corrected in place"
        },
        {
          "kind": "改善",
          "text": "Improved dialogs, panels and the transcript: errors, warnings and confirmations in many dialogs start with ✘, ⚠ or ✔, and loading lines, status rows, counts and durations look and read more alike"
        },
        {
          "kind": "改善",
          "text": "Improved long menus such as /permissions, /resume and /model to say how many rows are above and below, and the / and @ menus to count hidden rows outside fullscreen and screen reader mode"
        },
        {
          "kind": "改善",
          "text": "Improved list navigation: more lists wrap at both ends, checkbox lists in slash commands take Home and End, and /permissions says when a search finds nothing"
        },
        {
          "kind": "改善",
          "text": "Improved the pickers in agent view to take Home, End and paging"
        },
        {
          "kind": "改善",
          "text": "Improved agent view and the agent rows under the prompt to mark the selected row with the same pointer and color as other lists"
        },
        {
          "kind": "改善",
          "text": "Improved the footer after Ctrl+C stops background agents: it now offers ↓ to resume subagent while a stopped subagent is listed"
        },
        {
          "kind": "改善",
          "text": "Improved fullscreen mode: the prompt's borders now show how many lines of a long prompt are out of view"
        },
        {
          "kind": "改善",
          "text": "Improved /autocompact and /scroll-speed with a slider that shows every value, takes Home, End and (in fullscreen) clicks, and fits narrow terminals"
        },
        {
          "kind": "改善",
          "text": "Improved on/off settings to read on / off in /config, /memory and auto mode setup"
        },
        {
          "kind": "改善",
          "text": "Improved the send-now hint under queued messages: it now says \"Queued\" and no longer looks like part of your message"
        },
        {
          "kind": "改善",
          "text": "Improved terminal setup to list every change before making it"
        },
        {
          "kind": "改善",
          "text": "Improved alignment and spacing in /btw, /help, /scroll-speed, the settings error dialog and dialogs that suggest a plugin or setting"
        },
        {
          "kind": "変更",
          "text": "Changed terminal and VS Code sessions in organizations with the Claude Code + Cowork HIPAA configuration to start in auto mode by default; disableAutoMode turns it off"
        },
        {
          "kind": "変更",
          "text": "Changed terminal and VS Code sessions with no mode set to start in auto mode, not Manual mode, when your organization's policy hasn't loaded"
        },
        {
          "kind": "追加",
          "text": "Changed a managed-mcp.json added mid-session so it may apply at the next check; restart open sessions for it to apply in full"
        },
        {
          "kind": "変更",
          "text": "Changed Code Mode's $ shell helper to refuse some values with an error; nothing runs"
        },
        {
          "kind": "変更",
          "text": "Changed auto mode to stop some shell commands that ran before"
        },
        {
          "kind": "変更",
          "text": "Changed some Bash commands on macOS that ran before to ask or be refused"
        },
        {
          "kind": "変更",
          "text": "Changed a hook's \"decision\": \"block\" to hold in more cases, so a hook that always prints one may start blocking calls"
        },
        {
          "kind": "変更",
          "text": "Changed sessions that start in auto by default to take a server-managed defaultMode once settings load, or Manual if settings fail with no stored copy and policy fails or requires it"
        },
        {
          "kind": "変更",
          "text": "Changed auto mode for organizations with the Claude Code + Cowork HIPAA configuration: on a direct Anthropic API connection, the server-side classifier now checks actions, as for other organizations"
        },
        {
          "kind": "変更",
          "text": "Changed the Bash sandbox to keep its state in some cases during a session, until you run /sandbox or /cd; Bash may ask first"
        },
        {
          "kind": "変更",
          "text": "Changed sandboxed commands on macOS, Linux and WSL to no longer write to some sensitive home folders by default; some can be allowed with sandbox.filesystem.allowWrite in user or managed settings"
        },
        {
          "kind": "変更",
          "text": "Changed the Bash sandbox to set aside unexpected entries in a repository's .git folder after a command"
        },
        {
          "kind": "変更",
          "text": "Changed the Bash sandbox on Linux and WSL to create some missing --add-dir folders before each sandboxed command, so commands that create them can fail, skip, or land inside them"
        },
        {
          "kind": "追加",
          "text": "Changed commands that a permission hook or SDK host rewrites while approving to stay in the sandbox if the original was checked as sandboxed; the approver can add dangerouslyDisableSandbox: true"
        },
        {
          "kind": "変更",
          "text": "Changed claude mcp serve to ignore sandbox.excludedCommands"
        },
        {
          "kind": "変更",
          "text": "Changed /rewind on macOS, Linux and WSL to leave some files untouched and report them as skipped when the sandbox is on"
        },
        {
          "kind": "変更",
          "text": "Changed the Bash sandbox to ask before some lines that set environment variables when auto-allow is off; unattended runs can refuse them"
        },
        {
          "kind": "変更",
          "text": "Changed Claude's file tools to refuse writes to Claude Code's sign-in files, such as .credentials.json"
        },
        {
          "kind": "変更",
          "text": "Changed the Bash permission check to ask before more commands reach Claude Code's sign-in files"
        },
        {
          "kind": "変更",
          "text": "Changed some file tools to refuse some device and process files"
        },
        {
          "kind": "変更",
          "text": "Changed some cp and mv commands to ask first"
        },
        {
          "kind": "変更",
          "text": "Changed some tool calls in bypass permissions mode to ask for approval, or be denied where no one can be asked"
        },
        {
          "kind": "変更",
          "text": "Changed the Bash permission check to ask about some commands with very long values it can't finish checking, or to refuse them where a deny rule may apply or no one can answer"
        },
        {
          "kind": "変更",
          "text": "Changed subagents isolated in a worktree to refuse, in any repository, some git commands in Bash that can rewrite branches shared with your checkout; sessions are not affected"
        },
        {
          "kind": "変更",
          "text": "Changed ExitWorktree to refuse removing a worktree while a background subagent or shell command may still be running in it, unless Claude passes discard_changes"
        },
        {
          "kind": "変更",
          "text": "Changed the computer use macOS permissions panel to ignore j and k; the arrow keys and Ctrl+P/Ctrl+N still move the selection"
        },
        {
          "kind": "変更",
          "text": "Changed the PowerShell tool to ask before some more commands; unattended runs refuse them unless an allow rule, auto mode or bypass permissions mode allows them"
        },
        {
          "kind": "変更",
          "text": "Changed the PowerShell tool to ask about some more commands, even in bypass permissions mode, and to refuse some of them"
        },
        {
          "kind": "変更",
          "text": "Changed some malformed PowerShell commands to be denied"
        },
        {
          "kind": "変更",
          "text": "Changed some PowerShell tool commands that define a function named like a built-in command to be refused, so Claude can rename it"
        },
        {
          "kind": "変更",
          "text": "Changed auto mode to ignore some wildcard shell allow rules, such as ones that name no program or that start with $HOME, so the safety check decides those commands"
        },
        {
          "kind": "変更",
          "text": "Changed auto mode to judge wildcard allow rules whose program is a Windows backslash path, so those calls can be blocked; exact rules keep their allow; we plan to restore rules that start with .\\"
        },
        {
          "kind": "追加",
          "text": "Changed a managed autoMode.environment list without \"$defaults\" to replace every built-in entry in Claude Desktop and Agent SDK apps too; add \"$defaults\" or copy the sensitive-target ones"
        },
        {
          "kind": "変更",
          "text": "Changed --add-dir and /add-dir in local terminal sessions to show the trust prompt for a folder you have not trusted yet; claude --bg refuses such a folder"
        },
        {
          "kind": "変更",
          "text": "Changed self-hosted runners under --trust-workspace false to ignore more repository settings; set such values in user or managed settings"
        },
        {
          "kind": "変更",
          "text": "Changed how permission answers over Remote Control and on self-hosted runners save \"always allow\" choices"
        },
        {
          "kind": "変更",
          "text": "Changed enabled plugins that were refused for a malformed plugin.json display field: they now load, with their hooks and MCP servers; administrators should check the plugins they deploy"
        },
        {
          "kind": "変更",
          "text": "Changed how allowedHttpHookUrls and httpHookAllowedEnvVars apply to hooks from managed settings"
        },
        {
          "kind": "変更",
          "text": "Changed HTTP hooks to ignore Content-Length and Transfer-Encoding in their headers setting; the request's length comes from its body"
        },
        {
          "kind": "変更",
          "text": "Changed plugin uninstall to also delete the files extracted from the plugin's MCP bundles (.mcpb, .dxt), unless another plugin uses the same bundle"
        },
        {
          "kind": "変更",
          "text": "Changed some worktree sessions to skip some plugin settings; a notice names what was skipped"
        },
        {
          "kind": "変更",
          "text": "Changed /plugin uninstall, remove and switch questions to lists answered with the arrow keys and Enter, or Esc to cancel; y, n and u no longer answer them"
        },
        {
          "kind": "変更",
          "text": "Changed automatic compaction in plan mode to use the model answering you, such as Opus with opusplan, so it can cost more"
        },
        {
          "kind": "変更",
          "text": "Changed Cowork cloud sessions to hold an organization's OpenTelemetry export until the first turn; a session that gets no message now sends nothing, so claude_code.session.count can fall"
        },
        {
          "kind": "変更",
          "text": "Changed Claude's messages to a session on another machine to be refused when your session uses an API key, auth token, profile or workload identity beside a saved claude.ai login"
        },
        {
          "kind": "変更",
          "text": "Changed --bare sessions on an unapproved API key: moving one to the background is now refused in most setups, and claude --bare --bg exits with an error if the background service lacks the key"
        },
        {
          "kind": "変更",
          "text": "Changed \"Continue automatically at usage limit\" to stop with a notice, sending nothing, when your login changes or ends during the wait"
        },
        {
          "kind": "変更",
          "text": "Remote Control: Changed how it connects through a proxy: requests now use a CONNECT tunnel, so a proxy that refuses CONNECT stops Remote Control with an error"
        },
        {
          "kind": "変更",
          "text": "Remote Control: Changed the session debug logs written under --verbose to go to ~/.claude/child-logs/"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed Linux and macOS sessions with no gh to get a built-in gh api by default, via Anthropic, which adds their GitHub sign-in, if any; --use-anthropic-gh false turns it off"
        },
        {
          "kind": "変更",
          "text": "Changed agent view so that quitting with Ctrl+C twice, Ctrl+D twice or /exit after pressing ← in an empty conversation ends that session, instead of leaving it running for 5 minutes"
        },
        {
          "kind": "変更",
          "text": "Changed --await-initialize to be refused with --bg or --worktree --tmux, which never read the initialize request, instead of starting without the fields it carries"
        },
        {
          "kind": "変更",
          "text": "Changed worktree creation, /teleport and IDE checkouts to run git with a stricter PATH; a git filter or helper may need its full path"
        },
        {
          "kind": "変更",
          "text": "Changed the card for approving a subagent's plan to two choices, \"Yes, and switch to default (ask each time) for this session\" and \"No\", chosen with the arrow keys and Enter (typed text moves to No)"
        },
        {
          "kind": "変更",
          "text": "Changed the /claude-api skill to build agents on Managed Agents by default, unless you want to host the agent loop yourself"
        },
        {
          "kind": "変更",
          "text": "Changed /usage in fullscreen mode to show plan limit bars before session cost for subscribers; /cost still starts with cost"
        },
        {
          "kind": "変更",
          "text": "Changed the wording of some messages that claude subcommands print; JSON output is unchanged"
        },
        {
          "kind": "変更",
          "text": "Changed first-run setup to preselect the \"Auto (match terminal)\" theme instead of Dark mode"
        },
        {
          "kind": "変更",
          "text": "Changed fullscreen /cd to refuse \"Yes\" while its trust prompt doesn't fit, with a line saying to make the window taller"
        },
        {
          "kind": "変更",
          "text": "Removed the tmux notice that said the mouse wheel needs set -g mouse on in fullscreen; the wheel scrolls without it"
        },
        {
          "kind": "変更",
          "text": "Removed the spinner tip that suggested /clear 30 minutes into a running turn"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a claudeCode.promptSuggestions setting that turns prompt suggestions off"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed \"Rewind code to here\" in a forked conversation sometimes undoing one turn too many and deleting files created in that turn"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the Sandbox dialog creating empty files and folders in the home directory and the project's .git folder while the sandbox is off"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the saved sign-in being lost on some networks"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed sign-in ending when a verification code, a web address or a code from another sign-in attempt is pasted; the panel now says what to paste instead"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the sign-in screen showing briefly each time a panel or window opened while signed in to Console without an API key"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the usage-limit banner's \"Request more\" button for Team and Enterprise members coming back after each press without sending anything, after you signed in again during a session"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed /ide in a second Claude Code session silently losing the editor connection back to the first session; the newest connection now wins and the displaced session shows how to switch back"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed saved memories not being listed in the Memory dialog, or RAM use growing without end, when the memory folder held symlink loops, and a hang when it held a named pipe"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a running command's live output stopping after one failed read"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed \"Open in Terminal\" showing only the shell's error when claude could not be started: in bash, zsh, fish and Git Bash, a notice now explains why and links to the install guide"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the panel showing no \"Open artifact\" link after Claude publishes an artifact"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the prompt suggestion hiding the \"attach selected text\" hint while the chat panel is unfocused"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed buttons with no visible border in the high-contrast themes, and the dark welcome art on the sign-in screen in Light High Contrast"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved Edit and Write speed: no wait for new problems on files that are not open in a tab when the editor has been reporting none for such files"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed a running command's live output in the chat to look like the command card's OUT row"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed the text of extension errors in event listeners, views and activation to stay out of the editor's own error telemetry"
        }
      ]
    }
  ]
};
