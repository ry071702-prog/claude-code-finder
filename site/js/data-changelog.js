/* =====================================================================
 *  data-changelog.js — 自動生成物（scripts/fetch_updates.py が生成）
 *  公式 anthropics/claude-code の CHANGELOG.md を非LLMでパースしたもの。
 *  手書きの編集ハイライトは data-updates.js 側にある。手で編集しない。
 * ===================================================================== */
window.CCF_CHANGELOG = {
  "source": "https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md",
  "versions": [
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
    },
    {
      "version": "2.1.335",
      "items": [
        {
          "kind": "追加",
          "text": "Added claude mcp add --web to add a remote MCP server as a claude.ai connector from your terminal, on paid plans"
        },
        {
          "kind": "追加",
          "text": "Added Tab completion for /model, /effort, /mcp, /advisor, /tui and /color arguments; in these and the /plugin and /config menus, Enter runs what you typed unless you arrow to a row"
        },
        {
          "kind": "追加",
          "text": "Added click to view: in fullscreen outside VS Code, in a git repository and a window 110 columns or wider, click a file path in a reply or tool row to see the file beside the chat, at the line named"
        },
        {
          "kind": "追加",
          "text": "Added support for cloud sessions loading the plugins and mods in a repository's .claude/skills; a hook that reaches out of its plugin's folder with ../ fails there and can block shell commands"
        },
        {
          "kind": "追加",
          "text": "Added a way to finish signing in to your organization's gateway through its identity provider from /login, over SSH or on Linux with no display"
        },
        {
          "kind": "追加",
          "text": "Linux: Added /desktop and claude --desktop on Linux desktops"
        },
        {
          "kind": "追加",
          "text": "Added /claude-api harness-audit to find agent harness code written for older models (loop limits, sub-agents, context management, injected reminders, session-start code) and propose fixes as a diff"
        },
        {
          "kind": "追加",
          "text": "Added support for mods calling on() inside their session.start hook, so hooks can be registered based on a fetch or MCP call"
        },
        {
          "kind": "追加",
          "text": "Added source and via to the session.stop mod event, saying who sent the Stop and how it arrived"
        },
        {
          "kind": "追加",
          "text": "Added requiredByOrganization to claude plugin list --json for plugins your organization requires"
        },
        {
          "kind": "追加",
          "text": "Added an Interrupt hook event that fires when a turn is interrupted and says whether a person, another session or the system stopped it"
        },
        {
          "kind": "追加",
          "text": "Added /access to view the verification programs your claude.ai account is in, such as the Cyber Verification Program"
        },
        {
          "kind": "追加",
          "text": "Windows: Added the disableWindowsBashCommandSplit managed setting: on Pro and Max, true keeps Bash commands in one argument for tools matching command lines; long ones may fail (v2.1.319 or later)"
        },
        {
          "kind": "修正",
          "text": "Fixed the model button in the Claude mobile apps keeping the old model after /model in a cloud session"
        },
        {
          "kind": "修正",
          "text": "Fixed self-hosted runners reporting a session as failed after the service had archived it or taken it from them; post-session hooks now usually get completed or interrupted there"
        },
        {
          "kind": "修正",
          "text": "Fixed /schedule not listing your organization's self-hosted environments, and creating a cloud environment where one of those could be used"
        },
        {
          "kind": "修正",
          "text": "Fixed charts misreading some cells: (7 drawn as a negative number, $1.2bn without its multiple, 1e-400 and malformed durations as zero, and a first row lost from a table with no header"
        },
        {
          "kind": "修正",
          "text": "Fixed the result of a running command missing from the session transcript when claude -p is stopped with SIGTERM"
        },
        {
          "kind": "追加",
          "text": "Fixed TaskUpdate reporting a dependency as added when the other task does not exist"
        },
        {
          "kind": "修正",
          "text": "Fixed starting several worktree-isolated agents at once sometimes failing with \"failed to read commondir\""
        },
        {
          "kind": "修正",
          "text": "Fixed forceLoginOrgUUID in managed settings refusing its own organization when the ID is written in capital letters"
        },
        {
          "kind": "修正",
          "text": "Fixed the Artifact tool blaming the owner's organization when Claude can't reach the stored data of an artifact shared from another organization"
        },
        {
          "kind": "修正",
          "text": "Fixed the Artifact tool dropping your edits to most pages' built-in styles or body tag on the next publish, after it restored the page's missing source file"
        },
        {
          "kind": "修正",
          "text": "Fixed code display: syntax highlighting breaking a line before ${ in some CSS template literals, and inline code losing its formatting or turning into a link after a ~ right before a backtick"
        },
        {
          "kind": "修正",
          "text": "Fixed \"nice(5) failed: operation not permitted\" printed for each background job of a zsh command in the macOS sandbox"
        },
        {
          "kind": "修正",
          "text": "Fixed a reply stopped at a permission prompt running again after a cloud, self-hosted runner or Remote Control session restarted"
        },
        {
          "kind": "修正",
          "text": "Fixed claude stop and claude rm sometimes exiting with no output and no effect right after the background service died"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude in Chrome not connecting on Windows when the path to Claude Code contains non-ASCII characters"
        },
        {
          "kind": "修正",
          "text": "Fixed the report URL from /insights not opening on Windows or when the path contains spaces"
        },
        {
          "kind": "修正",
          "text": "Fixed the /setup-vertex wizard on Windows not finding a service account key given as ~\\keys\\key.json"
        },
        {
          "kind": "修正",
          "text": "Fixed /terminal-setup refusing to update a VS Code settings.json that has trailing commas"
        },
        {
          "kind": "修正",
          "text": "Fixed /import destroying an existing CLAUDE.md that isn't saved as UTF-8"
        },
        {
          "kind": "修正",
          "text": "Fixed dropping an image whose file name has an apostrophe pasting its path instead of attaching it, in terminals that quote dropped paths"
        },
        {
          "kind": "修正",
          "text": "Fixed /keybindings and /plan open reporting a file as opened, and Ctrl+G doing nothing, when no editor is installed"
        },
        {
          "kind": "修正",
          "text": "Fixed ~/.claude.json being replaced with default settings at startup when the drive returned an I/O error or timed out"
        },
        {
          "kind": "修正",
          "text": "Fixed /model listing no gateway models when the gateway returned \"display_name\": null for one of them"
        },
        {
          "kind": "修正",
          "text": "Fixed claude --resume <name> and /resume <name> not finding a session whose name has zero-width characters, as in Persian and Hindi words and some emoji"
        },
        {
          "kind": "修正",
          "text": "Fixed MCP forms that couldn't be accepted after an optional text field was filled in and emptied again"
        },
        {
          "kind": "修正",
          "text": "Fixed /config not saying so when \"Show tips\" or \"Reduce motion\" could not be saved"
        },
        {
          "kind": "修正",
          "text": "Fixed claude plugin list and VS Code's Manage plugins showing the wrong on or off state for a plugin that managed settings decide"
        },
        {
          "kind": "修正",
          "text": "Fixed messages in IDE extensions and the Desktop app waiting up to a minute behind a plugin's unanswered question or a pane waiting for an answer"
        },
        {
          "kind": "修正",
          "text": "Fixed a retried or edited message coming back into a cloud session's context after a failed request and a restart"
        },
        {
          "kind": "修正",
          "text": "Fixed /diff leaving out blank lines and showing wrong line numbers when git's diff.suppressBlankEmpty is on"
        },
        {
          "kind": "修正",
          "text": "Fixed terminal color codes in the git status Claude sees at the start of a conversation when git's color.ui is set to always"
        },
        {
          "kind": "追加",
          "text": "Fixed added and removed line counts in cloud and Remote Control sessions leaving out changed lines that begin with ++ or --"
        },
        {
          "kind": "修正",
          "text": "Fixed /context listing MCP tools as deferred after the API endpoint had refused tool search"
        },
        {
          "kind": "修正",
          "text": "Fixed /code-review with no target printing \"REVIEW.md wasn't followed\" in repos where only folders untouched by the committed changes have a REVIEW.md"
        },
        {
          "kind": "修正",
          "text": "Fixed /rewind leaving out the row of a stopped context: fork skill when a message was queued as you pressed Esc, so its edits counted under the prompt before"
        },
        {
          "kind": "修正",
          "text": "Fixed a Haiku, Sonnet or Opus subagent model set in a project's settings not applying in Claude Desktop's Code tab"
        },
        {
          "kind": "修正",
          "text": "Fixed Remote Control showing a session as waiting for input after Stop left an MCP form open, or after an MCP link was accepted"
        },
        {
          "kind": "修正",
          "text": "Fixed /design-sync and artifact updates overwriting a teammate's newer edit after a compacted session was resumed"
        },
        {
          "kind": "追加",
          "text": "Fixed claude plugin marketplace add --claudeai refusing right after a first sign-in, until two sessions had been started"
        },
        {
          "kind": "修正",
          "text": "Fixed cloud and Remote Control sessions forgetting the focus view when they wake or restart"
        },
        {
          "kind": "修正",
          "text": "Fixed resumed sessions, also in VS Code, showing \"Background shell command didn't finish\" for a Monitor that had expired or ended by itself"
        },
        {
          "kind": "修正",
          "text": "Fixed MCP servers with five-minute OAuth access tokens getting a token refresh before every request; short-lived tokens are now used for half their lifetime"
        },
        {
          "kind": "修正",
          "text": "Fixed sandboxed git on macOS failing on every HTTPS host when a certificate in NODE_EXTRA_CA_CERTS has blank lines in it"
        },
        {
          "kind": "修正",
          "text": "Fixed Remove at the worktree exit question deleting files or commits made while it was open, when it had shown none"
        },
        {
          "kind": "修正",
          "text": "Fixed computer use on macOS refusing \"Try again\" after you grant Accessibility, until Claude Code restarted"
        },
        {
          "kind": "修正",
          "text": "Fixed pull requests opened or merged with gh api not being recognized as such in the transcript"
        },
        {
          "kind": "修正",
          "text": "Fixed /background leaving its own command in the conversation that the background session continues"
        },
        {
          "kind": "修正",
          "text": "Fixed a background agent losing its task when it was woken in a session that saves no transcript"
        },
        {
          "kind": "修正",
          "text": "Mods: Fixed a toast pushing a warning off the notification line outside fullscreen, a placement: \"full\" pane docking after a long wait, and ctrl+x ctrl+a saying \"plugin panel hidden\" with no panel"
        },
        {
          "kind": "修正",
          "text": "Fixed /design-sync stopping with \"no design system\" on a large design system that someone outside your organization can edit"
        },
        {
          "kind": "修正",
          "text": "Fixed the one-time auto-compact prompt opening over a history search or menu"
        },
        {
          "kind": "修正",
          "text": "Fixed computer use on macOS leaving your terminal behind the app Claude was using after a turn, if your terminal was in front when Claude started"
        },
        {
          "kind": "修正",
          "text": "Fixed /exit in an idle terminal hiding turns made in another terminal when the session was resumed"
        },
        {
          "kind": "追加",
          "text": "Fixed /exit in a new session leaving an empty conversation for --continue to open"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed long Bash commands reaching Git Bash cut short: they now arrive whole, or are refused with a message (on Pro and Max plans)"
        },
        {
          "kind": "改善",
          "text": "Improved /claude-api prompt-audit: it now flags broad ask-first rules, always-delegate instructions and \"treat earlier answers as done\" lines, and keeps stop-early guidance the model needs"
        },
        {
          "kind": "改善",
          "text": "Improved the \"Autocompact is thrashing\" error to name instruction files such as CLAUDE.md when they take up more of the context than anything else"
        },
        {
          "kind": "改善",
          "text": "Improved /usage for screen readers: each limit's percentage is now read once, not twice"
        },
        {
          "kind": "改善",
          "text": "Improved sessions whose host app is disconnected: Claude is told that the app's tools can't run, so it moves on instead of retrying each one"
        },
        {
          "kind": "改善",
          "text": "Windows: Improved what Claude is told about Git Bash paths and failed commands, and working-folder tracking (on Pro and Max plans)"
        },
        {
          "kind": "その他",
          "text": "Updated computer use on macOS to newer safety rules, so more actions are refused and more apps have less access"
        },
        {
          "kind": "その他",
          "text": "Updated the /claude-api managed-agents-onboard Bug hunter template to run at most 20 agents at once, matching the Claude Console"
        },
        {
          "kind": "修正",
          "text": "Updated the /claude-api skill with the SDKs' error codes and stream errors, simplified its retry guidance, and fixed its rate limit header names and C# exception classes"
        },
        {
          "kind": "変更",
          "text": "Changed Claude Code in an organization managed in Anthropic's Enterprise Admin Console to stop local MCP servers when \"Allow local MCP servers\" is off, unless an admin's allowlist names them"
        },
        {
          "kind": "変更",
          "text": "Changed the managed settings approval dialog to stop showing when an organization only enables a plugin"
        },
        {
          "kind": "変更",
          "text": "Changed computer use approvals to end after 2 hours without computer use (30 minutes for the clipboard and system shortcuts), and always 24 hours after you approve"
        },
        {
          "kind": "変更",
          "text": "Changed turning on computer use in /mcp on macOS to ask first in a dialog with its warnings; people who already have it on aren't asked"
        },
        {
          "kind": "変更",
          "text": "Changed Claude Code to treat ssh.bitbucket.org as Bitbucket Cloud: sessions name bitbucket.org as their source, --teleport matches them, and OpenTelemetry repository attributes report bitbucket.org"
        },
        {
          "kind": "変更",
          "text": "Self-hosted runner: Changed --git-ssh-rewrite ssh.bitbucket.org to also cover bitbucket.org sources, so its key needs access to those repositories; update runners before users' CLIs update"
        },
        {
          "kind": "変更",
          "text": "Changed subagent progress summaries in terminal sessions on Amazon Bedrock (Mantle) and Claude Platform on AWS to use far fewer tokens by writing them from short notes"
        },
        {
          "kind": "変更",
          "text": "Changed Read's PDF page images: hooks and scripts should read them while the call and the PostToolUse hooks it waits for run, not later"
        },
        {
          "kind": "変更",
          "text": "Changed the Telemetry row of /status to say what the session is set to send to your organization's collector, since it can't tell whether the data arrived"
        },
        {
          "kind": "変更",
          "text": "Changed how ssh.bitbucket.org and altssh.bitbucket.org sources are sent: update self-hosted runners whose --git-ssh-rewrite lists only those hosts before users' CLIs do, or they clone over https"
        },
        {
          "kind": "変更",
          "text": "Changed /mcp enable and /mcp disable with no server name in the terminal to open the MCP screen; type all to change every server"
        },
        {
          "kind": "変更",
          "text": "Changed Bedrock and Mantle requests for a main model that is the small fast model under another spelling to use your main AWS region, not ANTHROPIC_SMALL_FAST_MODEL_AWS_REGION"
        },
        {
          "kind": "変更",
          "text": "Changed plugins fetched during a headless first start (-p, Agent SDK): they may not load until a later start or an SDK reload"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a Switch model button in the new look under a reply that failed because the model is unavailable"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added the claudeCode.openSessionsInActiveGroup setting to open sessions from the session list in the active editor group instead of a new one"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a Reload window button to the \"Something went wrong\" page"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed ~/.claude/settings.json being left empty on macOS and Windows when a save was interrupted in a folder that refuses renames"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed plugin installs and updates saying the source couldn't be reached for a name with \"network\" or a package npm says doesn't exist, and showing a general error when git lost its connection"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed rejecting a single proposed change leaving a broken character when the change swaps one emoji for another"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the chat showing only \"Loading…\" for about 7 seconds on Windows after moving the panel or running Reload Webviews while Claude was working"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed plugins that redraw often: clicks on their buttons being ignored, and long conversations getting slower by the minute"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed clicks on a permission prompt's Yes being ignored in some cases in the new look"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed typing being lost after closing an agent's transcript or a background command's output in the new look, and the plan card's hint saying \"Esc to cancel\" when Escape sends your comments"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the panel crashing on a reply with very deeply nested quotes or lists"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed the chat sometimes no longer following new output after a command finished"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the Cloud tab: sessions with several repositories missing when the open folder isn't their first repository, and archived sessions looking live; they now appear under Archived sessions"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the context usage indicator showing full after a session went back from the 400K auto-compact window to 1M"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed a new session starting in an earlier permission mode after the mode was picked in another tab or window, or while Claude was not running"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed voice dictation dropping the last words spoken just before you stopped it or pressed Send"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed most background tasks, such as dev servers, running on in Windows after their chat was closed or the window reloaded between turns"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed browser tabs being listed above files when typing @t or @te in the message box"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed the warning about a broken settings file being replaced by usage and error banners, and added an Open file link to it"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed /memory not leading to CLAUDE.md files: the Memory dialog now has an Instructions row, and Context usage no longer points to the removed /agents"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed a garbled first Korean, Japanese or Chinese word after picking a model or mode in the new look, in each new tab or after a reload; click the message box to type there"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed the Effort label breaking inside words in a narrow panel in the new look"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Manage plugins showing a running MCP server as not loaded when a plugin's own name differs from the name its marketplace lists"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the Account & usage dialog vanishing when a permission request arrived"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved the session list: you can drop a session anywhere on a group, not only on its header, and View details opens Account & usage there instead of in a chat"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved the new look: the sessions view puts sessions first with usage limits at the bottom, and the / menu, right-click menu, session history and Account and usage are easier to read"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed the \"Remote Control is active\" message to stop showing each time a session connects at startup, and the \"Browser connected\" banner in every session with Claude in Chrome on by default"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed sessions you put in plan mode to reopen in plan mode after a reload, a restart or from session history"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Changed edits to .env and similar files in the new look to show only the text Claude wrote, as in the old look"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed permission prompts that wait for an unfinished Japanese or Chinese word to take keys again once the wait of up to 20 seconds is over"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed the claudeCode.newLook setting to a checkbox"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Changed the mode menu: \"Edit automatically\" is now \"Accept edits\", as in Desktop and the terminal; the new look lists only modes, with Effort and Ultracode in the model and / menus"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Changed the prompt cache clock in the new look to show only once the cache has likely expired or after a compaction, without a countdown"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed sign-out: with no Claude view open, a failed sign-out now shows an error and you may stay signed in; behind a process wrapper, the notice says where the sign-out ran"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Changed the Windows shortcuts to Alt+Y (focus Claude) and Shift+Alt+Y (new tab), since Windows takes Ctrl+Esc and Ctrl+Shift+Esc"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed the working indicator and the in-progress to-do mark from a star to three dots"
        }
      ]
    },
    {
      "version": "2.1.334",
      "items": [
        {
          "kind": "追加",
          "text": "Added a search box to /model when the list has more than 25 models, matching names and model IDs; press ↓ for s and number keys (anthropics/claude-code#99239) (anthropics/claude-code#107237)"
        },
        {
          "kind": "追加",
          "text": "Windows: Added /desktop and claude --desktop on Arm computers"
        },
        {
          "kind": "追加",
          "text": "Added an Auto-compact window row to /config to see and change the size that /autocompact sets"
        },
        {
          "kind": "追加",
          "text": "Self-hosted runner: Added --health-host 127.0.0.1 to the orchestrator, for its health and metrics pages"
        },
        {
          "kind": "追加",
          "text": "Added placement: \"full\" and Client autoFocus so a mod's pane can fill the terminal in fullscreen mode until you press Esc, with its Client taking keys from the start"
        },
        {
          "kind": "追加",
          "text": "Added cacheWrite5m, cacheWrite1h and, for Haiku 5.5, longPrompt to modelPricing, and cache_write_5m, cache_write_1h, long_prompt to gateway pricing.overrides; old keys still work"
        },
        {
          "kind": "追加",
          "text": "Added folder-level REVIEW.md support to /code-review: local reviews also follow REVIEW.md files in folders above a committed change"
        },
        {
          "kind": "追加",
          "text": "Gateway: Added claude gateway --config <file> --check config to check a config file without starting, and a start now reports a bad managed policy before it connects to Postgres"
        },
        {
          "kind": "修正",
          "text": "Fixed requests failing with thinking turned off on models that don't accept turning it off: Claude Code now resends without that setting, so the model may think on those requests"
        },
        {
          "kind": "修正",
          "text": "Fixed sessions with an mTLS client certificate switching to expired or unusable certificate files on disk after a single temporary HTTP 400 certificate error"
        },
        {
          "kind": "修正",
          "text": "Fixed worktrees starting from the wrong branch or local HEAD after Claude moved into another repository, and with --worktree in some bare repositories whose default branch isn't main"
        },
        {
          "kind": "修正",
          "text": "Fixed resuming an unchanged worktree dropping an unpushed commit that only its branch still had"
        },
        {
          "kind": "修正",
          "text": "Fixed a plugin's SessionStart hook being skipped in terminal and background sessions when the plugin finished loading after the session started; a mod on that event can now hear it twice"
        },
        {
          "kind": "追加",
          "text": "Fixed plugins enabled through --settings or user settings not loading on the second start of a new machine, including resumed and background sessions"
        },
        {
          "kind": "修正",
          "text": "Fixed sessions stuck behind a gateway that rewrites API errors: an unknown 400 or 422 is silently resent, then without earlier thinking; CLAUDE_CODE_DISABLE_REPLAYED_THINKING_PROBE=1 turns it off"
        },
        {
          "kind": "修正",
          "text": "Fixed needless auto-compaction, or a false \"Prompt is too long\" error, after a response hit the output token limit before it wrote any text"
        },
        {
          "kind": "修正",
          "text": "Fixed a session failing on every request after Claude called a tool with an input that is not an object"
        },
        {
          "kind": "修正",
          "text": "Fixed most cases of Claude Code exiting when a session holds a message it can't display: that message now shows a placeholder"
        },
        {
          "kind": "修正",
          "text": "Fixed /context drawing the compact buffer as used space when auto-compact is off"
        },
        {
          "kind": "修正",
          "text": "Fixed /ide and auto-connect not finding the editor on Linux hosts with no ps installed"
        },
        {
          "kind": "修正",
          "text": "Fixed the computer use permissions panel: it now updates as you grant each permission, names your terminal, and opens one window for Accessibility"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude asking which design system to use for every deck or design after you turned your organization's default design system off for yourself"
        },
        {
          "kind": "修正",
          "text": "macOS: Fixed git failing certificate checks in sandboxed commands when a corporate CA is trusted through the keychain or NODE_EXTRA_CA_CERTS"
        },
        {
          "kind": "修正",
          "text": "Fixed /compact and auto-compact sometimes keeping the model's draft notes in front of the conversation summary"
        },
        {
          "kind": "修正",
          "text": "Self-hosted runner: Fixed a runner or orchestrator hanging forever on a call that never finishes, and a stopped runner staying alive: each call now ends after 60 seconds by default"
        },
        {
          "kind": "修正",
          "text": "Fixed prompt.attachment hooks not being asked again on resume after their plugin was updated"
        },
        {
          "kind": "修正",
          "text": "Fixed a failing telemetry collector or signal on the Claude apps gateway dropping exports to other collectors and signals and repeatedly delaying model requests"
        },
        {
          "kind": "修正",
          "text": "Fixed claude plugin update not saying that a plugin's npm or bun packages could not be installed when the plugin is a folder of its marketplace's repository"
        },
        {
          "kind": "修正",
          "text": "Fixed OTLP/HTTP exports in Claude Desktop sessions still sending an expired sign-in token after the token was renewed"
        },
        {
          "kind": "修正",
          "text": "Fixed /design-sync showing no component previews for Storybooks that use CSF factories (preview.meta, meta.story)"
        },
        {
          "kind": "修正",
          "text": "Remote Control: Fixed it turning back on by itself after you switched it off in /config while it showed a sign-in failure"
        },
        {
          "kind": "修正",
          "text": "Fixed the PowerShell permission prompt showing thousands of characters of encoded text when PowerShell couldn't be started"
        },
        {
          "kind": "修正",
          "text": "Fixed /design-sync refusing to run in a signed-in session after a Claude Code process of this version or later ran on the same machine with an API key"
        },
        {
          "kind": "修正",
          "text": "Fixed Remote Control and self-hosted runner sessions exiting when a message from their host arrived in two parts"
        },
        {
          "kind": "修正",
          "text": "Fixed @-mentions picked from the menu finding no agent when the agent's name contains \"agent-\""
        },
        {
          "kind": "追加",
          "text": "Fixed /cd not loading the new folder's CLAUDE.md after entering and leaving a worktree"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p --resume failing with no message for a session title that contains a colon"
        },
        {
          "kind": "修正",
          "text": "Fixed claude purge reporting success when the history file is a symlink: it now reports that item as not deleted and says where to remove the prompts"
        },
        {
          "kind": "修正",
          "text": "Fixed /export never finishing after a subagent ran when a mod draws assistant messages"
        },
        {
          "kind": "修正",
          "text": "Fixed Stop being ignored for up to a minute in cloud sessions waiting for refreshed credentials"
        },
        {
          "kind": "修正",
          "text": "Fixed a running workflow's progress not being saved after the session moved to another folder or worktree"
        },
        {
          "kind": "修正",
          "text": "Fixed --continue not restoring the permission mode and worktree of a session that held only slash commands"
        },
        {
          "kind": "修正",
          "text": "Fixed a branch made with /branch under --agent losing the agent when resumed"
        },
        {
          "kind": "修正",
          "text": "Fixed /model not naming the effort level in screen reader mode"
        },
        {
          "kind": "修正",
          "text": "Fixed saving a plugin's options turning an untouched list option into one string"
        },
        {
          "kind": "修正",
          "text": "Fixed plugin install records: a failed read of the list during an install no longer drops other plugins' records, and project or local installs are recorded for the launch folder after a shell cd"
        },
        {
          "kind": "修正",
          "text": "Fixed hold-to-talk voice dictation losing the last words when Space was pressed or held again while \"Transcribing…\" was showing"
        },
        {
          "kind": "修正",
          "text": "Fixed /design-sync stopping with \"still connecting\" when run as the first prompt (claude /design-sync): it now waits up to 10 seconds for the connection"
        },
        {
          "kind": "修正",
          "text": "Fixed /design-sync refusing to publish large design systems to Claude: it now takes up to 4,080 files, up from 1,024"
        },
        {
          "kind": "修正",
          "text": "Fixed .worktreeinclude skipping files whose names are not ASCII"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode drawing tool calls as empty rows, hiding a script's error, and calling a finished script lost after a resume, when a mod adds to or rewrites tool results"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode counting a script's tool calls toward the context size, which caused early compaction, and sending an image or PDF again after the API rejected it"
        },
        {
          "kind": "修正",
          "text": "Fixed Code Mode freezing the terminal while checking a script's rm of many files, refusing a hook-allowed MCP skill, and showing an MCP call as called after you pressed Esc at its permission prompt"
        },
        {
          "kind": "修正",
          "text": "Fixed subagents in Code Mode failing again in 2.1.333 with \"Agent stalled\" and losing their command when a script ran for more than 10 minutes"
        },
        {
          "kind": "修正",
          "text": "Fixed some cases of Code Mode scripts overwriting an outside edit of a file after /compact"
        },
        {
          "kind": "修正",
          "text": "Fixed settings changes going unnoticed when the file was replaced just as Claude Code began watching it"
        },
        {
          "kind": "修正",
          "text": "Fixed MCP servers causing high CPU use when they ask for a zero retry delay and keep closing their event stream, and memory growing each time a connection drops and reconnects"
        },
        {
          "kind": "修正",
          "text": "Windows: Fixed official plugin marketplace updates failing when another program briefly held one of its files"
        },
        {
          "kind": "修正",
          "text": "Fixed one-line JSON tool output not expanding on click in fullscreen mode"
        },
        {
          "kind": "修正",
          "text": "Fixed several Skill calls in one reply each re-sending the agent list and MCP server instructions"
        },
        {
          "kind": "修正",
          "text": "Fixed Vim mode's p, x, s, r, ~, text objects and Visual-mode edits breaking an image or pasted-text placeholder, which dropped its content from the prompt"
        },
        {
          "kind": "修正",
          "text": "Fixed Vim mode keys acting unlike Vim: b skipping empty lines, db joining lines, dF taking an extra character, ci\" at escaped quotes, ; after t, and arrow keys after r or f"
        },
        {
          "kind": "修正",
          "text": "Fixed Markdown table borders out of line when a cell holds a tab, an ideographic space or a no-break space, and MCP tool results out of line when their keys have wide characters"
        },
        {
          "kind": "修正",
          "text": "Fixed the cursor landing one character off on wrapped prompt lines that start with a full-width space"
        },
        {
          "kind": "修正",
          "text": "Fixed MCP forms blocking Accept after a valid pick, a pasted date such as “tomorrow” staying marked invalid, and a typed date being replaced by an older answer"
        },
        {
          "kind": "修正",
          "text": "Fixed the reason being left out when an Agent SDK PreCompact callback hook blocks a compaction"
        },
        {
          "kind": "修正",
          "text": "Fixed the git commands printed by claude plugin tag failing when the repository path has a space"
        },
        {
          "kind": "修正",
          "text": "Fixed claude plugin details not listing agents that plugin.json names by file (anthropics/claude-code#99999)"
        },
        {
          "kind": "修正",
          "text": "Fixed /memory naming ~/.claude/CLAUDE.md when CLAUDE_CONFIG_DIR points elsewhere (anthropics/claude-code#113013)"
        },
        {
          "kind": "修正",
          "text": "Fixed missing checkboxes on task list items that start with a heading, quote, list or code block"
        },
        {
          "kind": "修正",
          "text": "Fixed the Grep tool's description naming an include parameter that doesn't exist (anthropics/claude-code#112938)"
        },
        {
          "kind": "修正",
          "text": "Fixed the LSP tool showing results from git-ignored files with non-ASCII names, and wrong paths on Windows for servers that encode the drive colon as %3A; ignored files are now left out there too"
        },
        {
          "kind": "修正",
          "text": "Fixed /stats leaving out today where daylight saving time skips midnight, and showing no models after switching date range while scrolled"
        },
        {
          "kind": "修正",
          "text": "Fixed files that start with a UTF-8 byte-order mark being misread: .mcp.json in /team-onboarding, custom themes, a plugin's .lsp.json and claude gateway's managed settings"
        },
        {
          "kind": "修正",
          "text": "Fixed colors being lost in command output (some 256-color and true colors, or any sent with underline) and, for colors written with colons, on the later lines of a multi-line status line"
        },
        {
          "kind": "修正",
          "text": "Fixed /plugin list marking a working plugin as \"couldn't load\" when a namesake from another marketplace failed, and a disabled favorite being listed twice in the Installed tab"
        },
        {
          "kind": "修正",
          "text": "Fixed /hooks showing no hooks for an event whose plugin hooks have a matcher it does not take"
        },
        {
          "kind": "修正",
          "text": "Fixed a stray icon and misaligned row in the / menu for commands named agent-*, file-*, mcp-resource-* or mcp-template* (anthropics/claude-code#73911)"
        },
        {
          "kind": "修正",
          "text": "Fixed /remote-env reporting success when the setting couldn't be saved"
        },
        {
          "kind": "修正",
          "text": "Fixed path suggestions, in the prompt and the /add-dir dialog, showing results for older text over what you typed since"
        },
        {
          "kind": "修正",
          "text": "Fixed stream-json input: a user message whose uuid is null is handled as one without a uuid"
        },
        {
          "kind": "修正",
          "text": "Fixed scheduled tasks with a cron step over 59 minutes or 23 hours being listed with an interval they do not run at"
        },
        {
          "kind": "修正",
          "text": "Fixed sign-in waiting forever when its sign-in page could not be shown"
        },
        {
          "kind": "修正",
          "text": "Fixed voice dictation falling back to English when the language is Norwegian Bokmål or Nynorsk"
        },
        {
          "kind": "修正",
          "text": "Fixed full-width digits not choosing an option in questions with previews"
        },
        {
          "kind": "修正",
          "text": "Fixed importing MCP servers from Claude Desktop giving two servers the same name"
        },
        {
          "kind": "修正",
          "text": "Fixed WebFetch not converting pages whose content type is written in capitals, and reporting \"Command failed with no output\" when it could not connect to a host with several addresses"
        },
        {
          "kind": "修正",
          "text": "Fixed claude auth status reversing Hebrew and Arabic folder names, which left the VS Code session history empty (anthropics/claude-code#99816)"
        },
        {
          "kind": "修正",
          "text": "Fixed claude -p --continue exiting with no message when the previous conversation could not be loaded"
        },
        {
          "kind": "修正",
          "text": "Fixed Bash reporting a failure when a grep, rg, diff or git diff with a variable set before it, such as LC_ALL=C grep, finds no match, except after &&"
        },
        {
          "kind": "修正",
          "text": "Fixed CwdChanged and FileChanged hooks: watchPaths from HTTP hooks being ignored, and a slower hook from an earlier cd replacing the paths of a later one"
        },
        {
          "kind": "修正",
          "text": "Fixed agent team messages showing \"[invalid id]\" as the pane ID under cmux (anthropics/claude-code#112605)"
        },
        {
          "kind": "修正",
          "text": "Fixed /insights failing when a saved session contains a tool call with no name (anthropics/claude-code#101933)"
        },
        {
          "kind": "修正",
          "text": "Fixed Read numbering a file's lines from 0 when it is called with offset 0"
        },
        {
          "kind": "修正",
          "text": "Fixed the Agent SDK blaming a libc mismatch when cwd does not exist (anthropics/claude-code#97275)"
        },
        {
          "kind": "修正",
          "text": "Fixed Glob and Grep finding nothing for a pattern that starts with ./, and Grep for a list with a brace pattern, such as *.{ts,tsx},*.js"
        },
        {
          "kind": "修正",
          "text": "Fixed wrong line numbers after the first change in the snippet Claude is given when a file it read changes on disk"
        },
        {
          "kind": "修正",
          "text": "Fixed a user's shell alias named hash or typeset running in every Bash command (anthropics/claude-code#101498)"
        },
        {
          "kind": "修正",
          "text": "Fixed a plugin from a claude.ai-hosted marketplace refusing to update or download again in another project where it was enabled"
        },
        {
          "kind": "修正",
          "text": "Fixed the Bedrock setup's profile picker listing [services …] and other sections of ~/.aws/config that are not profiles"
        },
        {
          "kind": "修正",
          "text": "Fixed nested braces in a rule's or skill's paths (such as src/{a,b/{c,d}}/*.ts) expanding wrongly, so some of the files they name never matched"
        },
        {
          "kind": "修正",
          "text": "Fixed NotebookEdit reporting a markdown cell as a code cell to hooks and SDK hosts"
        },
        {
          "kind": "修正",
          "text": "Fixed Read sending a notebook's output image with the wrong format when its bytes don't match its saved type"
        },
        {
          "kind": "修正",
          "text": "Fixed ${user_config.KEY} in plugin skills and agents not using the option's declared default"
        },
        {
          "kind": "修正",
          "text": "Fixed an agents view row going back to \"needs input\" when a suggested reply was saved while its question was being answered"
        },
        {
          "kind": "修正",
          "text": "Fixed Claude Code hanging after the worktree exit question when a later step failed"
        },
        {
          "kind": "修正",
          "text": "Fixed the LSP tool giving the line of an annotation or comment instead of the symbol's name"
        },
        {
          "kind": "修正",
          "text": "Fixed /resume renaming or previewing the wrong session after collapsing and reopening its group"
        },
        {
          "kind": "修正",
          "text": "Fixed --tmux and --worktree after --, or as another flag's value, being read as flags (anthropics/claude-code#111498)"
        },
        {
          "kind": "修正",
          "text": "Fixed a background session's status being undone by a /clear or /cd saved at the same moment"
        },
        {
          "kind": "修正",
          "text": "Fixed teammates and TaskCompleted hooks getting a task's old subject or description when the same update changes it"
        },
        {
          "kind": "修正",
          "text": "Fixed pasted text being swallowed when a key chord such as Ctrl+X was waiting for its second key"
        },
        {
          "kind": "修正",
          "text": "Fixed a false \"matches no known tool\" warning for Cd(...) deny rules (anthropics/claude-code#104546)"
        },
        {
          "kind": "修正",
          "text": "Fixed IDE diagnostics being lost for a whole turn when the IDE's reply contained a malformed entry"
        },
        {
          "kind": "修正",
          "text": "Fixed an agent team teammate no longer showing that it waits for its lead's approval when an earlier tool call of the same turn was answered first"
        },
        {
          "kind": "修正",
          "text": "Fixed LSP tool calls wrongly reporting no server for a file during a plugin reload, and plugin language servers that list an upper-case extension such as .R getting documents as plain text"
        },
        {
          "kind": "修正",
          "text": "Fixed Edit writing curly quotes into code when the text it replaced was given with a \\u2019-style escape"
        },
        {
          "kind": "修正",
          "text": "Fixed a freeze when opening the transcript after tool output with very deeply nested JSON"
        },
        {
          "kind": "修正",
          "text": "Fixed skills not reloading when their folder is located under a .git directory"
        },
        {
          "kind": "修正",
          "text": "Fixed /teleport, /autofix-pr and cloud agents asking you to log in right after your login was refreshed"
        },
        {
          "kind": "修正",
          "text": "Fixed a cloud session's worker skipping SessionEnd hooks when its session was archived"
        },
        {
          "kind": "追加",
          "text": "Fixed files attached to the message Claude was working on, other than images, going missing when a cloud session moved to a new container mid-turn"
        },
        {
          "kind": "修正",
          "text": "Fixed sessions with more than 4,096 skills resending the skill list and losing prompt cache on every resume"
        },
        {
          "kind": "修正",
          "text": "Fixed some plugin installs using far more disk space than the plugin needs: past a limit, the plugin is now refused with an error"
        },
        {
          "kind": "修正",
          "text": "Fixed macOS's dialog for installing the developer tools opening when a mod runs git on a Mac that doesn't have them"
        },
        {
          "kind": "改善",
          "text": "Improved Claude apps gateway logs: fewer warnings when Postgres or an upstream is down, none when a client disconnects before the reply starts, and the model in some refused requests' audit rows"
        },
        {
          "kind": "改善",
          "text": "Improved the account email check: it now also refuses your git email as a client's identity, and runs with an API key, Bedrock or Google Cloud's Agent Platform; disable the Privacy plugin to stop it"
        },
        {
          "kind": "改善",
          "text": "Improved the Claude apps gateway to warn at startup when a managed MCP server holds a ${...} placeholder that Claude Code would send as written"
        },
        {
          "kind": "改善",
          "text": "Improved adding a GitHub event to a cloud scheduled task: Claude now knows the request's fields and events, so fewer attempts fail"
        },
        {
          "kind": "変更",
          "text": "Changed auto-compact's per-model auto setting to near 400K on most current 1M models, -p and SDK runs too (rolling out; on now with third-party providers or telemetry off); see /autocompact"
        },
        {
          "kind": "変更",
          "text": "Changed Grep to apply fewer ignore files in some sessions, so it can show files that they used to hide"
        },
        {
          "kind": "変更",
          "text": "Changed managed PostToolUse hooks so that when a tool can't use a rewrite, Claude gets an error that says so; return the tool's own output shape to keep the rewrite"
        },
        {
          "kind": "変更",
          "text": "Changed --system-prompt with a __SYSTEM_PROMPT_DYNAMIC_BOUNDARY__ line on Bedrock, Agent Platform, Foundry, gateways or with experimental betas off: the text above it gets its own cache breakpoint"
        },
        {
          "kind": "変更",
          "text": "Changed the survey's question on sharing the session transcript: Yes is now y then Tab"
        },
        {
          "kind": "変更",
          "text": "Changed /design-sync to say why when a session can't publish your design system to Claude, and to publish with telemetry off too"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added an \"Open diff\" link to edit and write permission cards in chats opened from the session list, except in the new look"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added Remove, Edit and Send now for queued messages in the new look"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a Try again button under replies that failed on a server error, overload or lost connection, in the new look"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added Quote and Side question for text selected in a reply, as buttons, in the right-click menu and in the Command Palette, in the new look"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a button in the new look that jumps back to the bottom of the conversation after scrolling up"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a count of changed lines in the chat header and a \"Review Session Changes\" command that open the files Claude edited in a session in one diff tab"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added Mermaid diagrams in Claude's replies in the new look, with Show source to read their text and a button that opens them in an editor tab"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a box at the start of each scheduled task round in the new look, with its time and prompt"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added \"Turn off new look…\" to the command menu of the new look"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added Ctrl+Shift+Enter (Cmd+Shift+Enter on macOS) for the \"allow more\" answer of a permission prompt where it asked for a click, and made its ignored-key notices reach VoiceOver sooner"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a row in the new look that shows when Claude is still writing a file, an edit or a command"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Added a dot on the Session history button and a \"Needs input\" label in the history, in the new look, for a session you switched away from that is waiting for you"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the sign-in screen briefly appearing over a working sign-in after a settings change"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed display in the new look: plugin bars and pictures cut off in short panels and wide tabs, the chat jumping under plugin rows, and long chats looking empty while they open"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the diff tab for a proposed edit opening over a chat in an editor tab"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed a session's automatic title replacing the name being typed while renaming it in the session list"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed an agent's transcript showing text meant for Claude around its subagent's report in auto mode"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed plugin drawings: links lost keyboard focus and clicks at each redraw, and drawings did not show on /compact output or a canceled compaction in the new look"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed messages looking sent while they waited behind a plugin's question in the new look; they now show as queued and can be edited or removed"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the extension's background helper process counting as a session in the claude_code.session.count metric and admins' usage analytics"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed \"Open Claude in Terminal\" missing screen reader mode when showing the updated terms, and screen readers stopping on the separator dots of banners in the new look"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed \"Edit prompt and retry\" on a paused response replacing the text in the message box"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Accept and Reject Proposed Changes doing nothing from the command palette with more than one window"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed raw <pasted_content> tags showing in prompts after forking or rewinding a session"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed the mode button in the new look saying \"Manual\" during a slow start when the session then ran in another mode"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed charts staying hidden for a minute when a long session opens on a slow computer, and Shift+click or drag selection failing after Select All just after a chart was drawn"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed Yes on a permission request ignoring clicks until the mouse moved in the new look"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed Cmd/Ctrl+Esc doing nothing on the Welcome page, in an empty window, or while signed out"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed typing being interrupted when a request for more usage is answered late"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed Windows paths in replies and plans losing the backslash before folders such as .claude or __tests__ in the new look"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the session list closing after a window reload"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the extension not starting when a floating editor window was slow to reopen"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed diffs in the new look: blank at first and closed by a second click, removed lines faint in some themes, string colors below a docstring, and code wrapping inside -> or --force"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed chat.editor.fontSize values of 12 and 14 in the user settings.json being ignored in the new look"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the limit-reached banner in the panel calling the weekly limit \"weekly Sonnet limit\" on Pro and Enterprise plans"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed Yes on a file edit in the new look dropping changes made in a read-only diff tab by Replace All or by another extension"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed failed tests, builds, type checks and linters piped through commands such as head or tail showing as passed in the new look"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed chats losing your shell's OTEL_EXPORTER_OTLP_ENDPOINT when a window reopens on a Claude Code chat with GitHub Copilot Chat on and its OpenTelemetry export off"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed unanswered Consumer Terms showing as a crash: the panel now says what to do and how to answer them"
        },
        {
          "kind": "修正",
          "text": "[VSCode] Fixed the Learn Claude Code checklist asking people in Auto mode to switch to Edit automatically, and renamed that step"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Fixed the usage limit banner in the new look still saying the limit was hit after it had reset, and added a note to its warning when usage credits are on"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved how failures show in the new look: failed slash commands, edits, reads and MCP calls, blocked tool calls and crashes now say plainly what went wrong, and steps that never ran say so"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved the working line in the new look: it shows the elapsed time and says when Claude is thinking, Claude Code is starting, a slow Stop hook runs or the server is overloaded or silent"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved agents in the new look: rows name the agent and its task, the agent map shows each working one's latest step and folds earlier ones, and a finished agent's card shows its report"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved permission cards for commands in the new look: many now say why a command can't be checked or needs care"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved the model menu in the new look on Bedrock: application inference profile ARNs show as a model family or a short ID, with the full ARN in the tooltip"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved how fast long conversations finish loading in remote windows (SSH, WSL, containers) on Pro and Max plans with no mods installed"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved the permission card in the new look: the row above it takes less room, so more of Claude's reason shows"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved reading in the new look: the / menu shows what each command does, links show where they lead, and code in your messages and in Claude's questions shows as code"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved MCP results in the new look: one or two pictures now show first instead of behind a long text"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved tool rows in the new look: JSON lists of records show as tables, plans show their titles, Claude in Chrome steps take one line, and git diff wraps changed lines"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved the speed of opening chats with very long turns, of replies with many code blocks, tables or formulas, and of copying long chats with a dark theme in the new look"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved your messages in the new look: deeply nested @-mentioned files show by name, and prompts from plugins, /loop or a scheduled task name their sender"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved command rows in the new look: changed files in git status, the failing line of a Python traceback, file names in PowerShell lists and commands after an inline script stay in view"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved command answers in the new look: /code-review findings get a row each with a file link, plain confirmations read as notes, and /skill-doctor columns stay lined up"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved lists in the new look: older models fold under \"More models\", claude.ai connectors you never connected fold behind one row, and low, wide panels and questions show more rows"
        },
        {
          "kind": "改善",
          "text": "[VSCode] Improved the mode menu's descriptions of Manual, Edit automatically and Auto"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Improved background work in the new look: a Show output link opens live output and Stop, rows name the command, and monitor events show the line caught"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Changed the limit on grouped sessions from 1,000 to 10,000 per project, and added a notice when adding to a group would exceed it"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed diffs to open beside the conversation when Claude is alone in a local window of its own that is 800 px or wider, so that they no longer hide the request"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed usage reset times to follow VS Code's display language when the time format setting is left at its default"
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed the MCP servers dialog to offer Reconnect before Authenticate for a server that failed to connect"
        },
        {
          "kind": "追加",
          "text": "[VSCode] Changed the panel to say \"session\" instead of \"conversation\" or \"chat\" in menus, dialogs and notices, and the \"New Conversation\" command to \"New Session\""
        },
        {
          "kind": "変更",
          "text": "[VSCode] Changed the open file's path to go with your next message right after VS Code starts or reloads, not only after a click in it; claudeCode.attachOpenFile turns it off"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Added a Git providers setting, off by default, that lets Team and Enterprise Owners limit which GitHub organizations and personal accounts can be linked to their organization"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Added One-time and Custom to the frequency menu in the New scheduled task dialog, so a cloud Claude Code task can run once or on a cron schedule"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Added a confirmation before Rewind in a cloud session, where there's no Undo, with a \"Don't show again\" option"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Added the environment and machine names and IDs to /status in your sessions on self-hosted environments, with a copy button for each ID"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Added a confirmation before regenerating or deleting a scheduled task's API token"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Added a warning in a self-hosted environment's admin details when some runners are too old for a model; it names the model and the minimum Claude Code version"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed the Files pane saying \"No matching files\" when a running cloud session didn't answer the search in time; it now says the search failed and offers Try again"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Fixed a new cloud session sometimes starting without environment variables or a setup script you saved after you began typing your first message"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Fixed typing a new date for a one-time scheduled task clearing the whole date as soon as you started on the year"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed scheduled tasks sometimes skipping a run when a saved GitHub token expired just as the run was due; the token is now renewed and checked again"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed API calls that use a network secret failing with a 502 error when the API took over 30 seconds to start responding; it now has up to 5 minutes"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed cloud environment variable values that run into an unquoted #, such as COLOR=#fff, being silently cut on save; Save now stops and tells you which line to fix"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Fixed the branch list for a new cloud session: Enter now picks what you typed or the only match, and your pick stays across Anthropic-hosted environments on one repository"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed the Archived tab of your sessions sometimes listing only the cloud session you had just archived, with your older archived sessions missing"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed the browser's Back button opening a not-found page after you delete a scheduled task from its own page"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed the browser's Back button dropping unsaved changes in the scheduled task dialog without asking; for Claude Code tasks it now asks first"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed most cases of an open cloud or Remote Control session switching back to the model picked there after the model was changed on another device"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed images, very large diffs and files only renamed sometimes missing from a cloud session's Changes pane; they are now listed without a diff"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed paused self-hosted sessions left open in the browser not resuming when you click or type in the message box, and Rewind to here failing in some of them"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed choosing Private for a session showing an error when you had already stopped sharing it, such as in another tab"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed scheduled tasks: Save grayed out while typing GitHub filter names, a one-time task's name or instructions not saving after it ran, and some notifications opening Home"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed a message to a cloud session being sent without an attached file when its upload failed; the message and file now stay in the box so you can try again"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed gh api --paginate failing after the first page of a github.com repository's list, such as its issues, in cloud sessions"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Fixed the new session page switching to an Anthropic-hosted environment after your organization's default self-hosted one was deleted; it now asks you to choose"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed some crashes and failed starts in a self-hosted environment showing as an API or sign-in error; the card now says Claude Code stopped or couldn't start"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed the settings button on a cloud environment's row in the environment menu being hidden from screen readers"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed a one-time scheduled task's time resetting to 9:00 AM when you edit it to repeat daily or weekly; the form now starts from the task's saved time"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed an open cloud session sometimes looking idle with no Stop button after a message from another device, or being marked read while you were away"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Fixed Add repository in a cloud session saying no repositories were found when GitHub isn't connected; it now asks you to connect GitHub"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Fixed some cloud sessions started from an uploaded local repository resuming outside it after another repository was added; they now resume in the uploaded one"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Fixed cloud sessions watching a GitHub pull request often getting a second update with nothing new in it after a reviewer left inline comments without a summary"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed connectors failing to connect in some older cloud sessions when you reopen them"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed a false HTTP 403 error sometimes appearing in cloud sessions when git rejected a push because the remote branch had newer commits"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed the Enable notifications prompt opening while you type in a session, which could lose some of your words; it now waits until you pause with the message box empty"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Fixed a scheduled task losing the GitHub trigger you had just added when saved with a blank filter condition; Save now stops at the blank condition"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed some cloud sessions not offering Create PR for commits pushed after their pull request merged"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed some background tasks in a self-hosted session still counting as running after the session lost its runner; most now show \"Not connected\""
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Fixed some new cloud sessions failing to start because the branch you last picked had since been deleted on GitHub; they now start from the repository's default branch"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed clicking the X or Edit on a waiting message in a cloud session being refused when the message box already had a draft; the message's text now usually joins the draft"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed Free accounts being sent to the plans page on the web when opening a session someone shared by link; they can now usually read it"
        },
        {
          "kind": "修正",
          "text": "[Claude Code on the web] Fixed archiving a cloud session sometimes stopping its background tasks without asking; Archive now usually asks first when one is still running"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved scheduled task status: the list can say a cloud task's last run failed, didn't run or needs input, and History can say why a run failed"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved the Allowed domains box in cloud environment settings: it grows to show more of your list instead of scrolling after a few lines"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved a self-hosted environment's admin details: any session's row opens to show its ID and any runner, and runner IDs now wrap instead of being cut off"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved revoking a self-hosted session's or runner's token in admin settings: a message now says that the token was revoked"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved the Default environment list in admin settings: environments are grouped under Anthropic-hosted and Self-hosted headings"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved cloud sessions with several repositories: the Changes pane names the repository and can switch it, and diff comments now usually tell Claude which one"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved the scheduled task dialog: templates on the Scheduled tasks page usually open it filled in, and the repository usually sits below Trigger, not in Advanced settings"
        },
        {
          "kind": "変更",
          "text": "[Claude Code on the web] Improved scheduled tasks: most cloud runs link back to their task, and a task's page labels a connector that needs connecting or was removed"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved asking Claude in a cloud session which repositories you can add: the list can now include GitHub Enterprise Server ones once you've connected your account there"
        },
        {
          "kind": "改善",
          "text": "[Claude Code on the web] Improved opening files in a cloud session that isn't running: file links in the chat and Open file in the Changes pane can now start the session, then open the file"
        },
        {
          "kind": "変更",
          "text": "[Claude Code on the web] Changed unlinking a GitHub account to no longer turn off members' own scheduled tasks on its repositories; those run under Claude's agent identity are still turned off"
        },
        {
          "kind": "変更",
          "text": "[Claude Code on the web] Changed renaming a cloud run of a scheduled task to rename only that run; before, it could rename the scheduled task too"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Changed cloud scheduled tasks you set up manually on claude.ai/code without a repository: most new ones are now Claude Code tasks that open there, not Chat tasks"
        },
        {
          "kind": "追加",
          "text": "[Claude Code on the web] Changed new cloud sessions on a repository to start without waiting for a descriptive branch name; if none is ready, the branch gets a random-word name"
        },
        {
          "kind": "修正",
          "text": "[Remote Control] Fixed Send now on a waiting message ending background subagents in sessions started with claude remote-control (v2.1.321 or later); they now keep running"
        },
        {
          "kind": "修正",
          "text": "[Remote Control] Fixed the Stop button coming back in some sessions, with nothing running, after you press Stop at claude.ai/code while Claude is replying"
        },
        {
          "kind": "修正",
          "text": "[Remote Control] Fixed some files in a session's Changes pane failing to open, or opening the wrong file, when Claude Code was started in a subfolder; requires Claude Code v2.1.292 or later"
        },
        {
          "kind": "修正",
          "text": "[Remote Control] Fixed some sessions on a default branch other than main being compared with main, which could list changes the session never made and offer Create PR"
        },
        {
          "kind": "変更",
          "text": "[Remote Control] Changed archiving a working, connected session from its menu to ask first; the question says the session may keep running on your computer"
        },
        {
          "kind": "追加",
          "text": "[Claude Tag] Added a read-only list of GitHub repositories to a Slack channel's Configure page for people who can't edit the list there"
        },
        {
          "kind": "追加",
          "text": "[Claude Tag] Added a Connected apps section at the top of Claude Tag admin settings that shows your Slack connection, with a button to manage it"
        },
        {
          "kind": "追加",
          "text": "[Claude Tag] Added \"Copy settings to…\" to the menu on Slack workspace and channel pages in Claude Tag admin settings, to share access bundles attached there with other workspaces and channels"
        },
        {
          "kind": "修正",
          "text": "[Claude Tag] Fixed a channel's or workspace's Environment setting naming your organization's default when the workspace or Slack page sets another; it now says where it's inherited from"
        },
        {
          "kind": "修正",
          "text": "[Claude Tag] Fixed the Configure page not offering channel managers a way to create the channel's own access bundle when another bundle was already attached to the channel"
        },
        {
          "kind": "修正",
          "text": "[Claude Tag] Fixed MCP_TOOL_TIMEOUT set in a cloud environment's variables being ignored in nearly all sessions Anthropic hosts"
        },
        {
          "kind": "追加",
          "text": "[Claude Tag] Fixed a custom connector's page in Claude Tag admin settings showing \"This connector isn't connected any more\" after you changed its hosts; it now opens at its new host"
        },
        {
          "kind": "追加",
          "text": "[Claude Tag] Fixed bundle summaries in Add a channel rule and Auto-join channels leaving out connectors and domains; they now count a bundle's connectors, repositories and allowed domains"
        },
        {
          "kind": "修正",
          "text": "[Claude Tag] Fixed typing a date in the Hour field on the Network events tab of Claude Tag's Activity page; each keystroke was rewritten and could leave the wrong date"
        },
        {
          "kind": "修正",
          "text": "[Claude Tag] Fixed limit boxes on Claude Tag's spend limits page dropping a typed comma, so 62,50 became 6250; 62,50 now shows an error and can't be saved"
        },
        {
          "kind": "修正",
          "text": "[Claude Tag] Fixed headings in a Slack message from Claude sometimes turning into plain text when Claude edited that message later"
        },
        {
          "kind": "修正",
          "text": "[Claude Tag] Fixed Stop in a Slack channel thread sometimes stopping Claude's other work in the channel when pressed while Claude was still starting"
        },
        {
          "kind": "修正",
          "text": "[Claude Tag] Fixed lost edits: leaving the spend limits page with an unsaved organization-wide or default limit asks first, and holding Backspace to clear text keeps saved Blocked channel patterns"
        },
        {
          "kind": "修正",
          "text": "[Claude Tag] Fixed a Slack thread sometimes staying silent when Claude starts a task there from the channel and fails right at the start; Claude now posts a failure notice"
        },
        {
          "kind": "修正",
          "text": "[Claude Tag] Fixed untagged replies in a channel thread sometimes never reaching Claude while its session was restarting after a self-hosted runner failed; they now reach the next runner"
        },
        {
          "kind": "修正",
          "text": "[Claude Tag] Fixed Claude's Slack notice that its environment isn't available linking to a page without that setting; it now links Claude Tag settings"
        },
        {
          "kind": "修正",
          "text": "[Claude Tag] Fixed Slack still showing \"Working…\" and Stop after a thread's first message was deleted, and the Home tab's model menu listing some models by raw ID"
        },
        {
          "kind": "修正",
          "text": "[Claude Tag] Fixed OAuth client-credentials and JWT-bearer connections failing when the provider's token response gives the token's lifetime as text instead of a number"
        },
        {
          "kind": "改善",
          "text": "[Claude Tag] Improved adding plugins and skills to a Slack channel or workspace in admin settings: Owners and some admins can now search the rest of the organization's library there"
        },
        {
          "kind": "追加",
          "text": "[Claude Tag] Improved Claude's \"Your Claude connection expired\" message in Slack: pressing Reconnect Claude account after its link expired can now also get you a private reply with a new link"
        },
        {
          "kind": "変更",
          "text": "[Claude Tag] Changed Personal connectors in Claude Tag admin settings from a row with an Edit dialog to a tab of their own under Claude's access"
        },
        {
          "kind": "変更",
          "text": "[Claude Tag] Removed the earlier Claude in Slack app's remaining answers in workspaces not connected to Claude Tag, Pro and Max accounts included; most people now get a notice instead"
        },
        {
          "kind": "追加",
          "text": "[Code Review] Fixed Code Review's Add a repository dialog letting you select a repository already on your list when its GitHub name has capital letters; it's now checked and grayed out"
        },
        {
          "kind": "改善",
          "text": "[Code Review] Improved the Repositories table in Code Review settings: it shows the review level for repositories reviewed through their GitHub organization, and opens to repositories you add"
        }
      ]
    },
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
    }
  ]
};
