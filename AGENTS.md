# Agents: houseki

- **Ports.** Only 8575 to 8599 (this repo's block): 8575 demo and dev server, 8576 browser tests, 8577 pictures, 8578 and up for anything else and for worktrees. Nothing here opens a port today: the demo tests and the README pictures serve `site/` to the browser through routes. A server or Playwright run of your own names its port explicitly, inside the block, and never falls back to a tool default. Check `lsof -iTCP:<port> -sTCP:LISTEN` before taking one.
