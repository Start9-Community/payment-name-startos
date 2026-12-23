# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **The default branch is `main`.** Every workflow's `branches:` names it; one that says `master`
  never runs here.
- **Write the hosted settings only after the claim succeeds** — saving first leaves the watchdog and
  the pre-filled form treating an unclaimed name as the user's own.
