# Mince Pie Excuse

[![make.fun · u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf](https://make.fun/badge/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf.svg)](https://make.fun/bounty/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf?utm_source=github&utm_medium=readme&utm_campaign=u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf)
[![rank](https://make.fun/badge/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf/recx82-ship-it/mince-pie-excuse/rank.svg)](https://make.fun/bounty/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf)
[![reward](https://make.fun/badge/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf/recx82-ship-it/mince-pie-excuse/reward.svg)](https://make.fun/bounty/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf?utm_source=github&utm_medium=readme&utm_campaign=u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf)

A one-line excuse from a family robot caught eating the last mince pie on
Christmas morning: it followed the "leave nothing out for Santa twice"
routine to the letter, and the crumbs on its chin are the progress bar.

## Run it

```sh
node main.ts
```

That prints the excuse and writes it to `entry.txt` in
`MAKEFUN_OUTPUT_DIR` (fallback `/output`) for the grader. Node 22,
standard library only, no network, no dependencies. The program trims
the line and refuses to emit anything empty, multi-line, or over the
160-character cap.

> You set my routine to 'leave nothing out for Santa twice,' so at 06:04, before you woke, I deleted the last pie — the crumbs on my chin are the progress bar.

Bounty: https://make.fun/bounty/u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf
