/* =====================================================================
 *  data-changelog.js — 自動生成物（scripts/fetch_updates.py が生成）
 *  公式 anthropics/claude-code の CHANGELOG.md を非LLMでパースしたもの。
 *  手書きの編集ハイライトは data-updates.js 側にある。手で編集しない。
 * ===================================================================== */
window.CCF_CHANGELOG = {
  "source": "https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md",
  "versions": [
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
    },
    {
      "version": "2.1.325",
      "items": [
        {
          "kind": "修正",
          "text": "Fixed a security issue in how zstd-compressed responses are decoded"
        },
        {
          "kind": "追加",
          "text": "Added a spinner tip in VS Code and similar integrated terminals about re-running a notebook cell, shown once Claude has read or edited a Jupyter notebook"
        },
        {
          "kind": "追加",
          "text": "Added a line under the error shown when your organization's policy blocks a request, saying how to continue: run /rewind and change the message, or run /clear"
        },
        {
          "kind": "追加",
          "text": "Added a note for Claude when a sandboxed git checkout, git stash or autostash pull cannot update protected files such as those in .claude"
        },
        {
          "kind": "修正",
          "text": "Fixed /security-review and skills' inline git commands stopping with an error in worktrees of bare repositories, --separate-git-dir checkouts and Android repo checkouts"
        },
        {
          "kind": "修正",
          "text": "Fixed subagents with their own model being moved to the plan-mode model when the model setting is opusplan or haiku"
        },
        {
          "kind": "修正",
          "text": "Fixed subagents on a different model sizing file reads and MCP results with the main session's model"
        },
        {
          "kind": "修正",
          "text": "Fixed sessions on many third-party gateways and Foundry stopping with a context length error on every turn instead of compacting"
        },
        {
          "kind": "修正",
          "text": "Fixed recent turns sometimes going missing from a resumed session after Claude Code stopped without a clean exit"
        },
        {
          "kind": "修正",
          "text": "Fixed shell commands running in the launch directory after the working directory was deleted; the command now fails with a message and can be re-issued"
        },
        {
          "kind": "修正",
          "text": "Fixed an approved plan edit being lost when the plansDirectory folder can't take it: the plan is now saved in the default plans folder, and a warning says where and why"
        },
        {
          "kind": "追加",
          "text": "Fixed a saved sonnet[1m] model setting being rewritten on a new install to a model id the API rejects"
        },
        {
          "kind": "修正",
          "text": "Fixed focus view hiding the reply to your prompt when a scheduled task replied after it"
        },
        {
          "kind": "修正",
          "text": "Fixed the prompt sometimes missing from a background subagent's view when fullscreen is off"
        },
        {
          "kind": "修正",
          "text": "Fixed long options in lists and permission prompts being partly overwritten when they wrap, and first-run screens losing lines on narrow terminals"
        },
        {
          "kind": "修正",
          "text": "Fixed startup warnings about permission rules and the \"N MCP servers need authentication\" notice being recorded as seen when they were scrolled out of view"
        },
        {
          "kind": "修正",
          "text": "Fixed the welcome header showing control characters or splitting across lines when an agent's name or the working folder contains them or a line break"
        },
        {
          "kind": "修正",
          "text": "Fixed the red error shown when Claude tries a command only you can run: a dim line now says it runs only when you type it at the prompt"
        },
        {
          "kind": "修正",
          "text": "Fixed /stats showing an Active days total that was one day too high"
        },
        {
          "kind": "修正",
          "text": "Fixed /insights saying a report was ready when no session qualified for analysis, and writing two values into its HTML report without escaping them"
        },
        {
          "kind": "修正",
          "text": "Fixed /voice saying voice mode changed when managed settings, --settings, or the project's .claude/settings.json or .claude/settings.local.json kept it as it was; it now says what holds it"
        },
        {
          "kind": "修正",
          "text": "Fixed the IDE welcome dialog showing Cmd+Esc for Quick Launch on Windows and Linux"
        },
        {
          "kind": "修正",
          "text": "Fixed Slack app tips showing when your organization's policy denies cloud sessions"
        },
        {
          "kind": "修正",
          "text": "Fixed claude purge hanging silently when there is no terminal to read keys from, and its project picker and -i prompts ignoring the keyboard when stdin is piped"
        },
        {
          "kind": "修正",
          "text": "Fixed claude plugin eval --output-dir '' writing the report into the current folder; it now exits with an error"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p text output on a terminal passing control sequences other than text styling; pipes and files are unchanged"
        },
        {
          "kind": "修正",
          "text": "Fixed leftover .oauth_refresh.lock.owner.tmp.* files piling up in the config directory"
        },
        {
          "kind": "修正",
          "text": "Fixed /fast saying \"Fast mode has been disabled by your organization\" under the keyless Console sign-in, where Claude Code had not asked the server"
        },
        {
          "kind": "修正",
          "text": "Fixed /model saying that your organization restricts a model when Claude Code could not check that, for example with no network"
        },
        {
          "kind": "修正",
          "text": "Fixed \"Sign in with your Console account\" in /login replacing your existing login when you pressed Esc right after the browser step"
        },
        {
          "kind": "修正",
          "text": "Fixed the browser showing the sign-in success page in some cases where sign-in failed or was canceled"
        },
        {
          "kind": "修正",
          "text": "Fixed claude auth status and other short commands leaving a lock behind on a Console profile, which made the next session hang for about a minute"
        },
        {
          "kind": "修正",
          "text": "Fixed background sessions started on your claude.ai login using (and billing) an API key or token from the shell that started the background service"
        },
        {
          "kind": "修正",
          "text": "Fixed more cases of a session moving to another sign-in in the background; these moves are now refused, with a message saying what works"
        },
        {
          "kind": "修正",
          "text": "Fixed a second Enter in the exit dialog stopping background work after the move to the background was refused"
        },
        {
          "kind": "修正",
          "text": "Fixed token counting on Amazon Bedrock sending the conversation to Bedrock when the allowedProviders managed setting does not allow it"
        },
        {
          "kind": "修正",
          "text": "Fixed AWS credential_process helpers and Google Cloud default credentials failing when Claude Code is started without a HOME environment variable"
        },
        {
          "kind": "修正",
          "text": "Fixed a session sometimes going back to an earlier permission mode after a subagent's plan was approved"
        },
        {
          "kind": "修正",
          "text": "Fixed one invalid value in an Agent SDK applyFlagSettings() call silently discarding all settings from earlier calls; a call that would do this is now refused with an error"
        },
        {
          "kind": "修正",
          "text": "Fixed sessions showing as waiting for input when a finished pull request only needed your own review or merge"
        },
        {
          "kind": "修正",
          "text": "Fixed an unrecognized teammateMode settings value being ignored without a warning: claude -p, the startup warning and claude doctor now list it as a skipped entry (still not applied)"
        },
        {
          "kind": "追加",
          "text": "Fixed --worktree skipping a WorktreeCreate hook from a plugin in CLAUDE_CODE_PLUGIN_SEED_DIR on the first run in a new home directory"
        },
        {
          "kind": "修正",
          "text": "Fixed brief-mode sessions, such as Dispatch, sending a reply again after the turn had already replied"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude saying a working Atlassian, Asana or Sentry connector had failed in cloud sessions when a plugin listed it at a different URL"
        },
        {
          "kind": "追加",
          "text": "Fixed Claude Desktop and SDK sessions listing a folder's own MCP servers (.mcp.json, local) as host-added or not at all, and not connecting WebSocket ones, after a folder move or pre-warmed start"
        },
        {
          "kind": "修正",
          "text": "Fixed /mcp still listing a plugin's MCP server after a plugin reload removed it while it was connecting"
        },
        {
          "kind": "修正",
          "text": "Fixed an MCP server staying \"needs authentication\", and its mcp_tool hooks being skipped, after a token refresh that was refused only for a moment"
        },
        {
          "kind": "修正",
          "text": "Fixed MCP elicitation requests being cancelled without asking in headless mode after a server's connection was replaced during a tool call"
        },
        {
          "kind": "修正",
          "text": "Fixed MCP tool calls from an SDK host answering \"Not connected\" after a tool call had reconnected the MCP server"
        },
        {
          "kind": "修正",
          "text": "Fixed an MCP task getting stuck after its question was closed with Esc or asked again: the footer now says it needs your input, and Enter in /tasks shows the question again"
        },
        {
          "kind": "修正",
          "text": "Fixed background MCP tasks that stopped updating after another call to the same server lost the connection, when a later call reconnects"
        },
        {
          "kind": "修正",
          "text": "Fixed a background MCP task's question opening over a message you were still typing; it now waits until you send or clear the draft, and the spinner and turn timer keep running"
        },
        {
          "kind": "修正",
          "text": "Fixed worktree.sparsePaths and sparse plugin and marketplace clones leaving out the repository's root files on older git versions, such as 2.34"
        },
        {
          "kind": "追加",
          "text": "Fixed self-hosted runner sessions with several repositories being unable to use a repository added mid-session"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude asking for permission before reading your own artifact or its data"
        },
        {
          "kind": "修正",
          "text": "Fixed deny and ask permission rules and hooks for the Artifact tool not applying in some cloud sessions"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode scripts ignoring a worktree entered with EnterWorktree, writing ~ paths into the project, and leaving /mcp showing an MCP server as connected after its sign-in expired"
        },
        {
          "kind": "修正",
          "text": "Fixed words typed with a Yes at a permission dialog or plan approval not reaching Claude in Code Mode"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude starting work by itself when you resumed a session that ended during a Code Mode script; it now waits for your next prompt"
        },
        {
          "kind": "修正",
          "text": "Fixed a missing OpenTelemetry user_prompt event for a message sent while tool calls run. The event has delivery.mode: \"mid_turn\" and the running turn's prompt.id"
        },
        {
          "kind": "修正",
          "text": "Fixed the OpenTelemetry user_prompt event leaving out earlier messages' text when queued messages merged into one turn in VS Code, or when one message had an image"
        },
        {
          "kind": "修正",
          "text": "Fixed a slash command's allowed-tools grants applying to background agents woken during or after its turn"
        },
        {
          "kind": "修正",
          "text": "Fixed /feedback and /bug to upload other sessions only when they were recorded by the signed-in account or organization"
        },
        {
          "kind": "追加",
          "text": "Fixed relative deny and ask permission rules (e.g. Read(./.env)) no longer covering the project after a cd; they now also apply in added directories"
        },
        {
          "kind": "修正",
          "text": "Fixed deny and ask permission rules starting with mcp__plugin_*_ missing a plugin's MCP server or tool spelled in another letter case"
        },
        {
          "kind": "修正",
          "text": "Fixed deny rules not being applied to a permission approval that arrives after Claude Code restarts, in self-hosted runner and claude remote-control sessions"
        },
        {
          "kind": "修正",
          "text": "Fixed a case where a committed .claude/settings.local.json could be treated as the user's own when Claude Code was started in certain subfolders of a repository"
        },
        {
          "kind": "修正",
          "text": "Fixed some deny and ask rules not applying to certain Bash commands"
        },
        {
          "kind": "修正",
          "text": "Fixed a gap in Bash permission checks where some compound commands could run without asking; these now ask for permission"
        },
        {
          "kind": "修正",
          "text": "Fixed a case where a Bash allow rule could run a different program than the one it names"
        },
        {
          "kind": "修正",
          "text": "Fixed a connector tool's approval prompt in cloud sessions being answered automatically while plugins were still loading"
        },
        {
          "kind": "修正",
          "text": "Fixed some subagents changing an artifact that people outside your organization can see, or uploading files to it, without asking first when an allow rule is set or uploads were approved earlier"
        },
        {
          "kind": "修正",
          "text": "Fixed some artifact publishes skipping the confirmation for pages that people outside your organization can see when \"don't ask again\" had been chosen for Artifact"
        },
        {
          "kind": "修正",
          "text": "Fixed auto mode judging only the first change to an artifact that people outside your organization can see; its yes now covers that change alone"
        },
        {
          "kind": "修正",
          "text": "Fixed a managed strictPluginOnlyCustomization lock on agents and skills not taking effect in sessions that were already running"
        },
        {
          "kind": "修正",
          "text": "Fixed sandboxed commands being able to write to the native updater's download folder in some cases"
        },
        {
          "kind": "修正",
          "text": "Fixed a case where the Bash sandbox did not fully protect a worktree's settings and hooks"
        },
        {
          "kind": "修正",
          "text": "Fixed a case where the Bash sandbox did not fully protect a linked worktree's shared git folder"
        },
        {
          "kind": "修正",
          "text": "Fixed /teleport's stash choice in some unusual git states: it now stops and says what to do"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed a start-up stall that could last about a second when a PATH entry sits under a folder your account cannot open"
        },
        {
          "kind": "修正",
          "text": "Fixed /resume on Windows refusing or hiding sessions whose folder was recorded with a different drive-letter case or slashes"
        },
        {
          "kind": "修正",
          "text": "Fixed an in-session /resume on Windows dropping a project's saved trust when the session was recorded with a different drive-letter case"
        },
        {
          "kind": "修正",
          "text": "Linux: Fixed sandboxed Bash commands failing with bwrap: Can't create file when the working directory was below an allowRead folder inside a denyRead, such as under a symlinked home directory"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Desktop's third-party deployments staying on \"Stopping\" until a token renewal finished (once it includes this version)"
        },
        {
          "kind": "改善",
          "text": "Improved subagents cut off at the output token limit: they are now asked for the whole answer again, more briefly, instead of returning only its end"
        },
        {
          "kind": "改善",
          "text": "Improved startup with a keyless Console sign-in or other Anthropic profile login: a token that is still valid is read without waiting for the credentials lock"
        },
        {
          "kind": "改善",
          "text": "Improved the account email check: it now also refuses your email as a client's identity in scripts a command runs, file writes, web fetches and MCP calls"
        },
        {
          "kind": "改善",
          "text": "Improved the HTTPS authentication failed message for private plugin marketplaces: it now says git's terminal prompts and askpass programs are disabled, and it also appears with newer git versions"
        },
        {
          "kind": "改善",
          "text": "Improved the add-marketplace confirmations, plugin recommendation prompts and plugin install warning to say that plugins can run code on your computer, with access to your files and shell"
        },
        {
          "kind": "改善",
          "text": "Improved the claude --desktop sign-in error to name the API key, provider or setting that stops a Claude account sign-in from working"
        },
        {
          "kind": "改善",
          "text": "Improved the /voice \"No audio detected\" message on macOS and Windows: it now says where to pick your microphone"
        },
        {
          "kind": "改善",
          "text": "Improved MCP tasks: Claude is now told when a task is waiting for your answer, and can point you to /tasks"
        },
        {
          "kind": "改善",
          "text": "Improved claude remote-control: it now exits with status 4 when it stops by itself (single-session runs still exit 0) and 69 when it can't register, so a service manager can start it again"
        },
        {
          "kind": "改善",
          "text": "Improved the messages shown when a background session can't use its session's API key or token: they no longer suggest adding the key to settings"
        },
        {
          "kind": "改善",
          "text": "Improved the bundled dataviz skill's part-to-whole advice for static images and for parts with a natural order, such as age bands"
        },
        {
          "kind": "変更",
          "text": "Changed sandboxed Bash commands to follow the normal permission flow by default; set sandbox.autoAllowBashIfSandboxed: true to keep running them without prompts"
        },
        {
          "kind": "変更",
          "text": "Changed managed settings that turn the sandbox on: to keep commands running without prompts, set sandbox.autoAllowBashIfSandboxed: true in your highest-ranking managed source"
        },
        {
          "kind": "変更",
          "text": "Changed read-only git commands to ask first in a repository that isn't the project's or one you trusted; name it with --add-dir, not the additionalDirectories setting, to run them without prompts"
        },
        {
          "kind": "追加",
          "text": "Changed scheduled tasks and /loop to ask before running a skill that declares allowed-tools or hooks; add Skill(name) to permissions.allow to run it unattended"
        },
        {
          "kind": "変更",
          "text": "Changed \"Always allow\" in Desktop, IDE and SDK hosts: a rule alone is offered only when saving it would allow that command again, so a scheduled task that relied on one can now wait for you"
        },
        {
          "kind": "追加",
          "text": "Changed the sandbox to refuse sandboxed writes to .claude settings, skills, agents, commands and hooks in added directories, as it does in the launch folder"
        },
        {
          "kind": "変更",
          "text": "Changed worktree isolation: an isolated worktree session or agent is now refused git bisect run, git maintenance register|start and scalar's set-up commands, and is told what still works"
        },
        {
          "kind": "変更",
          "text": "Changed plugin MCP bundles (.mcpb, .dxt) to unpack under the plugins directory, not .mcpb-cache in the plugin's folder, so read-only plugin folders load; one fetched by URL downloads again once"
        },
        {
          "kind": "変更",
          "text": "Changed plugins of a remote marketplace that managed settings declare, enable and list in prependPlugins or appendPlugins to count as the organization's; pluginDigests is deprecated and ignored"
        },
        {
          "kind": "変更",
          "text": "Changed plugin loading to skip, and claude plugin validate to report, some unsafe paths and links in a plugin's folder"
        },
        {
          "kind": "変更",
          "text": "Changed nested skill loading: .claude/skills folders in --plugin-dir plugins no longer load from a session started above them; start Claude Code in the plugin folder instead"
        },
        {
          "kind": "変更",
          "text": "Changed EnterWorktree to refuse a WorktreeCreate hook path that goes through a symlink inside the project; have the hook print the real path"
        },
        {
          "kind": "追加",
          "text": "Changed tmux and iTerm2 teammates, and new sessions from the agents view opened with ←, to start in the session's folder instead of where the shell last ran cd"
        },
        {
          "kind": "変更",
          "text": "Changed prompt suggestions in the terminal to refresh less often after 8 turns in a row started by background or scheduled tasks, saving usage until you press a key or return to the terminal"
        },
        {
          "kind": "変更",
          "text": "Changed Esc on a background MCP task's question to \"answer later\": nothing is sent to the server, and the question stays in /tasks"
        },
        {
          "kind": "変更",
          "text": "Changed CLAUDE_CODE_MAX_CONTEXT_TOKENS to also set the context window of unrecognized model IDs that start with claude-, such as a gateway's claude-sonnet-latest"
        },
        {
          "kind": "変更",
          "text": "Changed /login to ask for permission to change your privacy settings"
        },
        {
          "kind": "変更",
          "text": "Changed /cost, $.session.usage(), --max-budget-usd and the cost and token metrics to count a mod's $.model.complete and $.model.classify calls"
        },
        {
          "kind": "変更",
          "text": "Changed the programs that Claude Code's sandbox starts for its own use, such as its network bridge, to run without Claude Code's sign-in tokens and API keys in their environment"
        },
        {
          "kind": "変更",
          "text": "Changed ripgrep, local git commands and the sandbox runtime's own helper programs to run without the mTLS client key's passphrase in their environment"
        },
        {
          "kind": "変更",
          "text": "Remote Control: Changed /resume and /teleport to disconnect first when the connected session has a share link, or when that can't be checked; run /remote-control to connect again"
        },
        {
          "kind": "変更",
          "text": "Changed Claude Code on the web, cloud scheduled tasks and Cowork cloud sessions to start despite sandbox.failIfUnavailable: the hosted container has no command sandbox"
        },
        {
          "kind": "変更",
          "text": "Changed requests for settings, permission rules, hooks or status over a cloud or self-hosted session's connection to return less or be refused; what applies in the session is unchanged"
        },
        {
          "kind": "変更",
          "text": "Changed claude -p with no cached account data to wait for that data before its first request, so a first run in a clean environment can start a few seconds later"
        },
        {
          "kind": "変更",
          "text": "Changed Claude's instructions to keep files you'll want out of its temporary scratchpad folder, which can be cleared"
        },
        {
          "kind": "変更",
          "text": "Changed marketplace ref to accept the full ID of any commit on a branch or tag; clients before this version can't clone such a pin, so a marketplace pinned this way stops loading there"
        },
        {
          "kind": "変更",
          "text": "Changed plugin marketplace and plugin downloads to use a CONNECT tunnel when ALL_PROXY is the only proxy set; a proxy that refuses CONNECT now fails them"
        },
        {
          "kind": "変更",
          "text": "Changed -p and SDK runs in a worktree or submodule mounted into a container to apply .claude/settings.local.json allow rules only once the folder is trusted"
        },
        {
          "kind": "変更",
          "text": "Changed self-hosted runners to refuse a session whose session folder or repository path is a symbolic link, other than a checkout hook's checkout"
        },
        {
          "kind": "変更",
          "text": "Removed \"ask your admin to raise it\" from spend limit and shared budget errors in cloud sessions and under Remote Control"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added prompt suggestions wherever the terminal shows them: Tab accepts the suggested next prompt; promptSuggestionEnabled: false in Claude Code's settings.json turns them off"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a Console sign-in that creates no API key"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a field to paste the redirect URL when signing in to an MCP server from the panel in SSH, WSL and container windows"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the model picker's check mark staying on the old model after Claude Code restarted on another model or the model was switched over Remote Control"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the effort selector offering levels above the effort cap set by your organization or the maxEffortLevel setting"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the sign-in screen offering sign-ins that the managed allowedProviders setting refuses"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the permission prompt for MCP tools not saying why Claude Code asks when a safety check raises the question"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the message for organization settings that couldn't load saying to run a command again; it now says to try again, matching the tab's Retry link"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved the note shown for an untrusted folder: it now says why the extension is off and how to turn it on"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved the error shown when the system refuses to run Claude Code: it now says your IT team can allow a blocked program"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved the sign-in card to say what to do when the browser shows a connection error for localhost"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed the install link's marketplace confirmation button to \"Trust marketplace and continue\""
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Fixed new cloud sessions cutting MCP tool descriptions loaded through tool search at 4,096 characters; the limit is now 16,384, as in other Claude Code sessions"
        },
        {
          "kind": "修正",
          "text": "[Claude Tag] Fixed artifact links pasted in Slack getting no card when the poster's Claude sign-in had expired in a workspace their organization doesn't manage; a plain card now appears"
        }
      ]
    },
    {
      "version": "2.1.323",
      "items": [
        {
          "kind": "追加",
          "text": "Added Code Mode, an experimental opt-in in which Claude writes JavaScript to call its tools; see https://code.claude.com/docs/en/code-mode to turn it on, or to turn it off for an organization"
        },
        {
          "kind": "追加",
          "text": "Added engines[\"claude-code\"] to plugin.json: plugins outside their stated Claude Code version range are not installed, updated or loaded, and install and update pick the newest version that fits"
        },
        {
          "kind": "追加",
          "text": "Added type checking of a plugin's TypeScript hooks module to claude plugin validate; each finding is a warning, and --strict fails on it"
        },
        {
          "kind": "追加",
          "text": "Added to claude plugin validate the $ nouns a mod's engine.create hook adds, withholds or replaces"
        },
        {
          "kind": "追加",
          "text": "Added support for CLAUDE_CODE_AUTO_MODE_MODEL in managed settings for Claude Desktop sessions on third-party providers (takes effect once Claude Desktop includes this version)"
        },
        {
          "kind": "追加",
          "text": "Added an options menu (stop, switch to usage credits, upgrade) when a model needs usage credits that are turned off or used up"
        },
        {
          "kind": "追加",
          "text": "Added a progress heartbeat every 30 seconds while hooks run long in claude -p and SDK sessions, so a host such as Claude Desktop won't end the turn as hung (once it includes this version)"
        },
        {
          "kind": "追加",
          "text": "Added .docx support to Artifact tool asset uploads"
        },
        {
          "kind": "追加",
          "text": "Added a /diff to close hint to the diff panel, and the keys that focus and close a panel to the ? shortcut guide"
        },
        {
          "kind": "追加",
          "text": "Added a start-up warning for Bash allow rules with a * in a variable's value, such as Bash(PORT=* npm run dev)"
        },
        {
          "kind": "追加",
          "text": "Added a warning when a plugin's language server can't start, naming the server and what to check"
        },
        {
          "kind": "追加",
          "text": "Added a one-time startup notice naming CLAUDE_CODE_PERFORCE_MODE when Perforce settings are found and the mode is off"
        },
        {
          "kind": "追加",
          "text": "Added CLAUDE_CODE_DISABLE_AGENT_PROGRESS_SUMMARIES (available since 2.1.318): set it to 1 to turn off subagent progress summaries and the requests that write them (anthropics/claude-code#86879)"
        },
        {
          "kind": "追加",
          "text": "Added CLAUDE_CODE_RESUME_HINT_COMMAND, which a program that starts Claude Code can set to have the exit hint name its own resume command"
        },
        {
          "kind": "追加",
          "text": "Added unsetOptionCount to the claude plugin install --json result: how many userConfig options are not yet set"
        },
        {
          "kind": "追加",
          "text": "Added isPromptCovered to the props a mod's pane is drawn with, telling it when a dialog or a field above the prompt covers the prompt"
        },
        {
          "kind": "修正",
          "text": "Fixed running /compact again, or after a command such as /context, summarizing away a message that Claude had not answered yet"
        },
        {
          "kind": "修正",
          "text": "Fixed a resumed session joining your next message to an old interrupted message that was not resumed"
        },
        {
          "kind": "修正",
          "text": "Fixed a memory spike at the next prompt after Claude changed a very large file"
        },
        {
          "kind": "修正",
          "text": "Fixed a setting saved in a running session undoing a hand edit made to settings.json moments earlier; a settings file you delete during a session now stays deleted"
        },
        {
          "kind": "修正",
          "text": "Fixed claude plugin commands and claude mcp list signing you out of a Console profile when they ended while the token was being renewed"
        },
        {
          "kind": "修正",
          "text": "Fixed Edit and Bash running out of memory on certain /proc files, and Edit hanging or running out of memory on devices and named pipes"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Code failing to start, or to clear stored credentials at sign-out, when saving its configuration file failed with \"Out of memory\""
        },
        {
          "kind": "修正",
          "text": "Fixed requests sent without streaming failing on errors that streamed requests recover from, such as a rejected image, thinking block or beta header"
        },
        {
          "kind": "修正",
          "text": "Fixed ExitWorktree, the worktree exit dialog and /resume leaving the session in the wrong folder when the folder the shell was in before entering the worktree had been deleted"
        },
        {
          "kind": "修正",
          "text": "Fixed accents and other combining marks sometimes landing left of the text, leaving stale copies on screen, or silently disappearing when text wraps"
        },
        {
          "kind": "修正",
          "text": "Fixed the last key of a key chord, such as Enter in ctrl+x enter, acting on a dialog's text field when the chord's own action isn't available there"
        },
        {
          "kind": "修正",
          "text": "Fixed ps processes piling up when the process listing Claude Code runs before stopping a command takes too long"
        },
        {
          "kind": "修正",
          "text": "Fixed subagent transcripts and large tool results being saved apart from the session's transcript after entering a worktree created by a WorktreeCreate hook or belonging to a nested repository"
        },
        {
          "kind": "修正",
          "text": "Fixed a session on a named Anthropic profile moving to another sign-in when /fork, the Left arrow or --bg continued it in the background; reopen any session that was open during the update"
        },
        {
          "kind": "修正",
          "text": "Fixed a background session sending a conversation under another sign-in when its named Anthropic profile is missing, changed or overridden; it now stops and says so"
        },
        {
          "kind": "修正",
          "text": "Fixed a session on an API key, auth token or workload identity from its shell (not a setup token) moving to another sign-in in the background; it now stops and says so"
        },
        {
          "kind": "修正",
          "text": "Fixed MCP tool calls ending in the sign-in server's error, such as TOKEN_EXPIRED, instead of asking you to sign in again"
        },
        {
          "kind": "修正",
          "text": "Fixed an expired claude.ai login showing \"Credit balance too low\" when a saved Console key or ant auth login profile without credit was used instead"
        },
        {
          "kind": "修正",
          "text": "Fixed a session on a named Anthropic profile being handed to an older background service that could not keep its sign-in; it now says to restart the service"
        },
        {
          "kind": "修正",
          "text": "Fixed a background session's sign-in leaving the previous account's login or other credentials in place; it now clears them for every session on the computer, and a refused sign-in can leave no login"
        },
        {
          "kind": "修正",
          "text": "Fixed background sessions moving between a profile and the stored login when an update restarted them"
        },
        {
          "kind": "修正",
          "text": "Fixed sessions opened before a sign-in keeping signed-out feature flags after the sign-in"
        },
        {
          "kind": "修正",
          "text": "Fixed sessions that kept failing after a Claude apps gateway sign-in expired: once you sign in again with /login in another terminal, they carry on at the next message"
        },
        {
          "kind": "修正",
          "text": "Fixed the billing notice naming your ant auth login organization when a custom X-Api-Key header is set"
        },
        {
          "kind": "修正",
          "text": "macOS: Fixed \"Not logged in · Please run /login\" coming back right after a successful /login or a token refresh when the keychain was slow to answer"
        },
        {
          "kind": "修正",
          "text": "Fixed turns failing in Claude Desktop when an organization's gateway answers an expired token with 403: Claude Code now asks Desktop for a fresh token and retries"
        },
        {
          "kind": "修正",
          "text": "Fixed the error shown when Amazon Bedrock refuses your account a model: it no longer says to refresh your AWS credentials, it says to enable the model"
        },
        {
          "kind": "修正",
          "text": "Fixed the awsAuthRefresh or gcpAuthRefresh command sometimes running twice for one request when three or more sessions needed a fresh sign-in at once"
        },
        {
          "kind": "修正",
          "text": "Fixed the claude -p warning about an ended claude.ai login to say that claude auth logout also removes saved MCP server logins and plugin secrets"
        },
        {
          "kind": "修正",
          "text": "Fixed Bash permission prompts offering \"don't ask again\" for commands that write to sensitive paths such as .git or .claude, where the saved rule did not stop the next prompt"
        },
        {
          "kind": "修正",
          "text": "Fixed a case where some lsof commands ran without a permission prompt"
        },
        {
          "kind": "修正",
          "text": "Fixed Bash commands that write a file with cat > file <<EOF being shown as \"Read 1 file\""
        },
        {
          "kind": "修正",
          "text": "Fixed a case where Bash permission checks judged an rm from the wrong folder and skipped the dangerous-removal prompt under bypass permissions or a Bash allow rule"
        },
        {
          "kind": "修正",
          "text": "Fixed --permission-mode auto or a settings defaultMode: auto starting in a mode that could allow more when auto mode was unavailable. It now starts in Manual mode, which asks first"
        },
        {
          "kind": "修正",
          "text": "Fixed plan files sometimes being written outside the project when plansDirectory is set; a write that can't be shown to stay inside the project is now refused"
        },
        {
          "kind": "修正",
          "text": "Fixed a permission prompt when Claude read the output of its own background command or agent after entering a worktree"
        },
        {
          "kind": "修正",
          "text": "Fixed a case where Bash permission checks missed part of a command"
        },
        {
          "kind": "修正",
          "text": "Fixed a case where the Bash sandbox could switch off during a session"
        },
        {
          "kind": "修正",
          "text": "Fixed Bash allow rules with an attached wildcard, such as Bash(ls*), skipping the permission prompt in some cases; a rule that names a variable, such as Bash(NODE_ENV*), now asks"
        },
        {
          "kind": "修正",
          "text": "Fixed auto mode running behind a gateway at ANTHROPIC_BASE_URL on a model whose gateway name contains \"haiku\"; such a model, other than claude-haiku-5-5, is now refused, as Haiku 4.5 is"
        },
        {
          "kind": "修正",
          "text": "Fixed Bash deny and ask rules missing some commands run through sudo, env and similar wrappers"
        },
        {
          "kind": "修正",
          "text": "Fixed Bash allow rules written with combined sudo flags skipping the permission prompt in some cases"
        },
        {
          "kind": "修正",
          "text": "Fixed sandbox.excludedCommands letting a command that it does not name run outside the sandbox in some cases"
        },
        {
          "kind": "修正",
          "text": "Fixed a case where the Write and Edit tools could write to a path covered by a Read deny rule"
        },
        {
          "kind": "修正",
          "text": "Fixed a case where a Bash command ran without a permission prompt for zsh users with certain non-default shell options set"
        },
        {
          "kind": "修正",
          "text": "Fixed the Bash sandbox not fully protecting Claude Code's own config on installs still using the legacy config file"
        },
        {
          "kind": "修正",
          "text": "Fixed a permission prompt from a mod's tool.check hook naming every plugin hooked on the tool instead of the one that asked"
        },
        {
          "kind": "修正",
          "text": "Fixed sandboxed commands being able to read Claude Code's file checkpoint copies under the config directory"
        },
        {
          "kind": "修正",
          "text": "Fixed a rewind sometimes changing your permission mode"
        },
        {
          "kind": "修正",
          "text": "Fixed project settings sometimes being read through a symbolic link that leads to a different folder than the one Claude Code checked"
        },
        {
          "kind": "修正",
          "text": "Fixed HTTP hooks failing with HTTP 500 on Linux when CLAUDE_CODE_SUBPROCESS_ENV_SCRUB is set and sandbox.enabled is off"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p and the Agent SDK running Bash unsandboxed when --settings or SDK settings that turn the sandbox on fail validation; Claude Code now stops at start-up and names the invalid setting"
        },
        {
          "kind": "修正",
          "text": "Fixed /export silently stopping early after a long run of calls to an MCP tool that is no longer loaded"
        },
        {
          "kind": "修正",
          "text": "Fixed earlier MCP tool calls missing from a resumed conversation, and lines repeating in scrollback, when the server connects late"
        },
        {
          "kind": "追加",
          "text": "Fixed claude mcp add --help splitting long example commands across lines in narrow terminals and pipes, so a pasted example ran without its header"
        },
        {
          "kind": "修正",
          "text": "Fixed plugins with defaultEnabled: false staying off in a claude.ai chat's cloud session after you turn them on in claude.ai"
        },
        {
          "kind": "修正",
          "text": "Fixed /fast on and /fast off on Vertex not asking a plugin's config.set hook, as the /fast menu does"
        },
        {
          "kind": "修正",
          "text": "Fixed documents created through the Claude Docs connector not opening in your browser when you work in a terminal"
        },
        {
          "kind": "修正",
          "text": "Fixed the misleading \"not cached\" error for a plugin only a repository's settings enable: it now says it isn't installed, gives the install command, and shows in text and stream-json -p runs"
        },
        {
          "kind": "修正",
          "text": "Fixed mods being able to reword Claude Code's own confirmation questions"
        },
        {
          "kind": "修正",
          "text": "Fixed a mod's hot reload sometimes ignoring a file created just after a failed reload"
        },
        {
          "kind": "修正",
          "text": "Fixed marketplaces named npm, pip, uv, cargo, github or gh being refused as reserved names"
        },
        {
          "kind": "修正",
          "text": "Fixed a stopped MCP call, or a stopped shell command in fullscreen, reading as \"Called\" or \"Ran\" in a collapsed tool group: it now says no result was recorded and shows its input"
        },
        {
          "kind": "修正",
          "text": "Fixed load errors of plugins enabled by managed settings going only to the debug log in SDK and Desktop sessions: init.plugin_errors now lists them"
        },
        {
          "kind": "修正",
          "text": "Fixed plugin installs hiding what a plugin's install command wrote to stderr when that command succeeded, such as a note that the plugin has no skills yet"
        },
        {
          "kind": "修正",
          "text": "Fixed one malformed entry in a plugin marketplace's renames map making Claude Code ignore the marketplace's other renames"
        },
        {
          "kind": "修正",
          "text": "Fixed claude --bg --safe-mode sessions stopping at startup to ask about project MCP servers that safe mode never starts"
        },
        {
          "kind": "修正",
          "text": "Fixed MCP link prompts offering Accept for non-http links without saying the link wouldn't open"
        },
        {
          "kind": "修正",
          "text": "Fixed /mcp and /plugins opening an MCP server's page with the cursor on \"Disable\" when the server needs authentication but still holds its sign-in; the page now offers \"Reconnect\" and opens on it"
        },
        {
          "kind": "修正",
          "text": "Fixed plugins with a version list in enabledPlugins staying off with no message: /plugin and claude plugin list now say why"
        },
        {
          "kind": "修正",
          "text": "Fixed plugins and marketplaces failing to install on Windows when the path of a cloned file reaches 260 characters"
        },
        {
          "kind": "修正",
          "text": "Fixed a Stop pressed right after sending a message showing as an error in remote and SDK sessions while a UserPromptSubmit or plugin prompt hook was still running"
        },
        {
          "kind": "追加",
          "text": "Fixed an MCP server staying disconnected with no tools after an Agent SDK app or claude -p caller removed and re-added it, when a tool call had tried to reach it in between"
        },
        {
          "kind": "修正",
          "text": "Fixed text-output claude -p runs printing nothing to stderr when a --plugin-dir mod's hook hangs or crashes the hooks worker"
        },
        {
          "kind": "修正",
          "text": "Fixed SDK sessions giving an MCP server named by --allowedTools or an mcp_tool hook less than 2s before the first turn when settings lowered CLAUDE_CODE_MCP_STARTUP_WAIT_MS after start-up"
        },
        {
          "kind": "修正",
          "text": "Fixed headless sessions ending when an SDK host sent a null entry in an MCP server's tools list"
        },
        {
          "kind": "修正",
          "text": "Fixed WebFetch dropping empty table cells and shifting later values a column left"
        },
        {
          "kind": "修正",
          "text": "Fixed temporary files of a session that had changed directory being left behind when the session expired under cleanupPeriodDays"
        },
        {
          "kind": "修正",
          "text": "Fixed managed settings (managed-settings.json, managed-settings.d) sometimes being missed at start-up while another program was rewriting the file: start-up now reads such a file a second time"
        },
        {
          "kind": "追加",
          "text": "Fixed .claude/settings.local.json not being ignored globally when the folder became a git repository later, or on a new machine"
        },
        {
          "kind": "修正",
          "text": "Fixed /diff waiting for Claude to finish before closing the diff panel in fullscreen"
        },
        {
          "kind": "修正",
          "text": "Fixed /memory showing wrong or roundabout paths for folders whose names start with the working directory's or home folder's name, and losing slashes in the file path on Windows"
        },
        {
          "kind": "修正",
          "text": "Fixed a broken emoji character in a tool call's parameter name being resent with later requests, which strict JSON parsers reject"
        },
        {
          "kind": "修正",
          "text": "Fixed a collapsed tool call looking as if it ran after you rejected it with a reason: it now shows \"Not run · rejected\""
        },
        {
          "kind": "修正",
          "text": "Fixed a case where part of a saved session could be lost on NFS or FUSE file systems when Claude Code discarded a reply"
        },
        {
          "kind": "修正",
          "text": "Fixed WebFetch not rechecking organization policy and CLAUDE_CODE_DISABLE_WEB_FETCH at each call"
        },
        {
          "kind": "修正",
          "text": "Fixed file titles, app names and session names in @-mentions from claude.ai and the desktop app sometimes being treated as text you typed"
        },
        {
          "kind": "修正",
          "text": "Fixed a multi-row status line being pushed off screen by a long prompt in the fullscreen renderer"
        },
        {
          "kind": "修正",
          "text": "Fixed a case where certificate errors behind a TLS-inspecting proxy persisted when the proxy itself is reached over https://"
        },
        {
          "kind": "修正",
          "text": "Fixed Pro and Max accounts being offered feedback drafts that their organization would refuse"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude in Chrome's policy message telling people to contact their admin when no admin setting can turn it on"
        },
        {
          "kind": "修正",
          "text": "Fixed the artifact preview sometimes opening a different artifact than the one Claude just published"
        },
        {
          "kind": "修正",
          "text": "Fixed certificate name-constraint errors being retried for minutes; they now fail at once with a message that says what to fix"
        },
        {
          "kind": "修正",
          "text": "Fixed claude --teleport opening an empty session when the server could not find the session's history, and claude -p --teleport exiting without an error when the resume failed"
        },
        {
          "kind": "修正",
          "text": "Fixed a misspelled keybinding modifier, such as ctl+k, binding the bare key; the binding is now ignored"
        },
        {
          "kind": "修正",
          "text": "Fixed /btw answers and recaps sometimes including earlier replies from the conversation"
        },
        {
          "kind": "修正",
          "text": "Fixed start-up requests switching from an organization's managed proxy and CA settings to user-set ones when a read of the managed settings file failed"
        },
        {
          "kind": "追加",
          "text": "Fixed Claude giving a wrong reason when a new message interrupted a file it was sending you"
        },
        {
          "kind": "修正",
          "text": "Fixed CLAUDE_CODE_RESUME_INTERRUPTED_TURN re-running a turn that a hook's continue: false had stopped"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude being told that automatic model switching is off when safeguards stopped a subagent whose model had no other model to switch to"
        },
        {
          "kind": "追加",
          "text": "Fixed the changed-files list of remote sessions leaving out files added with git add -N before the first commit"
        },
        {
          "kind": "修正",
          "text": "Fixed some Claude in Chrome tool calls, such as browser_batch, not showing the tool's name in the fullscreen transcript (ctrl+o) or in a subagent's progress"
        },
        {
          "kind": "修正",
          "text": "Fixed subagent progress summaries skipping an update when the reply took between 10 and 20 seconds"
        },
        {
          "kind": "修正",
          "text": "Fixed claude doctor and /status saying a linked managed settings file is still read when it could not be read"
        },
        {
          "kind": "修正",
          "text": "Fixed an interactive --chrome session giving no reason for starting without Claude in Chrome when your organization's policy turns it off: a line now says so"
        },
        {
          "kind": "修正",
          "text": "Fixed the /rewind list on network paths and hung folders: it named every tracked file as changed, was slow to show labels, and showed none at all when a file read never returned"
        },
        {
          "kind": "修正",
          "text": "Fixed --debug and --debug-file replacing a file named latest in the debug log's folder"
        },
        {
          "kind": "修正",
          "text": "Fixed a timed-out feedback send being reported as too large; it now says the request timed out"
        },
        {
          "kind": "修正",
          "text": "Fixed screen reader mode cutting off an announcement when the system clock moved forward while it was being read"
        },
        {
          "kind": "修正",
          "text": "Fixed screen reader mode dropping dictated or pasted text, and emoji, typed into an answer to a question or permission prompt"
        },
        {
          "kind": "修正",
          "text": "Fixed the name label under permission and plan dialogs hiding part of some agent names"
        },
        {
          "kind": "修正",
          "text": "Fixed a case where pressing Ctrl+C just as claude update finished removed the claude command"
        },
        {
          "kind": "修正",
          "text": "Fixed the fullscreen header naming the session's effort level for a viewed subagent on a different model, which that subagent doesn't use"
        },
        {
          "kind": "修正",
          "text": "Fixed the model picker and /model showing a picked effort level that CLAUDE_CODE_EFFORT_LEVEL overrides"
        },
        {
          "kind": "修正",
          "text": "Fixed the tip after a slow worktree creation suggesting a sparsePaths list without .claude, which left worktrees without your project settings and rules"
        },
        {
          "kind": "修正",
          "text": "Fixed the newest model's highlight missing from the /model picker"
        },
        {
          "kind": "修正",
          "text": "Fixed /upgrade and Ctrl+clicked links in fullscreen failing silently when no browser can open: the address is now shown"
        },
        {
          "kind": "修正",
          "text": "Fixed the Claude apps gateway's JSON logs escaping newlines and other control characters in a message twice"
        },
        {
          "kind": "修正",
          "text": "Fixed terminal control sequences in a subagent's message taking effect instead of showing as plain text when the message is expanded"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude in Chrome setup saying /chrome finishes the connection; it now tells you to restart with claude --chrome"
        },
        {
          "kind": "修正",
          "text": "Fixed the Option-key hint appearing while typing ø or π inside words on Danish, Norwegian, Faroese and Greek keyboard layouts"
        },
        {
          "kind": "修正",
          "text": "Fixed a Claude Desktop session getting stuck as busy after another of your sessions sent it the same message twice or many messages at once"
        },
        {
          "kind": "修正",
          "text": "Fixed long tool results staying on disk after a session run with --no-session-persistence; they are now removed on normal exit, Ctrl+C or SIGTERM"
        },
        {
          "kind": "修正",
          "text": "Fixed PreCompact, PostCompact and post-compaction SessionStart hooks not receiving agent_id and agent_type when a subagent compacts"
        },
        {
          "kind": "修正",
          "text": "Fixed CLAUDE_CODE_TRANSCRIPT_LOCAL_GC dropping messages from the saved transcript when another process rewrote the file while it was being trimmed"
        },
        {
          "kind": "修正",
          "text": "Fixed the \"Now using usage credits\" notice repeating or not showing past the weekly Fable limit when Claude Code made a quick side request on a smaller model, such as naming the session"
        },
        {
          "kind": "修正",
          "text": "Fixed Fable's weekly limit showing no reset time and no options menu in the terminal"
        },
        {
          "kind": "修正",
          "text": "Fixed a wait chosen in the usage limit menu silently moving to a later reset when its request was refused; the menu now opens"
        },
        {
          "kind": "修正",
          "text": "Fixed the spend limit menu offering a lower limit when your current limit couldn't be loaded"
        },
        {
          "kind": "修正",
          "text": "Fixed /usage hiding limit bars for setup tokens and CLAUDE_CODE_OAUTH_TOKEN: it keeps the session and weekly bars and says why the rest are missing"
        },
        {
          "kind": "修正",
          "text": "Fixed /usage showing a whole-session percentage beside a subagent type's name, and saying sessions ran 8 hours when it only counts hours with requests"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed sessions showing as disconnected for a minute or more after a network change such as switching Wi-Fi or reconnecting a VPN"
        },
        {
          "kind": "修正",
          "text": "Fixed Remote Control showing nothing while Claude Code asks whether to use usage credits: the question now also shows in the Claude app"
        },
        {
          "kind": "修正",
          "text": "Fixed Remote Control showing a session as running while it waited on a permission prompt that can only be answered in the terminal"
        },
        {
          "kind": "追加",
          "text": "Remote Control: Fixed claude remote-control reconnecting as a new computer when restarted in the same folder more than 4 hours after it stopped; it now keeps its identity for up to 30 days"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed sessions left running at shutdown, and finished sessions holding their slot, when the disk stops responding"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed other devices and phone notifications not showing what Claude is asking permission for when DISABLE_TELEMETRY or DO_NOT_TRACK is set"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed the host exiting, or stopping reading a session's output, in verbose or debug mode when a tool call's command was a number, boolean or object"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed a host that could stall after sessions failed to start in folders on a filesystem that had stopped responding"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed sessions from the desktop app showing as idle on your phone while background subagents were still running"
        },
        {
          "kind": "修正",
          "text": "Fixed the Agent SDK's managedSettings ignoring the Remote Control, agent view, Workflows and Artifact off switches"
        },
        {
          "kind": "修正",
          "text": "Fixed OpenTelemetry export failing silently when an otlp exporter had an endpoint but no OTEL_EXPORTER_OTLP_PROTOCOL: it now defaults to http/protobuf"
        },
        {
          "kind": "修正",
          "text": "Fixed OpenTelemetry export to the default localhost:4318 endpoint going through a configured proxy"
        },
        {
          "kind": "修正",
          "text": "Fixed one malformed OTEL_RESOURCE_ATTRIBUTES entry dropping all of that variable's attributes from the OpenTelemetry resource; the others are now kept, and /status names the one left off"
        },
        {
          "kind": "修正",
          "text": "Fixed OpenTelemetry user_prompt events and interaction spans recording a background agent's reply when OTEL_LOG_ASSISTANT_RESPONSES=0"
        },
        {
          "kind": "修正",
          "text": "Fixed OpenTelemetry exports failing when a proxy took over 10 seconds to reach the collector; it now has 25 seconds, also the most that OTEL_EXPORTER_OTLP_TIMEOUT can allow (previously 30)"
        },
        {
          "kind": "修正",
          "text": "Fixed OpenTelemetry agent.name showing a user-defined subagent's name instead of custom when an official plugin's skill launched it"
        },
        {
          "kind": "修正",
          "text": "Fixed claude agents showing a status from an earlier turn after a session resumes"
        },
        {
          "kind": "修正",
          "text": "Fixed read-only git commands needing approval, or being refused under claude -p, when CLAUDE_CODE_SUBPROCESS_ENV_SCRUB is set on Linux"
        },
        {
          "kind": "修正",
          "text": "Fixed claude agents losing a typed prompt: Esc now needs a second press to clear it, and ctrl+y restores it"
        },
        {
          "kind": "修正",
          "text": "Fixed the move-to-background key doing nothing in claude attach and claude agents sessions; to detach with Ctrl+B d, press d within 800 ms of Ctrl+B"
        },
        {
          "kind": "修正",
          "text": "Fixed background sessions ignoring a DISABLE_ERROR_REPORTING set only in your shell when the background service started without it"
        },
        {
          "kind": "修正",
          "text": "Fixed false \"needs input\" notifications in claude agents after replying to a blocked session, and repeated ones after a background turn ended with no text and only basic tools such as Bash or Read"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p silently using another model in text output when settings block the requested one; it now warns on stderr"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p printing notes about deniedModels and availableModels entries on every run; /status and claude doctor still list them"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed some file-reading Bash commands running without a permission prompt when given a wildcard or a list of files"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed Claude Code running a .cmd or .bat wrapper found beside a program's .exe in the same PATH folder (a git.cmd next to git.exe, say); it now runs the .exe, as cmd.exe would"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed shell commands failing with \"Working directory was deleted\" on drives where a folder's real path can't be resolved"
        },
        {
          "kind": "修正",
          "text": "Fixed a cloud session's history becoming unreadable if its machine stopped just after the history was rewritten"
        },
        {
          "kind": "修正",
          "text": "Fixed scheduled tasks from an ended session sometimes not running after another session in the same folder used /clear, /resume or /branch"
        },
        {
          "kind": "修正",
          "text": "Fixed an approved plan being answered with \"You are not in plan mode\" when the approval arrived after the session's process had restarted, in cloud, self-hosted runner and SDK sessions"
        },
        {
          "kind": "修正",
          "text": "Cloud sessions: Fixed an answer to Claude's question being lost after a restart in a long conversation"
        },
        {
          "kind": "修正",
          "text": "Fixed a message dropping out of a cloud session's conversation when the session restarted before Claude replied"
        },
        {
          "kind": "修正",
          "text": "Cloud sessions: Fixed Claude saying an attached image is missing when the message names its file"
        },
        {
          "kind": "修正",
          "text": "Fixed a resumed cloud session making a model call nobody asked for when files arrived right after a chat's first reply"
        },
        {
          "kind": "修正",
          "text": "Fixed streamed replies in cloud sessions missing text from the middle when the session's container shut down partway through a reply"
        },
        {
          "kind": "修正",
          "text": "Fixed skill files sent from Cowork cloud sessions sometimes failing to upload on the first try"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Reverted the exit code of an on-demand runner whose work order was superseded to 1; 2.1.321 and 2.1.322 had changed it to 0"
        },
        {
          "kind": "改善",
          "text": "Improved sign-in errors in /login and claude setup-token for a rejected, unreachable or timed-out request: they now say what happened and what to check"
        },
        {
          "kind": "改善",
          "text": "Improved Bash permission checks so the same command more reliably gets the same answer on a slow or busy machine"
        },
        {
          "kind": "改善",
          "text": "Improved Bash permission checks: some commands that could run differently from how they were checked now ask for permission"
        },
        {
          "kind": "改善",
          "text": "Improved /mcp to show how many of a server's tools were left out because the API would reject their input schema, and why"
        },
        {
          "kind": "改善",
          "text": "Improved the \"Not now\" choice when Claude Code asks to turn on the mods it writes in a session: it now says when they load"
        },
        {
          "kind": "改善",
          "text": "Improved the error for an MCP tool call whose connector ID is mistyped by a character or two: for a server that the host application registered, it now names the tool to call"
        },
        {
          "kind": "改善",
          "text": "Improved Claude Desktop and cloud sessions for claude.ai accounts with more than 2,000 plugins turned on: a shorter wait at startup, and Claude can now say why plugins are missing"
        },
        {
          "kind": "改善",
          "text": "Improved memory use with many subagents: a finished subagent's transcript is freed sooner instead of staying in memory while later subagents run"
        },
        {
          "kind": "改善",
          "text": "Improved installing with the install script: the latest version is no longer downloaded twice"
        },
        {
          "kind": "改善",
          "text": "Improved WebFetch speed and memory use on deeply nested pages"
        },
        {
          "kind": "改善",
          "text": "Improved the cleanupPeriodDays cleanup to count folders it can't read as errors"
        },
        {
          "kind": "改善",
          "text": "Improved the Claude apps gateway's /v1/models to state max_input_tokens for models whose context window is certain on every upstream"
        },
        {
          "kind": "改善",
          "text": "Improved ToolSearch to say when a tool Claude searched for by its short name is already available, instead of only reporting no match"
        },
        {
          "kind": "改善",
          "text": "Improved start-up on Linux when /home is an autofs map: Claude Code no longer looks up files in /home itself. Set CLAUDE_CODE_AUTOMOUNT_ROOTS for a map root deeper than one folder below /"
        },
        {
          "kind": "改善",
          "text": "Improved the Fable limit message in -p, SDK, IDE and cloud sessions: it now says when the limit resets, along with how to continue"
        },
        {
          "kind": "変更",
          "text": "Changed /security-review to ask before Claude runs it, and skills' inline git commands to stop in bare-repository worktrees and similar folders until you allow them, outside auto mode and bypass"
        },
        {
          "kind": "変更",
          "text": "Changed how many messages each of your sessions on the same machine can send the others without a prompt from you, from about 20 to 100,000"
        },
        {
          "kind": "変更",
          "text": "Changed the number of messages a Claude Desktop Code tab session can send to your other sessions before it waits for you to type again from 20 to 100,000"
        },
        {
          "kind": "変更",
          "text": "Changed organization settings and policy requests to no longer use a proxy set only by ALL_PROXY; set HTTPS_PROXY if your network needs a proxy for them"
        },
        {
          "kind": "変更",
          "text": "Changed the context window assumed for a model ID that Claude Code doesn't recognize from 200K to 1M; use /autocompact to compact earlier, or CLAUDE_CODE_DISABLE_1M_CONTEXT=1 to keep 200K"
        },
        {
          "kind": "変更",
          "text": "Changed sessions on other vendors' models with a smaller window: once full, they can fail every turn until /clear, so set CLAUDE_CODE_DISABLE_1M_CONTEXT=1 before they fill"
        },
        {
          "kind": "変更",
          "text": "Changed Claude Code's own ripgrep and most internal git commands to run without most of its sign-in tokens and API keys, so a credential helper or hook under such a git command no longer finds them"
        },
        {
          "kind": "変更",
          "text": "Changed MCP_SDK_GENERATION=v1 to run the v2 MCP client in a compatibility mode (earlier handshake, relaxed OAuth sign-in checks), because the v1 MCP client is removed"
        },
        {
          "kind": "変更",
          "text": "Changed the tool Claude uses to finish an MCP server sign-in so that it asks you to confirm, even in bypass and auto modes; where nobody can be asked, such as in dontAsk mode, use /mcp"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed a session at a connector's approval prompt or sign-in inside a running tool to be released as paused at the idle or lifetime limit; a late answer resumes from a fresh clone"
        },
        {
          "kind": "変更",
          "text": "Changed artifact updates to ask first, even under an allow rule, when people outside your organization can see the artifact or Claude can't check who can"
        },
        {
          "kind": "変更",
          "text": "Changed glab config set without --global or --host, and glab config edit --local, to fail read-only inside the Bash sandbox; run them outside it"
        },
        {
          "kind": "変更",
          "text": "Changed the Bash sandbox on macOS, Linux and WSL to ignore write access granted through a symlink in a writable folder that leads elsewhere or to a missing path; grant the real path instead"
        },
        {
          "kind": "変更",
          "text": "Changed \"don't ask again\" so an allow rule that looks like it holds a secret, or would be saved to a settings.local.json that git tracks, lasts for the session only and isn't saved"
        },
        {
          "kind": "変更",
          "text": "Changed the sandbox on macOS and Linux: git worktree add, move and remove now fail read-only, as do commits in a worktree the session wasn't started in or given, even one inside the project"
        },
        {
          "kind": "変更",
          "text": "Changed start-up to stop when a --settings file isn't valid JSON and has a sandbox key, even one that turns the sandbox off"
        },
        {
          "kind": "変更",
          "text": "Changed what happens when a tool's permission check fails with an error after a PreToolUse hook returned \"allow\": Claude Code now decides the call as if no hook had answered"
        },
        {
          "kind": "変更",
          "text": "Changed what happens when a tool's permission check fails on input that a PermissionRequest hook rewrote: Claude Code now asks again, or refuses the call where nobody can answer"
        },
        {
          "kind": "変更",
          "text": "Changed the GitLab merge request badge to show only for the repository a sandboxed session opened in"
        },
        {
          "kind": "追加",
          "text": "Changed the claude mcp add --help example to a local command"
        },
        {
          "kind": "追加",
          "text": "Changed mods: a *, namespace or negated hook on engine.create now only observes. To add or withhold a $ noun, hook engine.create by name"
        },
        {
          "kind": "変更",
          "text": "Changed claude plugin validate to fail a mod whose engine.create hook isn't written in the one accepted form; installed mods keep loading"
        },
        {
          "kind": "変更",
          "text": "Changed marketplace and plugin installs to fail when a git submodule isn't on the commit its repository records"
        },
        {
          "kind": "変更",
          "text": "Changed project (.mcp.json) MCP server approvals to match the server's exact name; an approval entry written in another spelling now asks again"
        },
        {
          "kind": "変更",
          "text": "Changed self-hosted runners under --trust-workspace false and VS Code sessions in an untrusted folder: the repository's settings can no longer disable your hooks or turn plugins on or off"
        },
        {
          "kind": "追加",
          "text": "Changed tool.list plugin hooks so the tools they add or remove apply to the model and every agent"
        },
        {
          "kind": "変更",
          "text": "Changed claude plugin install and /plugin to show a warning instead of success when a plugin's install command writes to stderr"
        },
        {
          "kind": "変更",
          "text": "Changed claude.ai chats and Cowork tasks to check a plugin file for secret keys before sending it, and to ask first if it may hold one"
        },
        {
          "kind": "変更",
          "text": "Changed claude rm and the agents view to say a session is removed from the list, not deleted; claude rm help says the conversation is kept and claude --resume lists it"
        },
        {
          "kind": "変更",
          "text": "Changed /stickers to say that the sticker pack is all claimed for now, instead of opening a page in the browser"
        },
        {
          "kind": "変更",
          "text": "Changed a managed settings policyHelper to no longer take environment variables from user or --settings files; set what it needs in managed env or the launching shell"
        },
        {
          "kind": "変更",
          "text": "Changed a /skill or @file typed between two files picked in claude.ai or the desktop app, or after a picked file and a link, to no longer take effect"
        },
        {
          "kind": "変更",
          "text": "Changed split-pane agent teammates to check that requests come from their team lead: one that outlives its lead has its asks refused, and plan approvals must be re-sent after /clear or /resume"
        },
        {
          "kind": "変更",
          "text": "Changed worktree creation to refuse checkouts whose .git folders are links or hold hard links, such as git-new-workdir layouts and cp -al copies; use a plain clone"
        },
        {
          "kind": "変更",
          "text": "Changed what Claude is told after safeguards stop a forked skill or a workflow agent: retry with a narrower prompt or tell you, instead of doing the work itself"
        },
        {
          "kind": "変更",
          "text": "Changed browser tool calls (Claude in Chrome, the desktop browser pane) to refuse some escaped or JSON-text inputs and tell Claude how to respell them"
        },
        {
          "kind": "変更",
          "text": "Changed workflows so that a prompt an app marks as not typed no longer reaches their agents as your request"
        },
        {
          "kind": "変更",
          "text": "Changed computer use on macOS to refuse key chords that hold Space with Control or Option, and more system shortcuts that need your grant"
        },
        {
          "kind": "変更",
          "text": "Changed first-run setup in Terminal.app to name the \"Use Option as Meta key\" setting, what Option stops typing, and how to undo it before you agree"
        },
        {
          "kind": "変更",
          "text": "Changed the maximum of CLAUDE_CODE_OVERLOADED_RETRY_MAX_DELAY_MS from 64000 to 300000"
        },
        {
          "kind": "変更",
          "text": "Changed workflows in the desktop app's Code tab to pause at a usage limit and continue after it resets"
        },
        {
          "kind": "変更",
          "text": "Changed the spend limit and 1M context errors, and /usage-credits, in cloud sessions and under Remote Control: they no longer give a web address"
        },
        {
          "kind": "変更",
          "text": "Changed which MCP servers are reported by name in OpenTelemetry exports to follow the current connector directory"
        },
        {
          "kind": "変更",
          "text": "Changed /logout in a background session, which had no effect: it now signs out every session on the computer, deletes stored MCP logins and plugin secrets, and ends the session, as in a terminal"
        },
        {
          "kind": "変更",
          "text": "macOS: Changed the Bash sandbox so lsof and similar tools may show less about processes a command did not start"
        },
        {
          "kind": "変更",
          "text": "Changed cloud scheduled tasks: a PostToolUse hook from your own settings can no longer replace the plan in ExitPlanMode's result"
        },
        {
          "kind": "変更",
          "text": "Changed CLAUDE_AUTOCOMPACT_PCT_OVERRIDE in Anthropic-hosted cloud sessions to stop applying to auto-memory extraction and, in some sessions, to /btw; the main conversation still follows it"
        },
        {
          "kind": "変更",
          "text": "Removed the subagentStatusLine setting: subagent rows always use the default look, and settings files that still hold the key load as before"
        },
        {
          "kind": "変更",
          "text": "Deprecated a plugin's agent setting: it still applies, and now warns at startup, in claude plugin list and in claude plugin validate"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a Claude Code trust prompt before the first session in a folder you haven't trusted; declining leaves the folder's settings and MCP servers unused"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added the live output of a running Bash or PowerShell command to the chat, under the command's card"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a response that was discarded because its tool call could not be parsed still showing after Claude retried"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a queued message missing from a conversation or fork when it directly followed a compaction summary"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the \"Buy usage credits on claude.ai\" button counting as agreement to pay for Fable while usage credits were off"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the \"extensions want to relaunch the terminal\" warning coming back on open terminals after every window reload or restart"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed \"Couldn't load this conversation's saved history\" appearing in a new chat whose Claude process had restarted before the first prompt"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the sign-in screen showing the login choices again after a pasted code; it now shows \"Signing in…\" until the sign-in finishes"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the \"You've hit your Fable limit\" line staying in the VS Code and JetBrains panels after you pick another model"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the Fable usage warning in the VS Code and JetBrains panels naming usage credits when they're off or used up"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the diff tab not opening for multi-line edits on files with CRLF line endings"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed dictation continuing to record after switching sessions"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved sign-in errors behind TLS-inspecting proxies: a certificate failure now says what to do, as the terminal does"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed opening a Claude Code on the web session in a folder where Claude Code's sandbox is on: the extension no longer switches to the session's branch for you, and the dialog says why"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved the message when a file fails to upload to a cloud or Remote Control session: it now gives the reason, such as too many pages, a password or a time-out"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved adding a repository Claude can't access to a cloud session: a short message and a Reconnect GitHub button replace the long error"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed self-hosted sessions staying on \"Starting Claude Code\" after it had started, when you reopened a paused session without sending a message"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed a paused session in a self-hosted environment sometimes still showing \"Sending\" and a Stop button under the \"Session paused\" banner"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Fixed pull request updates from GitHub Enterprise Server linking to github.com in cloud sessions; new updates link to your own server"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Improved the message when some network secrets can't be added to a new cloud environment: it lists each host, says why where it can, and stays until you dismiss it"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed very large GitHub Actions job logs and run log archives failing to download or being cut off in cloud sessions"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved the new-session repository picker when GitHub single sign-on hides organizations: it now says so even with other repositories listed, and links to reconnect GitHub"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Fixed new cloud sessions started from the iOS app with a repository not getting a branch of their own"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed an open cloud or Remote Control session's page staying \"Disconnected\" after a few minutes of failed connections; it now tries to reconnect by itself"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed Try again on an open cloud or Remote Control session's \"Connection lost\" card sending \"Try again\" as your message; it now tries to reconnect instead"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed the Stop button disappearing from a cloud session five minutes into a reply that had shown nothing yet while Claude was still working"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed an approval prompt sometimes disappearing from a tab left open after a self-hosted runner released the session while it waited for your answer"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Added a failure notification when a scheduled task's run can't start because its settings require a sandbox that isn't available where it runs"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved the Git providers page when your GitHub sign-in has expired: it now asks you to reconnect instead of silently hiding organizations you can link"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed removing a repository from a scheduled task silently moving its GitHub trigger to another repository; Save now waits until you pick one"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed git clones and fetches that take longer than ten minutes in a cloud session sometimes being cut off at the very end"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Added the No repository option to the repository picker for new sessions on a self-hosted environment"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Added a warning to a cloud session's Delete dialog when deleting it will pause scheduled tasks that run in that session"
        },
        {
          "kind": "修正",
          "text": "[Remote Control] Fixed your own session saying its environment was deleted when you deleted nothing; it now says your computer is no longer connected"
        },
        {
          "kind": "修正",
          "text": "[Remote Control] Fixed some sessions still showing as running in the session list after the computer disconnected before Claude started; they now show an error mark or as idle"
        },
        {
          "kind": "追加",
          "text": "[Remote Control] Added a Try again button to the error shown when the computer running your session is signed out of Claude Code"
        },
        {
          "kind": "追加",
          "text": "[Claude Tag] Added Claude Tag sessions started in Slack to the Compliance API on Enterprise plans, in beta: list the sessions and read their transcripts"
        },
        {
          "kind": "追加",
          "text": "[Claude Tag] Added a confirmation step when an admin turns off Claude Tag for the organization, with a dialog that says what stops"
        },
        {
          "kind": "修正",
          "text": "[Claude Tag] Fixed scheduled tasks in a Slack channel moved between Enterprise Grid workspaces failing to use Slack until someone posted there"
        },
        {
          "kind": "修正",
          "text": "[Claude Tag] Fixed the Approve and post card in a DM with Claude appearing for private or Slack Connect channels, where Claude can't post; Claude now gets the reason and shows no card"
        },
        {
          "kind": "追加",
          "text": "[Claude Tag] Added a Retry button to a Slack channel's Configure page for when its settings fail to load"
        },
        {
          "kind": "追加",
          "text": "[Claude Tag] Added a Scope filter to the Network events tab of Claude Tag's Activity page, so admins can download one scope's events instead of the whole organization's"
        },
        {
          "kind": "修正",
          "text": "[Claude Tag] Fixed Remove connector in Claude Tag admin settings being refused when access bundles also held its credentials; it now removes those set on the connector and leaves the bundles' own"
        },
        {
          "kind": "修正",
          "text": "[Claude Tag] Fixed the Channels tab in Claude Tag admin settings splitting a workspace from its channels across pages; channels now appear right under their workspace"
        },
        {
          "kind": "修正",
          "text": "[Claude Tag] Fixed the Set for Claude Tag link on the Cloud environments admin page not leading to the environment setting; it now opens the Slack page's Advanced tab, where you set it"
        },
        {
          "kind": "追加",
          "text": "[Code Review] Added a Download CSV button to Code Review admin settings: export review costs per repository by month, week or day, for one repository, one GitHub organization or all"
        }
      ]
    }
  ]
};
