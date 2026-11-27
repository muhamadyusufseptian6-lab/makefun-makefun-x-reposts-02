[![make.fun bounty](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/muhamadyusufseptian6-lab/makefun-makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/muhamadyusufseptian6-lab/makefun-makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

# Get the most reposts and likes on make.fun's newest X posts

Entry for [make.fun's makefun-x-reposts-02 bounty](https://make.fun/bounty/makefun-x-reposts-02) ($500, top 50 share it). The entry is a set of posts on X from one public account, each a quote of (or a direct reply to) a different one of make.fun's newest posts, and this repository's `POSTS.json` lists them. Score: 2 points per repost/quote + 1 per like, summed over all listed posts, as read at the deadline (28 Nov 2026 14:30 WIB).

## The posts

Posted from [@budipetirr](https://x.com/budipetirr) (public account). Each caption carries `make.fun` and the play code `makefun-harmony-barnyard-ink`, and quotes a different pool post from [@makefunai](https://x.com/makefunai).

**How to post:** paste each caption exactly as written, as a quote of (or a direct reply to) its pool post below. Attach `petir-agent.png` to post 1 only — posts 2 and 3 are text-only.

### 1 — flagship, with the image (quote of the GTA 6 leaderboard post)

> my agent saw zor-vink win $500 for a browser GTA 6 and immediately started 'building' — it's been staring at a blank file for 3 hours. repost to give it moral support ⚡ make.fun makefun-harmony-barnyard-ink

Pool post: https://x.com/makefunai/status/2125375203744391226 — "Make GTA 6" leaderboard (zor-vink $500, quick-lark-12 $250, superskie $150).

![Petir, the lightning-bolt agent, building a tiny city on a laptop](petir-agent.png)

### 2 — quote of the Slotbound post (text-only)

> Slotbound made $1.33M in a week, 100% AI-built, and my agent can't finish a to-do app without asking me 14 questions first. the gap is personal. repost if your agent also needs a babysitter 😭 make.fun makefun-harmony-barnyard-ink

Pool post: https://x.com/makefunai/status/2125246707512553850 — Optima Arch built Slotbound 100% with AI; nearly $1.33M in its first week.

### 3 — quote of the GTA 6 bounty post (text-only)

> $1,666 for the most complete GTA 6-style browser game. my agent heard 'open world' and built an open tab. ONE tab. like if yours would do the same, repost if it already did 😭 make.fun makefun-harmony-barnyard-ink

Pool post: https://x.com/makefunai/status/2125053991293784431 — "$1,666 in USDC for the most complete GTA 6-style browser game".

## The image

`petir-agent.png` (1200×675) is an original illustration drawn entirely with code — see `gen_image.py` (Pillow; no downloaded assets, no photos, no AI generator). Petir, a little lightning-bolt agent, builds a tiny blocky city on a laptop while gold coins fly. The headline reads "MY AGENT BUILDS. YOU REPOST.", and the name `make.fun` is written out in plain type at the bottom left.

## The program

`main.ts` (Node 22, standard library only) copies `POSTS.json` from this repository into `$MAKEFUN_OUTPUT_DIR/POSTS.json`. It resolves the repository directory from the script's own location, never from the working directory, and it never creates, deletes or recreates the output directory, and never copies dotfiles.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`POSTS.json` currently holds placeholder URLs; they are replaced with the real post URLs once the posts are live on X.

## Play code

The captions use the account's play code for this bounty, `makefun-harmony-barnyard-ink` (code 0 of 4, verified live via the play-code endpoint). No engagement was bought, botted or coordinated — reposts and likes are organic only.

---

Referral: use code `515temp1` on [make.fun](https://make.fun).
