# Asks: what the builder needs from the owner

The standing rule (CLAUDE.md, Decisions log, 21 Dec 2026): whenever access,
a key, an account, a tool or clutter is slowing the work or making it
riskier, the builder says so here and in chat, with the reason and the
exact clicks, and asks for access to be taken away as readily as given.
Every session reads this file with CLAUDE.md; an ask that is done or
dropped leaves the list in the same commit, with one line under Done.

Newest first within each group. Last read: 21 Dec 2026.

## Blocking

1. **Vercel is not receiving pushes from GitHub** (since 25 Nov 2026).
   PRs #102 and #103 merged to `main` and Vercel started no build at all,
   not even a failed one; the live site is still `7bb6c543`. Fix: GitHub,
   Settings, Applications, Installed GitHub Apps, Vercel, Configure: make
   sure `aedificare` has repository access. Then the solidarity team's
   aedificare project, Settings, Git: connected to `cherishwins/aedificare`
   (disconnect and reconnect if it already shows connected). Then
   Deployments, the menu at the top right, Create Deployment from `main`.
   The builder confirms the live build stamp and runs `verify-live`.

## Access that would help

2. **The Vercel connector on the solidarity account** (the team that hosts
   aedificare.art). The connector is signed in to an account whose teams
   (Cherish at Central Park, Jpanda) cannot see it, so every Vercel
   question about this site needs a screenshot. Connect it at
   claude.ai/customize/connectors while logged in to solidarity; a new
   session picks it up.
3. **Read-only Search Console access** through a Google Cloud service
   account added as a Restricted user on the aedificare.art property, its
   key stored as a repository secret. Then a workflow pulls each page's
   queries, position and index status weekly, instead of the owner
   exporting by hand. The builder writes the click-by-click steps first.

## Cleanup waiting on a decision

4. **Vercel projects in the Cherish at Central Park and Jpanda teams**: 46
   projects, with duplicates across the two teams and about ten v0
   scratch projects. A read-only inventory with a skeptic's check sorts
   them into keep, review and safe to delete; nothing is deleted without
   the owner's yes, list by list.
5. **The daily channel check**: three mornings in a row with nothing new
   (18 to 20 Dec). Weekly on Mondays, plus a check on the morning a film
   is scheduled, would spend less for the same coverage.

## Access the builder does not need

Named here so it can be taken away: none yet. After the Vercel cleanup,
the connector's Cherish at Central Park and Jpanda teams can be dropped
from this repository's sessions unless work there is planned.

## Done

(empty)
