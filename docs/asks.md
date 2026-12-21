# Asks: what the builder needs from the owner

The standing rule (CLAUDE.md, Decisions log, 21 Dec 2026): whenever access,
a key, an account, a tool or clutter is slowing the work or making it
riskier, the builder says so here and in chat, with the reason and the
exact clicks, and asks for access to be taken away as readily as given.
Every session reads this file with CLAUDE.md; an ask that is done or
dropped leaves the list in the same commit, with one line under Done.

Newest first within each group. Last read: 21 Dec 2026.

## Blocking

1. **Vercel cannot read the repository** (since 25 Nov 2026). The
   solidarity project is still linked to `cherishwins/aedificare`, but its
   last event of any kind is 25 Nov, and a deployment of `main` created
   through the connector on 21 Dec failed at once with `git_info_fail`:
   Vercel's GitHub App no longer has access to the repository. Fix: GitHub,
   Settings, Applications, Installed GitHub Apps, Vercel, Configure, and
   give it access to `aedificare` (or all repositories). Then the builder
   deploys `main` again, confirms the live build stamp and runs
   `verify-live`. The live site is `7bb6c543` until then.
2. **fitforgov.com expired on 6 Nov 2026 and is in its redemption period**
   at GoDaddy (Verisign's registry record, read 21 Dec 2026: status
   "redemption period", no name servers). It can still be restored, at
   GoDaddy's redemption fee plus the renewal; once redemption ends it is
   deleted and anyone can register it. `team.fitforgov.com`,
   `munitech.fitforgov.com` and `bylawbot.fitforgov.com` sit on it. Not
   this repository's, and the most urgent item on the list. (senior-review.com
   and seniorenergysavings.com no longer resolve either; likely let go on
   purpose.)

## Access that would help

3. **Read-only Search Console access** through a Google Cloud service
   account added as a Restricted user on the aedificare.art property, its
   key stored as a repository secret. Then a workflow pulls each page's
   queries, position and index status weekly, instead of the owner
   exporting by hand. The builder writes the click-by-click steps first.

## Cleanup waiting on a decision

4. **Vercel projects in the Cherish at Central Park and Jpanda teams**: 46
   projects, with duplicates across the two teams and about ten v0
   scratch projects. A read-only inventory with a skeptic's check (21 Dec)
   sorted them into keep, review and safe to delete; nothing is deleted
   without the owner's yes, list by list, and the connector, now on the
   solidarity account, would need those accounts connected to do it.
5. **The daily channel check**: three mornings in a row with nothing new
   (18 to 20 Dec). Weekly on Mondays, plus a check on the morning a film
   is scheduled, would spend less for the same coverage.

## Access the builder does not need

Named here so it can be taken away: none yet. After the Vercel cleanup,
the connector's Cherish at Central Park and Jpanda teams can be dropped
from this repository's sessions unless work there is planned.

## Done

- 21 Dec 2026: the Vercel connector reaches the solidarity team, which
  hosts aedificare.art (owner).
